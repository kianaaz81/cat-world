
import { createTheme } from "@mui/material/styles";

export const getTheme = (mode: "light" | "dark") =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: mode === "light" ? "#EFA8B8" : "#F2AFC2",
      },
      secondary: {
        main: "#A8C5A0",
      },
      background: {
        default: mode === "light" ? "#FFF8F0" : "#211E25",
        paper: mode === "light" ? "#FFFFFF" : "#302B35",
      },
      text: {
        primary: mode === "light" ? "#55443D" : "#F8EDF2",
        secondary: mode === "light" ? "#8B7770" : "#C5B8C5",
      },
    },
    shape: {
      borderRadius: 16,
    },
    typography: {
      fontFamily: "Roboto, Arial, sans-serif",
      button: {
        textTransform: "none",
        fontWeight: 600,
      },
    },
  });
