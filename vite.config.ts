import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Phase 1 — Framer template reconstruction.
// The exported Framer "Pure" components are pre-compiled JS (react/jsx-runtime)
// that import the bundled `_framer-runtime.js` + `framer-motion`. We only need
// the React plugin for our own TSX entry/composition files.
export default defineConfig({
  plugins: [react({ include: /\.(tsx|ts|jsx|js)$/ })],
  server: { port: 5173, host: true },
  build: {
    outDir: "dist",
    chunkSizeWarningLimit: 4000,
  },
});
