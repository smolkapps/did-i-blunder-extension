import type { BlunderSeverity, MoveJudgment } from "../types";
import { formatEval } from "../lib/eval";

/**
 * A tiny on-page toast that announces the latest move judgment. Pure DOM,
 * no framework — content scripts must be self-contained and light.
 */

const SEVERITY_STYLE: Record<
  BlunderSeverity,
  { label: string; bg: string; emoji: string }
> = {
  none: { label: "OK", bg: "#2e7d32", emoji: "✓" },
  inaccuracy: { label: "Inaccuracy", bg: "#f9a825", emoji: "?!" },
  mistake: { label: "Mistake", bg: "#ef6c00", emoji: "?" },
  blunder: { label: "Blunder", bg: "#c62828", emoji: "??" },
};

const CONTAINER_ID = "did-i-blunder-toast";

function ensureContainer(): HTMLElement {
  let el = document.getElementById(CONTAINER_ID);
  if (!el) {
    el = document.createElement("div");
    el.id = CONTAINER_ID;
    el.style.cssText = [
      "position:fixed",
      "z-index:2147483647",
      "right:16px",
      "bottom:16px",
      "font-family:system-ui,sans-serif",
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
  opts: { isMine: boolean }
): void {
  // Don't nag about fine moves.
  if (judgment.severity === "none") return;

  const style = SEVERITY_STYLE[judgment.severity];
  const container = ensureContainer();

  const card = document.createElement("div");
  card.style.cssText = [
    `background:${style.bg}`,
    "color:#fff",
    "padding:10px 14px",
    "border-radius:8px",
    "box-shadow:0 4px 14px rgba(0,0,0,.35)",
    "font-size:14px",
    "max-width:280px",
    "opacity:0",
    "transform:translateY(8px)",
    "transition:opacity .2s ease,transform .2s ease",
  ].join(";");

  const who = opts.isMine ? "You" : "Opponent";
  const loss = (judgment.centipawnLoss / 100).toFixed(1);
  card.innerHTML =
    `<strong>${style.emoji} ${who}: ${style.label}</strong><br>` +
    `<span style="opacity:.9">` +
    `${formatEval(judgment.before)} → ${formatEval(judgment.after)} ` +
    `(−${loss})</span>`;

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

/** Build the toast HTML string (testable without the DOM lifecycle). */
export function judgmentToastHtml(
  judgment: MoveJudgment,
  isMine: boolean
): string {
  const style = SEVERITY_STYLE[judgment.severity];
  const who = isMine ? "You" : "Opponent";
  const loss = (judgment.centipawnLoss / 100).toFixed(1);
  return (
    `${style.emoji} ${who}: ${style.label} ` +
    `${formatEval(judgment.before)} → ${formatEval(judgment.after)} (−${loss})`
  );
}
