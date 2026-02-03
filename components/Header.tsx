
import React, { useState } from 'react';
import { Search, Satellite, ArrowLeft, User, LogOut, Settings } from 'lucide-react';

interface HeaderProps {
  onSearch: (id: string) => void;
  onBackToLanding?: () => void;
  onSettingsClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch, onBackToLanding, onSettingsClick }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <header className="h-20 flex items-center justify-between px-8 sticky top-0 z-[60] ml-64 bg-white/60 backdrop-blur-2xl border-b border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.12)]">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        {onBackToLanding && (
          <button
            onClick={onBackToLanding}
            className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-xl rounded-xl border border-white/40 shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200 group"
            title="Back to Landing Page"
          >
            <ArrowLeft size={16} className="text-slate-700 group-hover:-translate-x-0.5 transition-transform duration-200" />
            <span className="text-sm font-semibold text-slate-800 hidden lg:inline">Back</span>
          </button>
        )}

        <div className="flex items-center gap-2.5 px-4 py-2 bg-emerald-50/90 backdrop-blur-xl rounded-xl border border-emerald-200/60 shadow-sm">
          <div className="relative">
            <Satellite size={14} className="text-emerald-600 animate-pulse" />
            <div className="absolute inset-0 bg-emerald-400 blur-sm opacity-20 animate-pulse"></div>
          </div>
          <span className="text-[9px] font-bold text-emerald-700 uppercase tracking-wider">Satellite Active</span>
        </div>
      </div>

      {/* Center Section - Search */}
      <div className="flex-1 max-w-2xl mx-8">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/10 to-blue-400/10 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors z-10" size={18} />
          <input
            type="text"
            placeholder="Search assets, IDs, or coordinates..."
            className="relative w-full bg-white/60 backdrop-blur-xl border border-white/50 rounded-xl py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:border-emerald-400/60 focus:bg-white/70 focus:shadow-md transition-all text-slate-900 placeholder:text-slate-400 font-medium"
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Right Section - Profile */}
      <div className="flex items-center">
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="relative w-11 h-11 bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center border-2 border-white/30 cursor-pointer hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-200 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
            <User size={18} className="text-white relative z-10" />
          </button>

          {/* Profile Dropdown */}
          {showProfileMenu && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowProfileMenu(false)}
              />
              <div className="absolute right-0 top-14 w-64 bg-white/80 backdrop-blur-2xl rounded-2xl shadow-xl border border-white/50 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/20 pointer-events-none"></div>

                <div className="relative px-4 py-3 border-b border-white/40">
                  <p className="text-sm font-bold text-slate-900">Admin User</p>
                  <p className="text-xs text-slate-600 mt-0.5">admin@kisaancredit.com</p>
                </div>

                <div className="relative py-1">
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      onSettingsClick?.();
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-white/50 flex items-center gap-3 transition-all duration-150 group"
                  >
                    <div className="w-7 h-7 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-150">
                      <Settings size={14} className="text-slate-600" />
                    </div>
                    Settings
                  </button>
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      onBackToLanding?.();
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm font-semibold text-red-600 hover:bg-red-50/70 flex items-center gap-3 transition-all duration-150 group"
                  >
                    <div className="w-7 h-7 bg-gradient-to-br from-red-50 to-red-100 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-150">
                      <LogOut size={14} className="text-red-600" />
                    </div>
                    Sign Out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
