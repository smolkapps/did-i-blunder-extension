export type Color = "white" | "black";

/** Board orientation: which color is at the bottom of the screen. */
export type Orientation = Color;

/**
 * A Stockfish evaluation of a position, always from the side-to-move's
 * perspective in centipawns, OR a forced mate in N (positive = side to
 * move mates, negative = side to move gets mated).
 */
export interface RawEval {
  /** Centipawn score from side-to-move POV. Undefined if `mate` is set. */
  cp?: number;
  /** Mate in N from side-to-move POV. Undefined if `cp` is set. */
  mate?: number;
}

/**
 * An evaluation normalized to a fixed reference color (e.g. always from
 * White's POV, or always from "my" POV). Positive = good for that color.
 */
export interface NormalizedEval {
  /** Centipawns from the reference color's POV. Mate is encoded as a huge cp. */
  cp: number;
  /** Present iff this was a forced mate. Positive = ref color mates. */
  mate?: number;
}

export type BlunderSeverity = "none" | "inaccuracy" | "mistake" | "blunder";

export interface MoveJudgment {
  severity: BlunderSeverity;
  /** Centipawn loss from the mover's POV (>=0). Capped for mate swings. */
  centipawnLoss: number;
  /** Eval before the move, from the mover's POV. */
  before: NormalizedEval;
  /** Eval after the move, from the mover's POV. */
  after: NormalizedEval;
}

export interface EngineEvaluation {
  fen: string;
  depth: number;
  raw: RawEval;
  /** Best UCI move recommended by the engine for this position, if reported. */
  bestMove?: string;
}

/** Abstraction over Stockfish so logic is testable with a mock. */
export interface Evaluator {
  evaluate(fen: string, depth: number): Promise<EngineEvaluation>;
}

export interface BlunderThresholds {
  /** cp loss >= this is an inaccuracy. */
  inaccuracy: number;
  /** cp loss >= this is a mistake. */
  mistake: number;
  /** cp loss >= this is a blunder. */
  blunder: number;
}

/** Message protocol between content script and background worker. */
export type Message =
  | { type: "EVALUATE"; fen: string; depth: number }
  | { type: "EVALUATE_RESULT"; evaluation: EngineEvaluation }
  | { type: "EVALUATE_ERROR"; error: string }
  | { type: "PING" }
  | { type: "PONG"; engineReady: boolean };
