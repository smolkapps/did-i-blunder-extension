import { describe, it, expect } from "vitest";
import { StockfishEngine, type UciWorker } from "../src/lib/stockfish-engine";

/**
 * A fake Stockfish UCI worker. It responds to the handshake and to `go`
 * commands with scripted transcripts, mimicking the real async
 * postMessage/onmessage interface (delivered on a microtask).
 */
class FakeStockfish implements UciWorker {
  private listeners = new Set<(ev: { data: string }) => void>();
  commands: string[] = [];
  /** Map from a position FEN to the transcript emitted for its `go`. */
  constructor(private readonly scripts: Record<string, string[]>) {}

  private lastFen = "";

  postMessage(command: string): void {
    this.commands.push(command);
    if (command === "uci") {
      this.emit(["id name FakeFish", "uciok"]);
    } else if (command === "isready") {
      this.emit(["readyok"]);
    } else if (command.startsWith("position fen ")) {
      this.lastFen = command.slice("position fen ".length).trim();
    } else if (command.startsWith("go ")) {
      const transcript =
        this.scripts[this.lastFen] ?? ["bestmove (none)"];
      this.emit(transcript);
    }
  }

  private emit(lines: string[]): void {
    // Deliver asynchronously, like a real worker.
    queueMicrotask(() => {
      for (const line of lines) {
        for (const l of this.listeners) l({ data: line });
      }
    });
  }

  addEventListener(_t: "message", listener: (ev: { data: string }) => void) {
    this.listeners.add(listener);
  }
  removeEventListener(
    _t: "message",
    listener: (ev: { data: string }) => void
  ) {
    this.listeners.delete(listener);
  }
}

const FEN_A =
  "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const FEN_B =
  "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1";

describe("StockfishEngine", () => {
  it("handshakes and evaluates a position from the transcript", async () => {
    const fake = new FakeStockfish({
      [FEN_A]: [
        "info depth 10 score cp 34 pv e2e4 e7e5",
        "info depth 14 score cp 41 pv e2e4 e7e5 g1f3",
        "bestmove e2e4 ponder e7e5",
      ],
    });
    const engine = new StockfishEngine(fake);
    const result = await engine.evaluate(FEN_A, 14);
    expect(result.fen).toBe(FEN_A);
    expect(result.depth).toBe(14);
    expect(result.raw).toEqual({ cp: 41 });
    // Handshake happened.
    expect(fake.commands).toContain("uci");
    expect(fake.commands).toContain("isready");
    expect(fake.commands.some((c) => c.startsWith("go depth 14"))).toBe(true);
  });

  it("parses a mate transcript", async () => {
    const fake = new FakeStockfish({
      [FEN_A]: [
        "info depth 12 score mate 3 pv f3f7 g8h8 d1d8",
        "bestmove f3f7",
      ],
    });
    const engine = new StockfishEngine(fake);
    const result = await engine.evaluate(FEN_A, 12);
    expect(result.raw).toEqual({ mate: 3 });
  });

  it("serializes overlapping evaluations (no interleaved go commands)", async () => {
    const fake = new FakeStockfish({
      [FEN_A]: ["info depth 8 score cp 10 pv e2e4", "bestmove e2e4"],
      [FEN_B]: ["info depth 8 score cp -5 pv e7e5", "bestmove e7e5"],
    });
    const engine = new StockfishEngine(fake);
    const [a, b] = await Promise.all([
      engine.evaluate(FEN_A, 8),
      engine.evaluate(FEN_B, 8),
    ]);
    expect(a.raw).toEqual({ cp: 10 });
    expect(b.raw).toEqual({ cp: -5 });

    // The two `go` commands must not overlap: between the first `go` and the
    // second, there must be a `position fen` for FEN_B.
    const goIdxs = fake.commands
      .map((c, i) => (c.startsWith("go ") ? i : -1))
      .filter((i) => i >= 0);
    expect(goIdxs.length).toBe(2);
    const between = fake.commands.slice(goIdxs[0] + 1, goIdxs[1]);
    expect(between.some((c) => c.includes(FEN_B))).toBe(true);
  });

  it("defaults to cp 0 when the engine reports no move", async () => {
    const fake = new FakeStockfish({}); // unknown FEN => "bestmove (none)"
    const engine = new StockfishEngine(fake);
    const result = await engine.evaluate(FEN_A, 6);
    expect(result.raw).toEqual({ cp: 0 });
  });
});
