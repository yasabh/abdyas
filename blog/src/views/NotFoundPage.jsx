import * as React from "react"

import Layout from "../components/Layout"

import Container from "@mui/material/Container"
import Typography from "@mui/material/Typography"

export default function NotFoundPage({ site }) {
  return (
    <Layout title="404: Not Found" site={site}>
      <Container maxWidth="string" disableGutters sx={{ maxWidth: "692px", "@media (max-width: 600px)": { px: "1.5rem" } }}>
        <Typography>You just hit a route that doesn&#39;t exist... the sadness.</Typography>
      </Container>
    </Layout>
  )
}
