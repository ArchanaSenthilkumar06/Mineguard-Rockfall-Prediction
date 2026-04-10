export default function FingerprintPanel() {
  return (
    <div className="bg-cardDark border border-gray-700 rounded-lg p-4 h-full text-sm">
      <h2 className="font-semibold text-gray-200 mb-1">Mine Fingerprint</h2>
      <p className="text-[11px] text-gray-400 mb-3">
        Radar comparison of Stable Phase vs Current snapshot across all six sensors.
      </p>

      <div className="h-36 flex items-center justify-center bg-bgDark/80 border border-dashed border-gray-700 rounded mb-3">
        <p className="text-[11px] text-gray-500 px-4 text-center">
          Radar chart placeholder. Plot Tilt, Vibration, Acoustic, Moisture, Rainfall, Temperature
          as two polygons: Baseline vs Current.
        </p>
      </div>

      <div className="space-y-1 text-xs">
        <p className="text-gray-300 mb-1">Feature Importance (AI model)</p>
        {[
          ["Moisture / Pore Pressure", 0.32],
          ["Tilt / Displacement", 0.28],
          ["Rainfall Accumulation", 0.25],
          ["Acoustic Emissions", 0.10],
          ["Ambient Temperature", 0.05],
        ].map(([label, weight]) => (
          <div key={label} className="flex items-center gap-2">
            <span className="w-28 text-[11px] text-gray-400">{label}</span>
            <div className="flex-1 bg-gray-800 rounded-full h-1.5 overflow-hidden">
              <div
                className="h-1.5 bg-safe"
                style={{ width: `${weight * 100}%` }}
              />
            </div>
            <span className="w-8 text-right text-[11px] text-gray-400">
              {weight.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
