import type { Orientation } from "../types";
import { placementFromVisualGrid } from "./lichess";

/**
 * Board-image OCR-to-FEN fallback for sites that don't expose the position
 * in the DOM/API. Many chess sites (notably chess.com piece sets) render
 * each piece as an <img>/<svg> whose src/href contains a piece code like
 * "wr" (white rook) or "bk" (black king). When that's available we don't
 * need pixel OCR at all — we map the code to a FEN char. True pixel OCR is
 * a heavier path; this module covers the common, reliable case plus a
 * generic feature-vector classifier for screenshots.
 */

const CODE_TO_FEN: Record<string, string> = {
  wp: "P", wn: "N", wb: "B", wr: "R", wq: "Q", wk: "K",
  bp: "p", bn: "n", bb: "b", br: "r", bq: "q", bk: "k",
};

/**
 * Extract a piece code like "wr"/"bk" from a piece element's identifying
 * string (img src, background-image url, svg href, or class name). Returns
 * the FEN char or null if nothing recognizable is found.
 *
 * Handles common formats:
 *   ".../wr.png", ".../150/wr.png", "piece white rook", "wp"
 */
export function fenCharFromPieceRef(ref: string): string | null {
  if (!ref) return null;
  const lower = ref.toLowerCase();

  // 1) Two-letter code "wr", "bk" as a standalone token or filename.
  const codeMatch = lower.match(/(?:^|[\/_\-=])([wb][pnbrqk])(?:\.|[\/_\-]|$)/);
  if (codeMatch) {
    const code = codeMatch[1];
    if (code in CODE_TO_FEN) return CODE_TO_FEN[code];
  }

  // 2) Word form: "white rook", "black knight".
  const color = lower.includes("white")
    ? "w"
    : lower.includes("black")
      ? "b"
      : null;
  if (color) {
    const piece =
      lower.includes("king")
        ? "k"
        : lower.includes("queen")
          ? "q"
          : lower.includes("rook")
            ? "r"
            : lower.includes("bishop")
              ? "b"
              : lower.includes("knight")
                ? "n"
                : lower.includes("pawn")
                  ? "p"
                  : null;
    if (piece) {
      const code = `${color}${piece}`;
      if (code in CODE_TO_FEN) return CODE_TO_FEN[code];
    }
  }

  return null;
}

/**
 * One recognized square: its on-screen row/col (0-based from top-left as
 * drawn) and the FEN char (or null for empty).
 */
export interface RecognizedSquare {
  row: number;
  col: number;
  piece: string | null;
}

/**
 * Assemble a placement FEN field from recognized squares. Missing squares
 * are treated as empty. Validates the 8x8 bounds.
 */
export function squaresToPlacement(
  squares: RecognizedSquare[],
  orientation: Orientation
): string {
  const grid: (string | null)[][] = Array.from({ length: 8 }, () =>
    Array<string | null>(8).fill(null)
  );
  for (const sq of squares) {
    if (sq.row < 0 || sq.row > 7 || sq.col < 0 || sq.col > 7) {
      throw new Error(
        `squaresToPlacement: square out of bounds (${sq.row},${sq.col})`
      );
    }
    grid[sq.row][sq.col] = sq.piece;
  }
  return placementFromVisualGrid(grid, orientation);
}

/**
 * Build a full FEN from a placement field plus game state. Side-to-move
 * and counters often aren't recoverable from an image, so we default to
 * white-to-move / full rights unless told otherwise. Callers that know the
 * turn (e.g. from a move highlight) should pass it.
 */
export function buildFen(
  placement: string,
  opts: {
    sideToMove?: "w" | "b";
    castling?: string;
    enPassant?: string;
    halfmove?: number;
    fullmove?: number;
  } = {}
): string {
  const {
    sideToMove = "w",
    castling = "-",
    enPassant = "-",
    halfmove = 0,
    fullmove = 1,
  } = opts;
  return `${placement} ${sideToMove} ${castling} ${enPassant} ${halfmove} ${fullmove}`;
}

// ----- Generic pixel classifier (screenshot fallback) -----

/**
 * A compact feature vector for one square's image: mean luminance plus the
 * fraction of "ink" pixels (dark or saturated) versus the square's
 * background. Empty squares have near-zero ink fraction; pieces have a
 * sizeable blob. White vs black pieces are told apart by the ink's mean
 * luminance (white pieces are bright with dark outline -> higher mean ink
 * luminance than black pieces).
 */
export interface SquareFeatures {
  /** 0..1 fraction of pixels classified as part of a piece. */
  inkFraction: number;
  /** 0..1 mean luminance of the ink pixels (undefined if no ink). */
  inkLuminance: number;
}

export interface ClassifierConfig {
  /** Below this ink fraction the square is empty. */
  emptyThreshold: number;
  /** Ink luminance above this => white piece, else black. */
  whiteLuminanceThreshold: number;
}

export const DEFAULT_CLASSIFIER: ClassifierConfig = {
  emptyThreshold: 0.05,
  whiteLuminanceThreshold: 0.5,
};

/**
 * Classify a square as empty / white piece / black piece from features.
 * Returns "empty" | "white" | "black". This is intentionally coarse: it
 * recovers occupancy and color, which (combined with move tracking or a
 * known opening) is enough to drive eval; full piece-type OCR is a richer
 * model we don't ship here.
 */
export function classifyOccupancy(
  f: SquareFeatures,
  cfg: ClassifierConfig = DEFAULT_CLASSIFIER
): "empty" | "white" | "black" {
  if (f.inkFraction < cfg.emptyThreshold) return "empty";
  return f.inkLuminance >= cfg.whiteLuminanceThreshold ? "white" : "black";
}
