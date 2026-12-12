import * as React from "react"

import PinnedPosts from "./PinnedPosts"
import Socials from "./Socials"
import SearchDialog from "./SearchDialog"

import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import SearchIcon from "@mui/icons-material/Search"

export default function PanelRight({ site, extraDrawerContent }) {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    // open the dialog with the command+k shortcut
    const onKey = event => {
      if (event.key === "k" && event.metaKey) setOpen(true)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  return (
    <Box
      sx={{
        display: "block",
        minHeight: "calc(100vh - 57px)",
        borderLeft: "1px solid",
        borderColor: "divider",
        width: "394px",
        "@media (max-width: 1240px)": { width: "280px" },
        "@media (max-width: 1080px)": { display: "none" },
      }}
    >
      <Box sx={{ height: "100%", position: "relative", display: "inline-block", width: "100%" }}>
        <Box sx={{ position: "sticky", top: "57px", marginTop: "0px", display: "block" }}>{/* below the 57px sticky top bar */}
          <Box
            sx={{
              padding: "1.5rem 1.5rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "packed",
              gap: "32px",
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => setOpen(true)}
                sx={{
                  color: "text.primary",
                  borderColor: "divider",
                  borderRadius: "2rem",
                  justifyContent: "space-between",
                  textTransform: "none",
                  fontWeight: 400,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <SearchIcon fontSize="small" />
                  Search
                </Box>
                ⌘K
              </Button>
              <SearchDialog open={open} handleClose={() => setOpen(false)} tags={site.tags} />
            </Box>
            {extraDrawerContent ? null : <PinnedPosts posts={site.pinned} />}
            {extraDrawerContent}
            <Socials />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
