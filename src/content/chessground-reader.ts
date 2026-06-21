import type { Orientation } from "../types";
import { fenCharFromPieceRef } from "../lib/ocr-fen";
import { placementFromVisualGrid } from "../lib/lichess";

/**
 * Read a position FEN-placement field from a chessground board (used by
 * Lichess). Chessground draws each piece as an element with a class like
 * "white rook" positioned via `transform: translate(Xpx, Ypx)`. The board
 * is 8 squares wide/tall; we bucket each piece into a 0..7 column/row by
 * its translate offset relative to the square size.
 *
 * This function is DOM-light: it takes already-extracted piece descriptors
 * (their class string + x/y translate in px) and the square size, so the
 * geometry math is unit-testable. The actual DOM querying lives in the
 * content script.
 */
export interface ChessgroundPiece {
  /** e.g. "white rook" or "black king". */
  className: string;
  /** translateX in px relative to the board's top-left. */
  x: number;
  /** translateY in px relative to the board's top-left. */
  y: number;
}

export function readChessgroundPlacement(
  pieces: ChessgroundPiece[],
  squareSize: number,
  orientation: Orientation
): string {
  if (squareSize <= 0) {
    throw new Error("readChessgroundPlacement: squareSize must be > 0");
  }
  const grid: (string | null)[][] = Array.from({ length: 8 }, () =>
    Array<string | null>(8).fill(null)
  );

  for (const p of pieces) {
    const col = Math.round(p.x / squareSize);
    const row = Math.round(p.y / squareSize);
    if (col < 0 || col > 7 || row < 0 || row > 7) continue;
    const fenChar = fenCharFromPieceRef(p.className);
    if (fenChar) grid[row][col] = fenChar;
  }

  return placementFromVisualGrid(grid, orientation);
}
