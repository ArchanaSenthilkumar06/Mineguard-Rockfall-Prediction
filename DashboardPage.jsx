import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { database } from '../firebase';  // ← Import Firebase
import { ref, onValue } from 'firebase/database';  // ← Import Firebase methods

const SATELLITE_LAYER = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
const OPEN_PIT_MINES = [
  { lat: 11.0168, lng: 76.9558, name: 'Main Open Pit (Coimbatore)', risk: 0.42 },
  { lat: 11.1000, lng: 77.0800, name: 'Karur Limestone Pit',        risk: 0.28 },
  { lat: 10.9500, lng: 77.0000, name: 'Palladam Quarry',             risk: 0.65 },
  { lat: 10.9833, lng: 77.0167, name: 'Sulthanpet Mine',             risk: 0.19 },
  { lat: 11.0500, lng: 77.0500, name: 'Drone Patrol Zone',           risk: 0.33 }
];

const API = 'http://localhost:5000';

export default function DashboardPage() {
  const [droneLocation, setDroneLocation] = useState({ lat: 11.0168, lng: 76.9558 });
  const [satelliteView, setSatelliteView] = useState(true);
  const [radarAngle, setRadarAngle] = useState(0);
  const [data, setData] = useState({
    riskIndex: 0.42, dangerLevel: 0.11, fingerprintMatch: 95, sensorsOnline: 7,
    tilt: 2.1, vibration: 1.2, soilMoisture: 45, rainfall: 12, acoustic: 78,
    temperature: 34.5, ledRed: false, ledGreen: true
  });
  const [connected, setConnected] = useState(false);
  const [mongoConnected, setMongoConnected] = useState(false);
  const [mongoHistory, setMongoHistory] = useState([]);
  const [mongoStats, setMongoStats] = useState({ totalRecords: 0, averageRisk: 0 });

  // ─── FIREBASE: Real-time listener ─────────────────────────
  useEffect(() => {
    console.log('🔥 Connecting to Firebase...');
    const sensorsRef = ref(database, 'sensors/main');
    
    const unsubscribe = onValue(sensorsRef, (snapshot) => {
      const fbData = snapshot.val();
      if (fbData) {
        console.log('✅ Firebase data received:', fbData);
        setData({
          riskIndex: parseFloat(fbData.riskIndex) || 0.42,
          dangerLevel: parseFloat(fbData.dangerLevel) || 0.11,
          fingerprintMatch: parseInt(fbData.fingerprintMatch) || 95,
          sensorsOnline: parseInt(fbData.sensorsOnline) || 7,
          tilt: parseFloat(fbData.tilt) || 2.1,
          vibration: parseFloat(fbData.vibration) || 1.2,
          soilMoisture: parseFloat(fbData.soilMoisture) || 45,
          rainfall: parseFloat(fbData.rainfall) || 12,
          acoustic: parseInt(fbData.acoustic) || 78,
          temperature: parseFloat(fbData.temperature) || 34.5,
          ledRed: fbData.ledRed || false,
          ledGreen: fbData.ledGreen || true
        });
        setDroneLocation({
          lat: parseFloat(fbData.gpsLat) || 11.0168,
          lng: parseFloat(fbData.gpsLng) || 76.9558
        });
        setConnected(true);
      } else {
        console.log('⚠️ No data in Firebase');
      }
    }, (error) => {
      console.error('❌ Firebase error:', error);
      setConnected(false);
    });
    
    return () => unsubscribe();
  }, []);

  // ─── MONGODB: poll every 3 seconds ────────────────────────
  useEffect(() => {
    const fetchMongo = async () => {
      try {
        const res = await fetch(`${API}/api/sensors/latest`);
        setMongoConnected(res.ok);
      } catch {
        setMongoConnected(false);
      }

      try {
        const hRes = await fetch(`${API}/api/sensors/history`);
        if (hRes.ok) {
          const h = await hRes.json();
          setMongoHistory(h.records || []);
          setMongoStats({
            totalRecords: h.totalRecords || 0,
            averageRisk: h.averageRisk || 0
          });
        }
      } catch { /* silent */ }
    };

    fetchMongo();
    const id = setInterval(fetchMongo, 3000);
    return () => clearInterval(id);
  }, []);

  // ─── Radar sweep ───────────────────────────────────────────
  useEffect(() => {
    const id = setInterval(() => setRadarAngle(p => (p + 2) % 360), 50);
    return () => clearInterval(id);
  }, []);

  const [radarBlips] = useState([
    { angle: 45, distance: 60, risk: 'high' },
    { angle: 120, distance: 40, risk: 'medium' },
    { angle: 200, distance: 80, risk: 'low' },
    { angle: 280, distance: 50, risk: 'high' },
    { angle: 340, distance: 70, risk: 'medium' }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-6">

      {/* STATUS BADGES */}
      <div className="mb-4 flex justify-end gap-3">
        <span className={`px-4 py-2 rounded-full text-sm font-bold border-2 ${
          connected
            ? 'bg-emerald-600/80 border-emerald-500 text-white'
            : 'bg-red-600/80 border-red-500 text-white'
        }`}>
          {connected ? '🔥 Firebase Connected' : '⚠️ Firebase Disconnected'}
        </span>
        <span className={`px-4 py-2 rounded-full text-sm font-bold border-2 ${
          mongoConnected
            ? 'bg-purple-600/80 border-purple-500 text-white'
            : 'bg-gray-600/80 border-gray-500 text-white'
        }`}>
          {mongoConnected ? '📊 MongoDB Connected' : '⚠️ MongoDB Offline'}
        </span>
      </div>

      {/* HEADER */}
      <div className="mb-8 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-5xl font-black bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent mb-2 drop-shadow-2xl">
            ⛏️ MINEGUARD AI
          </h1>
          <p className="text-lg text-cyan-400 font-semibold tracking-wide">Real-Time Rockfall Prediction System</p>
        </div>
        <div className="bg-gradient-to-r from-emerald-600/30 to-emerald-500/30 backdrop-blur-xl px-6 py-3 rounded-xl border-2 border-emerald-400/60 shadow-lg shadow-emerald-500/20">
          <div className="text-emerald-300 font-bold text-lg flex items-center gap-2">
            <span className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></span>
            LIVE MONITORING
          </div>
        </div>
      </div>

      {/* MAP + RADAR */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        {/* SATELLITE MAP */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl border-2 border-cyan-500/30 rounded-2xl p-6 shadow-2xl shadow-cyan-500/10">
          <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-cyan-400">🛰️ MINE LOCATIONS</h2>
            <button onClick={() => setSatelliteView(!satelliteView)}
              className={`px-5 py-2 rounded-lg font-bold transition-all ${
                satelliteView ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/50'
                              : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600'
              }`}>
              {satelliteView ? '🛰️ Satellite' : '🗺️ Street'}
            </button>
          </div>
          <div className="h-[400px] rounded-xl overflow-hidden border-2 border-cyan-400/20 shadow-xl">
            <MapContainer center={[droneLocation.lat, droneLocation.lng]} zoom={13} style={{ height: '100%', width: '100%' }}>
              <TileLayer attribution='© Esri'
                url={satelliteView ? SATELLITE_LAYER : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"} />
              {OPEN_PIT_MINES.map((mine, i) => (
                <Marker key={i} position={[mine.lat, mine.lng]}>
                  <Popup>
                    <div className="font-bold text-lg">⛏️ {mine.name}</div>
                    <div>Risk: <span className={mine.risk > 0.5 ? 'text-red-600 font-bold' : 'text-green-600 font-bold'}>{mine.risk}</span></div>
                  </Popup>
                </Marker>
              ))}
              <Marker position={[droneLocation.lat, droneLocation.lng]}>
                <Popup>
                  <div className="font-bold text-red-600 text-lg animate-pulse">🚁 LIVE DRONE</div>
                  <div className="text-sm">{droneLocation.lat.toFixed(5)}, {droneLocation.lng.toFixed(5)}</div>
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>

        {/* RADAR */}
        <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl border-2 border-emerald-500/30 rounded-2xl p-6 shadow-2xl shadow-emerald-500/10">
          <h2 className="text-2xl font-bold text-emerald-400 mb-6">📡 THREAT DETECTION RADAR</h2>
          <div className="relative w-full h-[400px] flex items-center justify-center bg-black/40 rounded-xl border border-emerald-500/20">
            <svg viewBox="0 0 400 400" className="w-full h-full">
              <defs>
                <radialGradient id="radarSweep" cx="50%" cy="50%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </radialGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              {[140,105,70,35].map((r,i)=>(
                <circle key={i} cx="200" cy="200" r={r} fill="none" stroke="#10b981" strokeWidth="1" opacity="0.2"/>
              ))}
              <line x1="200" y1="60" x2="200" y2="340" stroke="#10b981" strokeWidth="1" opacity="0.2"/>
              <line x1="60" y1="200" x2="340" y2="200" stroke="#10b981" strokeWidth="1" opacity="0.2"/>
              <line x1="100" y1="100" x2="300" y2="300" stroke="#10b981" strokeWidth="1" opacity="0.1"/>
              <line x1="300" y1="100" x2="100" y2="300" stroke="#10b981" strokeWidth="1" opacity="0.1"/>
              <line x1="200" y1="200"
                x2={200+140*Math.cos(radarAngle*Math.PI/180)}
                y2={200+140*Math.sin(radarAngle*Math.PI/180)}
                stroke="#10b981" strokeWidth="2" opacity="0.8" filter="url(#glow)"/>
              <path d={`M 200 200 L ${200+140*Math.cos(radarAngle*Math.PI/180)} ${200+140*Math.sin(radarAngle*Math.PI/180)} A 140 140 0 0 1 ${200+140*Math.cos((radarAngle-60)*Math.PI/180)} ${200+140*Math.sin((radarAngle-60)*Math.PI/180)} Z`}
                fill="url(#radarSweep)"/>
              {radarBlips.map((blip,i)=>{
                const ar=(blip.angle*Math.PI)/180;
                const x=200+blip.distance*Math.cos(ar), y=200+blip.distance*Math.sin(ar);
                const diff=Math.abs(((radarAngle-blip.angle+180)%360)-180);
                const op=diff<90?Math.max(0,1-diff/90):0;
                const col=blip.risk==='high'?'#ef4444':blip.risk==='medium'?'#f59e0b':'#10b981';
                return(<g key={i} opacity={op}>
                  <circle cx={x} cy={y} r="6" fill={col} filter="url(#glow)"><animate attributeName="r" values="6;8;6" dur="1s" repeatCount="indefinite"/></circle>
                  <circle cx={x} cy={y} r="12" fill="none" stroke={col} strokeWidth="1" opacity="0.5"/>
                </g>);
              })}
              <circle cx="200" cy="200" r="4" fill="#10b981" filter="url(#glow)"/>
              <text x="200" y="50" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="bold">N</text>
              <text x="350" y="205" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="bold">E</text>
              <text x="200" y="355" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="bold">S</text>
              <text x="50" y="205" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="bold">W</text>
            </svg>
            <div className="absolute text-center pointer-events-none">
              <div className="text-5xl font-black text-white mb-2 drop-shadow-lg">{data.riskIndex.toFixed(2)}</div>
              <div className={`text-xl font-bold px-4 py-2 rounded-lg ${
                data.riskIndex>0.6?'bg-red-600/90':data.riskIndex>0.3?'bg-amber-600/90':'bg-emerald-600/90'} text-white`}>
                {data.riskIndex>0.6?'🔴 DANGER':data.riskIndex>0.3?'🟡 WARNING':'🟢 SAFE'}
              </div>
            </div>
            <div className="absolute top-4 left-4 text-xs text-emerald-400 font-mono bg-black/60 px-3 py-2 rounded">
              <div>SWEEP: {radarAngle.toFixed(0)}°</div>
              <div>THREATS: {radarBlips.length}</div>
              <div>RANGE: 150m</div>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN STATS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {[
          { value: data.riskIndex.toFixed(2), label: 'Risk Index', color: 'from-red-600 to-red-500', border: 'border-red-500/50', shadow: 'shadow-red-500/20' },
          { value: data.dangerLevel.toFixed(2), label: 'Danger Level', color: 'from-orange-600 to-orange-500', border: 'border-orange-500/50', shadow: 'shadow-orange-500/20' },
          { value: `${data.fingerprintMatch}%`, label: 'Fingerprint', color: 'from-cyan-600 to-cyan-500', border: 'border-cyan-500/50', shadow: 'shadow-cyan-500/20' },
          { value: data.sensorsOnline, label: 'Sensors Online', color: 'from-emerald-600 to-emerald-500', border: 'border-emerald-500/50', shadow: 'shadow-emerald-500/20' }
        ].map((s,i)=>(
          <div key={i} className={`bg-gradient-to-br ${s.color} backdrop-blur-xl border-2 ${s.border} rounded-xl p-6 shadow-xl ${s.shadow} hover:scale-105 transition-transform`}>
            <div className="text-4xl font-black text-white mb-2">{s.value}</div>
            <div className="text-sm font-semibold text-white/90 uppercase tracking-wide">{s.label}</div>
          </div>
        ))}
      </div>

      {/* 6 SENSORS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {[
          { value: data.tilt.toFixed(1), unit: '°', name: 'Tilt Angle', color: 'emerald', icon: '📐' },
          { value: data.vibration.toFixed(1), unit: 'Hz', name: 'Vibration', color: 'red', icon: '📳' },
          { value: data.soilMoisture.toFixed(0), unit: '%', name: 'Soil Moisture', color: 'blue', icon: '💧' },
          { value: data.rainfall.toFixed(0), unit: 'mm', name: 'Rainfall', color: 'purple', icon: '🌧️' },
          { value: data.acoustic.toFixed(0), unit: 'dB', name: 'Acoustic', color: 'orange', icon: '🔊' },
          { value: data.temperature.toFixed(1), unit: '°C', name: 'Temperature', color: 'yellow', icon: '🌡️' }
        ].map((s,i)=>(
          <div key={i} className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border-2 border-slate-700/50 rounded-xl p-6 hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/10 transition-all">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">{s.icon}</span>
              <span className={`text-3xl font-black text-${s.color}-400`}>{s.value}<span className="text-xl">{s.unit}</span></span>
            </div>
            <div className="text-base font-semibold text-slate-300 mb-3">{s.name}</div>
            <div className="w-full bg-slate-700/50 rounded-full h-2">
              <div className={`h-2 bg-gradient-to-r from-${s.color}-500 to-${s.color}-400 rounded-full transition-all`}
                style={{width:`${Math.min(100,parseFloat(s.value)*2)}%`}}/>
            </div>
          </div>
        ))}
      </div>

      {/* LED STATUS */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {[
          { active: data.ledRed, border: 'border-red-500/70', shadow: 'shadow-red-500/30', bg: 'bg-red-500', shadowBall: 'shadow-red-500/80', label: 'RED LASER', textColor: 'text-red-400', onText: '🔴 DANGER ZONE', offText: '⚫ INACTIVE' },
          { active: data.ledGreen, border: 'border-emerald-500/70', shadow: 'shadow-emerald-500/30', bg: 'bg-emerald-500', shadowBall: 'shadow-emerald-500/80', label: 'GREEN LASER', textColor: 'text-emerald-400', onText: '🟢 SAFE PATH', offText: '⚫ INACTIVE' }
        ].map((led,i)=>(
          <div key={i} className={`bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl border-2 rounded-xl p-8 text-center transition-all ${led.active?`${led.border} shadow-2xl ${led.shadow}`:'border-slate-700/50'}`}>
            <div className={`w-24 h-24 mx-auto rounded-full mb-4 transition-all ${led.active?`${led.bg} shadow-2xl ${led.shadowBall} animate-pulse`:'bg-slate-700/50 border-2 border-slate-600'}`}></div>
            <div className={`text-xl font-bold ${led.textColor} mb-2`}>{led.label}</div>
            <div className={`text-lg font-semibold ${led.active?led.textColor:'text-slate-500'}`}>{led.active?led.onText:led.offText}</div>
          </div>
        ))}
      </div>

      {/* MONGODB HISTORY */}
      <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl border-2 border-purple-500/30 rounded-2xl p-6 shadow-2xl shadow-purple-500/10">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <h2 className="text-2xl font-bold text-purple-400">📊 MONGODB HISTORY</h2>
          <div className="flex gap-4">
            <div className="bg-purple-600/20 px-4 py-2 rounded-lg border border-purple-500/50">
              <div className="text-xs text-purple-300">Total Records</div>
              <div className="text-2xl font-bold text-white">{mongoStats.totalRecords}</div>
            </div>
            <div className="bg-purple-600/20 px-4 py-2 rounded-lg border border-purple-500/50">
              <div className="text-xs text-purple-300">Avg Risk</div>
              <div className="text-2xl font-bold text-white">{mongoStats.averageRisk.toFixed(2)}</div>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-purple-500/30">
                {['Time','Risk','Temp','Tilt','Vibration','Soil','Status'].map(h=>(
                  <th key={h} className="text-left p-3 text-purple-300 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mongoHistory.map((r,i)=>(
                <tr key={r._id||i} className="border-b border-slate-700/50 hover:bg-purple-500/10 transition">
                  <td className="p-3 text-gray-300 font-mono text-xs">{r.timestamp?new Date(r.timestamp).toLocaleString():'N/A'}</td>
                  <td className="p-3"><span className={`font-bold text-lg ${r.riskIndex>0.6?'text-red-400':r.riskIndex>0.3?'text-yellow-400':'text-green-400'}`}>{r.riskIndex?.toFixed(2)||'N/A'}</span></td>
                  <td className="p-3 text-gray-300">{r.temperature?.toFixed(1)||'N/A'}°C</td>
                  <td className="p-3 text-gray-300">{r.tilt?.toFixed(1)||'N/A'}°</td>
                  <td className="p-3 text-gray-300">{r.vibration?.toFixed(1)||'N/A'} Hz</td>
                  <td className="p-3 text-gray-300">{r.soilMoisture?.toFixed(0)||'N/A'}%</td>
                  <td className="p-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${r.riskIndex>0.6?'bg-red-600/30 text-red-300 border border-red-500/50':r.riskIndex>0.3?'bg-yellow-600/30 text-yellow-300 border border-yellow-500/50':'bg-green-600/30 text-green-300 border border-green-500/50'}`}>
                      {r.riskIndex>0.6?'DANGER':r.riskIndex>0.3?'WARNING':'SAFE'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {mongoHistory.length===0&&(
          <div className="text-center py-12 text-gray-500">
            <div className="text-4xl mb-4">📭</div>
            <div className="text-lg">No historical data yet</div>
            <div className="text-sm mt-2">ESP32 data will appear here</div>
          </div>
        )}
      </div>

    </div>
  );
}