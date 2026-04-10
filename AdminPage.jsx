export default function AdminPage() {
  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/rockpred.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Actual admin content on top */}
      <div className="relative z-10 p-6 space-y-6">
        <h1 className="text-2xl font-bold mb-2">Admin Console</h1>
        <p className="text-xs text-gray-400 mb-4">
          Configure thresholds, risk indexing, and evacuation policies for MineGuard.
        </p>

        <section className="grid md:grid-cols-3 gap-4 text-sm">
          {/* Risk thresholds */}
          <div className="bg-cardDark border border-gray-700 rounded-lg p-4">
            <h2 className="font-semibold mb-2 text-gray-200">Risk Thresholds</h2>
            <label className="block mb-2">
              <span className="text-xs text-gray-400">Safe &lt;=</span>
              <input
                className="mt-1 w-full px-2 py-1 rounded bg-bgDark border border-gray-600"
                defaultValue="0.30"
              />
            </label>
            <label className="block mb-2">
              <span className="text-xs text-gray-400">Warning &lt;=</span>
              <input
                className="mt-1 w-full px-2 py-1 rounded bg-bgDark border border-gray-600"
                defaultValue="0.60"
              />
            </label>
            <label className="block mb-2">
              <span className="text-xs text-gray-400">Evacuation &gt;</span>
              <input
                className="mt-1 w-full px-2 py-1 rounded bg-bgDark border border-gray-600"
                defaultValue="0.60"
              />
            </label>
            <button className="mt-2 px-3 py-1 rounded bg-safe text-bgDark text-xs">
              Save Thresholds
            </button>
          </div>

          {/* Sensor weights */}
          <div className="bg-cardDark border border-gray-700 rounded-lg p-4">
            <h2 className="font-semibold mb-2 text-gray-200">Sensor Weights</h2>
            {["Tilt", "Vibration", "Acoustic", "Moisture", "Rainfall", "Temperature"].map((name) => (
              <label key={name} className="flex justify-between items-center mb-1 text-xs">
                <span className="text-gray-300">{name}</span>
                <input
                  className="w-16 px-2 py-0.5 rounded bg-bgDark border border-gray-600 text-right"
                  defaultValue="0.15"
                />
              </label>
            ))}
            <button className="mt-2 px-3 py-1 rounded bg-safe text-bgDark text-xs">
              Save Weights
            </button>
          </div>

          {/* MongoDB connection */}
          <div className="bg-cardDark border border-gray-700 rounded-lg p-4">
            <h2 className="font-semibold mb-2 text-gray-200">MongoDB Telemetry</h2>
            <p className="text-xs text-gray-400 mb-2">
              Configure telemetry pipeline (ESP32 → API → MongoDB sensor_logs).
            </p>
            <label className="block mb-2 text-xs">
              Connection URI
              <input
                className="mt-1 w-full px-2 py-1 rounded bg-bgDark border border-gray-600"
                defaultValue="mongodb://localhost:27017/mineguard"
              />
            </label>
            <label className="block mb-2 text-xs">
              Database
              <input
                className="mt-1 w-full px-2 py-1 rounded bg-bgDark border border-gray-600"
                defaultValue="mineguard"
              />
            </label>
            <label className="block mb-2 text-xs">
              Collection
              <input
                className="mt-1 w-full px-2 py-1 rounded bg-bgDark border border-gray-600"
                defaultValue="sensor_logs"
              />
            </label>
            <button className="mt-2 px-3 py-1 rounded bg-safe text-bgDark text-xs">
              Save Mongo Settings
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
