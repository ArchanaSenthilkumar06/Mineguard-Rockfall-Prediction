export default function AlertsPanel() {
  const alerts = [
    {
      id: 1,
      severity: "Info",
      msg: "System in Stable Phase, fingerprint learning completed.",
      time: "19:45",
      node: "Node‑01",
    },
    {
      id: 2,
      severity: "Warning",
      msg: "Minor vibration spike detected in Sector B.",
      time: "19:52",
      node: "Node‑01",
    },
  ];

  return (
    <div className="bg-cardDark border border-gray-700 rounded-lg p-4 h-full text-sm">
      <div className="flex justify-between items-center mb-2">
        <h2 className="font-semibold text-gray-200">Alerts & Event Timeline</h2>
        <button className="text-[11px] px-2 py-1 rounded border border-gray-600 hover:border-safe">
          Export Log
        </button>
      </div>
      <div className="space-y-3 mt-2">
        {alerts.map((a) => (
          <div
            key={a.id}
            className="flex items-start gap-3 border-l-2 border-gray-700 pl-3"
          >
            <span
              className={`mt-1 w-2 h-2 rounded-full ${
                a.severity === "Critical"
                  ? "bg-danger"
                  : a.severity === "Warning"
                  ? "bg-warn"
                  : "bg-safe"
              }`}
            />
            <div>
              <div className="flex justify-between">
                <p className="font-medium">{a.msg}</p>
                <span className="text-[11px] text-gray-500">{a.time}</span>
              </div>
              <p className="text-[11px] text-gray-400">
                Severity: {a.severity} • Node: {a.node}
              </p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-gray-500">
        Use this audit trail for post‑incident analysis and AI model refinement (MongoDB history).
      </p>
    </div>
  );
}
