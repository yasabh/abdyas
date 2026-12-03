# CLAUDE.md

Personal site of Yasin Abdullah: the home page at abdyas.dev and the blog at
blog.abdyas.dev. Each part has its own README; they win on domain facts, this file on tooling.

## Layout

- `_home/` — home page: static files in `_home/public/` + Cloudflare Worker `_home/src/worker.js`
  (email reveal and contact form behind Turnstile). How to edit, run and deploy: `_home/README.md`.
- `blog/` — Gatsby blog, deployed separately. How it is deployed: UNVERIFIED.
- `_worker.js` — OLD Worker that mirrors the Framer site onto abdyas.dev. Retire it once
  `_home/` is live (see "Pending" in `_home/README.md`).
- `docs/adr/` — decisions and the options rejected (why a Worker, why the email is hidden).

## Commands

```bash
cd _home && npm install             # pinned wrangler
cd _home && npm run build           # content.md + template.html -> public/index.html
cd _home && npm run dev             # local, needs _home/.dev.vars (see _home/README.md)
cd _home && npm run deploy          # deploy the home page (UNVERIFIED: not run yet)
cd blog && npm run develop          # blog locally (UNVERIFIED)
cd blog && npm run build            # blog production build (UNVERIFIED)
```

## Rules

- Page copy (bio, headings, labels) is the owner's own words: never rewrite it; add new
  text only when asked, and say which.
- Home page text lives in `_home/content.md`; layout in `_home/template.html`.
  `_home/public/index.html` is generated and git-ignored: never edit it.
- `_home/public/lib/` is copied from skillbook `code-standard`: never edit it here.
- Secrets (`CONTACT_EMAIL`, `TURNSTILE_SECRET`) live in Cloudflare (`wrangler secret put`)
  and in git-ignored `_home/.dev.vars`; never in a committed file.
- The email address must never appear in HTML, JS or config the browser can fetch; it is
  served only by `POST /api/email` after a Turnstile check. Same goal for the blog.
- No tracking: no analytics or third-party scripts except Cloudflare Turnstile. Add one only
  with a consent banner.
- Style follows skillbook `code-standard` (tokens from `lib/ui.css`, style by class).
  Known exception: the text fade-in on load, requested by the owner.

## Learned the hard way

- `wrangler dev` uses the `routes` host as the request URL: local API calls need
  `Origin: http://abdyas.dev`.
- An inline color on an element blocks its `:hover`; style by class.
- `withBusy()` replaces a button's whole content: keep icons outside the button.
- The worker runs only for `/api/*`: page headers go in `_home/public/_headers`, and
  www → apex is a Cloudflare Redirect Rule, not code.

## Ask before

- `wrangler deploy`, changing DNS, custom domains or routes, `wrangler secret put`.
- Removing or changing `_worker.js` (it serves abdyas.dev until `_home/` replaces it).
