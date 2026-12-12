import * as React from "react"

import Layout from "../components/Layout"
import PostItem from "../components/PostItem"
import TagsPanel from "../components/TagsPanel"

import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Divider from "@mui/material/Divider"
import Grid from "@mui/material/Grid"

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
          gap: "1.25rem",
          "@media (max-width: 600px)": { gap: "1rem", px: "1.5rem" },
        }}
      >
        <TagsPanel tags={site.tags} />
        <div role="tabpanel" id="simple-tabpanel-0" aria-labelledby="simple-tab-0">
          <Grid container sx={{ gap: "1.25rem", "@media (max-width: 600px)": { gap: "1rem" } }}>
            {posts.map(post => (
              <Grid item xs={12} key={post.slug} sx={{ "&:last-child": { "& > hr": { display: "none" } } }}>
                <PostItem data={post} />
                <Divider sx={{ pt: 2.5, "@media (max-width: 600px)": { pt: "1rem" } }} />
              </Grid>
            ))}
          </Grid>
        </div>
      </Container>
    </Layout>
  )
}
