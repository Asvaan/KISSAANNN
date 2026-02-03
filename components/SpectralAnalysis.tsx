
import React from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { TrendingUp, Info, Activity } from 'lucide-react';
import { FarmerData } from '../types';

interface SpectralAnalysisProps {
  farmer: FarmerData;
}

const SpectralAnalysis: React.FC<SpectralAnalysisProps> = ({ farmer }) => {
  const data = farmer.vhiData;

  return (
    <div className="bg-white rounded-[3rem] p-12 shadow-2xl shadow-slate-200 border border-slate-100 flex flex-col h-full relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-emerald-600 opacity-10" />
      
      <div className="flex items-center justify-between mb-12">
        <div className="space-y-1">
          <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Spectral Health Index</h3>
          <p className="text-[10px] text-slate-400 uppercase font-bold tracking-[0.2em] mt-1">12M VHI Performance Profile / {farmer.id}</p>
        </div>
        <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 shadow-sm">
          <Activity size={20} />
        </div>
      </div>

      <div className="flex-1 min-h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#059669" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" stroke="#f1f5f9" vertical={false} />
            <XAxis 
              dataKey="month" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }}
              dy={20}
            />
            <YAxis hide domain={[0, 1.2]} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#ffffff', 
                border: '1px solid #e2e8f0', 
                borderRadius: '20px', 
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)',
                padding: '16px' 
              }}
              itemStyle={{ color: '#059669', fontSize: '13px', fontWeight: 800 }}
              labelStyle={{ color: '#64748b', fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.1em' }}
              cursor={{ stroke: '#059669', strokeWidth: 1, strokeDasharray: '4 4' }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#059669" 
              strokeWidth={4} 
              fillOpacity={1} 
              fill="url(#colorValue)" 
              animationDuration={2500}
              activeDot={{ r: 8, fill: '#059669', stroke: '#fff', strokeWidth: 4, shadow: '0 0 10px rgba(5,150,105,0.4)' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-6">
        <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 flex items-center justify-between">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Stability Profile</span>
          <span className="text-lg font-mono text-emerald-600 font-bold">{farmer.harvestConsistency}%</span>
        </div>
        <div className="p-6 bg-emerald-50 rounded-[2rem] border border-emerald-100 flex items-center gap-4 text-emerald-700 font-bold">
          <TrendingUp size={20} />
          <span className="text-[11px] uppercase tracking-widest leading-relaxed">
            {farmer.neighborhoodBenchmark > 0 
              ? `Surpassing regional avg by ${farmer.neighborhoodBenchmark}%` 
              : `Variance from benchmark: ${farmer.neighborhoodBenchmark}%`}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SpectralAnalysis;
