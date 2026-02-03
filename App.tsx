
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import DirectoryView from './components/DirectoryView';
import SecurityView from './components/SecurityView';
import AnalyticsView from './components/AnalyticsView';
import SettingsView from './components/SettingsView';
import MapModule from './components/MapModule';
import LandingPage from './components/LandingPage';
import { HardDrive, AlertOctagon, CheckCircle2, Clock, Cpu } from 'lucide-react';
import { MOCK_FARMERS } from './constants';
import { FarmerData } from './types';

const App: React.FC = () => {
  const [showLanding, setShowLanding] = useState(true);
  const [activeView, setActiveView] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFarmer, setSelectedFarmer] = useState<FarmerData | null>(null);
  const [isLockedOn, setIsLockedOn] = useState(false);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    if (term.length > 2) {
      const found = MOCK_FARMERS.find(f =>
        f.name.toLowerCase().includes(term.toLowerCase()) ||
        f.id.toLowerCase().includes(term.toLowerCase())
      );
      if (found) {
        setSelectedFarmer(found);
        setIsLockedOn(true);
        if (activeView !== 'dashboard') setActiveView('dashboard');
      }
    } else if (term.length === 0) {
      setIsLockedOn(false);
      setSelectedFarmer(null);
    }
  };

  const handleFarmerSelect = (farmer: FarmerData) => {
    setSelectedFarmer(farmer);
    setIsLockedOn(true);
    if (activeView !== 'dashboard') setActiveView('dashboard');
  };

  const renderPortfolio = () => (
    <div className="space-y-10 animate-in zoom-in-95 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { label: 'Total Portfolio', value: '₹14.2 Cr', icon: HardDrive, color: 'emerald' },
          { label: 'Risk Exposure', value: '₹1.8 Cr', icon: AlertOctagon, color: 'rose' },
          { label: 'Avg Cred Index', value: '712', icon: CheckCircle2, color: 'blue' },
          { label: 'Open Audits', value: '12', icon: Clock, color: 'amber' }
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all cursor-default group">
            <div className={`w-14 h-14 rounded-2xl bg-${stat.color}-50 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
              <stat.icon size={24} className={`text-${stat.color}-600`} />
            </div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.15em] mb-1">{stat.label}</p>
            <h4 className="text-3xl font-extrabold text-slate-900 tracking-tighter">{stat.value}</h4>
          </div>
        ))}
      </div>
    </div>
  );

  if (showLanding) {
    return <LandingPage onStart={() => setShowLanding(false)} />;
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900 overflow-hidden font-['Plus_Jakarta_Sans']">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header
          onSearch={handleSearch}
          onBackToLanding={() => setShowLanding(true)}
          onSettingsClick={() => setActiveView('settings')}
        />

        <main className="flex-1 ml-64 px-6 py-6 overflow-y-auto custom-scrollbar">
          <div className="max-w-[1800px] mx-auto w-full">
            {activeView === 'dashboard' && (
              <DashboardView
                selectedFarmer={selectedFarmer}
                setSelectedFarmer={handleFarmerSelect}
                isLockedOn={isLockedOn}
                externalSearchTerm={searchTerm}
              />
            )}
            {activeView === 'profiles' && <DirectoryView />}
            {activeView === 'settings' && <SettingsView />}
            {activeView === 'portfolio' && renderPortfolio()}
            {activeView === 'geofencing' && (
              <div className="h-[calc(100vh-180px)] rounded-3xl overflow-hidden border border-slate-200 shadow-xl">
                <MapModule selectedFarmer={selectedFarmer} setSelectedFarmer={handleFarmerSelect} />
              </div>
            )}
            {activeView === 'fraud' && <SecurityView />}
            {activeView === 'analytics' && (
              selectedFarmer ? <AnalyticsView selectedFarmer={selectedFarmer} /> :
                <div className="py-32 text-center flex flex-col items-center justify-center gap-6">
                  <div className="w-24 h-24 rounded-3xl bg-white border border-slate-200 shadow-lg flex items-center justify-center">
                    <Cpu className="text-slate-300" size={32} />
                  </div>
                  <p className="text-slate-400 font-bold uppercase tracking-wider text-xs">Acquire target on dashboard to view analytics</p>
                </div>
            )}
            {activeView === 'config' && (
              <div className="animate-in fade-in duration-500 flex flex-col items-center justify-center py-32 gap-8">
                <div className="w-32 h-32 bg-emerald-50 rounded-3xl flex items-center justify-center border border-emerald-100 shadow-xl">
                  <div className="animate-spin duration-[10s]">
                    <Cpu size={56} className="text-emerald-600/40" />
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight uppercase">Kernel Node 01 Standby</h3>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">System Encryption Level: High</p>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;

