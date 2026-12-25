/**
 * Generic content script for non-Lichess chess sites (chess.com, etc.).
 * Many sites render pieces as elements whose class/src encodes the piece
 * code (e.g. "piece wr square-11"). We map those to a FEN via the OCR-FEN
 * module's `fenCharFromPieceRef`. As a last resort a screenshot-based
 * pixel classifier exists in the lib, but DOM piece refs cover the common
 * sites and avoid heavy canvas work.
 */
import { GameTracker } from "../lib/game-tracker";
import { detectColorFromFen, colorFromOrientation } from "../lib/color-detect";
import {
  buildFen,
  fenCharFromPieceRef,
  squaresToPlacement,
  type RecognizedSquare,
} from "../lib/ocr-fen";
import { parseSquareCode, fileRankToVisual } from "../lib/chesscom";
import { BackgroundEvaluator } from "./messaging";
import { showJudgment } from "./overlay";
import type { Color, Orientation } from "../types";

const evaluator = new BackgroundEvaluator();
let tracker: GameTracker | null = null;
let lastPlacement = "";
let observedPlies = 0;

function detectOrientation(): Orientation {
  // chess.com adds "flipped" to the board element when viewing as black.
  const board = document.querySelector(".board, wc-chess-board, chess-board");
  if (board && board.classList.contains("flipped")) return "black";
  return "white";
}

function readSquares(orientation: Orientation): RecognizedSquare[] {
  const pieceEls = document.querySelectorAll<HTMLElement>(
    ".piece, [class*='piece']"
  );
  const squares: RecognizedSquare[] = [];
  for (const el of pieceEls) {
    const cls = el.className;
    const fenChar = fenCharFromPieceRef(cls);
    if (!fenChar) continue;
    const sq = parseSquareCode(cls);
    if (!sq) continue;
    const { row, col } = fileRankToVisual(sq, orientation);
    squares.push({ row, col, piece: fenChar });
  }
  return squares;
}

async function onBoardChange(): Promise<void> {
  const orientation = detectOrientation();
  const squares = readSquares(orientation);
  if (squares.length === 0) return;

  let placement: string;
  try {
    placement = squaresToPlacement(squares, orientation);
  } catch {
    return;
  }
  if (placement === lastPlacement) return;
  lastPlacement = placement;

  const startFen = buildFen(placement, { sideToMove: "w" });
  const myColor: Color =
    detectColorFromFen(startFen, orientation) ??
    colorFromOrientation(orientation);

  if (!tracker || tracker.myColor !== myColor) {
    tracker = new GameTracker(evaluator, { myColor, depth: 13 });
    observedPlies = 0;
  }

  const whiteToMove = observedPlies % 2 === 0;
  observedPlies += 1;
  const fen = buildFen(placement, { sideToMove: whiteToMove ? "w" : "b" });

  try {
    const move = await tracker.onPosition(fen);
    if (move) {
      showJudgment(move.judgment, {
        isMine: move.isMine,
        bestMove: move.bestMove,
      });
    }
  } catch (err) {
    console.debug("[did-i-blunder] eval failed:", err);
  }
}

function start(): void {
  const board = document.querySelector(
    ".board, wc-chess-board, chess-board, .boards"
  );
  if (!board) {
    setTimeout(start, 1500);
    return;
  }
  const observer = new MutationObserver(() => void onBoardChange());
  observer.observe(board, {
    subtree: true,
    attributes: true,
    attributeFilter: ["class", "style"],
    childList: true,
  });
  void onBoardChange();
}

start();
