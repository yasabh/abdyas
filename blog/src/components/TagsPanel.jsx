
import Box from "@mui/material/Box"
import Chip from "@mui/material/Chip"
import Tabs from "@mui/material/Tabs"
import Typography from "@mui/material/Typography"

const fade = stops => ({ maskImage: `linear-gradient(to right, ${stops})`, WebkitMaskImage: `linear-gradient(to right, ${stops})` })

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
          // round arrows (MUI's default is a tall rectangle that shows square on hover)
          "& .MuiTabs-scrollButtons": { width: 28, height: 28, flexShrink: 0, borderRadius: "50%", overflow: "hidden" },
          // fade an edge that has more chips behind it (its arrow is enabled), so the chip under
          // the arrow fades out instead of being cut in half; both edges when both have more
          "& .MuiTabs-scroller": fade("#000 calc(100% - 32px), transparent"),
          "&:has(> .MuiTabs-scrollButtons:last-child.Mui-disabled) .MuiTabs-scroller": { maskImage: "none", WebkitMaskImage: "none" },
          "&:has(> .MuiTabs-scrollButtons:first-child:not(.Mui-disabled)) .MuiTabs-scroller": fade(
            "transparent, #000 32px, #000 calc(100% - 32px), transparent"
          ),
          "&:has(> .MuiTabs-scrollButtons:first-child:not(.Mui-disabled)):has(> .MuiTabs-scrollButtons:last-child.Mui-disabled) .MuiTabs-scroller":
            fade("transparent, #000 32px"),
        }}
      >
        {tags.map(tag => (
          <Chip key={tag.name} label={tag.name} component="a" href={tag.path} clickable />
        ))}
      </Tabs>
    </Box>
  )
}
