/**
 * Lichess content script. Observes the chessground board, reads the live
 * position into a FEN, detects our color from the bottom-left rook, and
 * runs each new position through the GameTracker (which asks the background
 * Stockfish for evals). Blunders are announced via an on-page toast.
 */
import { GameTracker } from "../lib/game-tracker";
import { detectColorFromFen, colorFromOrientation } from "../lib/color-detect";
import { orientationFromClassList } from "../lib/lichess";
import { buildFen } from "../lib/ocr-fen";
import { BackgroundEvaluator } from "./messaging";
import {
  readChessgroundPlacement,
  type ChessgroundPiece,
} from "./chessground-reader";
import { showJudgment } from "./overlay";
import type { Color, Orientation } from "../types";

const evaluator = new BackgroundEvaluator();
let tracker: GameTracker | null = null;
let lastFen = "";

function findBoardWrap(): HTMLElement | null {
  return document.querySelector<HTMLElement>(".cg-wrap");
}

function readOrientation(wrap: HTMLElement): Orientation {
  const cls = Array.from(wrap.classList);
  return orientationFromClassList(cls) ?? "white";
}

function readPieces(wrap: HTMLElement): {
  pieces: ChessgroundPiece[];
  squareSize: number;
} {
  const board = wrap.querySelector<HTMLElement>("cg-board") ?? wrap;
  const rect = board.getBoundingClientRect();
  const squareSize = rect.width / 8 || 1;

  const pieceEls = board.querySelectorAll<HTMLElement>("piece");
  const pieces: ChessgroundPiece[] = [];
  for (const el of pieceEls) {
    // chessground sets transform: translate(Xpx, Ypx).
    const t = el.style.transform;
    const m = t.match(/translate\(\s*([-\d.]+)px,\s*([-\d.]+)px/);
    if (!m) continue;
    pieces.push({
      className: el.className,
      x: Number.parseFloat(m[1]),
      y: Number.parseFloat(m[2]),
    });
  }
  return { pieces, squareSize };
}

/**
 * Infer side-to-move from move count: the starting position is white to
 * move; after each detected position change, the side alternates. Since we
 * can't reliably read Lichess's clock turn from the DOM in all views, we
 * track parity from our own observation count starting at the game start.
 */
let observedPlies = 0;

function deriveFen(placement: string): string {
  // Side to move alternates by ply; ply 0 (start) is white.
  const whiteToMove = observedPlies % 2 === 0;
  return buildFen(placement, {
    sideToMove: whiteToMove ? "w" : "b",
  });
}

async function onBoardChange(): Promise<void> {
  const wrap = findBoardWrap();
  if (!wrap) return;

  const orientation = readOrientation(wrap);
  const { pieces, squareSize } = readPieces(wrap);
  if (pieces.length === 0) return;

  const placement = readChessgroundPlacement(pieces, squareSize, orientation);

  // Determine our color: try the bottom-left rook rule on the start
  // position; otherwise fall back to orientation.
  const startFen = buildFen(placement, { sideToMove: "w" });
  const myColor: Color =
    detectColorFromFen(startFen, orientation) ??
    colorFromOrientation(orientation);

  if (!tracker || tracker.myColor !== myColor) {
    tracker = new GameTracker(evaluator, { myColor, depth: 13 });
    observedPlies = 0;
  }

  const fen = deriveFen(placement);
  const placementOnly = fen.split(" ")[0];
  if (placementOnly === lastFen.split(" ")[0]) return; // no change
  lastFen = fen;
  observedPlies += 1;

  try {
    const move = await tracker.onPosition(fen);
    if (move) {
      showJudgment(move.judgment, {
        isMine: move.isMine,
        bestMove: move.bestMove,
      });
    }
  } catch (err) {
    // Engine not ready / asset missing: stay silent on the page.
    console.debug("[did-i-blunder] eval failed:", err);
  }
}

function start(): void {
  const wrap = findBoardWrap();
  if (!wrap) {
    // Board not present yet; retry shortly (SPA navigation).
    setTimeout(start, 1500);
    return;
  }
  const observer = new MutationObserver(() => {
    void onBoardChange();
  });
  observer.observe(wrap, {
    subtree: true,
    attributes: true,
    attributeFilter: ["style", "class"],
    childList: true,
  });
  void onBoardChange();
}

start();
