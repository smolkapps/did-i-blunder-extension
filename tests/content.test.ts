import { describe, it, expect } from "vitest";
import { readChessgroundPlacement, type ChessgroundPiece } from "../src/content/chessground-reader";
import { judgmentToastHtml } from "../src/content/overlay";
import { parseFen, START_FEN } from "../src/lib/fen";
import { judgeFromRaw } from "../src/lib/eval";

/**
 * Build chessground piece descriptors for the starting position (white
 * orientation). Square size = 64px. Row 0 (rank 8) is black back rank at
 * y=0; row 7 (rank 1) is white back rank at y=448.
 */
function startingPieces(squareSize: number): ChessgroundPiece[] {
  const board = parseFen(START_FEN);
  const pieces: ChessgroundPiece[] = [];
  const nameByChar: Record<string, string> = {
    p: "black pawn", n: "black knight", b: "black bishop",
    r: "black rook", q: "black queen", k: "black king",
    P: "white pawn", N: "white knight", B: "white bishop",
    R: "white rook", Q: "white queen", K: "white king",
  };
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const ch = board.squares[r][c];
      if (!ch) continue;
      pieces.push({
        className: nameByChar[ch],
        x: c * squareSize,
        y: r * squareSize,
      });
    }
  }
  return pieces;
}

describe("readChessgroundPlacement", () => {
  it("reconstructs the starting placement (white orientation)", () => {
    const pieces = startingPieces(64);
    expect(readChessgroundPlacement(pieces, 64, "white")).toBe(
      START_FEN.split(" ")[0]
    );
  });

  it("tolerates sub-pixel translate offsets via rounding", () => {
    const pieces = startingPieces(64).map((p) => ({
      ...p,
      x: p.x + 0.3,
      y: p.y - 0.4,
    }));
    expect(readChessgroundPlacement(pieces, 64, "white")).toBe(
      START_FEN.split(" ")[0]
    );
  });

  it("ignores pieces translated off-board", () => {
    const pieces = [
      ...startingPieces(64),
      { className: "white pawn", x: 64 * 9, y: 0 }, // off-board (col 9)
    ];
    expect(readChessgroundPlacement(pieces, 64, "white")).toBe(
      START_FEN.split(" ")[0]
    );
  });

  it("works for black orientation (reverses axes)", () => {
    // For black orientation, chessground flips: white back rank sits at the
    // BOTTOM still in screen px, but our helper maps row/col then
    // placementFromVisualGrid un-flips. We build pieces from a black-oriented
    // visual layout and expect the canonical placement back.
    const board = parseFen(START_FEN);
    const squareSize = 64;
    const nameByChar: Record<string, string> = {
      p: "black pawn", n: "black knight", b: "black bishop",
      r: "black rook", q: "black queen", k: "black king",
      P: "white pawn", N: "white knight", B: "white bishop",
      R: "white rook", Q: "white queen", K: "white king",
    };
    const pieces: ChessgroundPiece[] = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const ch = board.squares[r][c];
        if (!ch) continue;
        // Black orientation visual position = mirror of standard.
        const visRow = 7 - r;
        const visCol = 7 - c;
        pieces.push({
          className: nameByChar[ch],
          x: visCol * squareSize,
          y: visRow * squareSize,
        });
      }
    }
    expect(readChessgroundPlacement(pieces, squareSize, "black")).toBe(
      START_FEN.split(" ")[0]
    );
  });

  it("rejects a non-positive square size", () => {
    expect(() => readChessgroundPlacement([], 0, "white")).toThrow(/squareSize/);
  });
});

describe("judgmentToastHtml", () => {
  it("describes my blunder", () => {
    const j = judgeFromRaw({ cp: 0 }, { cp: 500 }, "white");
    const html = judgmentToastHtml(j, true);
    expect(html).toContain("You");
    expect(html).toContain("Blunder");
    expect(html).toContain("0.0");
    expect(html).toContain("-5.0"); // after, from white POV
    expect(html).toContain("−5.0"); // loss (unicode minus)
  });

  it("describes an opponent inaccuracy", () => {
    const j = judgeFromRaw({ cp: 0 }, { cp: 60 }, "black");
    const html = judgmentToastHtml(j, false);
    expect(html).toContain("Opponent");
    expect(html).toContain("Inaccuracy");
  });
});
