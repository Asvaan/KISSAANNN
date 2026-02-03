
import React from 'react';
import { ShieldAlert, CheckCircle, AlertTriangle, XCircle, Search, Microscope } from 'lucide-react';
import { MOCK_FARMERS } from '../constants';

const CompliancePanel: React.FC = () => {
  const farmer = MOCK_FARMERS[0];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'CLEAR': return <CheckCircle className="text-emerald-600" size={16} />;
      case 'WARNING': return <AlertTriangle className="text-amber-500" size={16} />;
      case 'VIOLATION': return <XCircle className="text-rose-600" size={16} />;
      default: return <Search className="text-slate-400" size={16} />;
    }
  };

  return (
    <div className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-slate-200 border border-slate-100 h-full flex flex-col">
      <div className="flex items-center justify-between mb-10">
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-slate-900 tracking-tight">Compliance Audit</h3>
          <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Forensic Analysis Protocol</p>
        </div>
        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-200 text-emerald-600 shadow-sm">
          <Microscope size={22} />
        </div>
      </div>

      <div className="space-y-6 flex-1">
        {farmer.riskVectors.map((vector) => (
          <div key={vector.id} className="group flex items-start gap-5 p-5 rounded-[2rem] hover:bg-slate-50 transition-all cursor-default border border-transparent hover:border-slate-100">
            <div className="mt-1">
              {getStatusIcon(vector.status)}
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">{vector.name}</span>
                <span className={`text-[9px] font-black uppercase tracking-widest ${
                  vector.status === 'CLEAR' ? 'text-emerald-600' : vector.status === 'WARNING' ? 'text-amber-600' : 'text-rose-600'
                }`}>
                  {vector.status}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                {vector.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 pt-8 border-t border-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-sm" />
           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Final Risk Verdict</span>
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Secure Profile</span>
      </div>
    </div>
  );
};

export default CompliancePanel;
