
import React from 'react';
import MapModule from './MapModule';
import DecisionPanel from './DecisionPanel';
import MetricsGrid from './MetricsGrid';
import YieldTimeline from './YieldTimeline';
import { Activity, Satellite, MapPin, Crosshair, Radar, Target } from 'lucide-react';
import { FarmerData } from '../types';

interface DashboardViewProps {
  selectedFarmer: FarmerData | null;
  setSelectedFarmer: (farmer: FarmerData) => void;
  isLockedOn?: boolean;
  externalSearchTerm?: string;
}

const DashboardView: React.FC<DashboardViewProps> = ({ selectedFarmer, setSelectedFarmer, isLockedOn, externalSearchTerm }) => {
  return (
    <div className="space-y-12 py-6 animate-in fade-in duration-1000 overflow-hidden">
      {/* Dynamic Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 px-2">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)] animate-pulse" />
            <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Command Center</h2>
          </div>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.5em] pl-6">Active Surveillance Feed / Sovereign Sector 01</p>
        </div>

        {isLockedOn && selectedFarmer && (
          <div className="flex items-center gap-6 animate-in slide-in-from-right-8 duration-700">
            <div className="h-16 w-[1px] bg-slate-200 hidden lg:block"></div>
            <div className="flex items-center gap-5">
              <div className="text-right flex flex-col justify-center">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Acquired Asset</span>
                <span className="text-2xl font-black text-emerald-600 tracking-tighter uppercase">{selectedFarmer.id}</span>
              </div>
              <button
                onClick={() => setSelectedFarmer(null)}
                className="w-16 h-16 bg-slate-900 rounded-[2rem] flex items-center justify-center text-emerald-400 shadow-2xl shadow-slate-900/20 group hover:bg-emerald-600 hover:text-white transition-all duration-300 cursor-pointer active:scale-95"
                title="Clear Selection"
              >
                <Crosshair size={32} className="group-hover:rotate-90 transition-transform duration-500 group-active:animate-pulse" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Primary Analytics Core */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Main Map Visualizer */}
        <div className="lg:col-span-8 h-[800px] rounded-[4rem] border border-slate-200/60 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.08)] overflow-hidden relative group bg-slate-900">
          <MapModule
            selectedFarmer={selectedFarmer}
            setSelectedFarmer={setSelectedFarmer}
            externalSearchTerm={externalSearchTerm}
          />
          {/* Subtle Frame Overlays */}
          <div className="absolute top-10 left-10 z-10 pointer-events-none">
            <div className="flex items-center gap-4 bg-slate-950/80 backdrop-blur-xl px-5 py-3 rounded-2xl border border-white/10">
              <Radar size={16} className="text-emerald-400" />
              <span className="text-[9px] font-black text-white uppercase tracking-widest">Orbital Precision: 0.5m</span>
            </div>
          </div>
        </div>

        {/* Tactical Feed Panel */}
        <div className="lg:col-span-4 h-[800px]">
          <div className="bg-white rounded-[4rem] p-12 h-full border border-slate-200/60 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.05)] flex flex-col overflow-y-auto">
            {selectedFarmer ? (
              <div className="space-y-8 flex flex-col h-full animate-in fade-in slide-in-from-right-8 duration-700">
                {/* Farmer Header - Redesigned */}
                <div className="space-y-6">
                  {/* Status Badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full border border-emerald-100">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] text-emerald-700 font-black uppercase tracking-[0.15em]">Telemetry Synced</span>
                  </div>

                  {/* Farmer Name */}
                  <div className="space-y-2">
                    <h3 className="text-4xl font-black text-slate-900 tracking-tight leading-none">
                      {selectedFarmer.name}
                    </h3>
                    <p className="text-sm text-slate-400 font-medium tracking-wide">
                      {selectedFarmer.id}
                    </p>
                  </div>

                  {/* Info Cards Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    {/* Geolocation Card */}
                    <div className="p-5 bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-2xl border border-slate-200/60 hover:border-slate-300 transition-all duration-300 group">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 p-2 bg-white rounded-lg shadow-sm">
                          <MapPin size={16} className="text-slate-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Geolocation</p>
                          <p className="text-xs font-mono font-bold text-slate-700 tracking-tight leading-relaxed">
                            {selectedFarmer.location.lat.toFixed(4)}°N<br />
                            {selectedFarmer.location.lng.toFixed(4)}°E
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Audit Status Card */}
                    <div className="p-5 bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-2xl border border-emerald-200/60 hover:border-emerald-300 transition-all duration-300 group">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 p-2 bg-white rounded-lg shadow-sm">
                          <Satellite size={16} className="text-emerald-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[9px] text-emerald-600 font-bold uppercase tracking-wider mb-1.5">Audit Status</p>
                          <p className="text-sm font-black text-emerald-700 uppercase tracking-tight">Verified</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] flex items-center gap-3">
                      <Activity size={16} className="text-emerald-500" />
                      Live Indices
                    </h4>
                    <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest italic">REAL-TIME</span>
                  </div>

                  <div className="space-y-5">
                    <div className="group flex items-center justify-between p-7 bg-slate-50 rounded-[2.5rem] border border-slate-100 hover:border-emerald-200 transition-all cursor-default">
                      <div className="space-y-1">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">GLI Spectral Index</span>
                        <div className="h-1 w-12 bg-emerald-500 rounded-full"></div>
                      </div>
                      <span className="text-3xl font-mono font-black text-slate-900 group-hover:text-emerald-600 transition-colors">{selectedFarmer.gli}</span>
                    </div>
                    <div className="group flex items-center justify-between p-7 bg-slate-50 rounded-[2.5rem] border border-slate-100 hover:border-blue-200 transition-all cursor-default">
                      <div className="space-y-1">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Soil Moisture Pct</span>
                        <div className="h-1 w-12 bg-blue-500 rounded-full"></div>
                      </div>
                      <span className="text-3xl font-mono font-black text-slate-900 group-hover:text-blue-600 transition-colors">{selectedFarmer.soilMoisture}%</span>
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-5 overflow-y-auto pr-2 custom-scrollbar">
                  <div className="p-6 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex items-start gap-5">
                    <div className="mt-1 p-2 bg-white rounded-xl shadow-sm border border-slate-100">
                      <Target size={18} className="text-slate-400" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-black text-slate-900 uppercase tracking-tight">Perimeter Audit</p>
                      <p className="text-xs text-slate-500 leading-relaxed font-medium">Visual integrity matches registered documentation. No structural encroachment detected in the last 24 orbital cycles.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-10 border-t border-slate-100">
                  <div className="flex justify-between items-end mb-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Neural Certainty</span>
                      <p className="text-sm font-black text-emerald-600">MISSION OPTIMAL</p>
                    </div>
                    <span className="text-4xl font-black tracking-tighter text-slate-900">98.2<span className="text-xl text-slate-300">%</span></span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                    <div className="h-full bg-emerald-500 w-[98.2%] rounded-full shadow-[0_0_15px_#10b981]"></div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col justify-between p-6 space-y-8 animate-in fade-in duration-1200">
                <div className="flex flex-col items-center text-center space-y-6">
                  <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center border border-slate-100 shadow-inner relative overflow-hidden">
                    <div className="absolute inset-0 bg-emerald-500/0 animate-pulse" />
                    <Target className="text-slate-300 animate-pulse" size={48} strokeWidth={1} />
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-xl font-black text-slate-900 tracking-tighter uppercase">Grid Standby</h4>
                    <p className="text-xs text-slate-400 leading-relaxed max-w-[240px] mx-auto font-medium">
                      Tactical grid operational. Acquire a sector on the map to initialize orbital uplink.
                    </p>
                  </div>
                </div>

                {/* Live Stats */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest text-slate-400">
                    <span>System Status</span>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-emerald-600">ACTIVE</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Satellites Online</span>
                        <span className="text-sm font-black text-slate-900">6/6</span>
                      </div>
                      <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-full" />
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Active Scans</span>
                        <span className="text-sm font-black text-slate-900">{Math.floor(Math.random() * 40 + 120)}</span>
                      </div>
                      <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 animate-pulse" style={{ width: `${Math.random() * 30 + 60}%` }} />
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Coverage Area</span>
                        <span className="text-sm font-black text-slate-900">2,847 km²</span>
                      </div>
                      <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 w-[85%]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-3">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Quick Access</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="px-4 py-3 bg-white rounded-xl border border-slate-200 hover:border-emerald-200 hover:bg-emerald-50 transition-all text-[9px] font-bold text-slate-600 uppercase tracking-wider">
                      View All
                    </button>
                    <button className="px-4 py-3 bg-white rounded-xl border border-slate-200 hover:border-emerald-200 hover:bg-emerald-50 transition-all text-[9px] font-bold text-slate-600 uppercase tracking-wider">
                      Reports
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedFarmer && (
        <div className="space-y-16 pb-24 animate-in slide-in-from-bottom-16 duration-1000">
          <MetricsGrid farmer={selectedFarmer} />
          <DecisionPanel farmer={selectedFarmer} />
        </div>
      )}
    </div>
  );
};

export default DashboardView;
