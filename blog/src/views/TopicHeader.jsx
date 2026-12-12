// Header and frame shared by the topics list and a single topic.
import * as React from "react"

import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import IconButton from "@mui/material/IconButton"
import MuiLink from "@mui/material/Link"
import Typography from "@mui/material/Typography"

import LocalOfferIcon from "@mui/icons-material/LocalOffer"

export function topicTitle(text) {
  return (
    <Box sx={{ display: "flex", alignItems: "center" }}>
      <IconButton size="small" sx={{ mr: 1, backgroundColor: "action.selected", color: "text.primary" }}>
        <LocalOfferIcon fontSize="small" />
      </IconButton>
      {text}
    </Box>
  )
}

export default function TopicFrame({ heading, linkText, linkHref, children }) {
  return (
    <Container maxWidth="string" disableGutters sx={{ maxWidth: "692px", "@media (max-width: 600px)": { px: "1.5rem" } }}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: "1.25rem", "@media (max-width: 600px)": { gap: "1rem" } }}>
        <Box
          sx={{
            display: "flex",
            borderBottom: 1,
            borderColor: "divider",
            py: "12px",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography variant="body1">{heading}</Typography>
          <MuiLink color="inherit" href={linkHref}>
            {linkText}
          </MuiLink>
        </Box>
        {children}
      </Box>
    </Container>
  )
}
