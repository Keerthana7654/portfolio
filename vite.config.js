import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" lets the build run from any folder or sub-path (GitHub Pages, custom domain, local preview).
export default defineConfig({
  plugins: [react()],
  base: "./",
});
