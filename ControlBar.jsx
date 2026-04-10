export default function ControlBar() {
  return (
    <div className="mb-2 flex flex-wrap items-center justify-between gap-3 text-xs">
      <div className="flex items-center gap-2">
        <span className="px-2 py-1 rounded-full bg-safe/10 text-safe border border-safe/40">
          Mode: Surveillance
        </span>
        <span className="text-gray-400">
          Standard Fingerprint recorded at{" "}
          <span className="text-gray-200">2026‑03‑04 19:30 IST</span>
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        <button className="px-3 py-1 rounded border border-gray-600 hover:border-safe">
          Capture Fingerprint
        </button>
        <button className="px-3 py-1 rounded border border-warn/60 text-warn hover:bg-warn/10">
          Simulate Hazard
        </button>
        <button className="px-3 py-1 rounded border border-gray-600 hover:border-safe">
          Refresh Data
        </button>
      </div>
    </div>
  );
}
