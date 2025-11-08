import React from "react";
import ReactDOM from "react-dom/client";
import "./App.css"; // Your styles
import App from "./App";
import { BrowserRouter } from "react-router-dom";

// --- ADD THESE IMPORTS ---
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

// --- CREATE A DEFAULT THEME ---
const theme = createTheme();

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* --- WRAP YOUR APP WITH THE PROVIDER --- */}
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* This resets CSS for consistency */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);
