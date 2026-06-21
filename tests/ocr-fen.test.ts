import { describe, it, expect } from "vitest";
import {
  buildFen,
  classifyOccupancy,
  DEFAULT_CLASSIFIER,
  fenCharFromPieceRef,
  squaresToPlacement,
  type RecognizedSquare,
  type SquareFeatures,
} from "../src/lib/ocr-fen";
import { parseFen, START_FEN } from "../src/lib/fen";

describe("fenCharFromPieceRef", () => {
  it("maps chess.com-style filename codes", () => {
    expect(fenCharFromPieceRef("https://images.chesscomfiles.com/chess-themes/pieces/neo/150/wr.png")).toBe("R");
    expect(fenCharFromPieceRef("https://images.chesscomfiles.com/.../bk.png")).toBe("k");
    expect(fenCharFromPieceRef("pieces/150/wp.png")).toBe("P");
    expect(fenCharFromPieceRef("bq.svg")).toBe("q");
  });

  it("maps a bare two-letter code", () => {
    expect(fenCharFromPieceRef("wn")).toBe("N");
    expect(fenCharFromPieceRef("bb")).toBe("b");
  });

  it("maps word-form class names", () => {
    expect(fenCharFromPieceRef("piece white rook")).toBe("R");
    expect(fenCharFromPieceRef("black knight piece")).toBe("n");
    expect(fenCharFromPieceRef("White Queen")).toBe("Q");
  });

  it("disambiguates bishop word vs the 'b' color letter", () => {
    expect(fenCharFromPieceRef("white bishop")).toBe("B");
    expect(fenCharFromPieceRef("black bishop")).toBe("b");
  });

  it("returns null for unrecognizable refs", () => {
    expect(fenCharFromPieceRef("")).toBeNull();
    expect(fenCharFromPieceRef("background.png")).toBeNull();
    expect(fenCharFromPieceRef("some-random-class")).toBeNull();
  });
});

describe("squaresToPlacement", () => {
  it("rebuilds the starting placement from per-square pieces (white)", () => {
    const board = parseFen(START_FEN);
    const squares: RecognizedSquare[] = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const piece = board.squares[r][c]; // white orientation: row=rank
        if (piece) squares.push({ row: r, col: c, piece });
      }
    }
    expect(squaresToPlacement(squares, "white")).toBe(START_FEN.split(" ")[0]);
  });

  it("treats unlisted squares as empty", () => {
    const squares: RecognizedSquare[] = [
      { row: 7, col: 4, piece: "K" }, // white king on e1 (white orientation)
      { row: 0, col: 4, piece: "k" }, // black king on e8
    ];
    expect(squaresToPlacement(squares, "white")).toBe(
      "4k3/8/8/8/8/8/8/4K3"
    );
  });

  it("rejects out-of-bounds squares", () => {
    expect(() =>
      squaresToPlacement([{ row: 8, col: 0, piece: "K" }], "white")
    ).toThrow(/out of bounds/);
  });
});

describe("buildFen", () => {
  it("defaults to white-to-move, full counters", () => {
    expect(buildFen("8/8/8/8/8/8/8/8")).toBe("8/8/8/8/8/8/8/8 w - - 0 1");
  });

  it("accepts overrides", () => {
    expect(
      buildFen("4k3/8/8/8/8/8/8/4K3", {
        sideToMove: "b",
        castling: "Kq",
        enPassant: "e3",
        halfmove: 5,
        fullmove: 12,
      })
    ).toBe("4k3/8/8/8/8/8/8/4K3 b Kq e3 5 12");
  });

  it("produces a FEN that re-parses", () => {
    const fen = buildFen("4k3/8/8/8/8/8/8/4K3", { sideToMove: "b" });
    const board = parseFen(fen);
    expect(board.sideToMove).toBe("black");
  });
});

describe("classifyOccupancy (pixel fallback)", () => {
  const empty: SquareFeatures = { inkFraction: 0.01, inkLuminance: 0.5 };
  const whitePiece: SquareFeatures = { inkFraction: 0.4, inkLuminance: 0.85 };
  const blackPiece: SquareFeatures = { inkFraction: 0.4, inkLuminance: 0.15 };

  it("classifies an empty square", () => {
    expect(classifyOccupancy(empty)).toBe("empty");
  });

  it("classifies white and black pieces by ink luminance", () => {
    expect(classifyOccupancy(whitePiece)).toBe("white");
    expect(classifyOccupancy(blackPiece)).toBe("black");
  });

  it("uses the threshold boundary", () => {
    const atThreshold: SquareFeatures = {
      inkFraction: DEFAULT_CLASSIFIER.emptyThreshold,
      inkLuminance: DEFAULT_CLASSIFIER.whiteLuminanceThreshold,
    };
    // ink fraction exactly at threshold => occupied; luminance at threshold => white
    expect(classifyOccupancy(atThreshold)).toBe("white");
  });

  it("respects a custom config", () => {
    const f: SquareFeatures = { inkFraction: 0.1, inkLuminance: 0.6 };
    expect(
      classifyOccupancy(f, { emptyThreshold: 0.2, whiteLuminanceThreshold: 0.5 })
    ).toBe("empty");
  });
});
