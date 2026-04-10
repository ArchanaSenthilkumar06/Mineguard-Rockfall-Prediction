const sensors = [
  { name: "Tilt (MPU6050)", key: "tilt" },
  { name: "Vibration (SW-420)", key: "vibration" },
  { name: "Acoustic", key: "acoustic" },
  { name: "Soil Moisture (YL-69)", key: "moisture" },
  { name: "Rainfall (YL-83)", key: "rainfall" },
  { name: "Temperature (DHT22)", key: "temperature" },
];

export default function RiskKpiRow() {
  // Static demo values – later from backend
  const risk = 0.18;
  const match = 0.92;

  const riskLabel = risk < 0.3 ? "Safe" : risk < 0.6 ? "Caution" : "Danger";
  const riskColor =
    risk < 0.3 ? "text-safe" : risk < 0.6 ? "text-warn" : "text-danger";

  return (
    <section className="grid md:grid-cols-4 gap-3 text-sm">
      {/* Risk Index */}
      <div className="bg-cardDark border border-gray-700 rounded-lg p-4 flex flex-col items-center">
        <h2 className="text-xs text-gray-400 mb-2">Mine Risk Index</h2>
        <div className="w-24 h-24 rounded-full border-4 border-gray-600 flex items-center justify-center">
          <span className={`text-2xl font-bold ${riskColor}`}>
            {(risk * 100).toFixed(0)}%
          </span>
        </div>
        <p className="mt-2 text-xs">
          Status: <span className={riskColor}>{riskLabel}</span>
        </p>
        <p className="mt-1 text-[11px] text-gray-500">
          AI risk score fused from tilt, vibration, acoustic, moisture, rainfall, and temperature.
        </p>
      </div>

      {/* Fingerprint Match */}
      <div className="bg-cardDark border border-gray-700 rounded-lg p-4">
        <h2 className="text-xs text-gray-400 mb-1">Mine Fingerprint Match</h2>
        <p className="text-2xl font-semibold">{(match * 100).toFixed(0)}%</p>
        <p className="text-[11px] text-gray-400 mb-2">
          Comparing live signature to Stable Phase baseline.
        </p>
        <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
          <div
            className="h-2 bg-safe"
            style={{ width: `${match * 100}%` }}
          />
        </div>
        {match < 0.2 && (
          <p className="mt-2 text-xs text-danger font-semibold">
            Pattern break detected – possible instability.
          </p>
        )}
      </div>

      {/* Sensors Health */}
      <div className="bg-cardDark border border-gray-700 rounded-lg p-4">
        <h2 className="text-xs text-gray-400 mb-2">Sensor Node Health (Node‑01)</h2>
        <ul className="space-y-1 text-xs">
          {sensors.map((s) => (
            <li key={s.key} className="flex justify-between items-center">
              <span className="text-gray-300">{s.name}</span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-safe" />
                <span className="text-[11px] text-gray-400">Online</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Alerts summary + Mongo */}
      <div className="bg-cardDark border border-gray-700 rounded-lg p-4 flex flex-col justify-between">
        <div>
          <h2 className="text-xs text-gray-400 mb-1">Alerts Summary</h2>
          <p className="text-sm">
            Active Alerts: <span className="text-safe font-semibold">0</span>
          </p>
          <p className="text-[11px] text-gray-400 mb-3">
            Last critical event: None in last 24 hours.
          </p>
        </div>
        <div>
          <h3 className="text-xs text-gray-400 mb-1">MongoDB Telemetry</h3>
          <p className="text-[11px] text-gray-400">
            Collection <span className="font-mono">sensor_logs</span> logging every packet.
          </p>
          <p className="text-[11px] text-gray-400">
            Last insert: <span className="text-safe">2026‑03‑04 20:01 IST</span>
          </p>
        </div>
      </div>
    </section>
  );
}
