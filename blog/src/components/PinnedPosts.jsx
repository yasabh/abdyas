import * as React from "react"

import Box from "@mui/material/Box"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"

import PushPinIcon from "@mui/icons-material/PushPin"

export const ClampTypography = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  display: "-webkit-box",
  WebkitLineClamp: "2",
  lineClamp: "2",
  WebkitBoxOrient: "vertical",
}

export const panelHeading = {
  color: "text.primary",
  fontSize: "16px !important",
  letterSpacing: 0,
  fontWeight: "500",
  lineHeight: "20px",
}

export default function PinnedPosts({ posts }) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
      <Typography variant="h3" sx={panelHeading}>
        Pinned Stories
      </Typography>
      <Stack spacing={2}>
        {posts.map(item => (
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
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", display: "flex", alignItems: "center" }}
                gutterBottom
              >
                <PushPinIcon fontSize="inherit" />
                &nbsp;{`Pinned • ${item.timeToRead}`} min read
              </Typography>
              <Typography
                variant="body1"
                style={ClampTypography}
                sx={{
                  color: "text.primary !important",
                  fontWeight: "700",
                  lineHeight: "20px",
                  letterSpacing: "0",
                  transition: "color 0.2s ease-in-out",
                  "&:hover": { color: "primary.main" },
                  "@media (max-width: 900px)": { "&:hover": { color: "unset" } },
                }}
              >
                {" "}
                {item.title}
              </Typography>
            </Box>
            <Box sx={{ width: "100%", maxWidth: "55px" }}>
              <img src={item.thumb} alt="" loading="lazy" decoding="async" className="thumb" style={{ borderRadius: "4px" }} />
            </Box>
          </Box>
        ))}
      </Stack>
    </Box>
  )
}
