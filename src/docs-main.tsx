import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Docs } from "./pages/Docs";
import "./styles/base.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root element not found");
}

createRoot(root).render(
  <StrictMode>
    <Docs />
  </StrictMode>,
);
