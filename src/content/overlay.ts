import type { BlunderSeverity, MoveJudgment } from "../types";
import { formatEval } from "../lib/eval";
import { getTextDirection, t, type MessageKey } from "../lib/i18n";

/**
 * A tiny on-page toast that announces the latest move judgment. Pure DOM,
 * no framework — content scripts must be self-contained and light.
 */

const SEVERITY_STYLE: Record<
  BlunderSeverity,
  { labelKey: MessageKey; bg: string; emoji: string }
> = {
  none: { labelKey: "severityOk", bg: "#2e7d32", emoji: "✓" },
  inaccuracy: { labelKey: "severityInaccuracy", bg: "#f9a825", emoji: "?!" },
  mistake: { labelKey: "severityMistake", bg: "#ef6c00", emoji: "?" },
  blunder: { labelKey: "severityBlunder", bg: "#c62828", emoji: "??" },
};

const CONTAINER_ID = "did-i-blunder-toast";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function ensureContainer(dir: "ltr" | "rtl"): HTMLElement {
  let el = document.getElementById(CONTAINER_ID);
  if (!el) {
    el = document.createElement("div");
    el.id = CONTAINER_ID;
    el.dir = dir;
    el.style.cssText = [
      "position:fixed",
      "z-index:2147483647",
      dir === "rtl" ? "left:16px" : "right:16px",
      "inset-inline-end:16px",
      "bottom:16px",
      "font-family:system-ui,sans-serif",
      "line-height:1.45",
      "pointer-events:none",
      "display:flex",
      "flex-direction:column",
      "gap:8px",
      "align-items:flex-end",
    ].join(";");
    document.body.appendChild(el);
  }
  return el;
}

export function showJudgment(
  judgment: MoveJudgment,
  opts: { isMine: boolean; bestMove?: string }
): void {
  // Don't nag about fine moves.
  if (judgment.severity === "none") return;

  const dir = getTextDirection();
  const style = SEVERITY_STYLE[judgment.severity];
  const container = ensureContainer(dir);

  const card = document.createElement("div");
  card.dir = dir;
  card.style.cssText = [
    `background:${style.bg}`,
    "color:#fff",
    "padding:10px 14px",
    "border-radius:8px",
    "box-shadow:0 4px 14px rgba(0,0,0,.35)",
    "font-size:14px",
    "line-height:1.45",
    "max-width:300px",
    "opacity:0",
    "transform:translateY(8px)",
    "transition:opacity .2s ease,transform .2s ease",
  ].join(";");

  const who = opts.isMine ? t("playerYou") : t("playerOpponent");
  const label = t(style.labelKey);
  const headline = t("toastHeadline", [who, label]);
  const evalTitle = escapeHtml(t("labelEvaluation"));
  const loss = (judgment.centipawnLoss / 100).toFixed(1);
  const evalRange = `${formatEval(judgment.before)} → ${formatEval(judgment.after)} (−${loss})`;

  let html =
    `<strong><span dir="ltr" style="unicode-bidi:isolate">${style.emoji}</span> ` +
    `${escapeHtml(headline)}</strong><br>` +
    `<span dir="ltr" title="${evalTitle}" aria-label="${evalTitle}" style="opacity:.9;unicode-bidi:isolate">` +
    `${escapeHtml(evalRange)}</span>`;

  if (opts.bestMove && opts.bestMove !== "0000") {
    const safeMove = `\u2066${opts.bestMove}\u2069`;
    html +=
      `<br><span style="opacity:.9;font-size:12px">` +
      `${escapeHtml(t("toastBestMove", [safeMove]))}</span>`;
  }

  card.innerHTML = html;

  container.appendChild(card);
  requestAnimationFrame(() => {
    card.style.opacity = "1";
    card.style.transform = "translateY(0)";
  });

  setTimeout(() => {
    card.style.opacity = "0";
    card.style.transform = "translateY(8px)";
    setTimeout(() => card.remove(), 250);
  }, 5000);
}

/** Build the toast HTML/text string (testable without the DOM lifecycle). */
export function judgmentToastHtml(
  judgment: MoveJudgment,
  isMine: boolean,
  bestMove?: string
): string {
  const style = SEVERITY_STYLE[judgment.severity];
  const who = isMine ? t("playerYou") : t("playerOpponent");
  const label = t(style.labelKey);
  const headline = t("toastHeadline", [who, label]);
  const loss = (judgment.centipawnLoss / 100).toFixed(1);
  const base =
    `${style.emoji} ${headline} ` +
    `${formatEval(judgment.before)} → ${formatEval(judgment.after)} (−${loss})`;
  if (bestMove && bestMove !== "0000") {
    return `${base} · ${t("toastBestMove", [bestMove])}`;
  }
  return base;
}
