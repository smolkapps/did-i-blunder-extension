import type { EngineEvaluation, Evaluator } from "../types";
import { collectSearchResult } from "./uci";

/**
 * The minimal worker-ish surface we need from a Stockfish build. Both
 * stockfish.js (classic asm.js/wasm) and stockfish.wasm expose a
 * postMessage / onmessage UCI interface. We type it structurally so the
 * background worker can pass a real `Worker` or any compatible object.
 */
export interface UciWorker {
  postMessage(command: string): void;
  /** Set a listener for UCI output lines (string per message). */
  addEventListener(
    type: "message",
    listener: (ev: { data: string }) => void
  ): void;
  removeEventListener(
    type: "message",
    listener: (ev: { data: string }) => void
  ): void;
  terminate?(): void;
}

/**
 * Drives a Stockfish UCI worker as an `Evaluator`. Serializes searches so
 * we never overlap `go` commands on a single engine instance.
 */
export class StockfishEngine implements Evaluator {
  private queue: Promise<unknown> = Promise.resolve();
  private ready: Promise<void>;

  constructor(private readonly worker: UciWorker) {
    this.ready = this.handshake();
  }

  private send(cmd: string): void {
    this.worker.postMessage(cmd);
  }

  /** Wait for the engine to answer a command with a given sentinel line. */
  private waitFor(sentinel: string, timeoutMs = 15000): Promise<string[]> {
    return new Promise((resolve, reject) => {
      const lines: string[] = [];
      const onMessage = (ev: { data: string }) => {
        const text = String(ev.data);
        for (const line of text.split("\n")) {
          if (!line) continue;
          lines.push(line);
          if (line.startsWith(sentinel)) {
            cleanup();
            resolve(lines);
            return;
          }
        }
      };
      const timer = setTimeout(() => {
        cleanup();
        reject(new Error(`Stockfish timed out waiting for "${sentinel}"`));
      }, timeoutMs);
      const cleanup = () => {
        clearTimeout(timer);
        this.worker.removeEventListener("message", onMessage);
      };
      this.worker.addEventListener("message", onMessage);
    });
  }

  private async handshake(): Promise<void> {
    this.send("uci");
    await this.waitFor("uciok");
    this.send("isready");
    await this.waitFor("readyok");
  }

  /** Serialize evaluations through a single-lane queue. */
  evaluate(fen: string, depth: number): Promise<EngineEvaluation> {
    const run = this.queue.then(async () => {
      await this.ready;
      this.send("ucinewgame");
      this.send(`position fen ${fen}`);
      this.send("isready");
      await this.waitFor("readyok");
      this.send(`go depth ${depth}`);
      const lines = await this.waitFor("bestmove");
      const { bestInfo, bestMove } = collectSearchResult(lines);
      const raw = bestInfo?.score ?? { cp: 0 };
      const reachedDepth = bestInfo?.depth ?? depth;
      return {
        fen,
        depth: reachedDepth,
        raw,
        ...(bestMove && bestMove !== "0000" ? { bestMove } : {}),
      } satisfies EngineEvaluation;
    });
    // Keep the queue chained even if this run rejects.
    this.queue = run.catch(() => undefined);
    return run;
  }

  dispose(): void {
    this.worker.terminate?.();
  }
}
