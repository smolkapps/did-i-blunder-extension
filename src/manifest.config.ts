import { defineManifest } from "@crxjs/vite-plugin";

// Manifest V3. The content script runs on chess sites, reads the live
// position, and asks the background service worker (which owns the
// long-lived Stockfish engine) to evaluate positions.
export default defineManifest({
  manifest_version: 3,
  name: "Did I Blunder?",
  version: "1.0.0",
  description:
    "Watches your live chess game and tells you the instant you blunder, using a local Stockfish engine. No data leaves your browser.",
  icons: {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png",
  },
  action: {
    default_popup: "src/popup/index.html",
    default_icon: {
      "16": "icons/icon16.png",
      "48": "icons/icon48.png",
      "128": "icons/icon128.png",
    },
  },
  background: {
    service_worker: "src/background/index.ts",
    type: "module",
  },
  content_scripts: [
    {
      matches: ["https://lichess.org/*"],
      js: ["src/content/lichess.ts"],
      run_at: "document_idle",
    },
    {
      // Generic fallback for other chess sites (board-image OCR-to-FEN).
      matches: ["https://*.chess.com/*", "https://www.chessable.com/*"],
      js: ["src/content/generic.ts"],
      run_at: "document_idle",
    },
  ],
  permissions: ["storage", "activeTab"],
  host_permissions: [
    "https://lichess.org/*",
    "https://*.chess.com/*",
    "https://www.chessable.com/*",
  ],
  web_accessible_resources: [
    {
      // Stockfish engine + wasm, loaded by the service worker.
      resources: ["engine/*"],
      matches: ["<all_urls>"],
    },
  ],
});
