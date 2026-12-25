# WORKLOG — `did-i-blunder-extension`

## 2026-12-25 — Full 45-Locale Global WebExtension Localization & Store Listings

### Goal
Localize the **Did I Blunder?** Manifest V3 chess browser extension end-to-end across 45 global WebExtension locales (including Burmese `my`) following Adapter E of `MODULAR-APP-LOCALIZATION-PLAYBOOK.md` and `LLM_UI_SMELLS.md`, keeping all FEN/UCI chess notation parsers and Lichess/Chess.com DOM selectors locale-invariant.

### Actions & Decisions
1. **Engine & Selector Isolation (Layer 1):**
   - Verified and preserved locale invariance across `src/lib/{fen,uci,chesscom,lichess,ocr-fen,color-detect,eval,material,settings}.ts`, `src/content/chessground-reader.ts`, and DOM selectors in `src/content/lichess.ts` (`.cg-wrap`, `cg-board`, `piece`) and `src/content/generic.ts` (`.board, wc-chess-board, chess-board`, `flipped`).
   - Threaded non-null UCI `bestMove` (filtering out the bundled fallback engine's `"0000"` null move) from `StockfishEngine` through `GameTracker` (`prevBestMove` of the position before the blunder) to `showJudgment`.
2. **WebExtension i18n Wiring (Layer 2 — Adapter E):**
   - Configured `src/manifest.config.ts` with `"default_locale": "en"`, `"name": "__MSG_appName__"`, `"description": "__MSG_appDesc__"`, and `action.default_title: "__MSG_appName__"`.
   - Added `src/lib/i18n.ts` resolving `browser.i18n.getMessage` (Firefox) and `chrome.i18n.getMessage` (Chromium/Safari) with positional `$1`/`$2` fallback, `getUiLanguage()`, and `getTextDirection()` (`@@bidi_dir` + RTL language fallback).
   - Wired popup (`src/popup/main.tsx`, `src/popup/App.tsx`, `src/popup/index.html`) and content overlay toast (`src/content/overlay.ts`) with localized strings, tall-script vertical line-height (`1.45`), RTL `dir` attributes, and Unicode Bidi isolation (`dir="ltr"`, `unicode-bidi:isolate`, `\u2066...\u2069`) around numeric evaluation swings and UCI move coordinates.
   - Added `scripts/copy-locales.mjs` (+ `scripts/copy-locales.d.mts`) in `vite.config.ts` to guarantee `dist/_locales/<locale>/messages.json` packaging across builds and `did-i-blunder-extension.zip`.
3. **45 Global Locale Catalogs & Store Listings (Layer 2 & Layer 3):**
   - Built deterministic generator `scripts/generate_i18n.py` (`scripts/locales_part1.py`, `scripts/locales_part2.py`, `scripts/locales_part3.py`) producing `_locales/<locale>/messages.json` and `store-listings/<locale>/{title.txt,summary.txt,description.txt,metadata.json}` + `store-listings/policy_revision.json` across 45 locales:
     `en`, `en_GB`, `es`, `es_419`, `pt_BR`, `pt_PT`, `fr`, `de`, `it`, `nl`, `sv`, `da`, `no`, `fi`, `pl`, `cs`, `sk`, `hu`, `ro`, `hr`, `sl`, `ca`, `el`, `tr`, `ru`, `uk`, `ar`, `he`, `hi`, `mr`, `bn`, `gu`, `kn`, `ml`, `ta`, `te`, `th`, `vi`, `id`, `ms`, `ja`, `ko`, `zh_CN`, `zh_TW`, `my`.
   - Used domain-native chess terminology (`ru`: `Зевок/Ошибка/Неточность/Лучший ход/Оценка`, `de`: `Patzer/Fehler/Ungenauigkeit/Bester Zug/Bewertung`, `es`: `Error grave/Error/Imprecisión/Mejor jugada/Evaluación`, `zh_CN`: `败着/失误/不精确/最佳着法/局面评估`, `zh_TW`: `敗著/失誤/不精確/最佳著法/局面評估`, `ja`: `大悪手/悪手/疑問手/最善手/評価値`, `my`: `အမှားကြီး/အမှား/မတိကျမှု/အကောင်းဆုံးအကွက်/အကဲဖြတ်ချက်`, etc.) and enforced strict CWS/AMO Unicode code-point budgets (`len(appName) <= 45`, `len(appDesc) <= 132`).
4. **Automated Verification Gates:**
   - Added `tests/test_extension_i18n.py` (7 unittest checks covering manifest `default_locale`, strict duplicate-key-rejecting JSON parsing, 45-locale completeness including Burmese `my`, 100% key & `$PLACEHOLDER$` parity, `appName <= 45` & `appDesc <= 132` code-point limits, TypeScript key/parser isolation, native chess terminology & script purity, and store-listing terminology + `policy_revision` parity) and wired it into `npm test`.
   - Added `tests/i18n.test.ts` (5 Vitest unit + DOM smoke tests mounting React `App` and `showJudgment` across 7 canary locales: `en`, `de`, `ru`, `ja`, `ar`, `he`, `my`).

### Current State & Verification
- `npm test`: 13 Vitest suites / 131 tests passed + 7 Python `test_extension_i18n.py` checks passed.
- `npm run build` & `npm run build:zip`: clean `tsc --noEmit` + Vite MV3 production bundle (`dist/_locales/` across all 45 locales, `did-i-blunder-extension.zip` with 60 files).

### Next Steps
- Drop in a full Stockfish WASM binary (`public/engine/stockfish.js` + `stockfish.wasm`) when preparing store submission artifacts, and upload `did-i-blunder-extension.zip` + `store-listings/<locale>/` metadata to Chrome Web Store and Firefox AMO.
