// A single post (approved mockup abdyas.redesign-post). The post body arrives as `children`:
// static HTML rendered by Astro from MDX.
import * as React from "react"

import Layout, { SearchBox } from "../components/Layout"
import ProgressAppBar from "../components/ProgressAppBar"
import Responses, { responseCount, usePostResponses } from "../components/Responses"
import { ChipRow, ClapIcon, ClockIcon, EyeIcon, ResponseIcon } from "../components/PostItem"
import { useClaps } from "../lib/claps.js"

import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Dialog from "@mui/material/Dialog"
import Tooltip from "@mui/material/Tooltip"
import Typography from "@mui/material/Typography"

import ShareIcon from "@mui/icons-material/ShareOutlined"
import UpIcon from "@mui/icons-material/KeyboardArrowUp"
import Fade from "@mui/material/Fade"
import useScrollTrigger from "@mui/material/useScrollTrigger"

const number = n => n.toLocaleString("en-US")

function MoreStories({ more }) {
  return (
    <section className="ms">
      <h3 className="ms-h">More stories</h3>
      {more.map(item => (
        <a key={item.slug} className="ms-i" href={item.slug}>
          <div>
            <div className="nw-m nw-r">
              <span>{item.dateShort}</span>
              <span className="nw-n" title="Reading time">
                <ClockIcon />
                {`${item.timeToRead} min`}
              </span>
            </div>
            <p className="ms-t">{item.title}</p>
          </div>
          <span className="nw-i">
            <img src={item.thumb} alt="" loading="lazy" decoding="async" />
          </span>
        </a>
      ))}
    </section>
  )
}

// Post header and end: clap, responses and share as icons of one size (owner: one set, not too small).
const ACTION_ICON = 22

// Claps from Lyket: the clap icon and its count; a tap adds a clap. Hidden without a Lyket key.
function ClapAction({ claps }) {
  if (!claps.enabled) return null
  return (
    <button type="button" className="pm-n" aria-label="Clap" onClick={claps.clap}>
      <ClapIcon size={ACTION_ICON} />
      {claps.count > 0 && number(claps.count)}
    </button>
  )
}

// Tap a post image (or the cover) to see it big: wide screenshots are unreadable at phone width.
// Works for every post: any image inside a figure in the post body.
function ImageZoom() {
  const [img, setImg] = React.useState(null)
  React.useEffect(() => {
    const onClick = e => {
      const el = e.target.closest(".post-body figure img, .zoom img")
      if (el) setImg({ src: el.currentSrc || el.src, alt: el.alt, width: el.naturalWidth })
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])
  if (!img) return null
  // At least screen-wide, up to 1200px (or its own size): pan sideways on a phone.
  const width = Math.max(document.documentElement.clientWidth, Math.min(img.width, 1200))
  return (
    <Dialog open fullScreen onClose={() => setImg(null)}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, px: 2, py: 1, borderBottom: 1, borderColor: "divider" }}>
        <Typography variant="body2" sx={{ color: "text.secondary", flex: 1, minWidth: 0 }} noWrap>
          {img.alt}
        </Typography>
        <Button size="small" variant="outlined" onClick={() => setImg(null)} color="primary" sx={{ borderRadius: "2rem", textTransform: "none", fontWeight: 400 }}>
          Close
        </Button>
      </Box>
      <Box sx={{ overflow: "auto", flex: 1, display: "flex", alignItems: "safe center" }}>
        <img src={img.src} alt={img.alt} style={{ width, maxWidth: "none", height: "auto", display: "block", margin: "auto" }} />
      </Box>
    </Dialog>
  )
}

// The OS share sheet where the browser has one (phones, macOS, Windows); else copy the link.
// Desktop only (frame.css): fixed just right of the post once the reader has scrolled down; a grey
// circle with its name centred under it (owner).
const FADE_MS = 500 // end rail and back to top fade in and out over 0.5 s (owner)

/** Shows once the reader is within `distance` px of the page's end; hides again only when the
    rail's own column (search, GitHub, topics) is back on screen going up (owner), so the two never
    show at once and the stories stay while reading back. */
function useEndRailShown(distance = 700) {
  const [shown, setShown] = React.useState(false)
  React.useEffect(() => {
    const check = () => {
      const page = document.documentElement
      const rail = document.querySelector(".c-right > :last-child") // its last box; the column itself is page-tall
      // fade out 300px before the rail's last box comes down past the top bar (56px), so the two never overlap
      const railOnScreen = rail ? rail.getBoundingClientRect().bottom > 56 - 300 : window.scrollY < 600
      if (railOnScreen) setShown(false)
      else if (window.scrollY + window.innerHeight >= page.scrollHeight - distance) setShown(true)
    }
    check()
    window.addEventListener("scroll", check, { passive: true })
    window.addEventListener("resize", check)
    return () => {
      window.removeEventListener("scroll", check)
      window.removeEventListener("resize", check)
    }
  }, [distance])
  return shown
}

// Desktop only (frame.css .er): near the end of a post, Search and More stories fade in where the
// rail's search was, fixed in the right column (owner); they fade out once the rail is back.
function EndRail({ more }) {
  const shown = useEndRailShown()
  return (
    <Fade in={shown} timeout={FADE_MS}>
      <aside className="er" aria-label="Search and more stories">
        <SearchBox />
        <MoreStories more={more} />
      </aside>
    </Fade>
  )
}

// the header's response icon glides down to the responses (owner) instead of jumping there
function scrollToResponses(event) {
  const target = document.getElementById("responses")
  if (!target) return // the plain link still works
  event.preventDefault()
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  target.scrollIntoView({ behavior: still ? "auto" : "smooth" })
  history.replaceState(null, "", "#responses")
}

function BackToTop() {
  const shown = useScrollTrigger({ disableHysteresis: true, threshold: 800 })
  const toTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  return (
    <Fade in={shown} timeout={FADE_MS}>
      <button type="button" className="tt" onClick={toTop}>
        <span className="tt-c">
          <UpIcon />
        </span>
        Back to top
      </button>
    </Fade>
  )
}

function ShareButton({ title }) {
  const [copied, setCopied] = React.useState(false)
  const share = () => {
    if (navigator.share) {
      navigator.share({ title, url: window.location.href }).catch(() => {}) // closed without sharing
      return
    }
    setCopied(true)
    navigator.clipboard.writeText(window.location.href)
    setTimeout(() => setCopied(false), 700)
  }
  return (
    <Tooltip
      PopperProps={{ disablePortal: true }}
      open={copied}
      disableFocusListener
      disableHoverListener
      disableTouchListener
      arrow
      title="Copied link"
    >
      <button type="button" className="pm-n" aria-label="Share" onClick={share}>
        <ShareIcon sx={{ fontSize: ACTION_ICON }} />
      </button>
    </Tooltip>
  )
}

export default function PostPage({ site, post, tags, more, children }) {
  const [percent, setPercent] = React.useState(0)
  const responses = usePostResponses(post.slug) // null until loaded, or when the API is down
  const claps = useClaps(post.lyketId)
  const count = responses ? responseCount(responses.responses) : 0

  React.useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const top = el.scrollTop || document.body.scrollTop
      const height = el.scrollHeight || document.body.scrollHeight
      setPercent((top / (height - el.clientHeight)) * 100)
    }
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <Layout site={site} topics={tags} ownTopics>
      <ProgressAppBar text={post.title} percent={percent} />
      <BackToTop />
      <EndRail more={more} />
      {tags.length > 0 && <ChipRow tags={tags} />}
      <article itemScope itemType="http://schema.org/Article" data-pagefind-body>
        <header>
          <div className="pm" data-pagefind-ignore>
            <div className="pm-a">
              <span className="rs-av">AY</span>
              <div className="pm-d">
                <span>{post.dateLong}</span>
                <span className="nw-n" title="Reading time">
                  <ClockIcon />
                  {`${post.timeToRead} min`}
                </span>
                {responses?.reads > 0 && (
                  <span className="nw-n" title="Reads">
                    <EyeIcon />
                    {number(responses.reads)}
                  </span>
                )}
              </div>
            </div>
            <div className="pm-b">
              <ClapAction claps={claps} />
              {responses && (
                <a className="pm-n" href="#responses" aria-label="Responses" onClick={scrollToResponses}>
                  <ResponseIcon size={ACTION_ICON} />
                  {count > 0 && number(count)}
                </a>
              )}
              <ShareButton title={post.title} />
            </div>
          </div>
          <div className="pg-head">
            <h1 className="pg-title">{post.title}</h1>
            <h2 className="pg-sub">{post.description}</h2>
          </div>
          <div className="zoom">
            <img src={post.image} width={post.imageWidth} height={post.imageHeight} alt="" className="cover" />
          </div>
        </header>
        <div className="post-body">{children}</div>
        {/* End of the post: claps, share, responses and three more stories (on desktop the stories
            show in the end rail instead, so they are never on screen twice) */}
        <div data-pagefind-ignore>
          <div className="pe">
            <ClapAction claps={claps} />
            <ShareButton title={post.title} />
            <span className="pe-t">Clap if you liked it</span>
          </div>
          {responses && <Responses slug={post.slug} responses={responses.responses} />}
          <div className="pe-more">
            <MoreStories more={more} />
          </div>
        </div>
        <ImageZoom />
      </article>
    </Layout>
  )
}
