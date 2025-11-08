import React from "react";
import { useLocation, Link } from "react-router-dom";
import { Button, Typography, Box } from "@mui/material";

function ResultsPage() {
  const location = useLocation();
  const { score, total } = location.state || { score: 0, total: 0 };

  return (
    <div className="page-container results-page">
      <Typography
        variant="h4"
        component="h1"
        sx={{ color: "#00897b", fontWeight: 600 }}
      >
        Quiz Complete!
      </Typography>

      <Box
        className="score-circle"
        sx={{
          fontSize: "2.5rem",
          fontWeight: "bold",
          color: "#00897b",
          border: "8px solid #00897b",
          borderRadius: "50%",
          width: 120,
          height: 120,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          margin: "20px auto",
        }}
      >
        <span
          className="score"
          style={{ fontSize: "3.5rem", marginRight: "5px" }}
        >
          {score}
        </span>{" "}
        / {total}
      </Box>

      <Typography variant="h5" component="h2" sx={{ mb: 3 }}>
        Your final score is {score} out of {total}
      </Typography>

      <Button
        component={Link}
        to="/"
        variant="contained"
        size="large"
        sx={{ padding: "15px 30px", fontSize: "1rem" }}
      >
        Play Again
      </Button>
    </div>
  );
}

export default ResultsPage;
