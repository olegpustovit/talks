package web

import (
	"embed"
	"io/fs"
	"net/http"
	"strings"
)

//go:embed all:dist
var distEmbed embed.FS

func DistFS() (fs.FS, error) {
	return fs.Sub(distEmbed, "dist")
}

// SPA serves the Vite build: real files when present, otherwise index.html
// so React Router can handle /t/... and /remote.
func SPA(root fs.FS) http.Handler {
	fileServer := http.FileServerFS(root)
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		path := strings.Trim(r.URL.Path, "/")
		if path == "" {
			path = "index.html"
		}

		// Real files, and directories with an index.html (the plain-HTML decks
		// under /decks/); never a directory listing.
		if info, err := fs.Stat(root, path); err == nil {
			if !info.IsDir() {
				fileServer.ServeHTTP(w, r)
				return
			}
			if _, err := fs.Stat(root, path+"/index.html"); err == nil {
				fileServer.ServeHTTP(w, r)
				return
			}
		}

		// SPA fallback for client routes.
		r = r.Clone(r.Context())
		r.URL.Path = "/"
		http.ServeFileFS(w, r, root, "index.html")
	})
}
