import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite config. The react() plugin enables JSX and fast refresh.
// The dev server runs on port 5173 (Vite's default) — the backend's CORS
// policy is set to allow exactly that origin.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
