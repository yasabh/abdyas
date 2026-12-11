// Link to the GitHub profile. No follower count: fetching it sent every visitor's IP
// to GitHub, and the icon is a local SVG instead of a third-party image.
import * as React from "react"

import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"

import GitHubIcon from "@mui/icons-material/GitHub"

const profiles = [{ name: "GitHub", url: "https://github.com/yasabh", Icon: GitHubIcon }]

export default function Socials() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Typography
        variant="h3"
        sx={{ color: "text.primary", fontSize: "16px !important", letterSpacing: 0, fontWeight: "500", lineHeight: "20px" }}
      ></Typography>
      <Stack spacing={2}>
        {profiles.map(({ name, url, Icon }) => (
          <Box
            key={name}
            sx={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}
          >
            <Box sx={{ display: "flex", flexDirection: "row", gap: "1.5rem", alignItems: "center" }}>
              <Icon sx={{ width: 20, height: 20, color: "text.primary" }} />
              <Typography sx={{ fontWeight: 500 }}>{name}</Typography>
            </Box>
            <Button
              variant="outlined"
              size="small"
              sx={{
                color: "text.primary",
                borderColor: "divider",
                fontWeight: 400,
                height: "fit-content",
                borderRadius: "99em",
                textTransform: "capitalize",
              }}
              href={url}
              target="_blank"
            >
              Follow
            </Button>
          </Box>
        ))}
      </Stack>
    </Box>
  )
}
