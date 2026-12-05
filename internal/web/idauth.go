package web

import (
	"context"
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"io/fs"
	"log/slog"
	"net/http"
	"net/url"
	"os"
	"path"
	"path/filepath"
	"strings"
	"sync"
	"time"

	"github.com/coreos/go-oidc/v3/oidc"
	"golang.org/x/oauth2"
)

// IDConfig turns on Microapps ID (OpenID Connect) sign-in for the Go server.
// The static Cloudflare Pages build has no server and stays public.
type IDConfig struct {
	Issuer       string // e.g. https://id.microapps.space
	ClientID     string
	ClientSecret string
	PublicURL    string // e.g. https://slides.microapps.space; the callback is <PublicURL>/auth/callback
	DataDir      string // writable, private: owner.json and the cookie key live here
}

// Owner is the one account allowed in. The first verified sign-in claims it.
type Owner struct {
	Subject   string    `json:"sub"`
	Email     string    `json:"email"`
	ClaimedAt time.Time `json:"claimed_at"`
}

// IDAuth signs people in through Microapps ID and lets only the owner through.
type IDAuth struct {
	log       *slog.Logger
	oauth     oauth2.Config
	verifier  *oidc.IDTokenVerifier
	publicURL *url.URL
	secure    bool
	flowAEAD  cipher.AEAD
	sessKey   []byte
	ownerPath string

	mu    sync.Mutex
	owner *Owner
}

const (
	sessionTTL = 14 * 24 * time.Hour
	flowTTL    = 10 * time.Minute
)

// NewIDAuth runs OIDC discovery against the issuer and loads (or creates) the
// cookie key and the claimed owner from cfg.DataDir.
func NewIDAuth(ctx context.Context, log *slog.Logger, cfg IDConfig) (*IDAuth, error) {
	if cfg.Issuer == "" || cfg.ClientID == "" || cfg.ClientSecret == "" || cfg.PublicURL == "" || cfg.DataDir == "" {
		return nil, errors.New("microapps id: issuer, client id, client secret, public url and data dir are all required")
	}
	public, err := url.Parse(strings.TrimSuffix(cfg.PublicURL, "/"))
	if err != nil || public.Host == "" || (public.Scheme != "https" && !isLoopback(public.Hostname())) {
		return nil, errors.New("microapps id: public url must be https (or http on loopback)")
	}
	if err := os.MkdirAll(cfg.DataDir, 0o700); err != nil {
		return nil, fmt.Errorf("microapps id: data dir: %w", err)
	}
	key, err := loadOrCreateKey(filepath.Join(cfg.DataDir, "cookie.key"))
	if err != nil {
		return nil, err
	}
	block, err := aes.NewCipher(derive(key, "flow"))
	if err != nil {
		return nil, err
	}
	aead, err := cipher.NewGCM(block)
	if err != nil {
		return nil, err
	}

	dctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	provider, err := oidc.NewProvider(dctx, cfg.Issuer)
	if err != nil {
		return nil, fmt.Errorf("microapps id: discovery: %w", err)
	}

	a := &IDAuth{
		log: log,
		oauth: oauth2.Config{
			ClientID:     cfg.ClientID,
			ClientSecret: cfg.ClientSecret,
			Endpoint:     provider.Endpoint(),
			RedirectURL:  public.String() + "/auth/callback",
			Scopes:       []string{oidc.ScopeOpenID, "email", "profile"},
		},
		verifier:  provider.Verifier(&oidc.Config{ClientID: cfg.ClientID}),
		publicURL: public,
		secure:    public.Scheme == "https",
		flowAEAD:  aead,
		sessKey:   derive(key, "session"),
		ownerPath: filepath.Join(cfg.DataDir, "owner.json"),
	}
	if raw, err := os.ReadFile(a.ownerPath); err == nil {
		var o Owner
		if err := json.Unmarshal(raw, &o); err != nil || o.Subject == "" {
			return nil, errors.New("microapps id: owner.json is unreadable; fix or remove it to re-claim")
		}
		a.owner = &o
		log.Info("microapps id: site is claimed", "email", o.Email)
	} else if errors.Is(err, fs.ErrNotExist) {
		log.Warn("microapps id: site is unclaimed; the first verified sign-in becomes its owner")
	} else {
		return nil, fmt.Errorf("microapps id: read owner: %w", err)
	}
	return a, nil
}

// Routes registers /auth/login, /auth/callback and /auth/logout.
func (a *IDAuth) Routes(mux *http.ServeMux) {
	mux.HandleFunc("GET /auth/login", a.login)
	mux.HandleFunc("GET /auth/callback", a.callback)
	mux.HandleFunc("POST /auth/logout", a.logout)
}

// Require lets the owner through. Everyone else is sent to sign in, except for
// the phone remote and static files that are not HTML pages (the remote needs
// the JS/CSS bundle before anyone is signed in).
func (a *IDAuth) Require(dist fs.FS, next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if publicPath(dist, r.URL.Path) || a.signedIn(r) {
			next.ServeHTTP(w, r)
			return
		}
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			http.Error(w, "Sign in required", http.StatusUnauthorized)
			return
		}
		http.Redirect(w, r, "/auth/login?return_to="+url.QueryEscape(r.URL.RequestURI()), http.StatusFound)
	})
}

func publicPath(dist fs.FS, urlPath string) bool {
	if urlPath == "/remote" || strings.HasPrefix(urlPath, "/remote/") {
		return true
	}
	p := strings.TrimPrefix(urlPath, "/")
	if p == "" || strings.HasSuffix(p, "/") || strings.EqualFold(path.Ext(p), ".html") {
		return false
	}
	info, err := fs.Stat(dist, p)
	return err == nil && !info.IsDir()
}

type flow struct {
	State    string `json:"s"`
	Verifier string `json:"v"`
	Nonce    string `json:"n"`
	Return   string `json:"r"`
	Expires  int64  `json:"e"`
}

func (a *IDAuth) login(w http.ResponseWriter, r *http.Request) {
	f := flow{
		State:    randomString(),
		Verifier: oauth2.GenerateVerifier(),
		Nonce:    randomString(),
		Return:   safeReturn(r.URL.Query().Get("return_to")),
		Expires:  time.Now().Add(flowTTL).Unix(),
	}
	sealed, err := a.seal(f)
	if err != nil {
		http.Error(w, "Sign-in is unavailable", http.StatusInternalServerError)
		return
	}
	a.setCookie(w, "flow", sealed, flowTTL)
	target := a.oauth.AuthCodeURL(f.State, oidc.Nonce(f.Nonce), oauth2.S256ChallengeOption(f.Verifier))
	http.Redirect(w, r, target, http.StatusFound)
}

func (a *IDAuth) callback(w http.ResponseWriter, r *http.Request) {
	f, ok := a.takeFlow(w, r)
	q := r.URL.Query()
	if !ok || q.Get("state") == "" || subtle.ConstantTimeCompare([]byte(q.Get("state")), []byte(f.State)) != 1 {
		http.Error(w, "This sign-in link expired or was already used. Open the site again to sign in.", http.StatusBadRequest)
		return
	}
	if q.Get("error") != "" || q.Get("code") == "" {
		http.Error(w, "Sign-in was cancelled.", http.StatusForbidden)
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
	defer cancel()
	tok, err := a.oauth.Exchange(ctx, q.Get("code"), oauth2.VerifierOption(f.Verifier))
	if err != nil {
		a.log.Warn("microapps id: code exchange failed", "err", err)
		http.Error(w, "Sign-in failed.", http.StatusBadGateway)
		return
	}
	raw, _ := tok.Extra("id_token").(string)
	idt, err := a.verifier.Verify(ctx, raw)
	if err != nil || subtle.ConstantTimeCompare([]byte(idt.Nonce), []byte(f.Nonce)) != 1 {
		a.log.Warn("microapps id: id token rejected", "err", err)
		http.Error(w, "Sign-in failed.", http.StatusForbidden)
		return
	}
	var claims struct {
		Email         string `json:"email"`
		EmailVerified bool   `json:"email_verified"`
	}
	if err := idt.Claims(&claims); err != nil || claims.Email == "" || !claims.EmailVerified {
		http.Error(w, "Your Microapps ID email is not verified.", http.StatusForbidden)
		return
	}
	owner, err := a.claimOrMatch(idt.Subject, claims.Email)
	if err != nil {
		if errors.Is(err, errNotOwner) {
			a.log.Warn("microapps id: sign-in by someone other than the owner", "email", claims.Email)
			http.Error(w, "This site belongs to another account.", http.StatusForbidden)
			return
		}
		a.log.Error("microapps id: claim failed", "err", err)
		http.Error(w, "Sign-in failed.", http.StatusInternalServerError)
		return
	}
	a.setCookie(w, "session", a.signSession(owner.Subject, time.Now().Add(sessionTTL)), sessionTTL)
	http.Redirect(w, r, f.Return, http.StatusFound)
}

func (a *IDAuth) logout(w http.ResponseWriter, r *http.Request) {
	if r.Header.Get("Origin") != a.publicURL.Scheme+"://"+a.publicURL.Host {
		http.Error(w, "Forbidden", http.StatusForbidden)
		return
	}
	a.setCookie(w, "session", "", -1)
	http.Redirect(w, r, "/", http.StatusSeeOther)
}

var errNotOwner = errors.New("not the owner")

// claimOrMatch makes the first verified account the owner (written with
// O_EXCL, so two racing first sign-ins can't both win) and afterwards accepts
// only that account's subject.
func (a *IDAuth) claimOrMatch(sub, email string) (*Owner, error) {
	a.mu.Lock()
	defer a.mu.Unlock()
	if a.owner != nil {
		if a.owner.Subject != sub {
			return nil, errNotOwner
		}
		return a.owner, nil
	}
	o := &Owner{Subject: sub, Email: email, ClaimedAt: time.Now().UTC()}
	data, _ := json.MarshalIndent(o, "", "  ")
	file, err := os.OpenFile(a.ownerPath, os.O_WRONLY|os.O_CREATE|os.O_EXCL, 0o600)
	if err != nil {
		return nil, err
	}
	if _, err := file.Write(append(data, '\n')); err != nil {
		file.Close()
		os.Remove(a.ownerPath)
		return nil, err
	}
	if err := file.Sync(); err != nil {
		file.Close()
		return nil, err
	}
	if err := file.Close(); err != nil {
		return nil, err
	}
	a.owner = o
	a.log.Info("microapps id: site claimed", "email", email)
	return o, nil
}

func (a *IDAuth) signedIn(r *http.Request) bool {
	c, err := r.Cookie(a.cookieName("session"))
	if err != nil {
		return false
	}
	sub, ok := a.verifySession(c.Value)
	if !ok {
		return false
	}
	a.mu.Lock()
	defer a.mu.Unlock()
	return a.owner != nil && a.owner.Subject == sub
}

func (a *IDAuth) signSession(sub string, exp time.Time) string {
	payload := base64.RawURLEncoding.EncodeToString([]byte(fmt.Sprintf("%d|%s", exp.Unix(), sub)))
	mac := hmac.New(sha256.New, a.sessKey)
	mac.Write([]byte(payload))
	return payload + "." + base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
}

func (a *IDAuth) verifySession(v string) (string, bool) {
	payload, sig, ok := strings.Cut(v, ".")
	if !ok {
		return "", false
	}
	got, err := base64.RawURLEncoding.DecodeString(sig)
	if err != nil {
		return "", false
	}
	mac := hmac.New(sha256.New, a.sessKey)
	mac.Write([]byte(payload))
	if !hmac.Equal(got, mac.Sum(nil)) {
		return "", false
	}
	raw, err := base64.RawURLEncoding.DecodeString(payload)
	if err != nil {
		return "", false
	}
	expStr, sub, ok := strings.Cut(string(raw), "|")
	var exp int64
	if _, err := fmt.Sscan(expStr, &exp); !ok || err != nil || time.Now().Unix() > exp || sub == "" {
		return "", false
	}
	return sub, true
}

func (a *IDAuth) seal(f flow) (string, error) {
	plain, err := json.Marshal(f)
	if err != nil {
		return "", err
	}
	nonce := make([]byte, a.flowAEAD.NonceSize())
	if _, err := rand.Read(nonce); err != nil {
		return "", err
	}
	return base64.RawURLEncoding.EncodeToString(a.flowAEAD.Seal(nonce, nonce, plain, []byte("flow"))), nil
}

// takeFlow reads and always clears the pending sign-in, so a callback URL works once.
func (a *IDAuth) takeFlow(w http.ResponseWriter, r *http.Request) (flow, bool) {
	var f flow
	c, err := r.Cookie(a.cookieName("flow"))
	a.setCookie(w, "flow", "", -1)
	if err != nil {
		return f, false
	}
	sealed, err := base64.RawURLEncoding.DecodeString(c.Value)
	n := a.flowAEAD.NonceSize()
	if err != nil || len(sealed) < n {
		return f, false
	}
	plain, err := a.flowAEAD.Open(nil, sealed[:n], sealed[n:], []byte("flow"))
	if err != nil || json.Unmarshal(plain, &f) != nil || time.Now().Unix() > f.Expires {
		return f, false
	}
	return f, true
}

func (a *IDAuth) cookieName(kind string) string {
	if a.secure {
		return "__Host-slides-" + kind
	}
	return "slides-" + kind
}

func (a *IDAuth) setCookie(w http.ResponseWriter, kind, value string, ttl time.Duration) {
	c := &http.Cookie{
		Name:     a.cookieName(kind),
		Value:    value,
		Path:     "/",
		Secure:   a.secure,
		HttpOnly: true,
		// Lax: the callback is a top-level navigation back from the provider.
		SameSite: http.SameSiteLaxMode,
	}
	if ttl < 0 {
		c.MaxAge = -1
	} else {
		c.MaxAge = int(ttl.Seconds())
	}
	http.SetCookie(w, c)
}

// safeReturn keeps the post-sign-in redirect on this site.
func safeReturn(v string) string {
	if !strings.HasPrefix(v, "/") || strings.HasPrefix(v, "//") || strings.ContainsAny(v, "\\\r\n") || strings.HasPrefix(v, "/auth/") {
		return "/"
	}
	return v
}

func loadOrCreateKey(p string) ([]byte, error) {
	if key, err := os.ReadFile(p); err == nil {
		if len(key) != 32 {
			return nil, fmt.Errorf("microapps id: %s must hold 32 bytes", filepath.Base(p))
		}
		return key, nil
	} else if !errors.Is(err, fs.ErrNotExist) {
		return nil, err
	}
	key := make([]byte, 32)
	if _, err := rand.Read(key); err != nil {
		return nil, err
	}
	if err := os.WriteFile(p, key, 0o600); err != nil {
		return nil, fmt.Errorf("microapps id: write cookie key: %w", err)
	}
	return key, nil
}

func derive(key []byte, purpose string) []byte {
	mac := hmac.New(sha256.New, key)
	mac.Write([]byte("slides/" + purpose))
	return mac.Sum(nil)
}

func randomString() string {
	b := make([]byte, 24)
	_, _ = rand.Read(b)
	return base64.RawURLEncoding.EncodeToString(b)
}

func isLoopback(host string) bool {
	return host == "localhost" || host == "127.0.0.1" || host == "::1"
}
