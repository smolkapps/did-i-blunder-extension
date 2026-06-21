import { useEffect, useState } from "react";
import {
  chromeStore,
  DEFAULT_SETTINGS,
  loadSettings,
  saveSettings,
  type Settings,
} from "../lib/settings";

const store = chromeStore();

export default function App() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadSettings(store)
      .then((s) => {
        setSettings(s);
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  function update(patch: Partial<Settings>) {
    const next = { ...settings, ...patch };
    setSettings(next);
    void saveSettings(store, next);
  }

  function updateThreshold(key: keyof Settings["thresholds"], value: number) {
    update({ thresholds: { ...settings.thresholds, [key]: value } });
  }

  return (
    <div>
      <h1 style={{ fontSize: 18, margin: "0 0 4px" }}>Did I Blunder?</h1>
      <p style={{ fontSize: 12, opacity: 0.7, margin: "0 0 14px" }}>
        Local Stockfish watches your game. Nothing leaves your browser.
      </p>

      <label style={rowStyle}>
        <span>Enabled</span>
        <input
          type="checkbox"
          checked={settings.enabled}
          disabled={!loaded}
          onChange={(e) => update({ enabled: e.target.checked })}
        />
      </label>

      <label style={rowStyle}>
        <span>Announce opponent moves</span>
        <input
          type="checkbox"
          checked={settings.announceOpponent}
          disabled={!loaded}
          onChange={(e) => update({ announceOpponent: e.target.checked })}
        />
      </label>

      <label style={{ ...rowStyle, flexDirection: "column", alignItems: "stretch", gap: 6 }}>
        <span>Engine depth: {settings.depth}</span>
        <input
          type="range"
          min={4}
          max={22}
          value={settings.depth}
          disabled={!loaded}
          onChange={(e) => update({ depth: Number(e.target.value) })}
        />
      </label>

      <fieldset style={{ border: "1px solid #333", borderRadius: 8, marginTop: 10 }}>
        <legend style={{ fontSize: 12, opacity: 0.8 }}>
          Thresholds (centipawns)
        </legend>
        <ThresholdRow
          label="Inaccuracy"
          value={settings.thresholds.inaccuracy}
          onChange={(v) => updateThreshold("inaccuracy", v)}
          disabled={!loaded}
        />
        <ThresholdRow
          label="Mistake"
          value={settings.thresholds.mistake}
          onChange={(v) => updateThreshold("mistake", v)}
          disabled={!loaded}
        />
        <ThresholdRow
          label="Blunder"
          value={settings.thresholds.blunder}
          onChange={(v) => updateThreshold("blunder", v)}
          disabled={!loaded}
        />
      </fieldset>
    </div>
  );
}

const rowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  fontSize: 13,
  margin: "8px 0",
};

function ThresholdRow(props: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  disabled: boolean;
}) {
  return (
    <div style={{ ...rowStyle, margin: "6px 8px" }}>
      <span>{props.label}</span>
      <input
        type="number"
        min={10}
        max={1000}
        step={10}
        value={props.value}
        disabled={props.disabled}
        onChange={(e) => props.onChange(Number(e.target.value))}
        style={{ width: 70 }}
      />
    </div>
  );
}
