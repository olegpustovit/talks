# Talks

React slide decks in one Vite app (`apps/site`), plus legacy plain-HTML
decks under `meetups/`.

## Structure

```text
talks/
  apps/site/                 # single React app
    src/
      Home.tsx               # index with links to each talk
      talks/
        registry.ts          # list + routes
        <talk-slug>/         # one deck per folder
  templates/talk/            # scaffold copied by new-talk
  packages/slide-engine/     # shared Deck / Slide / demos
  meetups/                   # plain-HTML decks; STATIC_DECKS in vite.config.ts
                             # publishes some at /decks/<path>/
```

Written pieces live under `articles/<program>/<article>/` — see
[`articles/aws-community-builder/`](./articles/aws-community-builder/).

## Run

```sh
bun install
bun run dev          # Vite on :5173 (proxies /ws → Go :1578)
bun run dev:server   # Go embed server on :1578 (needed for phone remote)
```

Open the Vite root URL for the index, or `/t/<talk-slug>` for a deck.
Slide position still uses the URL hash (`#3`). Phone remote: `/remote`.

Production is a single Go binary that embeds the Vite build. On oracle-vm it
runs as the Aquifer app `slides` (`slides.microapps.space` → Caddy → the
app's port):

```sh
make build           # local binary in bin/slides
make deploy          # linux/arm64 → aq deploy slides (health-checked, auto rollback)
```

### Sign-in on the Go server

With `ID_CLIENT_ID` set, the Go server requires Microapps ID (OpenID Connect,
PKCE) for every page. The first verified account to sign in claims the site;
after that only that account gets in. The claim is `owner.json` in
`SLIDES_DATA_DIR`; delete it to hand the site to someone else. The phone
remote (`/remote`, `/ws`) and static JS/CSS/images stay public.

| Variable | Value |
| --- | --- |
| `ID_CLIENT_ID`, `ID_CLIENT_SECRET` | The app registered in Microapps ID, callback `<PUBLIC_URL>/auth/callback` |
| `ID_ISSUER` | Default `https://id.microapps.space` |
| `PUBLIC_URL` | `https://slides.microapps.space` |
| `SLIDES_DATA_DIR` | Writable private dir for `owner.json` and the cookie key, e.g. `/home/apps/data/slides` |

Without `ID_CLIENT_ID`, `SLIDES_PASSWORD` keeps the older Basic-auth gate.
Set values with `printf %s "$VALUE" | ssh oracle-vm aq secret set slides NAME`.
The Cloudflare Pages build below has no server and no sign-in.

## Frontend-only deployment

The frontend runs at https://talks.olegpustovit.com on Cloudflare Pages
(also available at https://talks-4uu.pages.dev).
It runs entirely in the browser, with keyboard, touch, fullscreen, and speaker
notes. Phone remote control requires the separate Go deployment.

```sh
bun run build:static
bunx --no-install wrangler pages deploy apps/site/dist --project-name=talks --branch=master
```

Pages serves `apps/site/dist`; its default SPA fallback handles `/t/<slug>`.
The GitHub Actions workflow checks pull requests and deploys pushes to `master`.
Set the repository secret `CLOUDFLARE_API_TOKEN` with Cloudflare Pages Edit;
`CLOUDFLARE_ACCOUNT_ID` is configured as a repository variable. A local Wrangler
OAuth login is not a persistent CI credential. The project uses Direct Upload
because the account's GitHub installation could not connect during setup.

DNS uses a proxied CNAME named `talks` in `olegpustovit.com` pointing to
`talks-4uu.pages.dev`, with the custom domain associated in Pages.

Never commit passwords, client secrets, Cloudflare tokens or `.env` files.

## Controls (inside a deck)

- `Right Arrow`, `Space`, or `Page Down`: next substep / slide
- `Left Arrow` or `Page Up`: previous substep / slide
- `Home` / `End`: first / last slide
- `F`: enter or leave fullscreen
- `N` or `S`: speaker notes
- Swipe left or right on touch screens
- Phone: open `/remote` and tap Next / Prev (WebSocket to the presenting deck)

## Start another talk

Use the `new-talk` skill (or copy `templates/talk` into
`apps/site/src/talks/<slug>` and register it in `registry.ts`).
