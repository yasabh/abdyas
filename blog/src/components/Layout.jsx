// Page frame shared by every page: theme, side panels, header, footer, bottom nav.
import * as React from "react"

import useDarkMode from "./useDarkMode"
import BottomNav from "./BottomNav"
import ContactDrawer from "./ContactDrawer"
import PanelRight from "./PanelRight"

import Avatar from "@mui/material/Avatar"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Container from "@mui/material/Container"
import CssBaseline from "@mui/material/CssBaseline"
import Divider from "@mui/material/Divider"
import IconButton from "@mui/material/IconButton"
import MuiLink from "@mui/material/Link"
import Typography from "@mui/material/Typography"
import { createTheme, responsiveFontSizes, ThemeProvider } from "@mui/material/styles"


const AUTHOR = "Abdyas"

// Icon buttons in the top bar, drawn like gatekeeper's: 36px, no border, 17px line icons.
const ICON = { viewBox: "0 0 24 24", width: 17, height: 17, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true }
const iconButton = { width: 36, height: 36, borderRadius: "10px", color: "text.secondary", "&:hover": { color: "primary.main", backgroundColor: "transparent" } }
const headerButton = { color: "text.secondary", textTransform: "none", fontWeight: 400, minWidth: 0 }

// Site mark and name, the same as the home page header (logo.svg, wordmark in DejaVu Sans Mono Bold).
const BLOG_WORDMARK_D = "M850 -557Q850 -719 796.0 -811.0Q742 -903 647 -903Q552 -903 497.0 -811.0Q442 -719 442 -557Q442 -395 497.0 -303.0Q552 -211 647 -211Q742 -211 796.0 -303.0Q850 -395 850 -557ZM442 -961Q496 -1054 567.5 -1100.5Q639 -1147 729 -1147Q928 -1147 1035.5 -995.0Q1143 -843 1143 -559Q1143 -279 1037.0 -125.0Q931 29 739 29Q638 29 563.0 -20.0Q488 -69 442 -166V0H150V-1556H442Z M1579 -467V-1331H1282V-1556H1872V-467Q1872 -335 1913.0 -280.0Q1954 -225 2052 -225H2286V0H1970Q1761 0 1670.0 -108.0Q1579 -216 1579 -467Z M3000 -909Q2895 -909 2835.0 -816.5Q2775 -724 2775 -559Q2775 -394 2835.0 -301.5Q2895 -209 3000 -209Q3106 -209 3166.0 -301.5Q3226 -394 3226 -559Q3226 -724 3166.0 -816.5Q3106 -909 3000 -909ZM2482 -559Q2482 -830 2622.5 -988.5Q2763 -1147 3000 -1147Q3238 -1147 3378.5 -988.5Q3519 -830 3519 -559Q3519 -288 3378.5 -129.5Q3238 29 3000 29Q2763 29 2622.5 -129.5Q2482 -288 2482 -559Z M4379 -578Q4379 -728 4322.0 -818.5Q4265 -909 4172 -909Q4080 -909 4023.5 -819.0Q3967 -729 3967 -578Q3967 -426 4023.5 -336.0Q4080 -246 4172 -246Q4265 -246 4322.0 -336.5Q4379 -427 4379 -578ZM4672 -84Q4672 185 4550.5 304.5Q4429 424 4156 424Q4064 424 3974.0 410.5Q3884 397 3791 369V100Q3874 146 3960.0 168.0Q4046 190 4137 190Q4261 190 4320.0 131.5Q4379 73 4379 -51V-172Q4336 -92 4265.0 -53.0Q4194 -14 4092 -14Q3900 -14 3787.0 -164.0Q3674 -314 3674 -571Q3674 -837 3787.0 -993.0Q3900 -1149 4090 -1149Q4186 -1149 4261.0 -1104.0Q4336 -1059 4379 -977V-1120H4672Z M5217 -367H5550V0H5217Z M6660 -526Q6496 -526 6431.0 -484.0Q6366 -442 6366 -340Q6366 -264 6411.0 -219.0Q6456 -174 6533 -174Q6649 -174 6713.0 -261.5Q6777 -349 6777 -506V-526ZM7068 -639V0H6777V-125Q6724 -51 6641.0 -11.0Q6558 29 6458 29Q6267 29 6160.5 -72.0Q6054 -173 6054 -354Q6054 -550 6181.0 -643.5Q6308 -737 6574 -737H6777V-786Q6777 -857 6725.5 -893.5Q6674 -930 6574 -930Q6469 -930 6370.5 -903.5Q6272 -877 6165 -819V-1069Q6262 -1109 6362.0 -1128.0Q6462 -1147 6574 -1147Q6847 -1147 6957.5 -1036.0Q7068 -925 7068 -639Z M8002 -557Q8002 -719 7948.0 -811.0Q7894 -903 7799 -903Q7704 -903 7649.0 -811.0Q7594 -719 7594 -557Q7594 -395 7649.0 -303.0Q7704 -211 7799 -211Q7894 -211 7948.0 -303.0Q8002 -395 8002 -557ZM7594 -961Q7648 -1054 7719.5 -1100.5Q7791 -1147 7881 -1147Q8080 -1147 8187.5 -995.0Q8295 -843 8295 -559Q8295 -279 8189.0 -125.0Q8083 29 7891 29Q7790 29 7715.0 -20.0Q7640 -69 7594 -166V0H7302V-1556H7594Z M9135 -961V-1556H9427V0H9135V-166Q9088 -69 9013.5 -20.0Q8939 29 8838 29Q8646 29 8540.0 -125.0Q8434 -279 8434 -559Q8434 -843 8541.5 -995.0Q8649 -1147 8848 -1147Q8938 -1147 9009.5 -1100.5Q9081 -1054 9135 -961ZM8727 -557Q8727 -395 8781.0 -303.0Q8835 -211 8930 -211Q9025 -211 9080.0 -303.0Q9135 -395 9135 -557Q9135 -719 9080.0 -811.0Q9025 -903 8930 -903Q8835 -903 8781.0 -811.0Q8727 -719 8727 -557Z M10247 121Q10188 279 10105.5 351.5Q10023 424 9905 424H9663V201H9782Q9872 201 9914.0 170.5Q9956 140 9999 29L10021 -31L9595 -1120H9903L10159 -393L10404 -1120H10712Z M11428 -526Q11264 -526 11199.0 -484.0Q11134 -442 11134 -340Q11134 -264 11179.0 -219.0Q11224 -174 11301 -174Q11417 -174 11481.0 -261.5Q11545 -349 11545 -506V-526ZM11836 -639V0H11545V-125Q11492 -51 11409.0 -11.0Q11326 29 11226 29Q11035 29 10928.5 -72.0Q10822 -173 10822 -354Q10822 -550 10949.0 -643.5Q11076 -737 11342 -737H11545V-786Q11545 -857 11493.5 -893.5Q11442 -930 11342 -930Q11237 -930 11138.5 -903.5Q11040 -877 10933 -819V-1069Q11030 -1109 11130.0 -1128.0Q11230 -1147 11342 -1147Q11615 -1147 11725.5 -1036.0Q11836 -925 11836 -639Z M12911 -1085V-829Q12830 -881 12742.5 -907.5Q12655 -934 12567 -934Q12469 -934 12419.0 -905.5Q12369 -877 12369 -821Q12369 -741 12583 -691L12594 -688L12678 -668Q12838 -630 12912.5 -545.5Q12987 -461 12987 -317Q12987 -144 12873.5 -57.5Q12760 29 12532 29Q12431 29 12325.0 11.5Q12219 -6 12110 -41V-297Q12207 -242 12307.5 -213.0Q12408 -184 12502 -184Q12605 -184 12658.0 -214.0Q12711 -244 12711 -301Q12711 -357 12673.5 -387.0Q12636 -417 12495 -451L12414 -469Q12246 -507 12169.0 -588.0Q12092 -669 12092 -805Q12092 -967 12209.0 -1057.0Q12326 -1147 12538 -1147Q12633 -1147 12727.5 -1131.5Q12822 -1116 12911 -1085Z M13561 -367H13894V0H13561Z M15095 -961V-1556H15387V0H15095V-166Q15048 -69 14973.5 -20.0Q14899 29 14798 29Q14606 29 14500.0 -125.0Q14394 -279 14394 -559Q14394 -843 14501.5 -995.0Q14609 -1147 14808 -1147Q14898 -1147 14969.5 -1100.5Q15041 -1054 15095 -961ZM14687 -557Q14687 -395 14741.0 -303.0Q14795 -211 14890 -211Q14985 -211 15040.0 -303.0Q15095 -395 15095 -557Q15095 -719 15040.0 -811.0Q14985 -903 14890 -903Q14795 -903 14741.0 -811.0Q14687 -719 14687 -557Z M16598 -55Q16496 -13 16390.0 8.0Q16284 29 16166 29Q15885 29 15736.5 -121.5Q15588 -272 15588 -555Q15588 -829 15731.0 -988.0Q15874 -1147 16121 -1147Q16370 -1147 16507.5 -999.5Q16645 -852 16645 -584V-465H15886Q15887 -333 15964.0 -268.0Q16041 -203 16194 -203Q16295 -203 16393.0 -232.0Q16491 -261 16598 -324ZM16350 -685Q16348 -801 16290.5 -860.5Q16233 -920 16121 -920Q16020 -920 15960.0 -858.5Q15900 -797 15889 -684Z M17841 -1120 17485 0H17124L16768 -1120H17065L17304 -246L17544 -1120Z"

function Logo() {
  return (
    <Box component="a" href="/" aria-label="blog.abdyas.dev" sx={{ display: "inline-flex", alignItems: "center", gap: "10px", color: "text.primary", mr: "auto" }}>
      <svg viewBox="-313 -2125 2711 2711" width="26" height="26" aria-hidden="true">
        {/* blinking cursor, same as logo.svg on the home page */}
        <style>{".ab-cur{animation:ab-blink 1.06s steps(1) infinite}@keyframes ab-blink{50%{opacity:0}}@media (prefers-reduced-motion:reduce){.ab-cur{animation:none}}"}</style>
        <g transform="translate(-201.2 117.9) scale(1.3874)">
          <path d="M260 -1080 L900 -640 L260 -200" fill="none" stroke="#6b8cff" strokeWidth="230" strokeLinecap="round" strokeLinejoin="round" />
          <rect className="ab-cur" x="1188" y="-1195" width="460" height="1110" fill="#45454a" />
        </g>
      </svg>
      <svg viewBox="130 -1576 17731 2020" height="18" aria-hidden="true" style={{ display: "block" }}>
        <path fill="currentColor" d={BLOG_WORDMARK_D} />
      </svg>
    </Box>
  )
}

function makeTheme(mode) {
  return responsiveFontSizes(
    createTheme({
      palette: {
        mode,
        ...(mode === "light"
          ? {
              primary: { main: "#3b5bdb", light: "#3b5bdb14" },
              action: { selected: "#e6ebf5", hover: "rgba(28,28,26,0.04)" },
              text: { primary: "#1c1c1a", postBody: "#2b2b28", secondary: "#5f5e5a", disabled: "#8a8984" },
              background: { default: "#f5f7fb", alt: "#eaeef6", paper: "#ffffff", appBar: "rgba(245,247,251,0.85)" },
              divider: "#dde3ee",
            }
          : {
              primary: { main: "#E9DAAC", light: "#E9DAAC20" },
              text: { primary: "#f5f5f7", postBody: "#C1C1C6", secondary: "#A1A1A6", disabled: "#86868b" },
              background: {
                default: "#0d0f0b",
                alt: "#14170f",
                paper: "#14170f",
                appBar: "rgba(13,15,11,0.84)",
              },
              divider: "#2a2e23",
            }),
      },
    })
  )
}

export default function Layout({ isRootPath = false, title, site, extraDrawerContent, extraFooterContent, children }) {
  const darkModeHook = useDarkMode()
  const mode = darkModeHook.value === false ? "light" : "dark"
  const theme = React.useMemo(() => makeTheme(mode), [mode])
  const [contactOpen, setContactOpen] = React.useState(false)

  React.useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme.palette.background.default)
  }, [theme])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "block" }}>
        <Box
          component="header"
          sx={{
            position: "sticky",
            top: 0,
            zIndex: 10,
            backgroundColor: "background.appBar",
            backdropFilter: "blur(8px)",
            borderBottom: "1px solid",
            borderColor: "divider",
            "@media (max-width: 1080px)": { display: "none" },
          }}
        >
          <Box sx={{ maxWidth: "1134px", mx: "auto", px: "1.5rem", height: "56px", display: "flex", alignItems: "center", gap: 1 }}>
            <Logo />
            <Box sx={{ display: "flex", gap: "2px", alignItems: "center" }}>
              <Button size="small" href="/" sx={{ ...headerButton, ...(isRootPath ? { color: "text.primary" } : {}) }}>
                Stories
              </Button>
              <Button size="small" href="/tags" sx={headerButton}>
                Topics
              </Button>
              <Button size="small" onClick={() => setContactOpen(true)} sx={{ ...headerButton, mr: 0.5 }}>
                Contact
              </Button>
              <IconButton onClick={darkModeHook.toggle} title="Change theme" aria-label="Change theme" sx={iconButton}>
                {mode === "dark" ? (
                  <svg {...ICON}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
                ) : (
                  <svg {...ICON}><path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z" /></svg>
                )}
              </IconButton>
            </Box>
            <ContactDrawer open={contactOpen} onClose={() => setContactOpen(false)} />
          </Box>
        </Box>
        <Box sx={{ display: "block", margin: "auto", maxWidth: "1134px" }}>
          <Box sx={{ display: "flex" }} data-is-root-path={isRootPath}>
            <Box sx={{ display: "flex", flexDirection: "column", minHeight: "calc(100vh - 57px)", minWidth: 0, flex: "1 1 auto", "@media (max-width: 1080px)": { minHeight: "100vh" } }}>
              <Container
                disableGutters
                maxWidth="string"
                sx={{
                  maxWidth: "692px",
                  py: "1.25rem",
                  // the home page name is already in the top bar on desktop
                  ...(isRootPath ? { "@media (min-width: 1081px)": { display: "none" } } : {}),
                  "@media (max-width: 600px)": { py: "0.75rem", px: "1.5rem" },
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Box sx={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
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
                        lineHeight: "40px",
                        fontWeight: "700",
                        "& > a": { color: "text.primary", textDecoration: "none" },
                        "@media (max-width: 600px)": { fontSize: "22px" },
                      }}
                    >
                      <a href="/">{title}</a>
                    </Typography>
                  </Box>
                </Box>
              </Container>
              <main style={{ flex: "1 0 auto" }}>{children}</main>
              <footer>
                <Container
                  disableGutters
                  sx={theme => ({
                    backgroundColor: "background.alt",
                    py: "2rem",
                    mt: "2.5rem",
                    pb: "2rem",
                    // the footer colour runs on to the left edge of the window
                    boxShadow: `0 0 0 100vmax ${theme.palette.background.alt}`,
                    clipPath: "inset(0 0 0 -100vmax)",
                  })}
                >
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
                    <Divider sx={{ my: "1.25rem" }} />
                    <Box sx={{ display: "flex", justifyContent: "space-between", color: "text.disabled" }}>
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
