import { describe, it, expect } from "vitest";
import { GameTracker } from "../src/lib/game-tracker";
import type {
  EngineEvaluation,
  Evaluator,
  RawEval,
} from "../src/types";
import { parseFen } from "../src/lib/fen";

/**
 * A mock evaluator: returns a scripted raw eval (from side-to-move POV)
 * keyed by FEN. This lets us exercise the whole tracker without Stockfish.
 */
class MockEvaluator implements Evaluator {
  calls: string[] = [];
  constructor(private readonly table: Record<string, RawEval>) {}
  async evaluate(fen: string, depth: number): Promise<EngineEvaluation> {
    this.calls.push(fen);
    const raw = this.table[fen] ?? { cp: 0 };
    return { fen, depth, raw };
  }
}

// FENs only need to be valid + carry the right side-to-move; the mock keys
// on the exact string, so we just need distinct, parseable FENs.
const POS0 = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"; // white to move
const POS1 = "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1"; // black to move
const POS2 = "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2"; // white to move
const POS3 = "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2"; // black to move

describe("GameTracker", () => {
  it("returns null on the first position (no prior to compare)", async () => {
    const ev = new MockEvaluator({ [POS0]: { cp: 20 } });
    const t = new GameTracker(ev, { myColor: "white" });
    expect(await t.onPosition(POS0)).toBeNull();
  });

  it("detects MY blunder and flags isMine", async () => {
    // POS0 white-to-move eval +20 (white good). White moves -> POS1 black to
    // move, eval +400 for black (white tanked). Mover = white = me.
    const ev = new MockEvaluator({
      [POS0]: { cp: 20 },
      [POS1]: { cp: 400 }, // black-to-move POV
    });
    const t = new GameTracker(ev, { myColor: "white" });
    await t.onPosition(POS0);
    const move = await t.onPosition(POS1);
    expect(move).not.toBeNull();
    expect(move!.mover).toBe("white");
    expect(move!.isMine).toBe(true);
    expect(move!.judgment.severity).toBe("blunder");
    expect(move!.judgment.centipawnLoss).toBe(420); // 20 - (-400)
    expect(move!.fenBefore).toBe(POS0);
    expect(move!.fenAfter).toBe(POS1);
  });

  it("detects the OPPONENT's blunder with isMine=false", async () => {
    // I'm white. POS1 black-to-move eval +50 (black slightly better). Black
    // moves -> POS2 white-to-move eval +500 for white. Black blundered.
    const ev = new MockEvaluator({
      [POS1]: { cp: 50 }, // black to move, black +0.5
      [POS2]: { cp: 500 }, // white to move, white +5
    });
    const t = new GameTracker(ev, { myColor: "white" });
    await t.onPosition(POS1);
    const move = await t.onPosition(POS2);
    expect(move!.mover).toBe("black");
    expect(move!.isMine).toBe(false);
    expect(move!.judgment.severity).toBe("blunder");
    // mover=black: before(black POV)=+50, after(black POV)=-500 => loss 550
    expect(move!.judgment.centipawnLoss).toBe(550);
  });

  it("does not flag a solid move", async () => {
    // White to move +30; plays well; black to move and white still +30 =>
    // black POV -30. Loss for white = 30 - 30 = 0.
    const ev = new MockEvaluator({
      [POS0]: { cp: 30 },
      [POS1]: { cp: -30 }, // black to move, white still +30
    });
    const t = new GameTracker(ev, { myColor: "white" });
    await t.onPosition(POS0);
    const move = await t.onPosition(POS1);
    expect(move!.judgment.severity).toBe("none");
    expect(move!.judgment.centipawnLoss).toBe(0);
  });

  it("tracks a multi-move sequence with alternating movers", async () => {
    const ev = new MockEvaluator({
      [POS0]: { cp: 0 }, // white to move, equal
      [POS1]: { cp: 0 }, // black to move, equal (white played fine)
      [POS2]: { cp: 0 }, // white to move, equal (black played fine)
      [POS3]: { cp: 300 }, // black to move, black +3 (white blundered!)
    });
    const t = new GameTracker(ev, { myColor: "white", depth: 10 });
    expect(await t.onPosition(POS0)).toBeNull();

    const m1 = await t.onPosition(POS1); // white's move
    expect(m1!.mover).toBe("white");
    expect(m1!.judgment.severity).toBe("none");

    const m2 = await t.onPosition(POS2); // black's move
    expect(m2!.mover).toBe("black");
    expect(m2!.judgment.severity).toBe("none");

    const m3 = await t.onPosition(POS3); // white's move -> blunder
    expect(m3!.mover).toBe("white");
    expect(m3!.isMine).toBe(true);
    expect(m3!.judgment.severity).toBe("blunder");
    expect(m3!.judgment.centipawnLoss).toBe(300);

    expect(ev.calls).toEqual([POS0, POS1, POS2, POS3]);
  });

  it("passes the configured depth to the evaluator", async () => {
    const ev = new MockEvaluator({ [POS0]: { cp: 0 } });
    const t = new GameTracker(ev, { myColor: "black", depth: 18 });
    let seenDepth = -1;
    const spy: Evaluator = {
      evaluate: async (fen, depth) => {
        seenDepth = depth;
        return ev.evaluate(fen, depth);
      },
    };
    const t2 = new GameTracker(spy, { myColor: "black", depth: 18 });
    await t2.onPosition(POS0);
    expect(seenDepth).toBe(18);
    // keep `t` referenced
    expect(t.myColor).toBe("black");
  });

  it("reset() clears history so the next position is treated as first", async () => {
    const ev = new MockEvaluator({
      [POS0]: { cp: 0 },
      [POS1]: { cp: 400 },
    });
    const t = new GameTracker(ev, { myColor: "white" });
    await t.onPosition(POS0);
    t.reset();
    // After reset, POS1 has no predecessor => null (no spurious blunder).
    expect(await t.onPosition(POS1)).toBeNull();
  });

  it("only evaluates valid FENs (parseFen guards upstream)", () => {
    expect(() => parseFen(POS3)).not.toThrow();
  });
});
