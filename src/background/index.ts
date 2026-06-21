/**
 * Background service worker. Owns the long-lived Stockfish engine and
 * answers EVALUATE messages from content scripts. The engine is loaded
 * lazily on first use.
 *
 * Stockfish itself is shipped under `engine/` (web-accessible). We load it
 * as a classic Worker via its URL. To keep the bundle buildable without a
 * pinned binary in CI, the engine path is resolved at runtime and the
 * worker is created on demand; if the engine asset is missing we report a
 * clear error rather than crashing the worker.
 */
import { StockfishEngine, type UciWorker } from "../lib/stockfish-engine";
import type { Message } from "../types";

let enginePromise: Promise<StockfishEngine> | null = null;

function createEngine(): Promise<StockfishEngine> {
  if (enginePromise) return enginePromise;
  enginePromise = (async () => {
    // chrome.runtime.getURL resolves to the packaged engine asset.
    const url = chrome.runtime.getURL("engine/stockfish.js");
    // Workers in MV3 service workers: use a classic Worker.
    const worker = new Worker(url) as unknown as UciWorker;
    return new StockfishEngine(worker);
  })();
  return enginePromise;
}

chrome.runtime.onMessage.addListener(
  (msg: Message, _sender, sendResponse) => {
    if (msg.type === "PING") {
      sendResponse({ type: "PONG", engineReady: enginePromise !== null });
      return false;
    }

    if (msg.type === "EVALUATE") {
      (async () => {
        try {
          const engine = await createEngine();
          const evaluation = await engine.evaluate(msg.fen, msg.depth);
          sendResponse({ type: "EVALUATE_RESULT", evaluation });
        } catch (err) {
          sendResponse({
            type: "EVALUATE_ERROR",
            error: err instanceof Error ? err.message : String(err),
          });
        }
      })();
      // Returning true keeps the message channel open for the async reply.
      return true;
    }

    return false;
  }
);
