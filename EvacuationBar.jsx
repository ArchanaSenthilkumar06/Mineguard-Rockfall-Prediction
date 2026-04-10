export default function EvacuationBar() {
  // For now assume safe
  const status = "SAFE"; // or "EVACUATE"

  return (
    <div className="mt-4 bg-bgDark border border-gray-800 rounded-lg p-3 flex flex-col md:flex-row md:items-center md:justify-between text-xs">
      <div className="flex items-center gap-2 mb-2 md:mb-0">
        <div
          className={`w-2 h-2 rounded-full ${
            status === "SAFE" ? "bg-safe" : "bg-danger animate-pulse"
          }`}
        />
        <p className="font-semibold">
          Evacuation Status:{" "}
          <span
            className={status === "SAFE" ? "text-safe" : "text-danger"}
          >
            {status === "SAFE" ? "Standby – Safe Corridor Armed" : "ACTIVE – Follow Green Laser Path"}
          </span>
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <p className="text-[11px] text-gray-400">
          Green Laser (D14): Safe corridor to pit exit. Red Laser (D27): blocks predicted danger zone.
        </p>
      </div>
    </div>
  );
}
