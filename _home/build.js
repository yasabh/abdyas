// Builds public/index.html from content.md + template.html. Runs before every
// `wrangler dev` / `wrangler deploy` (the "build" step in wrangler.jsonc).
// content.md supports only what the page uses: front matter `key: value` lines (`#` = comment),
// `## ` headings and plain paragraphs. Everything is HTML-escaped.
import { readFileSync, writeFileSync } from "node:fs";

const FIELDS = [
  "title", "description", "url",
  "name", "role", "tag", "linkedin", "github",
  "blog_title", "blog_url",
];
const URL_FIELDS = ["url", "linkedin", "github", "blog_url"];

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

const { fields, body } = parse(readFileSync("content.md", "utf8"));
const missing = FIELDS.filter((f) => !fields.get(f));
if (missing.length) throw new Error(`content.md: missing ${missing.join(", ")}`);
const notHttps = URL_FIELDS.filter((f) => !fields.get(f).startsWith("https://"));
if (notHttps.length) throw new Error(`content.md: ${notHttps.join(", ")} must start with https://`);
if (!fields.get("url").endsWith("/")) throw new Error("content.md: url must end with /");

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
    sameAs: [f.get("linkedin"), f.get("github"), new URL(f.get("blog_url")).origin + "/"],
  };
  return JSON.stringify(person).replace(/</g, "\\u003c");
}

let html = readFileSync("template.html", "utf8")
  .replace("{{bio}}", bioHtml(body))
  .replace("{{person_json}}", personJson(fields));
for (const f of FIELDS) html = html.replaceAll(`{{${f}}}`, esc(fields.get(f)));
if (html.includes("{{")) throw new Error("template.html: a {{placeholder}} has no value");

writeFileSync("public/index.html", html);
console.log("built public/index.html");
