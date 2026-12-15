// Static build: Astro renders every page at build time; the Worker serves dist/ and its API (worker/).
import { copyFileSync } from "node:fs"
import { defineConfig } from "astro/config"
import { CONTENT_DIR } from "../content-dir.mjs"
import mdx from "@astrojs/mdx"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import { unified } from "@astrojs/markdown-remark"

import rehypeCode from "./src/lib/rehype-code.js"
import rehypeLinks from "./src/lib/rehype-links.js"
import remarkFigure from "./src/lib/remark-figure.js"
import remarkExcerpt from "./src/lib/remark-excerpt.js"

// The avatar belongs to the content, not the code (see content-dir.mjs).
copyFileSync(`${CONTENT_DIR}/blog/avatar.png`, new URL("./public/avatar.png", import.meta.url))

export default defineConfig({
  site: "https://blog.abdyas.dev",
  trailingSlash: "ignore",
  // /admin is owner-only (Cloudflare Access): keep it out of the sitemap.
  integrations: [mdx(), react(), sitemap({ filter: page => !new URL(page).pathname.startsWith("/admin") })],
  // Script hashes in a <meta> CSP; the rest of the policy is in public/_headers.
  // Styles need 'unsafe-inline': MUI (emotion) writes <style> tags at runtime.
  security: {
    csp: {
      scriptDirective: {
        resources: ["'self'", "https://static.cloudflareinsights.com", "https://challenges.cloudflare.com", "'wasm-unsafe-eval'"],
      },
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
  markdown: {
    syntaxHighlight: false,
    processor: unified({
      smartypants: true,
      remarkPlugins: [remarkExcerpt, remarkFigure],
      rehypePlugins: [rehypeCode, rehypeLinks],
    }),
  },
  vite: {
    ssr: { noExternal: ["@mui/material", "@mui/icons-material", "@mui/system", "@mui/utils"] },
  },
})
