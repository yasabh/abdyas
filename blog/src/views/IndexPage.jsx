import * as React from "react"

import Layout from "../components/Layout"
import PostItem from "../components/PostItem"
import TagsPanel from "../components/TagsPanel"

import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Divider from "@mui/material/Divider"
import Grid from "@mui/material/Grid"
import Tab from "@mui/material/Tab"
import Tabs from "@mui/material/Tabs"

export default function IndexPage({ site, posts }) {
  return (
    <Layout isRootPath title="Abdyas' Blog" site={site}>
      <Container
        maxWidth="string"
        disableGutters
        sx={{
          maxWidth: "692px",
          display: "flex",
          flexDirection: "column",
          gap: "2rem",
          "@media (max-width: 600px)": { gap: "1.5rem", px: "1.5rem" },
        }}
      >
        <Box sx={{ width: "100%", borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={0}
            variant="scrollable"
            scrollButtons="auto"
            aria-label="nav tabs example"
            sx={{
              "& .MuiTabs-flexContainer": { gap: "1rem" },
              "& .MuiTabs-indicator": { backgroundColor: "text.primary", height: "1px" },
            }}
          >
            <Tab
              label="Stories"
              id="simple-tab-0"
              aria-controls="simple-tabpanel-0"
              sx={{
                textTransform: "capitalize",
                fontWeight: 400,
                minWidth: "60px",
                "&.Mui-selected": { color: "text.primary" },
              }}
            />
          </Tabs>
        </Box>
        <TagsPanel tags={site.tags} />
        <div role="tabpanel" id="simple-tabpanel-0" aria-labelledby="simple-tab-0">
          <Grid container sx={{ gap: "2rem", "@media (max-width: 600px)": { gap: "1.5rem" } }}>
            {posts.map(post => (
              <Grid item xs={12} key={post.slug} sx={{ "&:last-child": { "& > hr": { display: "none" } } }}>
                <PostItem data={post} />
                <Divider sx={{ pt: 4, "@media (max-width: 600px)": { pt: "1.5rem" } }} />
              </Grid>
            ))}
          </Grid>
        </div>
      </Container>
    </Layout>
  )
}
