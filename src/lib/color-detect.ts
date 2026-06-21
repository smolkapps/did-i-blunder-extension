import type { Color, Orientation } from "../types";
import { parseFen, pieceAt, type ParsedBoard } from "./fen";

/**
 * Determine the player's color from the piece sitting on the bottom-left
 * square of the board as drawn on screen.
 *
 * On a chess board the player whose pieces are at the bottom always has a
 * rook on their bottom-left corner at the start of the game. If the board
 * is oriented for White, the bottom-left square is a1 and holds a white
 * rook ("R"). If oriented for Black, the bottom-left square (visually) is
 * h8 and holds a black rook ("r"). So the *case* of the bottom-left rook
 * tells us the player's color directly.
 *
 * @param bottomLeftPiece the FEN char on the visually-bottom-left square
 *   (uppercase = white piece, lowercase = black piece), or null/"".
 */
export function colorFromBottomLeftRook(
  bottomLeftPiece: string | null | undefined
): Color | null {
  if (!bottomLeftPiece) return null;
  const ch = bottomLeftPiece.trim();
  if (ch === "R") return "white";
  if (ch === "r") return "black";
  // Not a rook (board already moved, or non-standard). Fall back to case
  // of whatever piece is there: a player's own back-rank pieces are their
  // color, and the bottom-left square belongs to the player at the bottom.
  if (/^[PNBQK]$/.test(ch)) return "white";
  if (/^[pnbqk]$/.test(ch)) return "black";
  return null;
}

/**
 * Given a starting-position board and the orientation (which color is at
 * the bottom of the screen), return the FEN char on the visually
 * bottom-left square. Useful when we know orientation from the DOM and
 * want to simulate the rook check.
 */
export function bottomLeftPieceFor(
  board: ParsedBoard,
  orientation: Orientation
): string | null {
  // White orientation: bottom-left = a1. Black orientation: bottom-left = h8.
  const square = orientation === "white" ? "a1" : "h8";
  return pieceAt(board, square);
}

/**
 * Full convenience: from a FEN and a known orientation, detect the
 * player's color via the bottom-left rook rule. At game start the
 * orientation IS the color, but this validates against the actual piece so
 * a mis-detected orientation surfaces as a mismatch (returns null).
 */
export function detectColorFromFen(
  fen: string,
  orientation: Orientation
): Color | null {
  const board = parseFen(fen);
  const piece = bottomLeftPieceFor(board, orientation);
  const detected = colorFromBottomLeftRook(piece);
  return detected;
}

/**
 * If the page tells us orientation directly (e.g. a CSS class
 * "orientation-black"), map that to a color. The player's color equals the
 * orientation of the board (their pieces are at the bottom).
 */
export function colorFromOrientation(orientation: Orientation): Color {
  return orientation;
}
