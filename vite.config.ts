import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages hosts this project under /bramble-operations-dashboard/.
// Keep the root path for local development and use the project path for builds.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/bramble-operations-dashboard/" : "/",
  plugins: [react()],
}));
