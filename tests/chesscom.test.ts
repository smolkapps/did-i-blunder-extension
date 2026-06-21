import { describe, it, expect } from "vitest";
import { parseSquareCode, fileRankToVisual } from "../src/lib/chesscom";
import { squaresToPlacement, type RecognizedSquare } from "../src/lib/ocr-fen";
import { parseFen, START_FEN } from "../src/lib/fen";

describe("parseSquareCode", () => {
  it("parses a square-FR class", () => {
    expect(parseSquareCode("piece wp square-52")).toEqual({ file: 5, rank: 2 });
    expect(parseSquareCode("square-18 piece bk")).toEqual({ file: 1, rank: 8 });
  });

  it("returns null when absent or out of range", () => {
    expect(parseSquareCode("piece wp")).toBeNull();
    expect(parseSquareCode("square-09")).toBeNull();
    expect(parseSquareCode("square-91")).toBeNull();
  });
});

describe("fileRankToVisual", () => {
  it("maps corners for white orientation", () => {
    // a8 (file1,rank8) -> top-left (0,0)
    expect(fileRankToVisual({ file: 1, rank: 8 }, "white")).toEqual({ row: 0, col: 0 });
    // h1 (file8,rank1) -> bottom-right (7,7)
    expect(fileRankToVisual({ file: 8, rank: 1 }, "white")).toEqual({ row: 7, col: 7 });
    // a1 (file1,rank1) -> bottom-left (7,0)
    expect(fileRankToVisual({ file: 1, rank: 1 }, "white")).toEqual({ row: 7, col: 0 });
  });

  it("maps corners for black orientation (flipped)", () => {
    // For black at bottom, h1 is top-left.
    expect(fileRankToVisual({ file: 8, rank: 1 }, "black")).toEqual({ row: 0, col: 0 });
    expect(fileRankToVisual({ file: 1, rank: 8 }, "black")).toEqual({ row: 7, col: 7 });
  });
});

describe("chess.com squares -> placement (end-to-end)", () => {
  // Build chess.com-style square codes for the starting position and verify
  // we recover the canonical placement for both orientations.
  function startingChessComSquares(orientation: "white" | "black"): RecognizedSquare[] {
    const board = parseFen(START_FEN);
    const squares: RecognizedSquare[] = [];
    for (let rankIdx = 0; rankIdx < 8; rankIdx++) {
      for (let fileIdx = 0; fileIdx < 8; fileIdx++) {
        const piece = board.squares[rankIdx][fileIdx];
        if (!piece) continue;
        const file = fileIdx + 1; // a=1
        const rank = 8 - rankIdx; // rankIdx0 = rank8
        const { row, col } = fileRankToVisual({ file, rank }, orientation);
        squares.push({ row, col, piece });
      }
    }
    return squares;
  }

  it("reconstructs the start placement (white)", () => {
    const squares = startingChessComSquares("white");
    expect(squaresToPlacement(squares, "white")).toBe(START_FEN.split(" ")[0]);
  });

  it("reconstructs the start placement (black)", () => {
    const squares = startingChessComSquares("black");
    expect(squaresToPlacement(squares, "black")).toBe(START_FEN.split(" ")[0]);
  });
});
