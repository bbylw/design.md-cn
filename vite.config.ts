import { defineConfig } from "vite-plus";
import react from "@vitejs/plugin-react";

// Static entry points: the landing page plus one HTML file per docs page.
// All are plain HTML, so the output can be served by any static host.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000,
  },
  preview: {
    host: true,
    port: 3000,
  },
  fmt: {
    // README is the hand-maintained spec translation; keep its layout as-is.
    ignorePatterns: ["README.md", "dist/**"],
  },
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        docs: "docs/index.html",
        docsImport: "docs/import/index.html",
        docsSpecification: "docs/specification/index.html",
        docsUsage: "docs/usage/index.html",
        docsCli: "docs/cli/index.html",
        docsLinting: "docs/linting-rules/index.html",
      },
    },
  },
});
