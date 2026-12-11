import * as React from "react"

import Layout from "../components/Layout"
import TopicFrame, { topicTitle } from "./TopicHeader"

import Box from "@mui/material/Box"
import Chip from "@mui/material/Chip"

export default function TagsPage({ site }) {
  const n = site.tags.length
  return (
    <Layout title={topicTitle("Story Topics")} site={site}>
      <TopicFrame heading={`${n > 1 ? `${n} topics` : `${n} topic`} to read about`} linkText="Back home" linkHref="/">
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {site.tags.map(tag => (
            <Chip key={tag.name} component="a" href={tag.path} label={`${tag.name} (${tag.count})`} clickable />
          ))}
        </Box>
      </TopicFrame>
    </Layout>
  )
}
