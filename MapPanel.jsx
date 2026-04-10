export default function MapPanel() {
  return (
    <div className="bg-cardDark border border-gray-700 rounded-lg p-4 h-full">
      <div className="flex justify-between items-center mb-2 text-sm">
        <h2 className="font-semibold text-gray-200">Tactical GPS Surveillance</h2>
        <span className="text-[11px] text-gray-400">Open‑pit mine satellite view</span>
      </div>
      <div className="h-64 md:h-80 flex items-center justify-center bg-bgDark/80 border border-dashed border-gray-700 rounded">
        <p className="text-xs text-gray-500 px-4 text-center">
          GPS Map placeholder. Integrate <span className="font-mono">React‑Leaflet</span>{" "}
          or Mapbox here to show workers, sensor nodes, and danger zones.
        </p>
      </div>
    </div>
  );
}
