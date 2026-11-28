import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import type { ComponentType } from "react";
import { CliPage } from "./docs/CliPage";
import { ImportPage } from "./docs/ImportPage";
import { LintingPage } from "./docs/LintingPage";
import { OverviewPage } from "./docs/OverviewPage";
import { SpecPage } from "./docs/SpecPage";
import { UsagePage } from "./docs/UsagePage";
import "./styles/base.css";

const pages: Record<string, ComponentType> = {
  overview: OverviewPage,
  import: ImportPage,
  specification: SpecPage,
  usage: UsagePage,
  cli: CliPage,
  linting: LintingPage,
};

const pageId = document.body.dataset.docPage ?? "overview";
const Page = pages[pageId] ?? OverviewPage;
const root = document.getElementById("root");

if (!root) {
  throw new Error("Root element not found");
}

createRoot(root).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
