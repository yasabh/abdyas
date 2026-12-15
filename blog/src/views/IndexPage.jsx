import Layout from "../components/Layout"
import { ChipRow, PostSection, usePostCounts } from "../components/PostItem"

import PushPinIcon from "@mui/icons-material/PushPin"
import ScheduleIcon from "@mui/icons-material/Schedule"

export default function IndexPage({ site, posts }) {
  const countsOf = usePostCounts(posts)
  const pinned = new Set(site.pinned.map(p => p.slug))
  return (
    <Layout isRootPath site={site}>
      <ChipRow tags={site.tags} />
      <PostSection heading="Pinned" Icon={PushPinIcon} posts={site.pinned} countsOf={countsOf} />
      <PostSection heading="Latest" Icon={ScheduleIcon} posts={posts.filter(p => !pinned.has(p.slug))} countsOf={countsOf} />
    </Layout>
  )
}
