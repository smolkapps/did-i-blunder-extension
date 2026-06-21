import type { Color, Orientation } from "../types";

/**
 * Lichess renders the board with cg-board / piece elements, and exposes
 * game data in a few places. To keep this testable, the DOM-touching
 * parts take already-extracted strings; the content script wires up the
 * actual `document` queries.
 */

/**
 * Extract orientation from a Lichess board container's class list. Lichess
 * uses ".orientation-white" / ".orientation-black" on the .cg-wrap element.
 */
export function orientationFromClassList(
  classList: string[]
): Orientation | null {
  if (classList.includes("orientation-black")) return "black";
  if (classList.includes("orientation-white")) return "white";
  return null;
}

/**
 * Parse a FEN out of a Lichess "board" data attribute or the analysis
 * URL. Lichess analysis URLs look like:
 *   https://lichess.org/analysis/standard/<fen-with-_-for-spaces>
 * where spaces are encoded as underscores.
 */
export function fenFromAnalysisUrl(url: string): string | null {
  const m = url.match(/\/analysis(?:\/standard)?\/([^?#]+)/);
  if (!m) return null;
  const raw = decodeURIComponent(m[1]).replace(/_/g, " ");
  // Basic shape check: must have at least a board field with 7 slashes.
  if ((raw.match(/\//g) ?? []).length !== 7) return null;
  return raw.trim();
}

/**
 * Lichess game pages embed a PGN-ish move list and sometimes a FEN in the
 * page. A robust, version-independent approach is to read moves from the
 * move list (san) and reconstruct, but for live play the board's current
 * FEN is the source of truth. The content script reads
 * `cg-board`'s pieces; here we map a piece-grid to a board-placement FEN
 * field. `grid` is row-major from the player's TOP-LEFT as drawn
 * (rankIdx 0), each cell a FEN char or null.
 *
 * @param orientation needed to convert screen rows back to ranks a8..h1.
 */
export function placementFromVisualGrid(
  grid: (string | null)[][],
  orientation: Orientation
): string {
  if (grid.length !== 8 || grid.some((r) => r.length !== 8)) {
    throw new Error("placementFromVisualGrid: grid must be 8x8");
  }

  // Screen is drawn with the player's color at the bottom. For white
  // orientation, top row = rank 8, left col = file a (standard FEN order).
  // For black orientation, top row = rank 1, left col = file h, so we
  // reverse rows and columns to get back to standard a8..h1 order.
  const ranks: (string | null)[][] = [];
  for (let r = 0; r < 8; r++) {
    const srcRow = orientation === "white" ? r : 7 - r;
    const row: (string | null)[] = [];
    for (let c = 0; c < 8; c++) {
      const srcCol = orientation === "white" ? c : 7 - c;
      row.push(grid[srcRow][srcCol]);
    }
    ranks.push(row);
  }

  return ranks
    .map((row) => {
      let out = "";
      let empty = 0;
      for (const cell of row) {
        if (cell === null) {
          empty++;
        } else {
          if (empty > 0) {
            out += String(empty);
            empty = 0;
          }
          out += cell;
        }
      }
      if (empty > 0) out += String(empty);
      return out;
    })
    .join("/");
}

/**
 * Detect the player's color on a Lichess game. The simplest reliable
 * signal: the board orientation equals the player's color (Lichess always
 * orients the board so your pieces are at the bottom). For spectators or
 * analysis this is just "side at bottom".
 */
export function playerColorFromOrientation(
  orientation: Orientation
): Color {
  return orientation;
}
