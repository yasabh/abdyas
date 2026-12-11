// Builds public/index.html from content.md (in the content folder, see content-dir.mjs) + template.html. The latest blog post comes from the
// blog's RSS feed, so the build fails if the feed can't be read. Runs before every
// `wrangler dev` / `wrangler deploy` (the "build" step in wrangler.jsonc).
// content.md supports only what the page uses: front matter `key: value` lines (`#` = comment),
// `## ` headings and plain paragraphs. Everything is HTML-escaped.
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { CONTENT_DIR } from "../content-dir.mjs";

const HOME = `${CONTENT_DIR}/home`;

const FIELDS = [
  "title", "description", "url",
  "name", "role", "tag", "github",
];
const URL_FIELDS = ["url", "github"];

const FEED_URL = "https://blog.abdyas.dev/rss.xml";

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s) => s.replace(/[&<>"']/g, (c) => ESCAPES[c]);

/** Front matter fields and the body text of a `---`-fenced Markdown file. */
function parse(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error("content.md: missing the --- front matter block at the top");
  const fields = new Map();
  for (const line of m[1].split("\n")) {
    if (line.trim().startsWith("#")) continue;
    const i = line.indexOf(":");
    if (i > 0) fields.set(line.slice(0, i).trim(), line.slice(i + 1).trim());
  }
  return { fields, body: m[2] };
}

/** Bio HTML: the first `## ` heading labels the section; each block fades in one step later. */
function bioHtml(body) {
  const blocks = body.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  let step = 2;
  let headingDone = false;
  return blocks
    .map((block) => {
      const cls = `fx d${Math.min(step++, 6)}`;
      if (block.startsWith("## ")) {
        const id = headingDone ? "" : ' id="about-h"';
        headingDone = true;
        return `        <h2 class="${cls} eyebrow"${id}>${esc(block.slice(3).trim())}</h2>`;
      }
      return `        <p class="${cls}">${esc(block.replace(/\s*\n\s*/g, " "))}</p>`;
    })
    .join("\n");
}

/** Newest {title, url} in the RSS feed, throws if offline, blog down or format changed. */
async function latestPost() {
  const res = await fetch(FEED_URL, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const text = (item, tag) => {
    const m = item.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`));
    return m ? m[1].trim() : "";
  };
  const posts = (await res.text()).split("<item>").slice(1)
    .map((i) => ({ title: text(i, "title"), url: text(i, "link"), date: Date.parse(text(i, "pubDate")) || 0 }))
    .filter((p) => p.title && p.url.startsWith(new URL(FEED_URL).origin + "/"));
  if (!posts.length) throw new Error("no posts found");
  return posts.sort((a, b) => b.date - a.date)[0];
}

const { fields, body } = parse(readFileSync(`${HOME}/content.md`, "utf8"));
copyFileSync(`${HOME}/me.jpg`, "public/me.jpg");
const missing = FIELDS.filter((f) => !fields.get(f));
if (missing.length) throw new Error(`content.md: missing ${missing.join(", ")}`);
const notHttps = URL_FIELDS.filter((f) => !fields.get(f).startsWith("https://"));
if (notHttps.length) throw new Error(`content.md: ${notHttps.join(", ")} must start with https://`);
if (!fields.get("url").endsWith("/")) throw new Error("content.md: url must end with /");

const post = await latestPost();
fields.set("blog_title", post.title).set("blog_url", post.url);

/** schema.org Person for search engines; `<` escaped so the JSON can't close its <script>. */
function personJson(f) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: f.get("name"),
    jobTitle: "Software Engineer",
    description: f.get("description"),
    url: f.get("url"),
    image: `${f.get("url")}me.jpg`,
    sameAs: [f.get("github"), new URL(f.get("blog_url")).origin + "/"],
  };
  return JSON.stringify(person).replace(/</g, "\\u003c");
}

/** The paragraphs of privacy.html, shown in the popup too, so the text lives in one place. */
function privacyHtml() {
  const page = readFileSync("public/privacy.html", "utf8");
  const m = page.match(/<!-- EDIT: privacy text -->([\s\S]*?)<\/section>/);
  if (!m) throw new Error("privacy.html: missing the privacy text");
  return m[1].replace(/^\n+|\s+$/g, "");
}

let html = readFileSync("template.html", "utf8")
  .replace("{{privacy}}", privacyHtml())
  .replace("{{bio}}", bioHtml(body))
  .replace("{{person_json}}", personJson(fields));
// "A | B" in the role shows as two lines, so a long role never breaks mid-phrase.
html = html.replace("{{role}}", esc(fields.get("role")).replaceAll(" | ", "<br>"));
for (const f of [...FIELDS, "blog_title", "blog_url"]) html = html.replaceAll(`{{${f}}}`, esc(fields.get(f)));
if (html.includes("{{")) throw new Error("template.html: a {{placeholder}} has no value");

// Local preview only: the real Turnstile site key refuses localhost.
const testKey = process.env.TURNSTILE_SITE_KEY;
if (testKey) {
  html = html.replace(/(name="turnstile-sitekey" content=")[^"]*/, `$1${esc(testKey)}`);
}

writeFileSync("public/index.html", html);
console.log("built public/index.html");
