import { describe, it, expect } from "vitest";
import {
  collectSearchResult,
  parseBestMove,
  parseInfoLine,
} from "../src/lib/uci";

// Saved fixture: a real-shaped Stockfish search transcript for the
// starting position (depth-limited). Mirrors actual UCI output format.
const STARTPOS_SEARCH = [
  "info string NNUE evaluation using nn-xxxx.nnue enabled",
  "info depth 1 seldepth 1 multipv 1 score cp 18 nodes 20 nps 20000 pv e2e4",
  "info depth 5 seldepth 6 multipv 1 score cp 29 nodes 1100 nps 220000 pv d2d4 d7d5 g1f3",
  "info depth 12 seldepth 18 multipv 1 score cp 34 nodes 120000 nps 1500000 pv e2e4 e7e5 g1f3 b8c6 f1b5",
  "bestmove e2e4 ponder e7e5",
];

const MATE_SEARCH = [
  "info depth 6 seldepth 7 multipv 1 score cp 700 pv f3f7 g8h8 f7f8",
  "info depth 10 seldepth 12 multipv 1 score mate 3 nodes 50000 pv f3f7 g8h8 d1d8 h8h7 d8h8",
  "bestmove f3f7 ponder g8h8",
];

describe("parseInfoLine", () => {
  it("parses depth + cp score + pv", () => {
    const info = parseInfoLine(
      "info depth 12 seldepth 18 multipv 1 score cp 34 nodes 120000 pv e2e4 e7e5"
    );
    expect(info).not.toBeNull();
    expect(info!.depth).toBe(12);
    expect(info!.multipv).toBe(1);
    expect(info!.nodes).toBe(120000);
    expect(info!.score).toEqual({ cp: 34 });
    expect(info!.pv).toEqual(["e2e4", "e7e5"]);
  });

  it("parses a mate score", () => {
    const info = parseInfoLine("info depth 10 score mate 3 pv f3f7 g8h8");
    expect(info!.score).toEqual({ mate: 3 });
  });

  it("parses a negative mate score (getting mated)", () => {
    const info = parseInfoLine("info depth 8 score mate -2 pv g1h1 d8h4");
    expect(info!.score).toEqual({ mate: -2 });
  });

  it("returns null for non-info lines", () => {
    expect(parseInfoLine("bestmove e2e4")).toBeNull();
    expect(parseInfoLine("readyok")).toBeNull();
    expect(parseInfoLine("uciok")).toBeNull();
    expect(parseInfoLine("")).toBeNull();
  });

  it("returns null for info string lines (no score/pv/depth)", () => {
    expect(parseInfoLine("info string NNUE enabled")).toBeNull();
  });
});

describe("parseBestMove", () => {
  it("parses a bestmove with ponder", () => {
    expect(parseBestMove("bestmove e2e4 ponder e7e5")).toBe("e2e4");
  });

  it("parses a bestmove without ponder", () => {
    expect(parseBestMove("bestmove d2d4")).toBe("d2d4");
  });

  it("returns null for (none)", () => {
    expect(parseBestMove("bestmove (none)")).toBeNull();
  });

  it("returns null for non-bestmove lines", () => {
    expect(parseBestMove("info depth 5 score cp 10")).toBeNull();
  });
});

describe("collectSearchResult (fixture transcripts)", () => {
  it("picks the deepest scored info and the bestmove", () => {
    const { bestInfo, bestMove } = collectSearchResult(STARTPOS_SEARCH);
    expect(bestMove).toBe("e2e4");
    expect(bestInfo!.depth).toBe(12);
    expect(bestInfo!.score).toEqual({ cp: 34 });
  });

  it("upgrades a cp result to a discovered mate at greater depth", () => {
    const { bestInfo, bestMove } = collectSearchResult(MATE_SEARCH);
    expect(bestMove).toBe("f3f7");
    expect(bestInfo!.depth).toBe(10);
    expect(bestInfo!.score).toEqual({ mate: 3 });
  });

  it("handles an empty transcript", () => {
    const { bestInfo, bestMove } = collectSearchResult([]);
    expect(bestInfo).toBeNull();
    expect(bestMove).toBeNull();
  });
});
