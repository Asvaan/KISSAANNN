
import React, { useState, useEffect } from 'react';
import { ShieldCheck, MessageSquareQuote, Loader2, ArrowRight, Check, Cpu, Zap, Star } from 'lucide-react';
import { generateCreditNarrative } from '../services/geminiService';
import { FarmerData } from '../types';

interface DecisionPanelProps {
  farmer: FarmerData;
}

const DecisionPanel: React.FC<DecisionPanelProps> = ({ farmer }) => {
  const [narrative, setNarrative] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [isDisbursed, setIsDisbursed] = useState(false);
  const [disbursing, setDisbursing] = useState(false);

  useEffect(() => {
    const fetchNarrative = async () => {
      setLoading(true);
      const text = await generateCreditNarrative(farmer);
      setNarrative(text);
      setLoading(false);
    };
    fetchNarrative();
  }, [farmer]);

  const handleDisburse = () => {
    setDisbursing(true);
    setTimeout(() => {
      setDisbursing(false);
      setIsDisbursed(true);
    }, 2500);
  };

  return (
    <div className="bg-white rounded-[4rem] p-12 lg:p-16 border border-slate-100 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.05)] relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-[900px] h-[900px] bg-emerald-50 rounded-full blur-[150px] -mr-80 -mt-80 pointer-events-none opacity-40 animate-pulse" />

      <div className="flex flex-col lg:flex-row gap-16 relative z-10">
        <div className="flex-1 space-y-12 overflow-hidden">
          <div className="space-y-12">
            <div className="flex items-center gap-5">
              <div className="px-6 py-2.5 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-2xl shadow-emerald-600/30 animate-in fade-in duration-1000">
                AUDIT VERIFIED: PRIME
              </div>
              <div className="flex items-center gap-3 text-slate-400 font-black text-[10px] uppercase tracking-[0.3em]">
                <Cpu size={16} className="text-emerald-500" />
                Decision Logic v5.0
              </div>
            </div>

            <div className="flex items-baseline gap-6 overflow-hidden">
              <h2 className="text-[8rem] lg:text-[10rem] font-black text-slate-900 tracking-tighter leading-none animate-in slide-in-from-bottom-10 duration-1000">
                {farmer.score}
              </h2>
              <div className="pb-6">
                <p className="text-3xl lg:text-4xl text-slate-200 font-black tracking-tighter leading-none mb-4">/ 900</p>
                <div className="flex items-center gap-2 px-4 py-1.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                  <Star size={12} fill="currentColor" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">Elite Ranking</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-[2.5rem] p-8 lg:p-10 border border-slate-100 shadow-inner relative group/narrative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-emerald-600 opacity-20" />
            <div className="flex items-center gap-4 mb-6">
              <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center border border-slate-100 shadow-sm text-emerald-600 group-hover/narrative:rotate-6 transition-transform flex-shrink-0">
                <MessageSquareQuote size={20} />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-black text-slate-900 uppercase tracking-wider leading-tight">Sovereign Intel Synthesis</span>
                <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wide mt-0.5">AI-Generated Professional Audit</span>
              </div>
            </div>

            {loading ? (
              <div className="space-y-3 py-2">
                <div className="h-4 bg-slate-200/50 rounded-full w-[95%] animate-pulse" />
                <div className="h-4 bg-slate-200/50 rounded-full w-full animate-pulse" />
                <div className="h-4 bg-slate-200/50 rounded-full w-[88%] animate-pulse" />
                <div className="h-4 bg-slate-200/50 rounded-full w-[92%] animate-pulse" />
              </div>
            ) : (
              <p className="text-slate-700 text-base lg:text-lg leading-relaxed italic font-medium tracking-tight animate-in fade-in duration-1000">
                "{narrative}"
              </p>
            )}
          </div>
        </div>

        <div className="lg:w-[420px] flex flex-col justify-between pt-10 overflow-hidden">
          <div className="space-y-16">
            <div className="text-right space-y-4 overflow-hidden">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em]">Final Verdict</p>
              <div className="inline-block px-6 lg:px-8 py-3 bg-emerald-50 text-emerald-600 rounded-[2.5rem] border-2 border-emerald-100 max-w-full">
                <p className="text-4xl lg:text-5xl font-black tracking-tighter uppercase truncate">{farmer.recommendation}</p>
              </div>
            </div>

            <div className="text-right overflow-hidden">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mb-4">Capital Allocation</p>
              <p className="text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter leading-none">₹4.50<span className="text-2xl lg:text-3xl text-slate-300">L</span></p>
              <div className="flex justify-end mt-8">
                <div className="px-5 py-2.5 rounded-2xl bg-white border border-slate-200 text-[10px] font-black text-slate-500 uppercase tracking-widest shadow-sm flex items-center gap-2">
                  <Zap size={14} className="text-emerald-500" />
                  Sovereign Scale Adjusted
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8 mt-16">
            <button
              onClick={handleDisburse}
              disabled={disbursing || isDisbursed}
              className={`w-full py-8 lg:py-10 rounded-[3rem] text-xs lg:text-sm font-black uppercase tracking-[0.3em] lg:tracking-[0.5em] transition-all duration-700 flex items-center justify-center gap-4 lg:gap-6 shadow-2xl relative overflow-hidden group/btn ${isDisbursed
                ? 'bg-emerald-50 text-emerald-600 border border-emerald-100 cursor-default shadow-none'
                : 'bg-slate-900 text-white hover:bg-emerald-600 hover:shadow-emerald-600/30 hover:-translate-y-2'
                }`}
            >
              {disbursing ? (
                <>
                  <Loader2 size={28} className="animate-spin" />
                  Processing Transaction...
                </>
              ) : isDisbursed ? (
                <>
                  <Check size={28} className="animate-in zoom-in-50 duration-500" />
                  Credit Line Active
                </>
              ) : (
                <>
                  Execute Disbursement
                  <ArrowRight size={28} className="group-hover/btn:translate-x-3 transition-transform" />
                </>
              )}
            </button>
            <div className="flex items-center justify-center gap-5 opacity-40 group cursor-help">
              <ShieldCheck size={18} className="text-emerald-600 group-hover:scale-110 transition-transform" />
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Institutional Grade Encryption AES-256</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DecisionPanel;
