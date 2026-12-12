// One post in a list (home and tag pages).

import Box from "@mui/material/Box"
import Chip from "@mui/material/Chip"
import Grid from "@mui/material/Grid"
import Typography from "@mui/material/Typography"

import { ClampTypography } from "./PinnedPosts"

export default function PostItem({ data, wide = false }) {
  return (
    <article style={{ width: "100%" }}>
      <Grid
        item
        xs={12}
        itemScope
        itemType="http://schema.org/Article"
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          gap: "32px",
          "@media (max-width: 600px)": { gap: "1rem" },
        }}
      >
        <Box sx={{ padding: "0 !important", flex: "1 1 auto", minWidth: 0 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1, "@media (max-width: 600px)": { gap: 0.75 } }}>
            <Typography color="text.disabled" variant="body2">
              {data.dateLong}
            </Typography>
            <Box
              component="a"
              href={data.slug}
              sx={{
                textDecoration: "none",
                color: "unset",
                "& h2:hover": { color: "primary.main" },
                "@media (max-width: 900px)": { "& h2:hover": { color: "unset" } },
              }}
            >
              <Typography
                variant="h2"
                gutterBottom
                style={ClampTypography}
                sx={{
                  fontWeight: "700",
                  lineHeight: "28px",
                  fontSize: "22px !important",
                  letterSpacing: "0",
                  color: "text.primary",
                  transition: "color 0.2s ease-in-out",
                  "@media (max-width: 600px)": {
                    marginBottom: "0",
                    lineHeight: "20px",
                    fontSize: "16px !important",
                  },
                }}
              >
                {data.title || data.slug}
              </Typography>
              <Typography
                variant="body1"
                gutterBottom
                style={ClampTypography}
                sx={{
                  display: "initial",
                  fontFamily: "var(--post-serif)",
                  marginBottom: "1rem",
                  color: "text.postBody",
                  "@media (max-width: 600px)": { display: "none !important" },
                }}
              >
                {`${data.description} — ${data.excerpt}`}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              {data.category && <Chip label={data.category} size="small" disabled />}
              <Typography sx={{ color: "text.secondary" }} variant="body2">
                {`${data.timeToRead} min read`}
              </Typography>
            </Box>
          </Box>
        </Box>
        <a href={data.slug}>
          <Box sx={{ width: "100px", "@media (max-width: 600px)": { width: "80px" } }}>
            <img
              src={wide ? data.thumbWide : data.thumb}
              alt=""
              loading="lazy"
              decoding="async"
              className="thumb"
              style={{ borderRadius: "4px" }}
            />
          </Box>
        </a>
      </Grid>
    </article>
  )
}
