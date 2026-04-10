import { Link } from "react-router-dom";

export default function LandingPage() {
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
        <source src="/videos/rock.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between px-10 py-16 gap-10">
        {/* Left text */}
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            MineGuard – AI Rockfall Prediction & Alert System
          </h1>
          <p className="text-gray-300 mb-6">
            Autonomous geotechnical surveillance that learns your mine&apos;s fingerprint,
            predicts slope failures, and guides workers using laser‑based evacuation paths.
          </p>

          <div className="flex flex-wrap gap-2 mb-6 text-xs">
            <span className="px-3 py-1 rounded-full bg-safe/20 text-safe border border-safe/40">
              Real‑time Multi‑Sensor
            </span>
            <span className="px-3 py-1 rounded-full bg-warn/10 text-warn border border-warn/40">
              AI Risk Index
            </span>
            <span className="px-3 py-1 rounded-full bg-danger/10 text-danger border border-danger/40">
              Laser‑Guided Evacuation
            </span>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/dashboard"
              className="px-5 py-2 rounded bg-safe text-bgDark font-semibold hover:bg-safe/90"
            >
              Open Live Dashboard
            </Link>
            <a
              href="#architecture"
              className="px-5 py-2 rounded border border-gray-500 hover:border-safe"
            >
              View System Architecture
            </a>
          </div>
        </div>

        {/* Right mini dashboard preview */}
        <div className="w-full max-w-md bg-cardDark/90 backdrop-blur border border-gray-700 rounded-xl p-5 shadow-2xl">
          <h2 className="text-sm font-semibold mb-3 text-gray-300">
            Live Mine Status – Preview
          </h2>
          <div className="flex gap-4 mb-4">
            <div className="flex-1 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full border-4 border-safe flex items-center justify-center">
                <span className="text-2xl font-bold text-safe">18%</span>
              </div>
              <p className="mt-2 text-xs text-gray-400">Overall Risk Index (Safe)</p>
            </div>
            <div className="flex-1 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Signature Match</span>
                <span className="font-semibold text-safe">92%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Sensors Online</span>
                <span className="font-semibold">24 / 24</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Active Alerts</span>
                <span className="font-semibold text-safe">0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Last Event</span>
                <span className="font-semibold">3 min ago</span>
              </div>
            </div>
          </div>
          <p className="text-[11px] text-gray-500">
            Live data powered by ESP32 multi‑sensor nodes, AI pattern matching, and MongoDB telemetry logs.
          </p>
        </div>
      </div>

      {/* Architecture anchor (for now just a placeholder) */}
      <section id="architecture" className="relative z-10 px-10 pb-16">
        <h2 className="text-xl font-semibold mb-2">MineGuard Architecture</h2>
        <p className="text-sm text-gray-400">
          Hardware Layer (ESP32 + 6‑sensor suite), Intelligence Layer (Mine Fingerprint, Radar Analysis),
          Persistence Layer (MongoDB), and Tactical GPS Surveillance.
        </p>
      </section>
    </main>
  );
}
