import * as React from "react"

import AppBar from "@mui/material/AppBar"
import Box from "@mui/material/Box"
import Fade from "@mui/material/Fade"
import IconButton from "@mui/material/IconButton"
import LinearProgress from "@mui/material/LinearProgress"
import Toolbar from "@mui/material/Toolbar"
import Typography from "@mui/material/Typography"
import useScrollTrigger from "@mui/material/useScrollTrigger"

import ClearIcon from "@mui/icons-material/Clear"

export default function ProgressAppBar({ text, percent }) {
  const trigger = useScrollTrigger({ disableHysteresis: false, threshold: 300 })

  return (
    <Fade in={trigger}>
      <AppBar
        elevation={0}
        sx={{
          backgroundColor: "background.appBar",
          color: "text.primary",
          backdropFilter: "blur(4px)",
          "@media (min-width: 1081px)": { display: "none" },
        }}
      >
        <Toolbar
          sx={{
            gap: 4,
            maxWidth: "692px",
            width: "100%",
            mx: "auto",
            p: "0 !important",
            justifyContent: "space-between",
            "@media (max-width: 600px)": { px: "1.5rem !important" },
          }}
        >
          <Typography
            variant="body1"
            sx={{
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              fontSize: "16px",
              "@media (max-width: 600px)": { fontSize: "14px" },
            }}
          >
            {text}
          </Typography>
          <IconButton size="small" onClick={() => window.history.back()}>
            <ClearIcon sx={{ fontSize: "16px" }} />
          </IconButton>
        </Toolbar>
        <Box sx={{ width: "100%" }}>
          <LinearProgress variant="determinate" value={percent} />
        </Box>
      </AppBar>
    </Fade>
  )
}
