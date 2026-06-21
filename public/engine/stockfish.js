/*
 * Bundled fallback engine (placeholder).
 *
 * This is a TINY UCI-speaking worker so the extension is loadable and
 * functional out of the box without shipping a multi-megabyte binary in
 * the repo. It evaluates positions by simple material count (from the
 * side-to-move's POV), which is enough to demonstrate blunder detection of
 * hanging pieces. For real, strong analysis, replace this file with an
 * actual Stockfish WASM build (e.g. the `stockfish` npm package's
 * stockfish.js + stockfish.wasm) — the extension speaks standard UCI, so
 * any UCI-over-postMessage Stockfish drops in unchanged.
 *
 * Runs in a Web Worker: communicates via postMessage / onmessage with
 * newline-free UCI lines.
 */
(function () {
  "use strict";

  var currentFen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

  var VALUE = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };

  function send(line) {
    // In a Worker, postMessage is global.
    postMessage(line);
  }

  function materialEval(fen) {
    // Returns centipawns from side-to-move POV.
    var parts = fen.trim().split(/\s+/);
    var placement = parts[0] || "";
    var stm = parts[1] === "b" ? "b" : "w";
    var whiteScore = 0;
    var blackScore = 0;
    for (var i = 0; i < placement.length; i++) {
      var c = placement[i];
      var lower = c.toLowerCase();
      if (VALUE.hasOwnProperty(lower)) {
        if (c === lower) blackScore += VALUE[lower];
        else whiteScore += VALUE[lower];
      }
    }
    var diff = whiteScore - blackScore; // white POV
    return stm === "w" ? diff : -diff;
  }

  function handle(cmd) {
    cmd = String(cmd).trim();
    if (cmd === "uci") {
      send("id name BundledMaterialEngine");
      send("id author did-i-blunder");
      send("uciok");
    } else if (cmd === "isready") {
      send("readyok");
    } else if (cmd === "ucinewgame") {
      // no-op
    } else if (cmd.indexOf("position fen ") === 0) {
      currentFen = cmd.slice("position fen ".length).trim();
    } else if (cmd.indexOf("position startpos") === 0) {
      currentFen =
        "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
    } else if (cmd.indexOf("go") === 0) {
      var cp = materialEval(currentFen);
      send("info depth 1 score cp " + cp + " pv 0000");
      send("bestmove 0000");
    } else if (cmd === "quit") {
      // nothing to clean up
    }
  }

  // Worker message entry point.
  if (typeof onmessage !== "undefined" || typeof self !== "undefined") {
    self.onmessage = function (e) {
      handle(e.data);
    };
  }
})();
