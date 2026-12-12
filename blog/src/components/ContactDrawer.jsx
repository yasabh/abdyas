// Contact form in a bottom drawer. It posts to the home page's API (abdyas.dev/api/contact),
// the same one the home page's form uses, behind the same Cloudflare Turnstile check.
import * as React from "react"

import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Container from "@mui/material/Container"
import Drawer from "@mui/material/Drawer"
import Link from "@mui/material/Link"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"

const API = "https://abdyas.dev/api/contact"
const SITE_KEY = "0x4AAAAAAGjOcdg413agu-nW" // public Turnstile site key, same as the home page
const TURNSTILE_JS = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
const UNVERIFIED = "Couldn't verify you're human. Please retry."

let turnstilePromise
function loadTurnstile() {
  turnstilePromise ??= new Promise((resolve, reject) => {
    const s = document.createElement("script")
    s.src = TURNSTILE_JS
    s.async = true
    s.onload = () => {
      const check = () => (window.turnstile ? resolve(window.turnstile) : setTimeout(check, 100))
      check()
    }
    s.onerror = () => {
      turnstilePromise = null
      reject(new Error("Verification is unavailable right now. Please try again later."))
    }
    document.head.append(s)
  })
  return turnstilePromise
}

/** A fresh, single-use Turnstile token from a widget in `el` (a challenge shows only when needed). */
async function humanToken(el) {
  const ts = await loadTurnstile()
  return new Promise((resolve, reject) => {
    if (el.dataset.widget) ts.remove(el.dataset.widget)
    el.dataset.widget = ts.render(el, {
      sitekey: SITE_KEY,
      appearance: "interaction-only",
      callback: resolve,
      "error-callback": () => reject(new Error(UNVERIFIED)),
    })
  })
}

export default function ContactDrawer(props) {
  const [status, setStatus] = React.useState("idle") // idle | sending | sent
  const [error, setError] = React.useState("")
  const widget = React.useRef(null)

  const onSubmit = async e => {
    e.preventDefault()
    const form = e.currentTarget
    setError("")
    if (!form.checkValidity()) {
      setError("Please fill in your name, a valid email and a message.")
      return
    }
    const data = Object.fromEntries(new FormData(form))
    setStatus("sending")
    try {
      const token = await humanToken(widget.current)
      const res = await fetch(API, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, token }),
      })
      const out = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(out.error || "Something went wrong. Please try again later.")
      form.reset()
      setStatus("sent")
    } catch (err) {
      setError(err.message)
      setStatus("idle")
    }
  }

  return (
    <Drawer anchor={"bottom"} open={props.open} onClose={props.onClose} PaperProps={{ elevation: 0 }} sx={{ backdropFilter: "blur(4px)" }}>
      <Container maxWidth="sm">
        <Box sx={{ my: "1.25rem", gap: "1rem", display: "flex", flexDirection: "column" }}>
          {/* once sent, only the thank-you shows */}
          <Box sx={{ mb: "0.5rem", display: status === "sent" ? "none" : "block" }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
              Reach out anytime! 👋
            </Typography>
            <Typography variant="body1" sx={{ color: "text.secondary", maxWidth: "360px", lineHeight: "1.43" }}>
              Have any questions, feedback or want to say hi? Fill the form, or{" "}
              <Link href="https://abdyas.dev" color={"inherit"}>
                email me
              </Link>{" "}
              whenever convenient.
            </Typography>
          </Box>
          {status === "sent" ? (
            <Typography role="status" sx={{ py: "2rem", textAlign: "center", fontWeight: 500 }}>
              Sent. Thank you!
            </Typography>
          ) : (
            <form noValidate onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <TextField id="outlined-name" label="Name" variant="outlined" name="name" type={"text"} required inputProps={{ maxLength: 100 }} />
              <TextField id="outlined-email" label="Email" variant="outlined" name="email" type={"email"} required inputProps={{ maxLength: 200 }} />
              <TextField
                id="outlined-message"
                label="Message"
                variant="outlined"
                placeholder="Something nice 😅"
                name="message"
                type={"text"}
                required
                multiline
                rows={3}
                inputProps={{ maxLength: 4000 }}
              />
              <div ref={widget} />
              {error && (
                <Typography role="alert" variant="body2" sx={{ color: "error.main" }}>
                  {error}
                </Typography>
              )}
              <Button
                variant="contained"
                color="primary"
                size="large"
                fullWidth
                disableElevation
                type="submit"
                disabled={status === "sending"}
                sx={{ backgroundColor: "text.primary", color: "background.alt", textTransform: "none", fontWeight: 400 }}
              >
                {status === "sending" ? "Sending" : "Send"}
              </Button>
            </form>
          )}
        </Box>
      </Container>
    </Drawer>
  )
}
