import type {
  BlunderThresholds,
  Color,
  Evaluator,
  MoveJudgment,
  NormalizedEval,
} from "../types";
import { DEFAULT_THRESHOLDS, judgeMove, normalize } from "./eval";
import { parseFen } from "./fen";

/**
 * Tracks a live game: each time a new position (FEN) appears, evaluate it
 * and — if it is the result of *our* opponent-affecting move — judge
 * whether the side that just moved blundered. We track per-side so we can
 * judge both our moves (to warn us) and the opponent's (informational,
 * inverse logic).
 *
 * Design: keep the previous evaluation around. When a new FEN arrives, the
 * side that just moved is the OPPOSITE of the new side-to-move. We compare
 * the previous eval (normalized to the mover's POV) with the new eval
 * (also normalized to the mover's POV).
 */
export interface TrackerOptions {
  /** The human player's color, for "did *I* blunder" highlighting. */
  myColor: Color;
  depth?: number;
  thresholds?: BlunderThresholds;
}

export interface TrackedMove {
  /** Color that just moved. */
  mover: Color;
  /** True if this was the human player's move. */
  isMine: boolean;
  judgment: MoveJudgment;
  fenBefore: string;
  fenAfter: string;
  /** Best UCI move that was available in `fenBefore`, if reported by engine. */
  bestMove?: string;
}

export class GameTracker {
  private readonly evaluator: Evaluator;
  private readonly depth: number;
  private readonly thresholds: BlunderThresholds;
  readonly myColor: Color;

  private prevFen: string | null = null;
  /** Previous position's eval, normalized to White POV (stable reference). */
  private prevEvalWhite: NormalizedEval | null = null;
  private prevBestMove: string | undefined = undefined;

  constructor(evaluator: Evaluator, opts: TrackerOptions) {
    this.evaluator = evaluator;
    this.myColor = opts.myColor;
    this.depth = opts.depth ?? 14;
    this.thresholds = opts.thresholds ?? DEFAULT_THRESHOLDS;
  }

  /**
   * Feed the latest position. Returns a TrackedMove if a move was detected
   * and judged (i.e. this isn't the first position), else null.
   */
  async onPosition(fen: string): Promise<TrackedMove | null> {
    const board = parseFen(fen);
    const sideToMove = board.sideToMove;
    const mover: Color = sideToMove === "white" ? "black" : "white";

    const ev = await this.evaluator.evaluate(fen, this.depth);
    // Normalize the new eval to White POV for stable storage.
    const newEvalWhite = normalize(ev.raw, sideToMove, "white");

    let result: TrackedMove | null = null;

    if (this.prevFen !== null && this.prevEvalWhite !== null) {
      // Express both evals from the mover's POV and judge.
      const beforeMover: NormalizedEval = toPov(this.prevEvalWhite, mover);
      const afterMover: NormalizedEval = toPov(newEvalWhite, mover);
      const judgment = judgeMove(beforeMover, afterMover, this.thresholds);
      result = {
        mover,
        isMine: mover === this.myColor,
        judgment,
        fenBefore: this.prevFen,
        fenAfter: fen,
        ...(this.prevBestMove ? { bestMove: this.prevBestMove } : {}),
      };
    }

    this.prevFen = fen;
    this.prevEvalWhite = newEvalWhite;
    this.prevBestMove =
      ev.bestMove && ev.bestMove !== "0000" ? ev.bestMove : undefined;
    return result;
  }

  /** Reset between games. */
  reset(): void {
    this.prevFen = null;
    this.prevEvalWhite = null;
    this.prevBestMove = undefined;
  }
}

/** Convert a White-POV normalized eval to a given color's POV. */
function toPov(white: NormalizedEval, color: Color): NormalizedEval {
  if (color === "white") return white;
  return {
    cp: -white.cp,
    ...(white.mate !== undefined ? { mate: -white.mate } : {}),
  };
}
