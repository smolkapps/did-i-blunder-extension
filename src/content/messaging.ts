import type { EngineEvaluation, Evaluator, Message } from "../types";

/**
 * An Evaluator that proxies to the background service worker over
 * chrome.runtime messaging. Content scripts use this so they don't load
 * their own engine.
 */
export class BackgroundEvaluator implements Evaluator {
  evaluate(fen: string, depth: number): Promise<EngineEvaluation> {
    return new Promise((resolve, reject) => {
      const msg: Message = { type: "EVALUATE", fen, depth };
      chrome.runtime.sendMessage(msg, (reply: Message) => {
        const lastErr = chrome.runtime.lastError;
        if (lastErr) {
          reject(new Error(lastErr.message));
          return;
        }
        if (reply?.type === "EVALUATE_RESULT") {
          resolve(reply.evaluation);
        } else if (reply?.type === "EVALUATE_ERROR") {
          reject(new Error(reply.error));
        } else {
          reject(new Error("Unexpected reply from background worker"));
        }
      });
    });
  }
}
