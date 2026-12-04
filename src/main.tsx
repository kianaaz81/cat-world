import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import ThemeProvider from "./app/providers/ThemeProvider";
import QueryProvider from "./app/providers/QueryProvider";
import "./index.css"
ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <ThemeProvider>
      <QueryProvider>
        <App />
      </QueryProvider>
    </ThemeProvider>
  </React.StrictMode>
);