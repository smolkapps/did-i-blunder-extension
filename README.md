# Did I Blunder?

A Chrome/Firefox (Manifest V3) extension that watches your **live** chess game
and tells you the instant you blunder — using a **local** chess engine. No
position, move, or game data ever leaves your browser.

## How it works

1. **Color detection from the bottom-left rook.** At game start the player at
   the bottom of the board always has a rook on their bottom-left square. The
   *case* of that rook tells the extension your color directly: `R` (white
   rook) → you're White; `r` (black rook) → you're Black. See
   [`src/lib/color-detect.ts`](src/lib/color-detect.ts).
2. **Position reading.**
   - **Lichess:** the position is read straight from the page's chessground
     board (piece elements + their on-board translate offsets) and turned into
     a FEN. See [`src/content/lichess.ts`](src/content/lichess.ts) and
     [`src/content/chessground-reader.ts`](src/content/chessground-reader.ts).
   - **Other sites (chess.com, Chessable):** a board-image / DOM fallback maps
     each piece element's code (e.g. `wr`, `bk`, or `square-52`) to a FEN. See
     [`src/lib/ocr-fen.ts`](src/lib/ocr-fen.ts) and
     [`src/lib/chesscom.ts`](src/lib/chesscom.ts). A coarse pixel classifier
     (`classifyOccupancy`) is included for true screenshots.
3. **Evaluation after every move.** Each new position is sent to a Stockfish
   engine running in the background service worker. The engine speaks standard
   UCI over `postMessage`; output is parsed in
   [`src/lib/uci.ts`](src/lib/uci.ts).
4. **Blunder flagging.** The eval is normalized to the mover's point of view
   and compared with the previous position. A large drop in *your* favor is a
   blunder; the same logic inverted flags the *opponent's* blunders. Thresholds
   (inaccuracy / mistake / blunder, in centipawns) are configurable. See
   [`src/lib/eval.ts`](src/lib/eval.ts) and
   [`src/lib/game-tracker.ts`](src/lib/game-tracker.ts).
5. **On-page toast.** Blunders pop a small corner toast (`You: Blunder ??
   +0.2 → -5.0 (−5.2)`). See [`src/content/overlay.ts`](src/content/overlay.ts).

## The engine

A **tiny bundled fallback engine** (`public/engine/stockfish.js`) ships in the
repo so the extension is loadable and functional out of the box. It evaluates
by simple material count (mirrored, and unit-tested, in
[`src/lib/material.ts`](src/lib/material.ts)) — enough to catch hanging pieces.

For real, strong analysis, **drop in a full Stockfish WASM build** in its place:

```sh
npm install stockfish
cp node_modules/stockfish/src/stockfish.js  public/engine/stockfish.js
cp node_modules/stockfish/src/stockfish.wasm public/engine/stockfish.wasm
```

The extension speaks plain UCI-over-`postMessage`, so any Stockfish build with
that interface works unchanged. (The `.wasm` is `.gitignore`d so the repo stays
small.)

## Develop

```sh
npm install
npm run gen:icons   # generate the icon PNGs (no native deps)
npm test            # vitest — all core logic is unit-tested
npm run build       # type-check + production build into dist/
npm run build:zip   # build, then zip dist/ for store upload
```

### Load the unpacked extension

- **Chrome:** `chrome://extensions` → enable Developer mode → *Load unpacked* →
  pick the `dist/` directory.
- **Firefox:** `about:debugging` → *This Firefox* → *Load Temporary Add-on* →
  pick `dist/manifest.json`.

Open a game on lichess.org (or chess.com) and play; blunders are announced in
the corner.

## Tested logic

Everything that can be tested without a browser is, via `vitest`:

| Module | What's covered |
| --- | --- |
| `fen.ts` | FEN parsing, square indexing, error paths |
| `color-detect.ts` | bottom-left-rook color rule, fallbacks |
| `eval.ts` | eval normalization, mate encoding, blunder classification, sign conventions |
| `uci.ts` | Stockfish `info`/`bestmove` parsing against saved transcripts |
| `game-tracker.ts` | full per-move blunder tracking with a mock engine |
| `stockfish-engine.ts` | UCI handshake + serialized search with a fake worker |
| `lichess.ts` | analysis-URL FEN decode, visual-grid → placement round-trips |
| `ocr-fen.ts` | piece-ref → FEN, square assembly, pixel occupancy classifier |
| `chesscom.ts` | `square-FR` parsing + visual mapping (both orientations) |
| `material.ts` | bundled engine's material eval |
| `settings.ts` | settings merge/clamp + storage round-trip |
| `i18n.ts` / `_locales/` | 45-locale WebExtension i18n (`chrome.i18n` / `browser.i18n`), RTL Bidi isolation, CWS/AMO store listings |
| content helpers | chessground geometry reader, toast HTML |

## Privacy

100% local. The only network access the manifest requests is `host_permissions`
for the chess sites whose pages it reads. There are no analytics, no remote
calls, and the engine runs entirely in your browser.

## License

MIT — see [LICENSE](LICENSE).
