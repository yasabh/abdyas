import * as React from "react"

import Box from "@mui/material/Box"
import Chip from "@mui/material/Chip"
import Tabs from "@mui/material/Tabs"
import Typography from "@mui/material/Typography"

export default function TagsPanel({ tags }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        "@media (max-width: 600px)": { flexDirection: "column", alignItems: "flex-start" },
      }}
    >
      <Typography
        variant="overline"
        sx={{
          whiteSpace: "nowrap",
          color: "text.secondary",
          textDecoration: "none",
          "&:hover": { textDecoration: "underline" },
        }}
        component="a"
        href="/tags"
      >
        Story Topics
      </Typography>
      <Tabs
        value={0}
        aria-label="tags"
        variant="scrollable"
        scrollButtons
        sx={{
          width: "100%",
          alignItems: "center",
          "& .MuiTabs-indicator": { display: "none" },
          "& .MuiTabs-flexContainer": { gap: ".5rem" },
          // fade the right edge, so the chip under the arrow fades out instead of being cut in half
          "& .MuiTabs-scroller": {
            maskImage: "linear-gradient(to right, #000 calc(100% - 32px), transparent)",
            WebkitMaskImage: "linear-gradient(to right, #000 calc(100% - 32px), transparent)",
          },
        }}
      >
        {tags.map(tag => (
          <Chip key={tag.name} label={tag.name} component="a" href={tag.path} clickable />
        ))}
      </Tabs>
    </Box>
  )
}
