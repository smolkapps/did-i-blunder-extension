import type { BlunderThresholds } from "../types";
import { DEFAULT_THRESHOLDS } from "./eval";

export interface Settings {
  enabled: boolean;
  depth: number;
  thresholds: BlunderThresholds;
  /** Announce opponent mistakes too (informational), not just yours. */
  announceOpponent: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  enabled: true,
  depth: 13,
  thresholds: DEFAULT_THRESHOLDS,
  announceOpponent: true,
};

/** A minimal async key/value store (chrome.storage.local shape). */
export interface KeyValueStore {
  get(keys: string[]): Promise<Record<string, unknown>>;
  set(items: Record<string, unknown>): Promise<void>;
}

const STORAGE_KEY = "settings";

/** Merge persisted (possibly partial / legacy) settings over defaults. */
export function mergeSettings(partial: unknown): Settings {
  if (!partial || typeof partial !== "object") return { ...DEFAULT_SETTINGS };
  const p = partial as Record<string, unknown>;
  const thresholds =
    p.thresholds && typeof p.thresholds === "object"
      ? {
          inaccuracy: numOr(
            (p.thresholds as Record<string, unknown>).inaccuracy,
            DEFAULT_THRESHOLDS.inaccuracy
          ),
          mistake: numOr(
            (p.thresholds as Record<string, unknown>).mistake,
            DEFAULT_THRESHOLDS.mistake
          ),
          blunder: numOr(
            (p.thresholds as Record<string, unknown>).blunder,
            DEFAULT_THRESHOLDS.blunder
          ),
        }
      : { ...DEFAULT_THRESHOLDS };

  return {
    enabled: boolOr(p.enabled, DEFAULT_SETTINGS.enabled),
    depth: clampDepth(numOr(p.depth, DEFAULT_SETTINGS.depth)),
    thresholds,
    announceOpponent: boolOr(p.announceOpponent, DEFAULT_SETTINGS.announceOpponent),
  };
}

export async function loadSettings(store: KeyValueStore): Promise<Settings> {
  const data = await store.get([STORAGE_KEY]);
  return mergeSettings(data[STORAGE_KEY]);
}

export async function saveSettings(
  store: KeyValueStore,
  settings: Settings
): Promise<void> {
  await store.set({ [STORAGE_KEY]: settings });
}

function numOr(v: unknown, fallback: number): number {
  return typeof v === "number" && Number.isFinite(v) ? v : fallback;
}
function boolOr(v: unknown, fallback: boolean): boolean {
  return typeof v === "boolean" ? v : fallback;
}
export function clampDepth(depth: number): number {
  if (!Number.isFinite(depth)) return DEFAULT_SETTINGS.depth;
  return Math.max(4, Math.min(22, Math.round(depth)));
}

/** Chrome storage adapter (used by the popup at runtime). */
export function chromeStore(): KeyValueStore {
  return {
    get: (keys) => chrome.storage.local.get(keys),
    set: (items) => chrome.storage.local.set(items),
  };
}
