// A single post. The post body arrives as `children`: static HTML rendered by Astro from MDX.
import * as React from "react"

import Layout from "../components/Layout"
import ProgressAppBar from "../components/ProgressAppBar"
import Responses, { responseCount, usePostResponses } from "../components/Responses"
import { ClampTypography, panelHeading } from "../components/PinnedPosts"

import Avatar from "@mui/material/Avatar"
import Box from "@mui/material/Box"
import Chip from "@mui/material/Chip"
import Button from "@mui/material/Button"
import Container from "@mui/material/Container"
import Dialog from "@mui/material/Dialog"
import IconButton from "@mui/material/IconButton"
import Stack from "@mui/material/Stack"
import Tooltip from "@mui/material/Tooltip"
import Typography from "@mui/material/Typography"

import ShareIcon from "@mui/icons-material/Share"

const LYKET_KEY = import.meta.env.PUBLIC_LYKET_API_KEY

function PostTags({ tags }) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Typography variant="h3" sx={panelHeading}>
        Topics
      </Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {tags.map(tag => (
          <Chip key={tag.name} component="a" href={tag.path} label={tag.name} clickable />
        ))}
      </Box>
    </Box>
  )
}

function MoreStories({ more }) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Typography variant="h3" sx={panelHeading}>
        More stories
      </Typography>
      <Stack spacing={2}>
        {more.map(item => {
          return (
            <Box
              key={item.slug}
              component="a"
              href={item.slug}
              sx={{
                textDecoration: "none",
                color: "unset",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "1rem",
                justifyContent: "space-between",
              }}
            >
              <Box>
                <Typography variant="body2" sx={{ color: "text.secondary" }} gutterBottom>
                  {`${item.dateShort} • ${item.timeToRead}`} min read
                </Typography>
                <Typography
                  variant="body1"
                  style={ClampTypography}
                  sx={{
                    color: "text.primary",
                    fontWeight: "700",
                    lineHeight: "20px",
                    letterSpacing: "0",
                    transition: "color 0.2s ease-in-out",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  {" "}
                  {item.title}
                </Typography>
              </Box>
              <Box sx={{ width: "100%", maxWidth: "55px" }}>
                <img
                  src={item.thumb}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="thumb"
                  style={{ borderRadius: "4px", aspectRatio: 1, objectFit: "cover" }}
                />
              </Box>
            </Box>
          )
        })}
      </Stack>
    </Box>
  )
}

// Lyket talks to its API from the browser only, so load it after hydration.
function Claps({ id }) {
  const [lyket, setLyket] = React.useState(null)
  React.useEffect(() => {
    if (LYKET_KEY) import("@lyket/react").then(setLyket)
  }, [])
  if (!lyket) return null
  const { Provider, ClapButton } = lyket
  return (
    <Provider apiKey={LYKET_KEY} theme={{ colors: { primary: "inherit", text: "inherit", highlight: "#3b5bdb20" } }}>
      <ClapButton id={id} hideCounterIfLessThan={1} />
    </Provider>
  )
}

// Tap a post image to see it big: wide screenshots are unreadable at phone width.
// Works for every post: any image inside a figure in the post body.
function ImageZoom() {
  const [img, setImg] = React.useState(null)
  React.useEffect(() => {
    const onClick = e => {
      const el = e.target.closest(".post-body figure img")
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
      <IconButton onClick={share}>
        <ShareIcon />
      </IconButton>
    </Tooltip>
  )
}

// End of the post: share, claps and responses on every size; More stories only on phones and
// tablets, where the right panel (which shows it on desktop) is hidden.
function PostEnd({ title, lyketId, more, children }) {
  return (
    <Box
      data-pagefind-ignore
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
        mt: 4,
        pt: 3,
        borderTop: 1,
        borderColor: "divider",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "text.secondary", fontSize: "15px", "* > svg": { color: "action.active", fill: "currentColor" }, "* > button": { verticalAlign: "top" } }}>
        <ShareButton title={title} />
        <Claps id={lyketId} />
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          Clap if you liked it
        </Typography>
      </Box>
      {children}
      <Box sx={{ display: "none", "@media (max-width: 1080px)": { display: "block" } }}>
        <MoreStories more={more} />
      </Box>
    </Box>
  )
}

export default function PostPage({ site, post, tags, more, children }) {
  const [percent, setPercent] = React.useState(0)
  const responses = usePostResponses(post.slug) // null until loaded, or when the API is down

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
    <Layout
      title={""}
      site={site}
      extraDrawerContent={
        <>
          <PostTags tags={tags} />
          <MoreStories more={more} />
        </>
      }
    >
      <ProgressAppBar text={post.title} percent={percent} />
      <article itemScope itemType="http://schema.org/Article" data-pagefind-body>
        <Container maxWidth="string" disableGutters sx={{ maxWidth: "692px", "@media (max-width: 600px)": { px: "1.5rem" } }}>
          <header>
            <Box
              sx={{ display: "flex", alignItems: "center", gap: ".5rem", flexWrap: "wrap", justifyContent: "space-between" }}
              data-pagefind-ignore
            >
              <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                <Avatar
                  alt={post.author}
                  sx={{
                    width: 48,
                    height: 48,
                    backgroundColor: "divider",
                    "@media (max-width: 900px)": { width: 40, height: 40 },
                  }}
                >
                  AY
                </Avatar>
                <Stack>
                  <Typography variant="body1">{post.author}</Typography>
                  <Typography color="text.secondary" variant="body2">
                    {post.dateLong}
                    <Box component="span" sx={{ display: "inline", "@media (max-width: 600px)": { display: "none" } }}>
                      &nbsp;&bull;&nbsp;{post.timeToRead + " min read"}
                      {responses && <>&nbsp;&bull;&nbsp;{responses.reads.toLocaleString("en-US")} {responses.reads === 1 ? "read" : "reads"}</>}
                    </Box>
                  </Typography>
                </Stack>
              </Box>
              <Stack direction="row" spacing={0.5} alignItems="center">
                {responses && (
                  <Button href="#responses" size="small" variant="outlined" color="inherit" sx={{ mr: 0.5, borderRadius: "2rem", borderColor: "divider", textTransform: "none", whiteSpace: "nowrap" }}>
                    Responses ({responseCount(responses.responses)})
                  </Button>
                )}
                <ShareButton title={post.title} />
                <Box
                  sx={{
                    fontSize: "15px",
                    color: "text.secondary",
                    "* > svg": { color: "action.active", fill: "currentColor" },
                    "* > button": {
                      width: "40px !important",
                      height: "40px !important",
                      verticalAlign: "top", // inline-block on the baseline added 6px below: clap sat higher than share
                      backgroundColor: "none",
                      transition: "background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms",
                      "&:hover": { backgroundColor: "action.hover", opacity: "initial" },
                      "&:focus": {
                        backgroundColor: "action.selected",
                        transition: "background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms",
                      },
                    },
                  }}
                >
                  <Claps id={post.lyketId} />
                </Box>
              </Stack>
            </Box>
            <Box py={2.5}>
              <Box>
                <Typography
                  variant="h1"
                  gutterBottom
                  sx={{
                    fontWeight: "900",
                    letterSpacing: "-0.016em",
                    lineHeight: "40px",
                    fontSize: "32px !important",
                    "@media (max-width: 900px)": { lineHeight: "36px" },
                    "@media (max-width: 600px)": { fontSize: "32px !important" },
                  }}
                >
                  {post.title}
                </Typography>
                <Typography
                  variant="h2"
                  gutterBottom
                  sx={{
                    fontSize: "22px !important",
                    letterSpacing: "0",
                    lineHeight: "28px",
                    fontWeight: "400",
                    color: "text.disabled",
                    "@media (max-width: 600px)": { fontSize: "22px !important" },
                  }}
                >
                  {post.description}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ maxHeight: "40rem", pb: "2rem", "& > img": { maxHeight: "40rem", objectFit: "cover" } }}>
              <img src={post.image} width={post.imageWidth} height={post.imageHeight} alt="" className="cover" />
            </Box>
          </header>
          <div className="post-body">{children}</div>
          <PostEnd title={post.title} lyketId={post.lyketId} more={more}>
            {responses && <Responses slug={post.slug} responses={responses.responses} />}
          </PostEnd>
        </Container>
        <ImageZoom />
      </article>
    </Layout>
  )
}
