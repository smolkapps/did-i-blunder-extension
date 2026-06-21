import { describe, it, expect } from "vitest";
import {
  DEFAULT_THRESHOLDS,
  formatEval,
  judgeFromRaw,
  judgeMove,
  mateToCp,
  MATE_VALUE,
  MAX_CP_LOSS,
  normalize,
} from "../src/lib/eval";

describe("normalize", () => {
  it("keeps cp when ref color == side to move", () => {
    expect(normalize({ cp: 120 }, "white", "white")).toEqual({ cp: 120 });
    expect(normalize({ cp: 120 }, "black", "black")).toEqual({ cp: 120 });
  });

  it("flips cp when ref color != side to move", () => {
    // +120 for white-to-move means -120 from black's POV.
    expect(normalize({ cp: 120 }, "white", "black")).toEqual({ cp: -120 });
    expect(normalize({ cp: -80 }, "black", "white")).toEqual({ cp: 80 });
  });

  it("converts mate to a large cp and preserves the mate field", () => {
    const n = normalize({ mate: 3 }, "white", "white");
    expect(n.mate).toBe(3);
    expect(n.cp).toBeGreaterThan(90_000);
  });

  it("flips mate sign with POV", () => {
    const n = normalize({ mate: 2 }, "white", "black");
    expect(n.mate).toBe(-2);
    expect(n.cp).toBeLessThan(-90_000);
  });

  it("treats an empty raw eval as 0", () => {
    expect(normalize({}, "white", "white")).toEqual({ cp: 0 });
  });
});

describe("mateToCp", () => {
  it("nearer mates rank higher than farther mates", () => {
    expect(mateToCp(1)).toBeGreaterThan(mateToCp(5));
    expect(mateToCp(-1)).toBeLessThan(mateToCp(-5));
  });

  it("is signed by who is mating", () => {
    expect(mateToCp(3)).toBeGreaterThan(0);
    expect(mateToCp(-3)).toBeLessThan(0);
    expect(mateToCp(0)).toBe(0);
  });

  it("stays near MATE_VALUE in magnitude", () => {
    expect(Math.abs(mateToCp(1))).toBeLessThanOrEqual(MATE_VALUE);
    expect(Math.abs(mateToCp(1))).toBeGreaterThan(MATE_VALUE - 200);
  });
});

describe("judgeMove (already-normalized to mover POV)", () => {
  it("flags no loss when eval holds", () => {
    const j = judgeMove({ cp: 50 }, { cp: 60 });
    expect(j.severity).toBe("none");
    expect(j.centipawnLoss).toBe(0);
  });

  it("classifies inaccuracy / mistake / blunder by drop size", () => {
    expect(judgeMove({ cp: 100 }, { cp: 40 }).severity).toBe("inaccuracy"); // 60
    expect(judgeMove({ cp: 100 }, { cp: -20 }).severity).toBe("mistake"); // 120
    expect(judgeMove({ cp: 100 }, { cp: -150 }).severity).toBe("blunder"); // 250
  });

  it("respects boundary values exactly", () => {
    expect(judgeMove({ cp: 0 }, { cp: -DEFAULT_THRESHOLDS.inaccuracy }).severity).toBe(
      "inaccuracy"
    );
    expect(judgeMove({ cp: 0 }, { cp: -DEFAULT_THRESHOLDS.blunder }).severity).toBe(
      "blunder"
    );
    expect(judgeMove({ cp: 0 }, { cp: -(DEFAULT_THRESHOLDS.inaccuracy - 1) }).severity).toBe(
      "none"
    );
  });

  it("caps centipawn loss at MAX_CP_LOSS (mate swing)", () => {
    const j = judgeMove({ cp: MATE_VALUE }, { cp: -MATE_VALUE });
    expect(j.centipawnLoss).toBe(MAX_CP_LOSS);
    expect(j.severity).toBe("blunder");
  });

  it("honors custom thresholds", () => {
    const j = judgeMove({ cp: 0 }, { cp: -30 }, {
      inaccuracy: 20,
      mistake: 40,
      blunder: 60,
    });
    expect(j.severity).toBe("inaccuracy");
  });
});

describe("judgeFromRaw (engine sign conventions)", () => {
  it("detects a white blunder: equal -> black winning", () => {
    // Before: white to move, eval 0. After: black to move, +500 for black.
    const j = judgeFromRaw({ cp: 0 }, { cp: 500 }, "white");
    expect(j.centipawnLoss).toBe(500);
    expect(j.severity).toBe("blunder");
    expect(j.before.cp).toBe(0);
    expect(j.after.cp).toBe(-500); // from white's POV
  });

  it("detects a black blunder: equal -> white winning", () => {
    // Before: black to move, eval 0. After: white to move, +400 for white.
    const j = judgeFromRaw({ cp: 0 }, { cp: 400 }, "black");
    expect(j.centipawnLoss).toBe(400);
    expect(j.severity).toBe("blunder");
  });

  it("a good move is not a blunder (eval improves for mover)", () => {
    // White was slightly worse (-30), plays a great move; now black to move
    // and white is +100 => from black POV that's -100.
    const j = judgeFromRaw({ cp: -30 }, { cp: -100 }, "white");
    expect(j.severity).toBe("none");
    expect(j.centipawnLoss).toBe(0);
  });

  it("hanging into mate is a (capped) blunder", () => {
    // White to move, +50. White blunders into mate: black to move, mate in 2.
    const j = judgeFromRaw({ cp: 50 }, { mate: 2 }, "white");
    expect(j.severity).toBe("blunder");
    expect(j.centipawnLoss).toBe(MAX_CP_LOSS);
    expect(j.after.mate).toBe(-2); // white gets mated
  });

  it("finding a forced mate is not a blunder for the mover", () => {
    // White to move, equal. White finds mate-in-3: black to move, mate -3
    // (black gets mated). From white's POV after = +mate3 (huge positive).
    const j = judgeFromRaw({ cp: 0 }, { mate: -3 }, "white");
    expect(j.severity).toBe("none");
    expect(j.after.mate).toBe(3);
  });

  it("opponent blunder is symmetric (inverse for the opponent)", () => {
    // Black to move winning +300 (black POV). Black blunders; white to move
    // and white is +200 (white POV) => from black POV -200. Mover=black.
    const j = judgeFromRaw({ cp: 300 }, { cp: 200 }, "black");
    expect(j.centipawnLoss).toBe(500);
    expect(j.severity).toBe("blunder");
  });
});

describe("formatEval", () => {
  it("formats centipawns as pawns with sign", () => {
    expect(formatEval({ cp: 120 })).toBe("+1.2");
    expect(formatEval({ cp: -75 })).toBe("-0.8");
    expect(formatEval({ cp: 0 })).toBe("0.0");
  });

  it("formats mate", () => {
    expect(formatEval({ cp: MATE_VALUE, mate: 3 })).toBe("#3");
    expect(formatEval({ cp: -MATE_VALUE, mate: -2 })).toBe("#-2");
  });
});
