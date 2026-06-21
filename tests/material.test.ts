import { describe, it, expect } from "vitest";
import { materialEvalCp, materialRawEval, PIECE_VALUE } from "../src/lib/material";
import { START_FEN } from "../src/lib/fen";

describe("materialEvalCp", () => {
  it("is 0 for the starting position", () => {
    expect(materialEvalCp(START_FEN)).toBe(0);
  });

  it("counts a side up a queen (white to move)", () => {
    // White has an extra queen vs the start: remove black's queen.
    const fen = "rnb1kbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
    expect(materialEvalCp(fen)).toBe(PIECE_VALUE.q);
  });

  it("is from side-to-move POV (black up a rook, black to move)", () => {
    // Remove a white rook; black to move => positive for black.
    const fen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/1NBQKBNR b Kkq - 0 1";
    expect(materialEvalCp(fen)).toBe(PIECE_VALUE.r);
  });

  it("flips sign with side to move", () => {
    // White up a knight; if white to move => +320, if black to move => -320.
    const whiteUpKnight =
      "r1bqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
    const whiteUpKnightBlackMove =
      "r1bqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR b KQkq - 0 1";
    expect(materialEvalCp(whiteUpKnight)).toBe(PIECE_VALUE.n);
    expect(materialEvalCp(whiteUpKnightBlackMove)).toBe(-PIECE_VALUE.n);
  });

  it("materialRawEval wraps the cp value", () => {
    expect(materialRawEval(START_FEN)).toEqual({ cp: 0 });
  });
});
