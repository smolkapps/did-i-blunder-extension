import type { Orientation } from "../types";

/**
 * chess.com square-code helpers. chess.com tags each piece element with a
 * class like "square-11" .. "square-88": the first digit is the file
 * (1=a .. 8=h), the second is the rank (1..8). These helpers translate
 * that to the visual row/col our placement builder expects.
 */

export interface FileRank {
  /** 1..8 where 1=a, 8=h. */
  file: number;
  /** 1..8. */
  rank: number;
}

/** Parse a "square-FR" class into file/rank, or null if not present/valid. */
export function parseSquareCode(className: string): FileRank | null {
  const m = className.match(/square-(\d)(\d)/);
  if (!m) return null;
  const file = Number(m[1]);
  const rank = Number(m[2]);
  if (file < 1 || file > 8 || rank < 1 || rank > 8) return null;
  return { file, rank };
}

/**
 * Map a file/rank to the on-screen (row, col) for a given orientation.
 * White orientation: top-left is a8 => row = 8 - rank, col = file - 1.
 * Black orientation: top-left is h1 => row = rank - 1, col = 8 - file.
 */
export function fileRankToVisual(
  fr: FileRank,
  orientation: Orientation
): { row: number; col: number } {
  if (orientation === "white") {
    return { row: 8 - fr.rank, col: fr.file - 1 };
  }
  return { row: fr.rank - 1, col: 8 - fr.file };
}
