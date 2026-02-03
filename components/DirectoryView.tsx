
import React, { useState } from 'react';
import { MOCK_FARMERS } from '../constants';
import { Search, UserPlus, Filter, MoreHorizontal } from 'lucide-react';

const DirectoryView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFarmers = MOCK_FARMERS.filter(f => 
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    f.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-10 py-6 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-emerald-600 shadow-[0_0_10px_rgba(5,150,105,0.4)]" />
             <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">Asset Directory</h2>
          </div>
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.4em] pl-5">Verified Farm Registry / Audit Log</p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-80 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-emerald-600 transition-colors" />
            <input 
              type="text" 
              placeholder="Search registry..."
              className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-12 pr-6 text-sm focus:outline-none focus:border-emerald-600/30 transition-all text-slate-900 placeholder:text-slate-400 font-medium shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-500 hover:text-emerald-600 transition-all shadow-sm">
            <Filter size={18} />
          </button>
          <button className="bg-slate-900 hover:bg-emerald-600 text-white font-bold px-8 py-3.5 rounded-2xl text-[11px] uppercase tracking-widest transition-all flex items-center gap-2 shadow-lg shadow-slate-200">
            <UserPlus size={16} />
            Register Asset
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-200 border border-slate-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
              <tr>
                <th className="px-10 py-6">Farmer Identity</th>
                <th className="px-10 py-6">Credit Index</th>
                <th className="px-10 py-6">Spectral Profile</th>
                <th className="px-10 py-6">Last Audit</th>
                <th className="px-10 py-6">Status</th>
                <th className="px-10 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredFarmers.map(f => (
                <tr key={f.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-all cursor-pointer group">
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 font-bold border border-emerald-100">
                        {f.name.charAt(0)}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-slate-900 font-bold text-base tracking-tight">{f.name}</span>
                        <span className="text-emerald-600 text-[9px] font-bold uppercase tracking-widest mt-1">{f.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-4">
                      <span className="text-slate-900 font-bold text-lg">{f.score}</span>
                      <div className="h-1.5 w-24 rounded-full bg-slate-100 overflow-hidden">
                         <div className="h-full bg-emerald-600 rounded-full shadow-sm" style={{ width: `${(f.score/900)*100}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex flex-col">
                      <span className="text-slate-600 font-semibold">Active Wheat</span>
                      <span className="text-slate-400 text-[10px] font-medium">Sentinel-2 ID: 722</span>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <span className="text-slate-500 font-mono text-xs font-medium">2024.03.15</span>
                  </td>
                  <td className="px-10 py-8">
                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest border shadow-sm ${
                      f.recommendation === 'APPROVED' 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                      : f.recommendation === 'REVIEW'
                      ? 'bg-amber-50 text-amber-700 border-amber-100'
                      : 'bg-rose-50 text-rose-700 border-rose-100'
                    }`}>
                      {f.recommendation}
                    </span>
                  </td>
                  <td className="px-10 py-8 text-right">
                    <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredFarmers.length === 0 && (
          <div className="py-32 text-center flex flex-col items-center gap-6">
            <div className="w-20 h-20 rounded-[2rem] bg-slate-50 flex items-center justify-center border border-slate-100 text-slate-300">
               <Search size={32} />
            </div>
            <div className="space-y-1">
               <p className="text-slate-900 font-bold">No assets found</p>
               <p className="text-slate-400 text-sm">Refine your search or check filters.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DirectoryView;
