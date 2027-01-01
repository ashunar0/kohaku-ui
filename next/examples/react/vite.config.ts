import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // ../shared を読み込むため
  server: { fs: { allow: [".."] } },
});
