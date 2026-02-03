
import React from 'react';
import SpectralAnalysis from './SpectralAnalysis';
import { TrendingUp, Zap, PieChart, Info, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { FarmerData } from '../types';

interface AnalyticsViewProps {
  selectedFarmer: FarmerData;
}

const AnalyticsView: React.FC<AnalyticsViewProps> = ({ selectedFarmer }) => {
  return (
    <div className="space-y-10 py-6 animate-in fade-in duration-700 pb-20">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
           <div className="w-2 h-2 rounded-full bg-emerald-600 shadow-[0_0_10px_rgba(5,150,105,0.4)]" />
           <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">Predictive Intelligence</h2>
        </div>
        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.4em] pl-5">Longitudinal Spectral Health / Yield Models</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Main Chart Section */}
        <div className="lg:col-span-8 h-[650px]">
          <SpectralAnalysis farmer={selectedFarmer} />
        </div>

        {/* Insight Panel */}
        <div className="lg:col-span-4 flex flex-col gap-10">
          <div className="bg-white rounded-[3rem] p-12 border border-slate-100 shadow-2xl shadow-slate-200 flex-1 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-[80px] -mr-32 -mt-32 opacity-60" />
             
             <div className="flex items-center justify-between mb-10 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 border border-emerald-100">
                    <TrendingUp size={20} />
                  </div>
                  <h3 className="text-slate-900 font-bold tracking-tight text-xl">Yield Projections</h3>
                </div>
                <button className="text-slate-300 hover:text-emerald-600 transition-colors">
                   <Info size={18} />
                </button>
             </div>
             
             <div className="space-y-8 relative z-10">
                {[
                  { crop: 'Premium Wheat', gain: '+14.2%', status: 'optimal', color: 'emerald' },
                  { crop: 'Organic Cotton', gain: '-2.4%', status: 'risk', color: 'amber' },
                  { crop: 'Winter Maize', gain: '+5.1%', status: 'stable', color: 'emerald' },
                  { crop: 'Regional Avg', gain: '+1.8%', status: 'benchmark', color: 'blue' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="space-y-1.5">
                      <p className="text-slate-900 text-sm font-bold tracking-tight group-hover:text-emerald-600 transition-colors">{item.crop}</p>
                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-${item.color}-50 text-${item.color}-700 border border-${item.color}-100/50`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.gain.startsWith('+') ? <ArrowUpRight size={18} className="text-emerald-600" /> : <ArrowDownRight size={18} className="text-amber-600" />}
                      <span className={`text-xl font-extrabold font-mono tracking-tighter text-slate-900`}>
                        {item.gain}
                      </span>
                    </div>
                  </div>
                ))}
             </div>

             <div className="mt-14 pt-10 border-t border-slate-50 relative z-10">
                <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner">
                   <div className="flex items-center gap-3 mb-4">
                      <Zap size={14} className="text-emerald-600" />
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Efficiency Synthesis</span>
                   </div>
                   <p className="text-slate-500 text-[13px] leading-relaxed font-medium italic tracking-tight">
                     "Predictive models suggest a maturation peak for {selectedFarmer.id}. Recommending advanced credit collection scheduling."
                   </p>
                </div>
             </div>
          </div>

          <div className="bg-emerald-600 rounded-[3rem] p-10 shadow-xl shadow-emerald-200/50 group text-white">
             <PieChart className="text-white/40 mb-6 group-hover:rotate-12 transition-transform" size={32} />
             <h4 className="text-white font-bold text-lg mb-3 tracking-tight">Regional Benchmark</h4>
             <p className="text-emerald-100 text-sm leading-relaxed font-medium">
               This asset is performing in the <span className="text-white font-extrabold">{selectedFarmer.harvestConsistency}th percentile</span> of the current district output.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsView;
