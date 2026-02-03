import React from 'react';
import { TrendingUp, TrendingDown, Minus, Sprout, Target, BarChart3 } from 'lucide-react';
import { FarmerData } from '../types';

interface MetricsGridProps {
  farmer: FarmerData;
}

const MetricsGrid: React.FC<MetricsGridProps> = ({ farmer }) => {
  const getTrendIcon = () => {
    switch (farmer.yieldTrend) {
      case 'INCREASING': return TrendingUp;
      case 'DECREASING': return TrendingDown;
      case 'STABLE': return Minus;
      default: return Minus;
    }
  };

  const getTrendColor = () => {
    switch (farmer.yieldTrend) {
      case 'INCREASING': return 'emerald';
      case 'DECREASING': return 'red';
      case 'STABLE': return 'blue';
      default: return 'slate';
    }
  };

  const metrics = [
    {
      label: 'Average Yield',
      value: `${farmer.averageYield.toFixed(1)}`,
      unit: 'q/ha',
      status: farmer.averageYield > 40 ? 'Excellent' : farmer.averageYield > 30 ? 'Good' : 'Average',
      icon: Sprout,
      color: 'emerald',
    },
    {
      label: 'Yield Consistency',
      value: `${farmer.yieldConsistency}`,
      unit: '/100',
      status: farmer.yieldConsistency > 90 ? 'High' : farmer.yieldConsistency > 70 ? 'Moderate' : 'Low',
      icon: Target,
      color: 'blue',
    },
    {
      label: 'Yield Trend',
      value: farmer.yieldTrend,
      unit: '',
      status: `${farmer.yieldHistory.length} seasons`,
      icon: getTrendIcon(),
      color: getTrendColor(),
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      {metrics.map((m, idx) => (
        <div key={idx} className="bg-white rounded-[3rem] p-8 lg:p-10 border border-slate-100 shadow-2xl shadow-slate-200/50 hover:shadow-emerald-100 transition-all group overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
            <m.icon size={100} />
          </div>
          <div className={`w-14 h-14 rounded-2xl bg-${m.color}-50 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
            <m.icon size={24} className={`text-${m.color}-600`} />
          </div>
          <div className="space-y-2">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{m.label}</p>
            <h4 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tighter">
              {m.value}
              {m.unit && <span className="text-2xl text-slate-400 ml-1">{m.unit}</span>}
            </h4>
          </div>
          <div className="mt-6 lg:mt-8 flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full bg-${m.color}-500 shadow-sm`} />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{m.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricsGrid;
