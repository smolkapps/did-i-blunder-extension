import type {
  BlunderSeverity,
  BlunderThresholds,
  Color,
  MoveJudgment,
  NormalizedEval,
  RawEval,
} from "../types";

/**
 * A mate is worth more than any material score. We encode mate-in-N as a
 * large centipawn value that still ranks closer mates above farther ones,
 * so eval swings are comparable across cp and mate evals.
 */
export const MATE_VALUE = 100_000;
/** Per-ply discount so mate-in-1 > mate-in-5 numerically. */
const MATE_PLY_DISCOUNT = 100;
/** Loss is capped so a single mate flip doesn't dwarf everything. */
export const MAX_CP_LOSS = 1500;

export const DEFAULT_THRESHOLDS: BlunderThresholds = {
  inaccuracy: 50,
  mistake: 100,
  blunder: 200,
};

/** Convert a mate-in-N (from some POV) to a signed centipawn-equivalent. */
export function mateToCp(mate: number): number {
  if (mate === 0) return 0;
  const magnitude = MATE_VALUE - Math.min(Math.abs(mate), 999) * MATE_PLY_DISCOUNT;
  return mate > 0 ? magnitude : -magnitude;
}

/**
 * Normalize a raw engine eval (always from the side-to-move's POV) to a
 * fixed reference color's POV.
 *
 * @param raw          engine eval from side-to-move POV
 * @param sideToMove   whose turn it was in the evaluated position
 * @param refColor     the color we want the eval expressed for
 */
export function normalize(
  raw: RawEval,
  sideToMove: Color,
  refColor: Color
): NormalizedEval {
  let cp: number;
  let mate: number | undefined;

  if (raw.mate !== undefined) {
    mate = raw.mate;
    cp = mateToCp(raw.mate);
  } else if (raw.cp !== undefined) {
    cp = raw.cp;
  } else {
    cp = 0;
  }

  // Flip sign if the reference color is not the side to move.
  if (refColor !== sideToMove) {
    cp = -cp;
    if (mate !== undefined) mate = -mate;
  }

  return mate !== undefined ? { cp, mate } : { cp };
}

/** Clamp helper for centipawn loss. */
function clampLoss(loss: number): number {
  if (loss < 0) return 0;
  return Math.min(loss, MAX_CP_LOSS);
}

function classify(
  centipawnLoss: number,
  thresholds: BlunderThresholds
): BlunderSeverity {
  if (centipawnLoss >= thresholds.blunder) return "blunder";
  if (centipawnLoss >= thresholds.mistake) return "mistake";
  if (centipawnLoss >= thresholds.inaccuracy) return "inaccuracy";
  return "none";
}

/**
 * Judge a single move. The two evals must both be normalized to the
 * *mover's* POV: `before` is the eval of the position with the mover to
 * move, `after` is the eval of the resulting position (still expressed
 * from the mover's POV). A blunder is a large drop in the mover's eval.
 *
 * Note: after a move it is the OPPONENT to move, so the engine's raw
 * `after` eval is from the opponent's POV — the caller must normalize it
 * to the mover's POV before passing it here (see `judgeFromRaw`).
 */
export function judgeMove(
  before: NormalizedEval,
  after: NormalizedEval,
  thresholds: BlunderThresholds = DEFAULT_THRESHOLDS
): MoveJudgment {
  const rawLoss = before.cp - after.cp; // positive = mover's eval dropped
  const centipawnLoss = clampLoss(rawLoss);
  return {
    severity: classify(centipawnLoss, thresholds),
    centipawnLoss,
    before,
    after,
  };
}

/**
 * End-to-end judgment from raw engine evals.
 *
 * @param rawBefore  engine eval of the position BEFORE the move
 *                   (side to move = the mover)
 * @param rawAfter   engine eval of the position AFTER the move
 *                   (side to move = the opponent)
 * @param mover      the color that made the move
 */
export function judgeFromRaw(
  rawBefore: RawEval,
  rawAfter: RawEval,
  mover: Color,
  thresholds: BlunderThresholds = DEFAULT_THRESHOLDS
): MoveJudgment {
  // Before: side to move IS the mover.
  const before = normalize(rawBefore, mover, mover);
  // After: side to move is the OPPONENT; normalize to the mover's POV.
  const opponent: Color = mover === "white" ? "black" : "white";
  const after = normalize(rawAfter, opponent, mover);
  return judgeMove(before, after, thresholds);
}

/** Human-readable centipawn-or-mate string from a normalized eval, +/-. */
export function formatEval(e: NormalizedEval): string {
  if (e.mate !== undefined) {
    const n = Math.abs(e.mate);
    return e.mate > 0 ? `#${n}` : `#-${n}`;
  }
  const pawns = e.cp / 100;
  const sign = pawns > 0 ? "+" : "";
  return `${sign}${pawns.toFixed(1)}`;
}
