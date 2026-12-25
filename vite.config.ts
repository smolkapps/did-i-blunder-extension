import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { crx } from "@crxjs/vite-plugin";
import manifest from "./src/manifest.config";
import { copyLocalesPlugin } from "./scripts/copy-locales.mjs";

export default defineConfig({
  plugins: [react(), crx({ manifest }), copyLocalesPlugin()],
  build: {
    target: "esnext",
    rollupOptions: {
      // Stockfish ships its own worker; keep it out of the bundle graph.
      external: [],
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    include: ["tests/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/lib/**"],
    },
  },
});
