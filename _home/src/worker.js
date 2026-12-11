// abdyas.dev home: serves the static page and two small APIs.
//   POST /api/email   {token}                        -> {email}  (address never in the HTML)
//   POST /api/contact {name, email, message, token}  -> {ok}     (forwarded to my inbox)
// Both need a valid Cloudflare Turnstile token. Settings live in Cloudflare, not in the repo:
//   vars: FROM_EMAIL   secrets: CONTACT_EMAIL (inbox, never shown),
//   PUBLIC_EMAIL (shown to visitors), TURNSTILE_SECRET

const LIMITS = { name: 100, email: 200, message: 4000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default {
  // Only /api/* reaches this worker (run_worker_first in wrangler.jsonc); static files and
  // their security headers (public/_headers) are served by Cloudflare without it.
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/email") return handle(request, env, revealEmail);
    if (pathname === "/api/contact") return handle(request, env, sendContact);
    return json({ error: "Not found" }, 404);
  },
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });

/** Shared checks for every API call: POST, JSON, same origin, human. */
async function handle(request, env, action) {
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const origin = request.headers.get("Origin");
  if (origin !== new URL(request.url).origin) return json({ error: "Bad origin" }, 403);
  if (!(request.headers.get("content-type") || "").startsWith("application/json")) {
    return json({ error: "Expected JSON" }, 415);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  const ip = request.headers.get("CF-Connecting-IP");
  let human;
  try {
    human = await isHuman(body.token, ip, env);
  } catch (e) {
    // Turnstile down or answering garbage: an outage, not a bot verdict.
    console.error("turnstile unreachable", e?.message);
    return json({ error: "Verification is unavailable right now. Please try again later." }, 503);
  }
  if (!human) return json({ error: "Couldn't verify you're human. Please retry." }, 403);

  try {
    return await action(body, env);
  } catch (e) {
    console.error("api error", e?.code, e?.message);
    return json({ error: "Something went wrong. Please try again later." }, 500);
  }
}

async function isHuman(token, ip, env) {
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET);
  form.append("response", token);
  if (ip) form.append("remoteip", ip);
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: form,
    signal: AbortSignal.timeout(5000),
  });
  if (!r.ok) throw new Error(`siteverify HTTP ${r.status}`);
  const out = await r.json();
  if (!out.success) console.warn("turnstile rejected", out["error-codes"]);
  return out.success === true;
}

async function revealEmail(_body, env) {
  return json({ email: env.PUBLIC_EMAIL });
}

async function sendContact(body, env) {
  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email);
  const message = clean(body.message, LIMITS.message, true);
  if (!name || !message || !EMAIL_RE.test(email)) {
    return json({ error: "Please fill in your name, a valid email and a message." }, 400);
  }

  await env.EMAIL.send({
    to: env.CONTACT_EMAIL,
    from: { email: env.FROM_EMAIL, name: "abdyas.dev contact form" },
    replyTo: { email, name },
    subject: `abdyas.dev: message from ${name}`,
    text: `${message}\n\n--\n${name} <${email}>\nSent from the contact form on abdyas.dev`,
  });
  return json({ ok: true });
}

/** Trimmed string within `max` chars, else "" (rejected by the caller). Strips line breaks
    from single-line fields so they can't inject email headers. */
function clean(value, max, multiline = false) {
  if (typeof value !== "string") return "";
  const v = multiline ? value.trim() : value.replace(/[\r\n]+/g, " ").trim();
  return v.length <= max ? v : "";
}
