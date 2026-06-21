import { describe, it, expect } from "vitest";
import {
  parseFen,
  pieceAt,
  squareToIndices,
  START_FEN,
} from "../src/lib/fen";

describe("parseFen", () => {
  it("parses the starting position", () => {
    const b = parseFen(START_FEN);
    expect(b.sideToMove).toBe("white");
    expect(b.castling).toBe("KQkq");
    expect(b.fullmove).toBe(1);
    expect(b.halfmove).toBe(0);
    // a1 is white rook, e8 is black king.
    expect(pieceAt(b, "a1")).toBe("R");
    expect(pieceAt(b, "h1")).toBe("R");
    expect(pieceAt(b, "e1")).toBe("K");
    expect(pieceAt(b, "e8")).toBe("k");
    expect(pieceAt(b, "h8")).toBe("r");
    expect(pieceAt(b, "e4")).toBeNull();
  });

  it("parses side to move and counters", () => {
    const b = parseFen(
      "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 2"
    );
    expect(b.sideToMove).toBe("white");
    expect(b.enPassant).toBe("c6");
    expect(b.fullmove).toBe(2);
  });

  it("parses black to move", () => {
    const b = parseFen(
      "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1"
    );
    expect(b.sideToMove).toBe("black");
  });

  it("handles partial FENs (board + side only)", () => {
    const b = parseFen("8/8/8/8/8/8/8/8 b");
    expect(b.sideToMove).toBe("black");
    expect(pieceAt(b, "d4")).toBeNull();
  });

  describe("error paths", () => {
    it("rejects empty input", () => {
      expect(() => parseFen("")).toThrow(/Invalid FEN/);
    });

    it("rejects wrong rank count", () => {
      expect(() => parseFen("8/8/8/8/8/8/8 w")).toThrow(/8 ranks/);
    });

    it("rejects a rank with too many squares", () => {
      expect(() => parseFen("rnbqkbnrr/8/8/8/8/8/8/8 w")).toThrow(/squares/);
    });

    it("rejects a rank that is too short", () => {
      expect(() => parseFen("rnbqkbn/8/8/8/8/8/8/8 w")).toThrow(/squares/);
    });

    it("rejects bad piece characters", () => {
      expect(() => parseFen("xnbqkbnr/8/8/8/8/8/8/8 w")).toThrow(/bad piece/);
    });

    it("rejects invalid side to move", () => {
      expect(() => parseFen("8/8/8/8/8/8/8/8 x")).toThrow(/side-to-move/);
    });
  });
});

describe("squareToIndices", () => {
  it("maps corners correctly", () => {
    expect(squareToIndices("a1")).toEqual({ fileIdx: 0, rankIdx: 7 });
    expect(squareToIndices("a8")).toEqual({ fileIdx: 0, rankIdx: 0 });
    expect(squareToIndices("h1")).toEqual({ fileIdx: 7, rankIdx: 7 });
    expect(squareToIndices("h8")).toEqual({ fileIdx: 7, rankIdx: 0 });
  });

  it("rejects invalid squares", () => {
    expect(() => squareToIndices("i1")).toThrow();
    expect(() => squareToIndices("a9")).toThrow();
    expect(() => squareToIndices("aa")).toThrow();
  });
});
