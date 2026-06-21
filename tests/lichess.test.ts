import { describe, it, expect } from "vitest";
import {
  fenFromAnalysisUrl,
  orientationFromClassList,
  placementFromVisualGrid,
  playerColorFromOrientation,
} from "../src/lib/lichess";
import { parseFen, START_FEN } from "../src/lib/fen";
import type { Orientation } from "../src/types";

/** Render a parsed board to a visual grid for a given orientation. */
function boardToVisualGrid(
  squares: (string | null)[][],
  orientation: Orientation
): (string | null)[][] {
  // squares[rankIdx][fileIdx], rankIdx0 = rank8, fileIdx0 = file a.
  const grid: (string | null)[][] = [];
  for (let r = 0; r < 8; r++) {
    const row: (string | null)[] = [];
    for (let c = 0; c < 8; c++) {
      if (orientation === "white") {
        row.push(squares[r][c]);
      } else {
        // Black at bottom: top row is rank 1, left col is file h.
        row.push(squares[7 - r][7 - c]);
      }
    }
    grid.push(row);
  }
  return grid;
}

describe("orientationFromClassList", () => {
  it("detects white orientation", () => {
    expect(orientationFromClassList(["cg-wrap", "orientation-white"])).toBe(
      "white"
    );
  });
  it("detects black orientation", () => {
    expect(orientationFromClassList(["cg-wrap", "orientation-black"])).toBe(
      "black"
    );
  });
  it("returns null when absent", () => {
    expect(orientationFromClassList(["cg-wrap", "manipulable"])).toBeNull();
  });
});

describe("fenFromAnalysisUrl", () => {
  it("decodes a standard analysis URL with underscores", () => {
    const url =
      "https://lichess.org/analysis/standard/rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR_b_KQkq_e3_0_1";
    const fen = fenFromAnalysisUrl(url);
    expect(fen).toBe(
      "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1"
    );
  });

  it("handles the /analysis/<fen> form without /standard", () => {
    const url =
      "https://lichess.org/analysis/8/8/8/8/8/8/8/8_w_-_-_0_1";
    expect(fenFromAnalysisUrl(url)).toBe("8/8/8/8/8/8/8/8 w - - 0 1");
  });

  it("returns null for non-analysis URLs", () => {
    expect(fenFromAnalysisUrl("https://lichess.org/abcd1234")).toBeNull();
  });

  it("returns null when the board field is malformed (wrong slash count)", () => {
    const url = "https://lichess.org/analysis/standard/rnbqkbnr/8_w_-_-_0_1";
    expect(fenFromAnalysisUrl(url)).toBeNull();
  });
});

describe("placementFromVisualGrid round-trips with the board", () => {
  const fens = [
    START_FEN,
    "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1",
    "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
  ];

  for (const fen of fens) {
    const placement = fen.split(" ")[0];

    it(`white orientation reproduces "${placement}"`, () => {
      const board = parseFen(fen);
      const grid = boardToVisualGrid(board.squares, "white");
      expect(placementFromVisualGrid(grid, "white")).toBe(placement);
    });

    it(`black orientation reproduces "${placement}"`, () => {
      const board = parseFen(fen);
      const grid = boardToVisualGrid(board.squares, "black");
      expect(placementFromVisualGrid(grid, "black")).toBe(placement);
    });
  }

  it("rejects a non-8x8 grid", () => {
    expect(() => placementFromVisualGrid([[null]], "white")).toThrow(/8x8/);
  });
});

describe("playerColorFromOrientation", () => {
  it("equals orientation", () => {
    expect(playerColorFromOrientation("white")).toBe("white");
    expect(playerColorFromOrientation("black")).toBe("black");
  });
});
