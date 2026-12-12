import * as React from "react"

import Layout from "../components/Layout"
import PostItem from "../components/PostItem"
import TopicFrame, { topicTitle } from "./TopicHeader"

import Box from "@mui/material/Box"
import Divider from "@mui/material/Divider"
import Grid from "@mui/material/Grid"

export default function TagPage({ site, tag, posts }) {
  const n = posts.length
  return (
    <Layout title={topicTitle(tag)} site={site}>
      <TopicFrame heading={`${n} post${n === 1 ? "" : "s"} tagged with "${tag}"`} linkText="Story Topics" linkHref="/tags">
        <Grid container sx={{ gap: "1.25rem", "@media (max-width: 600px)": { gap: "1rem" } }}>
          {posts.map(post => (
            <Box key={post.slug} sx={{ width: "100%", "&:last-child": { "& > hr": { display: "none" } } }}>
              <PostItem data={post} wide />
              <Divider sx={{ width: "100%", pt: 2.5, "@media (max-width: 600px)": { pt: "1rem" } }} />
            </Box>
          ))}
        </Grid>
      </TopicFrame>
    </Layout>
  )
}
