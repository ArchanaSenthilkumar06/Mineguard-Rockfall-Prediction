import { useState } from "react";

const TABS = [
  "Tilt",
  "Vibration",
  "Acoustic",
  "Moisture",
  "Rainfall",
  "Temperature",
];

export default function SensorTabs() {
  const [active, setActive] = useState("Tilt");

  return (
    <div className="bg-cardDark border border-gray-700 rounded-lg p-4 h-full text-sm">
      <div className="flex flex-wrap gap-2 mb-3">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`px-3 py-1 rounded-full text-xs ${
              active === tab
                ? "bg-safe text-bgDark"
                : "bg-bgDark text-gray-300 border border-gray-700 hover:border-safe/60"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-2">
        <h2 className="font-semibold mb-1">{active} – Node‑01</h2>
        <p className="text-[11px] text-gray-400 mb-3">
          Real‑time waveform vs baseline thresholds. (Connect to live charts from backend.)
        </p>

        <div className="h-40 flex items-center justify-center bg-bgDark/80 border border-dashed border-gray-700 rounded">
          <p className="text-[11px] text-gray-500 px-4 text-center">
            Time‑series chart placeholder for {active}. Use{" "}
            <span className="font-mono">Recharts</span> or{" "}
            <span className="font-mono">Chart.js</span> to plot last 5–10 minutes.
          </p>
        </div>

        <div className="mt-3 text-xs">
          <p>
            Current value: <span className="font-mono text-safe">demo</span>
          </p>
          <p className="text-gray-400">
            Status: <span className="text-safe">Stable</span> | Drift: +0.4° (example)
          </p>
        </div>
      </div>
    </div>
  );
}
