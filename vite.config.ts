import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Phase 2 — clean React + Vite + TypeScript clone. No Framer runtime.
export default defineConfig({
  plugins: [react()],
  server: { port: 5174, host: true },
});
