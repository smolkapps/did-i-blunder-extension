/**
 * Simple material evaluation in centipawns. This mirrors the logic in the
 * bundled fallback engine (public/engine/stockfish.js) so it can be unit
 * tested. The real Stockfish replaces the bundled engine for strong play;
 * this is the floor that ships in-repo.
 */
import type { RawEval } from "../types";
import { parseFen } from "./fen";

export const PIECE_VALUE: Record<string, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 0,
};

/**
 * Material balance from the side-to-move's POV, in centipawns.
 * Positive = side to move is up material.
 */
export function materialEvalCp(fen: string): number {
  const board = parseFen(fen);
  let white = 0;
  let black = 0;
  for (const row of board.squares) {
    for (const cell of row) {
      if (!cell) continue;
      const lower = cell.toLowerCase();
      const v = PIECE_VALUE[lower];
      if (v === undefined) continue;
      if (cell === lower) black += v;
      else white += v;
    }
  }
  const diff = white - black; // white POV
  return board.sideToMove === "white" ? diff : -diff;
}

export function materialRawEval(fen: string): RawEval {
  return { cp: materialEvalCp(fen) };
}
