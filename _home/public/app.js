// Home page: theme toggle, local clock, email reveal and contact form.
// Both server calls need a Cloudflare Turnstile token, so bots that only read HTML get nothing.
import { $, api, createStore, showError, withBusy } from "./lib/ui.js";

// --- constants ---
const SITE_KEY = document.querySelector('meta[name="turnstile-sitekey"]').content;
const TIME = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Budapest",
  hour: "2-digit",
  minute: "2-digit",
});

// --- state ---
// email: "" until a human asked for it; copied: briefly true after a copy.
const store = createStore({ email: "", copied: false, sent: false });

// --- helpers ---
function whenTurnstile() {
  return new Promise((resolve) => {
    const check = () => (window.turnstile ? resolve(window.turnstile) : setTimeout(check, 100));
    check();
  });
}

/** A fresh, single-use Turnstile token from the widget in `el` (a challenge shows only when needed). */
async function humanToken(el) {
  const ts = await whenTurnstile();
  return new Promise((resolve, reject) => {
    if (el.dataset.widget) ts.remove(el.dataset.widget);
    el.dataset.widget = ts.render(el, {
      sitekey: SITE_KEY,
      appearance: "interaction-only",
      callback: resolve,
      "error-callback": () => reject(new Error("Couldn't verify you're human. Please retry.")),
    });
  });
}

function emailLabel({ email, copied }) {
  if (!email) return "Show email";
  return copied ? "Copied" : email;
}

// --- render ---
function render(state) {
  const btn = $("showEmail");
  btn.textContent = emailLabel(state);
  btn.setAttribute("aria-label", state.email ? "Copy email address" : "Show email address");
  if (state.copied) btn.dataset.state = "copied";
  else delete btn.dataset.state;

  $("msg").hidden = state.sent;
  $("done").hidden = !state.sent;
}

function tick() {
  $("clock").textContent = TIME.format(new Date());
}

// --- handlers ---
function onTheme() {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
}

/** Privacy opens as a popup; the link still works as a page (new tab, no script). */
function onPrivacy(e) {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  $("privacy").showModal();
}

/** A click on the dimmed area around the popup closes it. */
function onBackdrop(e) {
  if (e.target === e.currentTarget) e.currentTarget.close();
}

async function onEmail() {
  const { email } = store.state;
  if (email) {
    await navigator.clipboard.writeText(email);
    store.set({ copied: true });
    setTimeout(() => store.set({ copied: false }), 1500);
    return;
  }
  try {
    const found = await withBusy($("showEmail"), "Checking you are human", async () => {
      const token = await humanToken($("tsEmail"));
      return api("email", { method: "POST", body: JSON.stringify({ token }) });
    });
    store.set({ email: found.email });
  } catch (e) {
    showError(e);
  }
  store.notify(); // withBusy restored the old label; draw from state again
}

async function onSubmit(e) {
  e.preventDefault();
  const form = e.currentTarget;
  $("banner").hidden = true;
  if (!form.checkValidity()) {
    showError(new Error("Please fill in your name, a valid email and a message."));
    return;
  }
  const data = Object.fromEntries(new FormData(form));
  try {
    await withBusy($("send"), "Sending", async () => {
      const token = await humanToken($("tsForm"));
      await api("contact", { method: "POST", body: JSON.stringify({ ...data, token }) });
    });
    form.reset();
    store.set({ sent: true });
  } catch (err) {
    showError(err);
  }
}

function bindHandlers() {
  $("theme").addEventListener("click", onTheme);
  $("showEmail").addEventListener("click", onEmail);
  $("msg").addEventListener("submit", onSubmit);
  $("privacyLink").addEventListener("click", onPrivacy);
  $("privacy").addEventListener("click", onBackdrop);
  window.addEventListener("unhandledrejection", (e) => showError(e.reason));
}

// --- start ---
function start() {
  store.subscribe(render);
  bindHandlers();
  tick();
  setInterval(tick, 15000);
  $("year").textContent = new Date().getFullYear();
  store.notify();
}

start();
