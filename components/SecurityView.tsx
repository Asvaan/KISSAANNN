
import React, { useState } from 'react';
import CompliancePanel from './CompliancePanel';
import { ShieldAlert, Fingerprint, Microscope, AlertTriangle, Camera, Loader2, CheckCircle, Search, FileSearch, ShieldCheck } from 'lucide-react';
import { analyzeSatelliteImage } from '../services/geminiService';
import { AnalysisResult } from '../types';

const SecurityView: React.FC = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const triggerAnalysis = async () => {
    setAnalyzing(true);
    try {
      const res = await analyzeSatelliteImage("");
      setResult(res);
    } catch (e) {
      console.error(e);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-10 py-6 animate-in fade-in duration-700 pb-20">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
           <div className="w-2 h-2 rounded-full bg-emerald-600 shadow-[0_0_10px_rgba(5,150,105,0.4)]" />
           <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">Forensic Audit Hub</h2>
        </div>
        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.4em] pl-5">Neural Vision Compliance / Fraud Detection Registry</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          <div className="bg-white rounded-[3rem] p-12 border border-slate-100 shadow-2xl shadow-slate-200 relative overflow-hidden">
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 border border-emerald-100">
                  <ShieldCheck size={32} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-slate-900 font-bold text-2xl tracking-tight">Vision Audit Module</h3>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">Satellite Pixel Analysis Engine</p>
                </div>
              </div>
              {!result && !analyzing && (
                <button 
                  onClick={triggerAnalysis}
                  className="px-8 py-4 bg-slate-900 text-white rounded-2xl text-[11px] font-bold uppercase tracking-widest hover:bg-emerald-600 transition-all flex items-center gap-3 shadow-lg hover:-translate-y-1"
                >
                  <Search size={16} />
                  Initiate Scan
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="relative group rounded-[3rem] overflow-hidden border border-slate-200 aspect-video bg-slate-50 flex items-center justify-center shadow-inner">
                <img 
                  src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000" 
                  className={`w-full h-full object-cover transition-all duration-1000 ${analyzing ? 'blur-md brightness-110 scale-110' : 'group-hover:scale-105'}`}
                  alt="Satellite View"
                />
                {analyzing && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 z-20 bg-white/40 backdrop-blur-sm">
                    <Loader2 size={48} className="text-emerald-600 animate-spin" />
                    <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-[0.4em] animate-pulse">Neural Audit Active...</span>
                  </div>
                )}
                <div className="absolute top-6 left-6 p-2 bg-white/80 backdrop-blur-md rounded-xl border border-white/50 shadow-sm opacity-80">
                  <span className="text-[10px] font-mono font-bold text-slate-600">CHN-0421.A</span>
                </div>
              </div>

              <div className="flex flex-col justify-center">
                {!result && !analyzing ? (
                  <div className="text-center p-12 bg-slate-50 rounded-[3rem] border border-slate-200 border-dashed flex flex-col items-center space-y-6">
                    <div className="w-16 h-16 rounded-[2rem] bg-white border border-slate-100 flex items-center justify-center text-slate-300 shadow-sm">
                      <FileSearch size={32} />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-slate-900 font-bold">System Idle</h4>
                      <p className="text-slate-400 text-xs font-medium max-w-[200px] leading-relaxed mx-auto">
                        Awaiting sub-orbital scan to verify land-use and structure integrity.
                      </p>
                    </div>
                  </div>
                ) : result ? (
                  <div className="space-y-10 animate-in zoom-in-95 duration-700">
                    <div className="grid grid-cols-2 gap-5">
                      <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
                        <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest mb-1.5">Verdict</p>
                        <p className="text-slate-900 font-extrabold text-xl tracking-tight">{result.land_type}</p>
                      </div>
                      <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 text-right">
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Confidence</p>
                        <p className="text-slate-900 font-mono text-xl font-black">{(result.confidence * 100).toFixed(1)}%</p>
                      </div>
                    </div>

                    <div className="p-8 bg-slate-50 rounded-[3rem] border border-slate-100 space-y-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Microscope size={14} className="text-slate-400" />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Neural Analysis Synthesis</span>
                      </div>
                      <p className="text-slate-700 text-lg leading-relaxed font-medium italic tracking-tight">
                        "{result.analysis}"
                      </p>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className={`flex-1 p-6 rounded-[3rem] border flex items-center gap-5 ${result.fraud_score < 20 ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'}`}>
                        {result.fraud_score < 20 ? <CheckCircle size={24} className="text-emerald-600" /> : <AlertTriangle size={24} className="text-rose-600" />}
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Risk Index</p>
                          <p className={`text-2xl font-black ${result.fraud_score < 20 ? 'text-emerald-600' : 'text-rose-600'}`}>{result.fraud_score}/100</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => { setResult(null); triggerAnalysis(); }}
                        className="p-6 bg-white border border-slate-200 rounded-[3rem] text-slate-400 hover:text-emerald-600 hover:border-emerald-200 transition-all shadow-sm"
                      >
                        <Search size={24} />
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-10">
          <CompliancePanel />
          <div className="bg-rose-50 rounded-[3rem] p-10 border border-rose-100 shadow-xl shadow-rose-100/50 relative overflow-hidden group">
             <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-rose-500 border border-rose-100 shadow-sm">
                  <ShieldAlert size={20} />
                </div>
                <h3 className="text-rose-900 font-bold uppercase tracking-widest text-xs">Vigilance Layer</h3>
             </div>
             <p className="text-rose-700 text-sm leading-relaxed mb-8 font-medium">
               Monitoring Sector-04 for illegal encroachment. 24/7 Satellite Sentinel-2C uplink active.
             </p>
             <div className="h-2 bg-rose-200 rounded-full overflow-hidden">
               <div className="h-full bg-rose-600 w-3/4 animate-pulse rounded-full" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityView;
