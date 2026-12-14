import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "@ghostly/ui/globals.css";
import { TooltipProvider } from "@ghostly/ui";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <TooltipProvider>
      <App />
    </TooltipProvider>
  </React.StrictMode>,
);
