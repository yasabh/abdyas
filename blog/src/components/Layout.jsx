// Page frame shared by every page: theme, side panels, header, footer, bottom nav.
import * as React from "react"

import useDarkMode from "./useDarkMode"
import BottomNav from "./BottomNav"
import PanelLeft from "./PanelLeft"
import PanelRight from "./PanelRight"

import Avatar from "@mui/material/Avatar"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Container from "@mui/material/Container"
import CssBaseline from "@mui/material/CssBaseline"
import Divider from "@mui/material/Divider"
import IconButton from "@mui/material/IconButton"
import MuiLink from "@mui/material/Link"
import Tooltip from "@mui/material/Tooltip"
import Typography from "@mui/material/Typography"
import { createTheme, responsiveFontSizes, ThemeProvider } from "@mui/material/styles"

import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined"
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined"
import MoreHorizIcon from "@mui/icons-material/MoreHoriz"

const AUTHOR = "Abdyas"

function ThemeIconButton({ darkModeHook }) {
  return (
    <Tooltip title="Switch theme" placement="right" arrow>
      <IconButton onClick={darkModeHook.toggle}>
        {darkModeHook.value === "dark" ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
      </IconButton>
    </Tooltip>
  )
}

function makeTheme(mode) {
  return responsiveFontSizes(
    createTheme({
      palette: {
        mode,
        ...(mode === "light"
          ? {
              primary: { main: "#6200EE", light: "#6200EE10" },
              text: { primary: "#1d1d1f", postBody: "#1d1d1f", disabled: "rgba(0, 0, 0, 0.48)" },
              background: { alt: "#fafafa", appBar: "rgba(255,255,255,0.84)" },
            }
          : {
              primary: { main: "#E9DAAC", light: "#E9DAAC20" },
              text: { primary: "#f5f5f7", postBody: "#C1C1C6", secondary: "#A1A1A6", disabled: "#86868b" },
              background: {
                default: "rgb(18,18,18)",
                alt: "rgb(22,22,22)",
                paper: "rgb(24,24,24)",
                appBar: "rgba(18,18,18,0.84)",
              },
            }),
      },
    })
  )
}

export default function Layout({ isRootPath = false, title, site, extraDrawerContent, extraFooterContent, children }) {
  const darkModeHook = useDarkMode()
  const mode = darkModeHook.value === false ? "light" : "dark"
  const theme = React.useMemo(() => makeTheme(mode), [mode])

  React.useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme.palette.background.default)
  }, [theme])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "block" }}>
        <Box sx={{ display: "block", margin: "auto", maxWidth: "1504px" }}>
          <Box sx={{ display: "flex" }} data-is-root-path={isRootPath}>
            <PanelLeft
              author={AUTHOR}
              isRootPath={isRootPath}
              ThemeButton={<ThemeIconButton darkModeHook={darkModeHook} />}
            />
            <Box sx={{ display: "block", minWidth: 0, flex: "1 1 auto" }}>
              <Container
                disableGutters
                maxWidth="string"
                sx={{
                  maxWidth: "692px",
                  py: "2rem",
                  "@media (max-width: 600px)": { py: "1rem", px: "1.5rem" },
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Box sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                    {isRootPath && (
                      <Avatar
                        alt={AUTHOR}
                        sx={{
                          width: 48,
                          height: 48,
                          backgroundColor: "divider",
                          "@media (min-width: 1080px)": { display: "none" },
                          "@media (max-width: 600px)": { width: 40, height: 40 },
                        }}
                      >
                        AY
                      </Avatar>
                    )}
                    <Typography
                      variant="h4"
                      sx={{
                        lineHeight: "52px",
                        fontWeight: "700",
                        "& > a": { color: "text.primary", textDecoration: "none" },
                        "@media (max-width: 600px)": { fontSize: "22px" },
                      }}
                    >
                      <a href="/">{title}</a>
                    </Typography>
                  </Box>
                  {title && (
                    <IconButton sx={{ height: "fit-content" }}>
                      <MoreHorizIcon alt="More" />
                    </IconButton>
                  )}
                </Box>
              </Container>
              <main style={{ minHeight: "calc((100vh - 360px) - 116px)" }}>{children}</main>
              <footer>
                <Container disableGutters sx={{ backgroundColor: "background.alt", py: "4rem", mt: "4rem", pb: "8rem" }}>
                  <Container
                    disableGutters
                    maxWidth="string"
                    sx={{ maxWidth: "692px", "@media (max-width: 600px)": { px: "1.5rem" } }}
                  >
                    <Box>
                      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                        <Typography
                          variant="h6"
                          sx={{ color: "text.primary", letterSpacing: 0, fontWeight: "500", lineHeight: "20px" }}
                        >
                          Get more stories
                        </Typography>
                        <Button
                          variant="outlined"
                          color="primary"
                          size="small"
                          sx={{ borderRadius: "2rem", textTransform: "none", fontWeight: 400 }}
                        >
                          Get Newsletter
                        </Button>
                      </Box>
                      <Typography variant="body2" sx={{ maxWidth: "330px", color: "text.disabled" }}>
                        Hey, enjoying the content? Subscribe to my newsletter for new posts and updates. P.S. No spam,
                        unsubscribe anytime.
                      </Typography>
                    </Box>
                    {extraFooterContent}
                    <Divider sx={{ my: "2rem" }} />
                    <Box sx={{ display: "flex", justifyContent: "space-between", color: "text.disabled" }}>
                      <MuiLink
                        underline="none"
                        sx={{ color: "text.disabled" }}
                        href="https://github.com/BrianRuizy/gatsby-medium-blog"
                        target="_blank"
                      >
                        <Typography variant="body2" sx={{ display: "flex", alignItems: "center" }}>
                          Powered by Gatsby Medium Blog
                        </Typography>
                      </MuiLink>
                      <Typography variant="body2">
                        ©{new Date().getFullYear()}
                        <Box component="span" sx={{ display: "inline", "@media (max-width: 600px)": { display: "none" } }}>
                          {" Abdyas"}
                        </Box>
                      </Typography>
                    </Box>
                  </Container>
                </Container>
              </footer>
            </Box>
            <PanelRight site={site} extraDrawerContent={extraDrawerContent} />
          </Box>
        </Box>
        <BottomNav isRootPath={isRootPath} darkModeHook={darkModeHook} site={site} />
      </Box>
    </ThemeProvider>
  )
}
