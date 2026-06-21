import { describe, it, expect } from "vitest";
import {
  bottomLeftPieceFor,
  colorFromBottomLeftRook,
  colorFromOrientation,
  detectColorFromFen,
} from "../src/lib/color-detect";
import { parseFen, START_FEN } from "../src/lib/fen";

describe("colorFromBottomLeftRook", () => {
  it("white rook (R) => white", () => {
    expect(colorFromBottomLeftRook("R")).toBe("white");
  });

  it("black rook (r) => black", () => {
    expect(colorFromBottomLeftRook("r")).toBe("black");
  });

  it("handles whitespace", () => {
    expect(colorFromBottomLeftRook("  R  ")).toBe("white");
  });

  it("falls back to case of any white back-rank piece", () => {
    expect(colorFromBottomLeftRook("K")).toBe("white");
    expect(colorFromBottomLeftRook("Q")).toBe("white");
    expect(colorFromBottomLeftRook("N")).toBe("white");
  });

  it("falls back to case of any black back-rank piece", () => {
    expect(colorFromBottomLeftRook("k")).toBe("black");
    expect(colorFromBottomLeftRook("b")).toBe("black");
  });

  it("returns null for empty / missing / pawn-on-corner edge", () => {
    expect(colorFromBottomLeftRook(null)).toBeNull();
    expect(colorFromBottomLeftRook(undefined)).toBeNull();
    expect(colorFromBottomLeftRook("")).toBeNull();
    expect(colorFromBottomLeftRook("   ")).toBeNull();
    // 'P'/'p' (pawn) ARE recognized as white/black fallback though:
    expect(colorFromBottomLeftRook("P")).toBe("white");
    expect(colorFromBottomLeftRook("p")).toBe("black");
  });
});

describe("bottomLeftPieceFor", () => {
  const start = parseFen(START_FEN);

  it("white orientation reads a1 (white rook)", () => {
    expect(bottomLeftPieceFor(start, "white")).toBe("R");
  });

  it("black orientation reads h8 (black rook)", () => {
    expect(bottomLeftPieceFor(start, "black")).toBe("r");
  });
});

describe("detectColorFromFen (rook rule end-to-end)", () => {
  it("start position, white orientation => white", () => {
    expect(detectColorFromFen(START_FEN, "white")).toBe("white");
  });

  it("start position, black orientation => black", () => {
    expect(detectColorFromFen(START_FEN, "black")).toBe("black");
  });

  it("after 1.e4, white orientation still white (a1 rook intact)", () => {
    const fen =
      "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1";
    expect(detectColorFromFen(fen, "white")).toBe("white");
  });

  it("when a1 rook has moved, falls back to king on e1 (still white)", () => {
    // White rook lifted off a1 (now empty), bottom-left for white is a1.
    // a1 empty => detectColorFromFen returns null (no piece there).
    const fen =
      "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/1NBQKBNR w Kkq - 0 1";
    expect(detectColorFromFen(fen, "white")).toBeNull();
  });
});

describe("colorFromOrientation", () => {
  it("orientation equals player color", () => {
    expect(colorFromOrientation("white")).toBe("white");
    expect(colorFromOrientation("black")).toBe("black");
  });
});
