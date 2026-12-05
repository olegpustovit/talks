package web

import (
	"crypto/subtle"
	"io/fs"
	"net/http"
)

// RequireAuth password-gates every request except the phone remote page and
// static files that are not HTML pages — the remote needs the same JS/CSS
// bundle as the gated pages just to load, so assets stay public. It never
// touches /ws or /healthz; those are wired on separate mux entries in main.go
// and both the desktop deck and the phone remote share /ws, so it can't
// require a password without breaking the remote.
func RequireAuth(dist fs.FS, password string, next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if publicPath(dist, r.URL.Path) {
			next.ServeHTTP(w, r)
			return
		}
		_, pass, ok := r.BasicAuth()
		if !ok || subtle.ConstantTimeCompare([]byte(pass), []byte(password)) != 1 {
			w.Header().Set("WWW-Authenticate", `Basic realm="slides", charset="UTF-8"`)
			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}
		next.ServeHTTP(w, r)
	})
}
