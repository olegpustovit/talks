import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { createReadStream, cpSync, statSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";
import type { Plugin } from "vite";

// Plain-HTML decks kept under meetups/ that the site also publishes, unchanged,
// at /decks/<path>/. The registry links to them.
const STATIC_DECKS: Record<string, string> = {
  "devfest/agentpack": "../../meetups/devfest/agentpack",
};

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2",
};

function staticDecks(): Plugin {
  let outDir = "dist";
  return {
    name: "static-decks",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = decodeURIComponent((req.url ?? "").split(/[?#]/)[0]);
        for (const [path, src] of Object.entries(STATIC_DECKS)) {
          const prefix = `/decks/${path}/`;
          if (url === prefix.slice(0, -1)) {
            res.writeHead(301, { Location: prefix }).end();
            return;
          }
          if (!url.startsWith(prefix)) continue;
          const root = resolve(__dirname, src);
          let file = normalize(join(root, url.slice(prefix.length) || "index.html"));
          if (!file.startsWith(root)) break;
          try {
            if (statSync(file).isDirectory()) file = join(file, "index.html");
            res.setHeader("Content-Type", MIME[extname(file)] ?? "application/octet-stream");
            createReadStream(file).pipe(res);
            return;
          } catch {
            break;
          }
        }
        next();
      });
    },
    closeBundle() {
      for (const [path, src] of Object.entries(STATIC_DECKS)) {
        cpSync(resolve(__dirname, src), join(outDir, "decks", path), {
          recursive: true,
          filter: (f) => !f.endsWith(".DS_Store") && !f.endsWith(".md"),
        });
      }
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), staticDecks()],
  base: "/",
  define: { __TALKS_STATIC__: JSON.stringify(mode === "static") },
  server: {
    host: true,
    proxy: {
      // Local single-origin: Vite UI + Go /ws (and future /api) on one host.
      "/ws": {
        target: "http://localhost:1578",
        ws: true,
        changeOrigin: true,
      },
      "/healthz": {
        target: "http://localhost:1578",
        changeOrigin: true,
      },
    },
  },
  preview: {
    host: true,
  },
}));
