
import React, { useState, useEffect } from 'react';
import { Map, Marker, Overlay } from 'pigeon-maps';
import { MOCK_FARMERS, generateVhiData } from '../constants';
import { FarmerData } from '../types';
import { getStatusColor } from '../utils/mapHelpers';
import {
  Target,
  Maximize2,
  Minimize2,
  Compass,
  MapPin
} from 'lucide-react';

const esriSatellite = (x: number, y: number, z: number) => {
  return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`;
};

interface MapModuleProps {
  selectedFarmer: FarmerData | null;
  setSelectedFarmer: (farmer: FarmerData) => void;
  externalSearchTerm?: string;
}

// Land Parcel Polygon Component
interface LandParcelProps {
  farmer: FarmerData;
  isSelected: boolean;
  isHovered: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  latLngToPixel: (latLng: [number, number]) => [number, number];
  anchor: [number, number];
}

const LandParcel: React.FC<LandParcelProps> = ({
  farmer,
  isSelected,
  isHovered,
  onClick,
  onMouseEnter,
  onMouseLeave,
  latLngToPixel,
  anchor,
}) => {
  if (!farmer.landParcel || farmer.landParcel.length < 3) return null;

  const colors = getStatusColor(farmer.recommendation);

  // Convert all coordinates to pixel positions
  const pixelCoords = farmer.landParcel.map(([lng, lat]) =>
    latLngToPixel([lat, lng])
  );

  // Create SVG path
  const pathData = pixelCoords
    .map((coord, i) => `${i === 0 ? 'M' : 'L'} ${coord[0]} ${coord[1]}`)
    .join(' ') + ' Z';

  const strokeWidth = isSelected ? 3 : isHovered ? 2.5 : 2;
  const fillOpacity = isSelected ? 0.25 : isHovered ? 0.2 : 0.15;

  return (
    <svg
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    >
      <path
        d={pathData}
        fill={colors.fill}
        fillOpacity={fillOpacity}
        stroke={colors.border}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        style={{
          pointerEvents: 'auto',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          filter: isSelected ? `drop-shadow(0 0 10px ${colors.glow})` : 'none',
        }}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      />
    </svg>
  );
};

const MapModule: React.FC<MapModuleProps> = ({ selectedFarmer, setSelectedFarmer, externalSearchTerm }) => {
  const [center, setCenter] = useState<[number, number]>([28.6139, 77.2090]);
  const [zoom, setZoom] = useState(12);
  const [isScanning, setIsScanning] = useState(false);
  const [hoveredFarmerId, setHoveredFarmerId] = useState<string | null>(null);

  useEffect(() => {
    if (selectedFarmer) {
      setCenter([selectedFarmer.location.lat, selectedFarmer.location.lng]);
      setZoom(17.5);
    }
  }, [selectedFarmer]);

  const handleMarkerClick = (farmer: FarmerData) => {
    setSelectedFarmer(farmer);
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 1500);
  };

  const handleParcelClick = (farmer: FarmerData) => {
    setSelectedFarmer(farmer);
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 1500);
  };

  const handleMapClick = ({ latLng }: { latLng: [number, number] }) => {
    const [lat, lng] = latLng;

    const tempFarmer: FarmerData = {
      id: `KC-TMP-${Math.floor(Math.random() * 9000 + 1000)}`,
      name: `Unregistered Plot (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
      location: { lat, lng },
      score: Math.floor(Math.random() * 400 + 450),
      soilMoisture: parseFloat((Math.random() * 30 + 20).toFixed(1)),
      harvestConsistency: Math.floor(Math.random() * 20 + 75),
      neighborhoodBenchmark: parseFloat((Math.random() * 10 - 5).toFixed(1)),
      gli: parseFloat((Math.random() * 0.4 + 0.3).toFixed(2)),
      recommendation: 'REVIEW',
      narrative: "",
      vhiData: generateVhiData(0.4),
      riskVectors: [
        { id: 'sb', name: 'Manual Scan', status: 'CLEAR', confidence: 0.88, description: 'User-initiated point audit.' },
        { id: 'lu', name: 'Land-Use Audit', status: 'WARNING', confidence: 0.75, description: 'Potential non-agri boundary detected.' }
      ],
      yieldHistory: [],
      loanApplication: {
        appliedDate: new Date().toISOString().split('T')[0],
        requestedAmount: 0,
        purpose: 'Unregistered plot - no application',
        status: 'PENDING'
      },
      averageYield: 0,
      yieldConsistency: 0,
      yieldTrend: 'STABLE'
    };

    setSelectedFarmer(tempFarmer);
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 1200);
  };

  return (
    <div className="relative h-full w-full bg-slate-950 overflow-hidden group select-none">
      {/* Map Engine - Pure Visualization */}
      <div className="absolute inset-0 z-0 grayscale-[15%] contrast-[115%] brightness-[0.7] hover:grayscale-0 transition-all duration-1000">
        <Map
          center={center}
          zoom={zoom}
          onBoundsChanged={({ center, zoom }) => {
            setCenter(center);
            setZoom(zoom);
          }}
          onClick={handleMapClick}
          provider={esriSatellite}
          dpr={window.devicePixelRatio}
          metaWheelZoom={true}
        >
          {/* Render Land Parcels as Polygons */}
          {MOCK_FARMERS.map(farmer => (
            <Overlay key={`parcel-${farmer.id}`} anchor={[farmer.location.lat, farmer.location.lng]}>
              {({ latLngToPixel, pixelToLatLng }) => (
                <LandParcel
                  farmer={farmer}
                  isSelected={selectedFarmer?.id === farmer.id}
                  isHovered={hoveredFarmerId === farmer.id}
                  onClick={() => handleParcelClick(farmer)}
                  onMouseEnter={() => setHoveredFarmerId(farmer.id)}
                  onMouseLeave={() => setHoveredFarmerId(null)}
                  latLngToPixel={latLngToPixel}
                  anchor={[farmer.location.lat, farmer.location.lng]}
                />
              )}
            </Overlay>
          ))}

          {/* Render Center Point Markers */}
          {MOCK_FARMERS.map(farmer => (
            <Marker
              key={farmer.id}
              anchor={[farmer.location.lat, farmer.location.lng]}
              onClick={() => handleMarkerClick(farmer)}
            >
              <div className="relative cursor-pointer group/pin flex items-center justify-center -translate-y-1/2">
                <div className={`absolute w-12 h-12 rounded-full animate-ping opacity-20 ${selectedFarmer?.id === farmer.id ? 'bg-emerald-500' : 'bg-blue-500'}`} />
                <div className={`relative z-10 w-8 h-8 flex items-center justify-center transition-all duration-500 ${selectedFarmer?.id === farmer.id ? 'scale-125' : 'scale-90 opacity-60 group-hover/pin:opacity-100'}`}>
                  <div className={`absolute inset-0 border-2 rounded-lg rotate-45 transition-colors ${selectedFarmer?.id === farmer.id ? 'border-emerald-500' : 'border-blue-500'}`} />
                  <div className={`w-2 h-2 rounded-full ${selectedFarmer?.id === farmer.id ? 'bg-emerald-500 shadow-[0_0_15px_#10b981]' : 'bg-blue-400'}`} />
                </div>
              </div>
            </Marker>
          ))}

          {selectedFarmer && (
            <Marker anchor={[selectedFarmer.location.lat, selectedFarmer.location.lng]}>
              <div className="relative flex flex-col items-center -translate-y-full">
                <div className="relative z-50 animate-in bounce-in duration-500">
                  <div className="bg-emerald-500 p-2.5 rounded-2xl shadow-[0_0_40px_rgba(16,185,129,0.6)] border-2 border-white/20">
                    <Target size={24} className="text-slate-950 animate-pulse" />
                  </div>
                  <div className="w-1 h-6 bg-emerald-500 mx-auto rounded-full mt-[-2px] shadow-[0_0_10px_#10b981]" />
                </div>
              </div>
            </Marker>
          )}
        </Map>
      </div>

      <div className="absolute inset-0 pointer-events-none opacity-5" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {selectedFarmer && zoom > 16 && (
        <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
          <div className="w-[500px] h-[500px] border border-emerald-500/10 rounded-[4rem] relative">
            <div className={`absolute inset-0 bg-emerald-500/[0.02] transition-opacity duration-1000 ${isScanning ? 'opacity-100' : 'opacity-0'}`} />
            <div className={`absolute inset-x-0 h-1 bg-emerald-500/20 shadow-[0_0_20px_#10b981] ${isScanning ? 'animate-[scan_1.5s_infinite]' : 'hidden'}`} />
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-8 left-8 z-40 bg-slate-950/90 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl">
        <h4 className="text-[10px] font-black text-white uppercase tracking-widest mb-4">Land Status</h4>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-6 h-3 rounded border-2 border-emerald-500" style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)' }} />
            <span className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">Approved</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-3 rounded border-2 border-amber-500" style={{ backgroundColor: 'rgba(245, 158, 11, 0.15)' }} />
            <span className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">Review</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-3 rounded border-2 border-red-500" style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)' }} />
            <span className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">Rejected</span>
          </div>
        </div>
      </div>

      {/* Basic UI Overlays (Controls Only) */}
      <div className="absolute top-8 right-8 z-40 flex flex-col gap-4">
        <div className="glass flex flex-col rounded-2xl border-white/5 overflow-hidden shadow-2xl bg-slate-950/80">
          <button onClick={() => setZoom(z => Math.min(z + 1, 19))} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:bg-white/5 hover:text-white transition-all border-b border-white/5">
            <Maximize2 size={16} />
          </button>
          <button onClick={() => setZoom(z => Math.max(z - 1, 4))} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:bg-white/5 hover:text-white transition-all">
            <Minimize2 size={16} />
          </button>
        </div>
        <button className="glass w-10 h-10 flex items-center justify-center rounded-2xl border-white/5 text-slate-400 hover:text-emerald-500 transition-colors bg-slate-950/80 shadow-2xl" onClick={() => { setCenter([28.6139, 77.2090]); setZoom(12); }}>
          <Compass size={18} />
        </button>
      </div>

      {!selectedFarmer && (
        <div className="absolute inset-x-0 bottom-8 flex justify-center z-40 pointer-events-none">
          <div className="glass px-6 py-3 rounded-2xl border-emerald-500/20 bg-emerald-500/5 shadow-2xl animate-bounce pointer-events-auto flex items-center gap-3">
            <MapPin size={16} className="text-emerald-500" />
            <span className="text-[9px] font-black text-slate-300 uppercase tracking-[0.2em]">Click any land parcel to analyze</span>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default MapModule;
