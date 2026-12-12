# blog.abdyas.dev

The blog: an [Astro](https://astro.build) static site served by the Cloudflare Worker
`abdyas-blog` (static assets only). Look and layout come from the
[Gatsby Medium Blog](https://github.com/BrianRuizy/gatsby-medium-blog) template, kept as
MUI React components.

## How it works

- Posts: `content/blog/posts/<year>/<slug>/index.mdx` (repo root; private `abdyas-content` repo, sample in `content.example/`) with their images beside them.
  URL: `/post/<year>/<slug>/`. Frontmatter: `title`, `description`, `date`, `category`,
  `tags`, `featuredImage`, `pinned` (schema in `src/content.config.js`).
- Each page is Astro HTML plus one React island (`src/views/*.jsx`, `client:load`) for the
  MUI layout. The post text is static HTML passed into that island; its styles are in
  `src/styles/post-body.css`.
- Markdown plugins in `src/lib/`: Prism highlighting with line numbers, image captions,
  links in a new tab, and the 140-character excerpt used by post cards and RSS.
- Every post gets these without extra work: text in self-hosted Charis SIL (the free Charter
  design, so Windows and Android match Mac); an image alone in a paragraph becomes a figure
  whose alt text is the caption (write the alt as the caption) and opens full size on tap;
  the post ends with Claps, plus More stories on phones and tablets (the right panel is hidden there).
- Search: [Pagefind](https://pagefind.app) indexes `dist/` after the build; the dialog
  loads `/pagefind/pagefind.js`. Not available in `npm run dev`.
- RSS at `/rss.xml` (the home page build reads its newest post), sitemap at
  `/sitemap-index.xml`.
- `public/sw.js` removes the offline service worker the Gatsby version installed.
- Claps: [Lyket](https://lyket.dev); the public key comes from the build variable
  `PUBLIC_LYKET_API_KEY`. Contact form: posts to `https://abdyas.dev/api/contact` (the home Worker, same Turnstile check as the home page; it allows this origin by CORS).

## Security

- Headers for every file in [public/_headers](public/_headers): CSP, nosniff, referrer,
  HSTS; long cache for `/_astro/*`. Astro adds a `<meta>` CSP with hashes for each inline
  script (`security.csp` in `astro.config.mjs`); both policies apply.
- A new third-party host (image, API, form) must be added to the CSP in `_headers`, or the
  browser blocks it.
- No secrets: the Lyket key is public by design.

## Run and deploy

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # astro build, Pagefind index, then smoke tests on dist/
npm test           # smoke tests only (needs a build)
npm run preview    # serve dist/
```

Deploy: push to `main`. Workers Builds (root `blog`, build `npm run build`, deploy
`npx wrangler deploy`) publishes `dist/` to blog.abdyas.dev. Node version: `.nvmrc`;
wrangler is pinned in `package.json`. To check headers locally: `npm run build`, then
`npx wrangler dev` (serves `dist/` with `_headers`).
