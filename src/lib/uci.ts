import type { RawEval } from "../types";

export interface UciInfo {
  depth?: number;
  /** Eval from side-to-move POV. */
  score?: RawEval;
  /** Principal variation (UCI moves). */
  pv?: string[];
  /** Nodes searched. */
  nodes?: number;
  multipv?: number;
}

/**
 * Parse a single Stockfish UCI `info` line, e.g.:
 *   "info depth 18 seldepth 24 multipv 1 score cp 34 nodes 1234 pv e2e4 e7e5"
 *   "info depth 12 score mate 3 pv f3f7 g8h8 f7f8"
 *
 * Returns null for lines that aren't `info` lines with a score.
 */
export function parseInfoLine(line: string): UciInfo | null {
  const tokens = line.trim().split(/\s+/);
  if (tokens[0] !== "info") return null;

  const info: UciInfo = {};
  for (let i = 1; i < tokens.length; i++) {
    const t = tokens[i];
    switch (t) {
      case "depth":
        info.depth = Number(tokens[++i]);
        break;
      case "multipv":
        info.multipv = Number(tokens[++i]);
        break;
      case "nodes":
        info.nodes = Number(tokens[++i]);
        break;
      case "score": {
        const kind = tokens[++i];
        const val = Number(tokens[++i]);
        if (kind === "cp") info.score = { cp: val };
        else if (kind === "mate") info.score = { mate: val };
        break;
      }
      case "pv": {
        // The rest of the line is the PV.
        info.pv = tokens.slice(i + 1);
        i = tokens.length;
        break;
      }
      default:
        break;
    }
  }

  if (!info.score && info.pv === undefined && info.depth === undefined) {
    return null;
  }
  return info;
}

/**
 * Parse a "bestmove" line, e.g. "bestmove e2e4 ponder e7e5".
 * Returns the best move (UCI) or null. "(none)" means no legal move.
 */
export function parseBestMove(line: string): string | null {
  const tokens = line.trim().split(/\s+/);
  if (tokens[0] !== "bestmove") return null;
  const move = tokens[1];
  if (!move || move === "(none)") return null;
  return move;
}

/**
 * Given a stream of UCI lines from a single search, extract the deepest
 * `info` line that carries a score (the final/best one), plus the
 * bestmove if present. This is the typical "evaluate to depth D" result.
 */
export function collectSearchResult(lines: string[]): {
  bestInfo: UciInfo | null;
  bestMove: string | null;
} {
  let bestInfo: UciInfo | null = null;
  let bestMove: string | null = null;
  for (const line of lines) {
    const info = parseInfoLine(line);
    if (info && info.score) {
      // Prefer the line with the greatest depth; ties keep the latest.
      if (
        !bestInfo ||
        (info.depth ?? 0) >= (bestInfo.depth ?? 0)
      ) {
        bestInfo = info;
      }
    }
    const bm = parseBestMove(line);
    if (bm) bestMove = bm;
  }
  return { bestInfo, bestMove };
}
