import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;
import { getTextDirection, getUiLanguage, t } from "../src/lib/i18n";
import { judgmentToastHtml, showJudgment } from "../src/content/overlay";
import { judgeFromRaw } from "../src/lib/eval";
import App from "../src/popup/App";

import enMessages from "../_locales/en/messages.json";
import deMessages from "../_locales/de/messages.json";
import ruMessages from "../_locales/ru/messages.json";
import jaMessages from "../_locales/ja/messages.json";
import arMessages from "../_locales/ar/messages.json";
import heMessages from "../_locales/he/messages.json";
import myMessages from "../_locales/my/messages.json";

interface RawMessageEntry {
  message: string;
  placeholders?: Record<string, { content: string; example?: string }>;
}

type RawCatalog = Record<string, RawMessageEntry>;

interface GlobalWithWebExt {
  chrome?: unknown;
  browser?: unknown;
}

function resolveWebExtCatalogMessage(
  catalog: RawCatalog,
  key: string,
  subs?: string | string[]
): string {
  const entry = catalog[key];
  if (!entry) return "";
  let text = entry.message;
  const values =
    subs === undefined ? [] : Array.isArray(subs) ? subs : [subs];
  if (entry.placeholders) {
    for (const [phName, phSpec] of Object.entries(entry.placeholders)) {
      const content = phSpec.content.replace(
        /\$(\d+)/g,
        (_m, idx) => values[Number(idx) - 1] ?? ""
      );
      const tokenRe = new RegExp(`\\$${phName}\\$`, "gi");
      text = text.replace(tokenRe, content);
    }
  }
  return text;
}

function installMockWebExtLocale(
  locale: string,
  catalog: RawCatalog,
  dir: "ltr" | "rtl" = "ltr"
) {
  const g = globalThis as unknown as GlobalWithWebExt;
  g.chrome = {
    i18n: {
      getMessage(key: string, subs?: string | string[]) {
        if (key === "@@bidi_dir") return dir;
        return resolveWebExtCatalogMessage(catalog, key, subs);
      },
      getUILanguage: () => locale,
    },
    storage: {
      local: {
        get: async () => ({}),
        set: async () => undefined,
      },
    },
  };
}

afterEach(() => {
  const g = globalThis as unknown as GlobalWithWebExt;
  delete g.chrome;
  delete g.browser;
  document.body.innerHTML = "";
});

describe("WebExtension i18n helper", () => {
  it("falls back to English messages with positional substitutions when extension APIs are absent", () => {
    expect(t("appName")).toBe("Did I Blunder?");
    expect(t("settingEngineDepth", ["15"])).toBe("Engine depth: 15");
    expect(t("toastHeadline", ["You", "Blunder"])).toBe("You: Blunder");
    expect(t("toastBestMove", ["e2e4"])).toBe("Best move: e2e4");
    expect(getUiLanguage()).toBe("en");
    expect(getTextDirection()).toBe("ltr");
  });

  it("reads localized strings from chrome.i18n.getMessage", () => {
    installMockWebExtLocale("ru", ruMessages as RawCatalog, "ltr");

    const j = judgeFromRaw({ cp: 0 }, { cp: 500 }, "white");
    const html = judgmentToastHtml(j, true, "e2e4");
    expect(html).toContain("Вы: Зевок");
    expect(html).toContain("Лучший ход: e2e4");
    expect(getUiLanguage()).toBe("ru");
    expect(getTextDirection()).toBe("ltr");
  });

  it("prefers browser.i18n.getMessage on Firefox and detects RTL direction", () => {
    const g = globalThis as unknown as GlobalWithWebExt;
    g.browser = {
      i18n: {
        getMessage(key: string, subs?: string | string[]) {
          if (key === "@@bidi_dir") return "rtl";
          return resolveWebExtCatalogMessage(arMessages as RawCatalog, key, subs);
        },
        getUILanguage: () => "ar",
      },
    };

    expect(t("appName")).toBe("هل ارتكبت خطأً فادحاً؟");
    const j = judgeFromRaw({ cp: 0 }, { cp: 150 }, "black");
    expect(judgmentToastHtml(j, false)).toContain("الخصم: خطأ");
    expect(getUiLanguage()).toBe("ar");
    expect(getTextDirection()).toBe("rtl");
  });

  it("infers RTL from language prefix when @@bidi_dir is unavailable", () => {
    const g = globalThis as unknown as GlobalWithWebExt;
    g.chrome = {
      i18n: {
        getMessage: () => "",
        getUILanguage: () => "he-IL",
      },
    };
    expect(getTextDirection()).toBe("rtl");
  });

  it("renders popup App and overlay DOM cleanly across 7 canary locales (en, de, ru, ja, ar, he, my)", async () => {
    const canaries: Array<{
      locale: string;
      catalog: RawCatalog;
      dir: "ltr" | "rtl";
      expectedBlunder: string;
    }> = [
      { locale: "en", catalog: enMessages, dir: "ltr", expectedBlunder: "Blunder" },
      { locale: "de", catalog: deMessages, dir: "ltr", expectedBlunder: "Patzer" },
      { locale: "ru", catalog: ruMessages, dir: "ltr", expectedBlunder: "Зевок" },
      { locale: "ja", catalog: jaMessages, dir: "ltr", expectedBlunder: "大悪手" },
      { locale: "ar", catalog: arMessages, dir: "rtl", expectedBlunder: "خطأ فادح" },
      { locale: "he", catalog: heMessages, dir: "rtl", expectedBlunder: "שגיאה חמורה" },
      { locale: "my", catalog: myMessages, dir: "ltr", expectedBlunder: "အမှားကြီး" },
    ];

    for (const canary of canaries) {
      document.body.innerHTML = '<div id="root"></div>';
      installMockWebExtLocale(canary.locale, canary.catalog, canary.dir);

      const host = document.getElementById("root")!;
      const root = createRoot(host);
      await act(async () => {
        root.render(createElement(App));
      });

      const popupText = host.textContent ?? "";
      expect(popupText).toContain(canary.catalog.appName.message);
      expect(popupText).toContain(canary.expectedBlunder);
      expect(popupText).toContain("13");
      expect(popupText).not.toContain("$");

      const judgment = judgeFromRaw({ cp: 20 }, { cp: 450 }, "white");
      showJudgment(judgment, { isMine: true, bestMove: "e2e4" });

      const toastContainer = document.getElementById("did-i-blunder-toast");
      expect(toastContainer).not.toBeNull();
      expect(toastContainer!.dir).toBe(canary.dir);
      expect(toastContainer!.textContent ?? "").toContain(canary.expectedBlunder);
      expect(toastContainer!.textContent ?? "").toContain("e2e4");
      expect(toastContainer!.textContent ?? "").not.toContain("$");

      await act(async () => {
        root.unmount();
      });
    }
  });
});
