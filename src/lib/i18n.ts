/**
 * Cross-browser WebExtension i18n helper (`browser.i18n` / `chrome.i18n`)
 * with deterministic English fallback for unit-test / non-extension contexts.
 */

export const FALLBACK_MESSAGES = {
  appName: "Did I Blunder?",
  appDesc:
    "Watches your live chess game and tells you the instant you blunder, using a local Stockfish engine. No data leaves your browser.",
  popupSubtitle:
    "Local Stockfish watches your game. Nothing leaves your browser.",
  settingEnabled: "Enabled",
  settingAnnounceOpponent: "Announce opponent moves",
  settingEngineDepth: "Engine depth: $1",
  thresholdsLegend: "Thresholds (centipawns)",
  severityOk: "OK",
  severityInaccuracy: "Inaccuracy",
  severityMistake: "Mistake",
  severityBlunder: "Blunder",
  playerYou: "You",
  playerOpponent: "Opponent",
  toastHeadline: "$1: $2",
  labelEvaluation: "Evaluation",
  labelBestMove: "Best move",
  toastBestMove: "Best move: $1",
} as const;

export type MessageKey = keyof typeof FALLBACK_MESSAGES;

interface WebExtI18n {
  getMessage(messageName: string, substitutions?: string | string[]): string;
  getUILanguage?(): string;
}

const RTL_LANG_PREFIXES = new Set(["ar", "he", "iw", "fa", "ur", "yi"]);

function resolveI18nApi(): WebExtI18n | null {
  const g = globalThis as {
    browser?: { i18n?: WebExtI18n };
    chrome?: { i18n?: WebExtI18n };
  };
  if (g.browser?.i18n && typeof g.browser.i18n.getMessage === "function") {
    return g.browser.i18n;
  }
  if (g.chrome?.i18n && typeof g.chrome.i18n.getMessage === "function") {
    return g.chrome.i18n;
  }
  return null;
}

function applyPositionalSubstitutions(
  template: string,
  substitutions?: string | string[]
): string {
  if (substitutions === undefined) return template;
  const values = Array.isArray(substitutions) ? substitutions : [substitutions];
  return template.replace(/\$(\d+)/g, (match, indexStr: string) => {
    const idx = Number.parseInt(indexStr, 10) - 1;
    return idx >= 0 && idx < values.length ? values[idx] : match;
  });
}

/**
 * Look up a localized UI message by key via `browser.i18n.getMessage` or
 * `chrome.i18n.getMessage`, falling back to the English default catalog.
 */
export function t(
  key: MessageKey,
  substitutions?: string | string[]
): string {
  const api = resolveI18nApi();
  if (api) {
    try {
      const msg =
        substitutions !== undefined
          ? api.getMessage(key, substitutions)
          : api.getMessage(key);
      if (typeof msg === "string" && msg.length > 0) {
        return msg;
      }
    } catch {
      // Fall through to bundled default message.
    }
  }
  return applyPositionalSubstitutions(FALLBACK_MESSAGES[key], substitutions);
}

/** Return the browser's UI language tag (e.g. "en", "ru", "ja", "ar"). */
export function getUiLanguage(): string {
  const api = resolveI18nApi();
  if (api && typeof api.getUILanguage === "function") {
    try {
      const lang = api.getUILanguage();
      if (typeof lang === "string" && lang.trim().length > 0) {
        return lang.trim();
      }
    } catch {
      // Fall through to "en".
    }
  }
  return "en";
}

/** Return the active UI text direction ("ltr" or "rtl"). */
export function getTextDirection(): "ltr" | "rtl" {
  const api = resolveI18nApi();
  if (api) {
    try {
      const dir = api.getMessage("@@bidi_dir");
      if (dir === "rtl" || dir === "ltr") {
        return dir;
      }
    } catch {
      // Fall through to language-prefix detection.
    }
  }
  const primarySubtag = getUiLanguage().toLowerCase().split(/[-_]/)[0];
  return RTL_LANG_PREFIXES.has(primarySubtag) ? "rtl" : "ltr";
}
