import { defineConfig } from "vite";

export default defineConfig({
  // ../shared を読み込むため
  server: { fs: { allow: [".."] } },
});
