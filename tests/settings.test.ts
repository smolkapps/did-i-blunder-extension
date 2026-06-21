import { describe, it, expect } from "vitest";
import {
  clampDepth,
  DEFAULT_SETTINGS,
  loadSettings,
  mergeSettings,
  saveSettings,
  type KeyValueStore,
} from "../src/lib/settings";

class MemStore implements KeyValueStore {
  data: Record<string, unknown> = {};
  async get(keys: string[]) {
    const out: Record<string, unknown> = {};
    for (const k of keys) if (k in this.data) out[k] = this.data[k];
    return out;
  }
  async set(items: Record<string, unknown>) {
    Object.assign(this.data, items);
  }
}

describe("mergeSettings", () => {
  it("returns defaults for empty/invalid input", () => {
    expect(mergeSettings(undefined)).toEqual(DEFAULT_SETTINGS);
    expect(mergeSettings(null)).toEqual(DEFAULT_SETTINGS);
    expect(mergeSettings("nope")).toEqual(DEFAULT_SETTINGS);
  });

  it("merges a partial object over defaults", () => {
    const merged = mergeSettings({ enabled: false, depth: 18 });
    expect(merged.enabled).toBe(false);
    expect(merged.depth).toBe(18);
    expect(merged.thresholds).toEqual(DEFAULT_SETTINGS.thresholds);
    expect(merged.announceOpponent).toBe(DEFAULT_SETTINGS.announceOpponent);
  });

  it("merges partial thresholds", () => {
    const merged = mergeSettings({ thresholds: { blunder: 300 } });
    expect(merged.thresholds.blunder).toBe(300);
    expect(merged.thresholds.inaccuracy).toBe(DEFAULT_SETTINGS.thresholds.inaccuracy);
  });

  it("clamps an out-of-range depth", () => {
    expect(mergeSettings({ depth: 100 }).depth).toBe(22);
    expect(mergeSettings({ depth: 1 }).depth).toBe(4);
  });

  it("ignores wrong-typed fields", () => {
    const merged = mergeSettings({ enabled: "yes", depth: "deep" });
    expect(merged.enabled).toBe(DEFAULT_SETTINGS.enabled);
    expect(merged.depth).toBe(DEFAULT_SETTINGS.depth);
  });
});

describe("clampDepth", () => {
  it("rounds and clamps", () => {
    expect(clampDepth(13.4)).toBe(13);
    expect(clampDepth(0)).toBe(4);
    expect(clampDepth(50)).toBe(22);
    expect(clampDepth(Number.NaN)).toBe(DEFAULT_SETTINGS.depth);
  });
});

describe("load/save round-trip", () => {
  it("saves then loads identical settings", async () => {
    const store = new MemStore();
    const custom = {
      ...DEFAULT_SETTINGS,
      enabled: false,
      depth: 16,
      thresholds: { inaccuracy: 40, mistake: 90, blunder: 180 },
      announceOpponent: false,
    };
    await saveSettings(store, custom);
    const loaded = await loadSettings(store);
    expect(loaded).toEqual(custom);
  });

  it("loads defaults from an empty store", async () => {
    const store = new MemStore();
    expect(await loadSettings(store)).toEqual(DEFAULT_SETTINGS);
  });
});
