import type { Color } from "../types";

/** A parsed FEN board: 8x8 grid, rank 8 (index 0) at top, file a (index 0) at left. */
export interface ParsedBoard {
  /** board[rankIdx][fileIdx]; rankIdx 0 = rank 8, fileIdx 0 = file a. */
  squares: (string | null)[][];
  sideToMove: Color;
  castling: string;
  enPassant: string;
  halfmove: number;
  fullmove: number;
}

const STARTING_FEN =
  "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

export const START_FEN = STARTING_FEN;

/**
 * Parse a FEN string into a board structure. Throws on malformed input.
 */
export function parseFen(fen: string): ParsedBoard {
  const trimmed = fen.trim();
  const parts = trimmed.split(/\s+/);
  if (parts.length < 1 || parts[0].length === 0) {
    throw new Error(`Invalid FEN: empty board field in "${fen}"`);
  }
  const [
    placement,
    active = "w",
    castling = "-",
    enPassant = "-",
    halfmove = "0",
    fullmove = "1",
  ] = parts;

  const ranks = placement.split("/");
  if (ranks.length !== 8) {
    throw new Error(
      `Invalid FEN: expected 8 ranks, got ${ranks.length} in "${fen}"`
    );
  }

  const squares: (string | null)[][] = [];
  for (const rank of ranks) {
    const row: (string | null)[] = [];
    for (const ch of rank) {
      if (ch >= "1" && ch <= "8") {
        const n = Number(ch);
        for (let i = 0; i < n; i++) row.push(null);
      } else if (/[prnbqkPRNBQK]/.test(ch)) {
        row.push(ch);
      } else {
        throw new Error(`Invalid FEN: bad piece char "${ch}" in "${fen}"`);
      }
    }
    if (row.length !== 8) {
      throw new Error(
        `Invalid FEN: rank "${rank}" has ${row.length} squares (need 8)`
      );
    }
    squares.push(row);
  }

  if (active !== "w" && active !== "b") {
    throw new Error(`Invalid FEN: side-to-move "${active}" must be w or b`);
  }

  return {
    squares,
    sideToMove: active === "w" ? "white" : "black",
    castling,
    enPassant,
    halfmove: Number.parseInt(halfmove, 10) || 0,
    fullmove: Number.parseInt(fullmove, 10) || 1,
  };
}

/**
 * The piece on a given algebraic square (e.g. "a1", "h8"), or null.
 */
export function pieceAt(board: ParsedBoard, square: string): string | null {
  const { fileIdx, rankIdx } = squareToIndices(square);
  return board.squares[rankIdx][fileIdx];
}

/** Convert "a1".."h8" to grid indices (rankIdx 0 = rank 8, fileIdx 0 = file a). */
export function squareToIndices(square: string): {
  fileIdx: number;
  rankIdx: number;
} {
  if (!/^[a-h][1-8]$/.test(square)) {
    throw new Error(`Invalid square: "${square}"`);
  }
  const fileIdx = square.charCodeAt(0) - "a".charCodeAt(0);
  const rank = Number(square[1]);
  const rankIdx = 8 - rank;
  return { fileIdx, rankIdx };
}
