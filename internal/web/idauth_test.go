package web

import (
	"context"
	"crypto/rand"
	"crypto/rsa"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"io"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"testing/fstest"
	"time"

	"github.com/go-jose/go-jose/v4"
)

// fakeID is a minimal OpenID provider: discovery, JWKS and a token endpoint
// that checks PKCE and signs real RS256 ID tokens.
type fakeID struct {
	srv  *httptest.Server
	key  *rsa.PrivateKey
	mu   sync.Mutex
	code map[string]grant
}

type grant struct {
	challenge, nonce, sub, email string
	verified                     bool
}

func newFakeID(t *testing.T) *fakeID {
	t.Helper()
	key, err := rsa.GenerateKey(rand.Reader, 2048)
	if err != nil {
		t.Fatal(err)
	}
	f := &fakeID{key: key, code: map[string]grant{}}
	mux := http.NewServeMux()
	mux.HandleFunc("GET /.well-known/openid-configuration", func(w http.ResponseWriter, _ *http.Request) {
		_ = json.NewEncoder(w).Encode(map[string]any{
			"issuer": f.srv.URL, "authorization_endpoint": f.srv.URL + "/authorize",
			"token_endpoint": f.srv.URL + "/token", "jwks_uri": f.srv.URL + "/jwks.json",
			"id_token_signing_alg_values_supported": []string{"RS256"},
		})
	})
	mux.HandleFunc("GET /jwks.json", func(w http.ResponseWriter, _ *http.Request) {
		_ = json.NewEncoder(w).Encode(jose.JSONWebKeySet{Keys: []jose.JSONWebKey{{Key: &key.PublicKey, KeyID: "k1", Algorithm: "RS256", Use: "sig"}}})
	})
	mux.HandleFunc("POST /token", func(w http.ResponseWriter, r *http.Request) {
		_ = r.ParseForm()
		f.mu.Lock()
		g, ok := f.code[r.PostForm.Get("code")]
		delete(f.code, r.PostForm.Get("code"))
		f.mu.Unlock()
		sum := sha256.Sum256([]byte(r.PostForm.Get("code_verifier")))
		if !ok || base64.RawURLEncoding.EncodeToString(sum[:]) != g.challenge {
			http.Error(w, `{"error":"invalid_grant"}`, http.StatusBadRequest)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]any{"access_token": "at", "token_type": "Bearer", "expires_in": 60, "id_token": f.sign(t, g)})
	})
	f.srv = httptest.NewServer(mux)
	t.Cleanup(f.srv.Close)
	return f
}

func (f *fakeID) sign(t *testing.T, g grant) string {
	signer, err := jose.NewSigner(jose.SigningKey{Algorithm: jose.RS256, Key: f.key}, (&jose.SignerOptions{}).WithHeader("kid", "k1"))
	if err != nil {
		t.Fatal(err)
	}
	now := time.Now()
	claims, _ := json.Marshal(map[string]any{
		"iss": f.srv.URL, "aud": "slides-test", "sub": g.sub, "email": g.email, "email_verified": g.verified,
		"nonce": g.nonce, "iat": now.Unix(), "exp": now.Add(time.Minute).Unix(),
	})
	obj, err := signer.Sign(claims)
	if err != nil {
		t.Fatal(err)
	}
	out, _ := obj.CompactSerialize()
	return out
}

func newTestAuth(t *testing.T, provider *fakeID, dataDir string) (*IDAuth, http.Handler) {
	t.Helper()
	auth, err := NewIDAuth(context.Background(), slog.New(slog.NewTextHandler(io.Discard, nil)), IDConfig{
		Issuer: provider.srv.URL, ClientID: "slides-test", ClientSecret: "test-secret",
		PublicURL: "https://slides.test", DataDir: dataDir,
	})
	if err != nil {
		t.Fatal(err)
	}
	dist := fstest.MapFS{
		"index.html":                 {Data: []byte("<html></html>")},
		"assets/index-abc.js":        {Data: []byte("console.log(1)")},
		"decks/devfest/x/index.html": {Data: []byte("<html>deck</html>")},
	}
	mux := http.NewServeMux()
	auth.Routes(mux)
	mux.Handle("/", auth.Require(dist, SPA(dist)))
	return auth, mux
}

type browser struct {
	t       *testing.T
	h       http.Handler
	cookies map[string]*http.Cookie
}

func (b *browser) do(method, target string, hdr map[string]string) *httptest.ResponseRecorder {
	req := httptest.NewRequest(method, target, nil)
	for _, c := range b.cookies {
		req.AddCookie(c)
	}
	for k, v := range hdr {
		req.Header.Set(k, v)
	}
	rec := httptest.NewRecorder()
	b.h.ServeHTTP(rec, req)
	for _, c := range rec.Result().Cookies() {
		if c.MaxAge < 0 {
			delete(b.cookies, c.Name)
		} else {
			b.cookies[c.Name] = c
		}
	}
	return rec
}

// signIn runs login → provider → callback and returns the callback response.
func (b *browser) signIn(provider *fakeID, returnTo, sub, email string, verified bool) *httptest.ResponseRecorder {
	b.t.Helper()
	rec := b.do("GET", "/auth/login?return_to="+url.QueryEscape(returnTo), nil)
	if rec.Code != http.StatusFound {
		b.t.Fatalf("login: status %d", rec.Code)
	}
	loc, _ := url.Parse(rec.Header().Get("Location"))
	q := loc.Query()
	if q.Get("code_challenge_method") != "S256" || q.Get("nonce") == "" || q.Get("state") == "" {
		b.t.Fatalf("login redirect lacks PKCE/nonce/state: %s", loc)
	}
	code := "code-" + sub
	provider.mu.Lock()
	provider.code[code] = grant{challenge: q.Get("code_challenge"), nonce: q.Get("nonce"), sub: sub, email: email, verified: verified}
	provider.mu.Unlock()
	return b.do("GET", "/auth/callback?code="+code+"&state="+url.QueryEscape(q.Get("state")), nil)
}

func TestIDAuthClaimsFirstSignInAndAdmitsOnlyThatAccount(t *testing.T) {
	provider := newFakeID(t)
	dir := t.TempDir()
	_, h := newTestAuth(t, provider, dir)
	owner := &browser{t: t, h: h, cookies: map[string]*http.Cookie{}}

	if rec := owner.do("GET", "/t/talk", nil); rec.Code != http.StatusFound || rec.Header().Get("Location") != "/auth/login?return_to=%2Ft%2Ftalk" {
		t.Fatalf("unauthenticated page: %d %s", rec.Code, rec.Header().Get("Location"))
	}
	for _, p := range []string{"/assets/index-abc.js", "/remote"} {
		if rec := owner.do("GET", p, nil); rec.Code != http.StatusOK {
			t.Fatalf("%s should be public, got %d", p, rec.Code)
		}
	}
	for _, p := range []string{"/index.html", "/decks/devfest/x/", "/decks/devfest/x/index.html"} {
		if rec := owner.do("GET", p, nil); rec.Code != http.StatusFound {
			t.Fatalf("%s should be gated, got %d", p, rec.Code)
		}
	}

	rec := owner.signIn(provider, "/t/talk", "sub-owner", "owner@example.test", true)
	if rec.Code != http.StatusFound || rec.Header().Get("Location") != "/t/talk" {
		t.Fatalf("callback: %d %s %s", rec.Code, rec.Header().Get("Location"), rec.Body)
	}
	raw, err := os.ReadFile(filepath.Join(dir, "owner.json"))
	if err != nil || !strings.Contains(string(raw), "sub-owner") {
		t.Fatalf("owner not claimed: %v %s", err, raw)
	}
	if rec := owner.do("GET", "/t/talk", nil); rec.Code != http.StatusOK {
		t.Fatalf("owner page: %d", rec.Code)
	}
	if rec := owner.do("GET", "/decks/devfest/x/", nil); rec.Code != http.StatusOK || !strings.Contains(rec.Body.String(), "deck") {
		t.Fatalf("owner static deck: %d", rec.Code)
	}

	other := &browser{t: t, h: h, cookies: map[string]*http.Cookie{}}
	if rec := other.signIn(provider, "/", "sub-other", "other@example.test", true); rec.Code != http.StatusForbidden {
		t.Fatalf("second account should be refused, got %d", rec.Code)
	}
	if rec := other.do("GET", "/", nil); rec.Code != http.StatusFound {
		t.Fatalf("refused account must stay signed out, got %d", rec.Code)
	}

	// The claim survives a restart; the owner's cookie still works with the persisted key.
	_, h2 := newTestAuth(t, provider, dir)
	owner.h, other.h = h2, h2
	if rec := owner.do("GET", "/t/talk", nil); rec.Code != http.StatusOK {
		t.Fatalf("owner after restart: %d", rec.Code)
	}
	if rec := other.signIn(provider, "/", "sub-other", "other@example.test", true); rec.Code != http.StatusForbidden {
		t.Fatalf("second account after restart: %d", rec.Code)
	}

	// Logout needs the site's own Origin.
	if rec := owner.do("POST", "/auth/logout", map[string]string{"Origin": "https://evil.test"}); rec.Code != http.StatusForbidden {
		t.Fatalf("cross-origin logout: %d", rec.Code)
	}
	if rec := owner.do("POST", "/auth/logout", map[string]string{"Origin": "https://slides.test"}); rec.Code != http.StatusSeeOther {
		t.Fatalf("logout: %d", rec.Code)
	}
	if rec := owner.do("GET", "/t/talk", nil); rec.Code != http.StatusFound {
		t.Fatalf("after logout: %d", rec.Code)
	}
}

func TestIDAuthRejectsBadCallbacks(t *testing.T) {
	provider := newFakeID(t)
	dir := t.TempDir()
	_, h := newTestAuth(t, provider, dir)

	b := &browser{t: t, h: h, cookies: map[string]*http.Cookie{}}
	if rec := b.signIn(provider, "/", "sub-x", "x@example.test", false); rec.Code != http.StatusForbidden {
		t.Fatalf("unverified email: %d", rec.Code)
	}
	if _, err := os.Stat(filepath.Join(dir, "owner.json")); err == nil {
		t.Fatal("an unverified sign-in must not claim the site")
	}

	b = &browser{t: t, h: h, cookies: map[string]*http.Cookie{}}
	b.do("GET", "/auth/login", nil)
	if rec := b.do("GET", "/auth/callback?code=c&state=wrong", nil); rec.Code != http.StatusBadRequest {
		t.Fatalf("state mismatch: %d", rec.Code)
	}
	if rec := (&browser{t: t, h: h, cookies: map[string]*http.Cookie{}}).do("GET", "/auth/callback?code=c&state=s", nil); rec.Code != http.StatusBadRequest {
		t.Fatalf("no flow cookie: %d", rec.Code)
	}

	b = &browser{t: t, h: h, cookies: map[string]*http.Cookie{}}
	if rec := b.signIn(provider, "//evil.test/x", "sub-y", "y@example.test", true); rec.Header().Get("Location") != "/" {
		t.Fatalf("open redirect: %s", rec.Header().Get("Location"))
	}
	b.cookies["__Host-slides-session"].Value += "x"
	if rec := b.do("GET", "/", nil); rec.Code != http.StatusFound {
		t.Fatalf("tampered session: %d", rec.Code)
	}
}

func TestSPAServesDeckDirectoriesButNoListings(t *testing.T) {
	dist := fstest.MapFS{
		"index.html":                 {Data: []byte("spa")},
		"assets/a.js":                {Data: []byte("js")},
		"decks/devfest/x/index.html": {Data: []byte("deck")},
	}
	h := SPA(dist)
	get := func(p string) *httptest.ResponseRecorder {
		rec := httptest.NewRecorder()
		h.ServeHTTP(rec, httptest.NewRequest("GET", p, nil))
		return rec
	}
	if rec := get("/decks/devfest/x/"); !strings.Contains(rec.Body.String(), "deck") {
		t.Fatalf("deck dir: %d %q", rec.Code, rec.Body)
	}
	if rec := get("/decks/devfest/x"); rec.Code != http.StatusMovedPermanently {
		t.Fatalf("deck dir without slash should redirect: %d", rec.Code)
	}
	if rec := get("/assets/"); rec.Body.String() != "spa" {
		t.Fatalf("directory without index must fall back to the SPA, got %q", rec.Body)
	}
	if rec := get("/t/some-talk"); rec.Body.String() != "spa" {
		t.Fatalf("client route: %q", rec.Body)
	}
}
