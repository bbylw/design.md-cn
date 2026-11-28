import { defineConfig } from "vite-plus";
import react from "@vitejs/plugin-react";

// Two static entry points: the landing page and the specification docs.
// Both are plain HTML, so the output can be served by any static host.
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
      },
    },
  },
});
