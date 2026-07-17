import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Claude from "./Claude.tsx";
import "./index.css";

// This is where React takes over the empty <div id="root"> from index.html
// and renders our <App /> component into it.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Claude />
  </StrictMode>
);
