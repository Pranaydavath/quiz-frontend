import React from "react";
import { CircularProgress, Box, Typography } from "@mui/material";

function Loader() {
  return (
    <Box
      className="loader-container"
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "50px",
      }}
    >
      <CircularProgress />
      <Typography variant="h6" sx={{ marginTop: "20px" }}>
        Loading...
      </Typography>
    </Box>
  );
}

export default Loader;
