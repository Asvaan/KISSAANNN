
import React, { useEffect, useState, useRef } from 'react';
import {
  Globe,
  ArrowRight,
  Coins,
  Satellite,
  ShieldCheck,
  TrendingUp,
  Zap,
  Cpu,
  PlayCircle,
  ExternalLink,
  ChevronDown
} from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState('Features');
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observerRef.current?.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observerRef.current?.disconnect();
    };
  }, []);

  const solutions = [
    {
      title: 'Historical Yield Analysis',
      desc: 'Review 2-3 years of crop yields from your land. Consistent production equals loan approval.',
      icon: TrendingUp,
      tag: 'Yield Tracking'
    },
    {
      title: 'Land Parcel Verification',
      desc: 'Satellite monitoring of your actual land boundaries and crop types to verify farming activity.',
      icon: Satellite,
      tag: 'Verification'
    },
    {
      title: 'Fair Decision Making',
      desc: 'Transparent approval based on yield consistency. Good yields get approved, poor yields get rejected.',
      icon: ShieldCheck,
      tag: 'Transparency'
    }
  ];

  const menuItems = ['Features', 'Technology', 'About', 'Contact'];

  const handleMenuClick = (item: string) => {
    setActiveMenu(item);
    const sectionId = item.toLowerCase();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen h-screen bg-slate-50 text-slate-900 selection:bg-emerald-500/10 font-['Plus_Jakarta_Sans'] overflow-x-hidden overflow-y-auto">

      {/* Professional Navigation Header */}
      <nav className={`fixed top-0 left-0 w-full z-[100] px-6 lg:px-12 py-5 flex items-center justify-between transition-all duration-500 bg-slate-950/95 backdrop-blur-xl border-b border-white/10 shadow-2xl`}>
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-11 h-11 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-emerald-500/30 group-hover:scale-110 group-hover:shadow-emerald-500/50 transition-all duration-300">
            <Globe className="text-white w-6 h-6" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className={`text-xl font-black tracking-tight leading-none transition-colors duration-500 ${scrolled ? 'text-white' : 'text-white'}`}>Kisaan Credit</span>
            <span className="text-[8px] font-bold text-emerald-400 uppercase tracking-[0.25em] mt-1">Yield-Based Lending</span>
          </div>
        </div>

        {/* CRED-Style Pill Navigation with Smooth Sliding Animation */}
        <div className="hidden lg:flex items-center relative p-1.5 bg-white/5 backdrop-blur-2xl rounded-full border border-white/10 shadow-xl shadow-black/5">
          {/* Animated sliding background */}
          <div
            className="absolute top-1.5 bottom-1.5 bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 backdrop-blur-xl rounded-full border border-white/20 shadow-lg shadow-emerald-500/20 transition-all duration-500 ease-out"
            style={{
              left: `${menuItems.indexOf(activeMenu) * 25 + 1.5}%`,
              width: '23%',
            }}
          />

          {menuItems.map((item, index) => (
            <button
              key={item}
              onClick={() => handleMenuClick(item)}
              className={`relative px-7 py-2.5 text-sm font-semibold rounded-full transition-all duration-500 ease-out ${activeMenu === item
                ? 'text-white scale-105'
                : 'text-slate-300 hover:text-white hover:scale-102'
                }`}
              style={{
                zIndex: activeMenu === item ? 10 : 1,
              }}
            >
              <span className="relative z-10">{item}</span>
            </button>
          ))}
        </div>

        <button
          onClick={onStart}
          className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-xs font-bold uppercase tracking-wider rounded-full hover:from-emerald-400 hover:to-emerald-500 hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/30 transition-all duration-300 flex items-center gap-3 group"
        >
          Access Dashboard
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-8 lg:px-20 overflow-hidden bg-slate-950 pt-24">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-30"
            poster="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-drone-view-of-a-vast-green-field-40456-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/60 to-slate-950" />
        </div>

        <div className="max-w-5xl w-full mx-auto text-center relative z-10 space-y-8 py-20">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white">
            Your Hard Work is <br />Your Collateral.
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Paper documents can be faked. A harvest cannot. We use satellite history to give loans to farmers based on <span className="text-emerald-400 font-semibold">what they actually grow</span>, not just what their credit score says.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-6">
            <button
              onClick={onStart}
              className="px-10 py-4 bg-emerald-500 text-white text-sm font-semibold rounded-xl hover:bg-emerald-600 transition-colors duration-200 flex items-center gap-2"
            >
              Start Assessment
              <ArrowRight size={18} />
            </button>
            <button className="px-10 py-4 bg-white/10 backdrop-blur-sm text-white text-sm font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-colors duration-200 flex items-center gap-2">
              <PlayCircle size={18} />
              Watch How It Works
            </button>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="py-16 bg-slate-900 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-8">
          <p className="text-xs uppercase font-semibold tracking-wider text-slate-400 text-center mb-8">Trusted by Forward-Thinking Teams At</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center justify-items-center opacity-40">
            {['HDFC BANK', 'NABARD', 'SBI', 'WORLD BANK'].map(logo => (
              <span key={logo} className="text-xl font-bold text-white">{logo}</span>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-40 bg-slate-950 relative overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto px-8">
          <p className="text-[10px] uppercase font-black tracking-[0.6em] text-slate-500 text-center mb-20">Empowering The Infrastructure of Leading Banks</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-16 items-center opacity-30 grayscale hover:grayscale-0 transition-all duration-1000">
            {['WORLD BANK', 'NABARD', 'HDFC BANK', 'ICICI', 'SBI GROUP', 'ISRO'].map(logo => (
              <span key={logo} className="text-2xl font-black tracking-tighter text-white text-center hover:text-emerald-400 transition-colors cursor-default">{logo}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section - The Philosophy */}
      <section id="about" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-8">
          <h2 className="text-4xl md:text-6xl font-bold text-center text-slate-900 mb-16">
            Documents Lie. <br />The Soil Doesn't.
          </h2>

          <p className="text-xl text-slate-600 text-center max-w-3xl mx-auto mb-20 leading-relaxed">
            We don't ask for income tax returns or CIBIL scores that most farmers don't have. <span className="text-emerald-600 font-semibold">We ask the sky.</span>
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            {/* For the Farmer */}
            <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="text-emerald-600" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                For the Honest Farmer:
              </h3>
              <p className="text-lg font-semibold text-emerald-600 mb-4">
                Your Green Fields = Green Flags.
              </p>
              <p className="text-slate-600 leading-relaxed">
                If you have consistently farmed your land for the last 3 years, you are creditworthy. We prove your reliability instantly.
              </p>
            </div>

            {/* For the Bank */}
            <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="text-blue-600" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                For the Bank:
              </h3>
              <p className="text-lg font-semibold text-blue-600 mb-4">
                Stop Funding "Lifestyle" Farms.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We tell the difference between a hardworking wheat field and a rich man's farmhouse garden. No more bad loans to the wrong people.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-32 reveal opacity-0 translate-y-10">
          <h2 className="text-5xl lg:text-7xl font-black text-slate-900 mb-10 tracking-tighter leading-tight">Your Land's History. <br /> Your Loan Decision.</h2>
          <p className="text-slate-500 text-xl max-w-2xl mx-auto font-medium leading-relaxed">We analyze years of yield data from your land to make fair, transparent lending decisions based on actual production.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {solutions.map((item, i) => (
            <div key={i} className="reveal opacity-0 translate-y-10 bg-white p-14 rounded-[4rem] border border-slate-200/50 shadow-2xl shadow-slate-200/50 hover:-translate-y-4 transition-all duration-700 group cursor-default">
              <div className="w-20 h-20 rounded-3xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-12 group-hover:bg-emerald-500 group-hover:text-white group-hover:rotate-6 transition-all duration-500 shadow-lg shadow-emerald-500/5">
                <item.icon size={36} strokeWidth={1.5} />
              </div>
              <div className="inline-block px-4 py-2 rounded-full bg-slate-100 text-[9px] font-black text-slate-500 uppercase tracking-widest mb-8">
                {item.tag}
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">{item.title}</h3>
              <p className="text-slate-500 text-lg leading-relaxed font-medium">{item.desc}</p>
              <div className="mt-12 flex items-center gap-3 text-emerald-600 font-black text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                Learn More <ArrowRight size={14} />
              </div>
            </div>
          ))}
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="reveal opacity-0 translate-y-10 space-y-12">
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-100">
                <Cpu size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest">Sovereign Encryption Level 4</span>
              </div>
              <h2 className="text-5xl lg:text-8xl font-black text-slate-900 leading-[0.95] tracking-tighter">Verified Integrity <br /> <span className="text-emerald-500">at Every Plot.</span></h2>
              <p className="text-slate-500 text-xl leading-relaxed font-medium max-w-xl">
                Our neural vision layer automates the detection of illegal structures, land encroachment, and stubble burning anomalies across national boundaries.
              </p>
              <div className="flex flex-wrap gap-12 pt-4">
                <div className="space-y-4">
                  <p className="text-7xl font-black text-slate-900 tracking-tighter">0.5m</p>
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 leading-relaxed">Synthetic Aperture <br /> Radar Resolution</p>
                </div>
                <div className="space-y-4">
                  <p className="text-7xl font-black text-emerald-500 tracking-tighter">24/7</p>
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 leading-relaxed">Autonomous Orbital <br /> Uplink Monitoring</p>
                </div>
              </div>
            </div>

            <div className="reveal opacity-0 translate-y-10 relative">
              <div className="absolute inset-0 bg-emerald-500/10 blur-[150px] opacity-30 rounded-full" />
              <div className="relative bg-slate-900 rounded-[5rem] p-10 shadow-2xl overflow-hidden group">
                <div className="aspect-[4/5] rounded-[4rem] overflow-hidden bg-slate-950 flex items-center justify-center relative shadow-inner group-hover:scale-[1.02] transition-transform duration-1000">
                  <img
                    src="https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&q=80&w=1200"
                    className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 transition-all duration-1000"
                    alt="Data Visualization"
                  />
                  <div className="absolute inset-0 bg-emerald-900/10 mix-blend-overlay" />

                  {/* Scanning HUD Overlay */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-emerald-400 shadow-[0_0_30px_#10b981] z-20" style={{ animation: 'scan-line 6s linear infinite' }} />

                  <div className="absolute bottom-12 left-12 right-12 p-10 bg-slate-950/80 backdrop-blur-xl rounded-[3rem] border border-white/10 shadow-3xl">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_15px_#10b981]" />
                      <span className="text-[11px] font-black text-white uppercase tracking-widest">Scanning Target: KC-SEC-442</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-2/3 shadow-[0_0_10px_#10b981]" />
                    </div>
                    <div className="mt-6 flex justify-between">
                      <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">SIGNAL STRENGTH</div>
                      <div className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">OPTIMAL</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Deep Tech Section - Technology */}
        <section id="technology" className="py-40 bg-slate-950 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          <div className="max-w-4xl mx-auto px-8 text-center reveal opacity-0 translate-y-10 relative z-10">
            <h2 className="text-5xl md:text-7xl font-black mb-12 tracking-tighter leading-tight">
              Ready to Scale the <br /> Agricultural Frontier?
            </h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-10">
              <button
                onClick={onStart}
                className="px-16 py-8 bg-emerald-500 text-slate-950 text-sm font-black uppercase tracking-[0.4em] rounded-[2.5rem] hover:bg-emerald-400 hover:shadow-[0_0_80px_rgba(16,185,129,0.3)] transition-all flex items-center gap-6 group"
              >
                Launch Portal
                <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
              </button>
              <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors text-xs font-black uppercase tracking-widest">
                Consultation Services <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* Footer - Contact */}
        <footer id="contact" className="bg-slate-950 border-t border-white/5 py-20">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-20">
              <div className="col-span-2 space-y-10">
                <div className="flex items-center gap-4">
                  <Globe className="text-emerald-500" size={32} />
                  <span className="text-3xl font-black tracking-tight uppercase">Kisaan-Credit</span>
                </div>
                <p className="text-slate-500 max-w-md text-xl font-medium leading-relaxed">
                  Empowering financial institutions with planetary-scale geospatial intelligence for a sustainable future.
                </p>
              </div>
              <div>
                <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 mb-10">Products</h4>
                <ul className="space-y-6 text-sm font-bold text-slate-800">
                  <li><a href="#" className="hover:text-emerald-500 transition-colors">Risk Analytics</a></li>
                  <li><a href="#" className="hover:text-emerald-500 transition-colors">Compliance Hub</a></li>
                  <li><a href="#" className="hover:text-emerald-500 transition-colors">API Reference</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 mb-10">Legals</h4>
                <ul className="space-y-6 text-sm font-bold text-slate-800">
                  <li><a href="#" className="hover:text-emerald-500 transition-colors">SLA Agreement</a></li>
                  <li><a href="#" className="hover:text-emerald-500 transition-colors">Privacy Shield</a></li>
                  <li><a href="#" className="hover:text-emerald-500 transition-colors">Compliance Registry</a></li>
                </ul>
              </div>
            </div>
            <div className="pt-16 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-12">
              <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-[0.4em]">© 2025 Kisaan-Credit Intelligence. All Global Rights Reserved.</p>
              <div className="flex gap-12">
                {['LinkedIn', 'Twitter', 'Geospatial Hub'].map(s => (
                  <a key={s} href="#" className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest hover:text-emerald-500 transition-colors">{s}</a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div >
      );
};

      export default LandingPage;
