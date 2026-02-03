
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Settings, 
  Fingerprint,
  Layers,
  Globe,
  CircleDot,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  const items = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Command Center' },
    { id: 'profiles', icon: Users, label: 'Asset Directory' },
    { id: 'geofencing', icon: Layers, label: 'Geospatial Audit' },
    { id: 'analytics', icon: BarChart3, label: 'Predictive Intel' },
    { id: 'fraud', icon: Fingerprint, label: 'Compliance Hub' },
    { id: 'config', icon: Settings, label: 'System Kernel' },
  ];

  return (
    <aside className="w-64 border-r border-slate-200/60 flex flex-col h-screen fixed left-0 top-0 z-[100] bg-white">
      {/* Brand Section */}
      <div className="p-10 mb-6">
        <div className="flex items-center gap-4 group cursor-pointer" onClick={() => setActiveView('dashboard')}>
          <div className="w-11 h-11 bg-slate-950 rounded-2xl flex items-center justify-center shadow-2xl group-hover:bg-emerald-500 transition-all duration-500">
            <Globe className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tighter text-slate-900 leading-none">KISAAN</span>
            <span className="text-[7px] font-black text-emerald-600 uppercase tracking-[0.5em] mt-1.5 leading-none">Intelligence</span>
          </div>
        </div>
      </div>

      {/* Navigation Section */}
      <nav className="flex-1 px-4 space-y-2">
        {items.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300 group relative ${
                isActive 
                ? 'bg-slate-900 text-white shadow-[0_20px_40px_-15px_rgba(15,23,42,0.3)]' 
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-4">
                <item.icon 
                  size={19} 
                  strokeWidth={isActive ? 2.5 : 2} 
                  className={`transition-colors ${isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-emerald-500'}`} 
                />
                <span className={`text-[10px] font-black uppercase tracking-widest`}>
                  {item.label}
                </span>
              </div>
              {isActive && <ChevronRight size={14} className="text-white/40" />}
            </button>
          );
        })}
      </nav>

      {/* System Status Footer */}
      <div className="p-6 mt-auto">
        <div className="p-6 rounded-[2.5rem] bg-slate-50 border border-slate-100 shadow-inner">
          <div className="flex items-center gap-3 mb-5">
            <CircleDot className="text-emerald-500 w-3 h-3 animate-pulse" />
            <span className="text-[9px] font-black tracking-widest text-slate-400 uppercase">System Integrity</span>
          </div>
          <div className="space-y-4">
             <div className="flex justify-between items-center text-[9px] font-mono font-black">
                <span className="text-slate-400 uppercase">Uplink</span>
                <span className="text-emerald-600">STABLE</span>
             </div>
             <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-full rounded-full shadow-[0_0_10px_#10b981]"></div>
             </div>
             <div className="pt-2 flex items-center gap-3 text-slate-400">
                <ShieldCheck size={14} />
                <span className="text-[8px] font-black uppercase tracking-widest">AES-256 Validated</span>
             </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
