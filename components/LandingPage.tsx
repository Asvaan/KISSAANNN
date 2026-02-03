
import React, { useEffect, useState, useRef } from 'react';
import {
  Globe,
  ArrowRight,
  Satellite,
  ShieldCheck,
  TrendingUp,
  PlayCircle,
  Landmark,
  Building2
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

    // Intersection Observer for scroll animations
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    // Observe all elements with scroll-animate class
    setTimeout(() => {
      document.querySelectorAll('.scroll-animate').forEach((el) => {
        observerRef.current?.observe(el);
      });
    }, 100);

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
    },
    {
      title: 'Land Parcel Verification',
      desc: 'Satellite monitoring of your actual land boundaries and crop types to verify farming activity.',
      icon: Satellite,
    },
    {
      title: 'Fair Decision Making',
      desc: 'Transparent approval based on yield consistency. Good yields get approved, poor yields get rejected.',
      icon: ShieldCheck,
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

  const partnerList = [
    { name: 'HDFC BANK', type: 'bank' },
    { name: 'MINISTRY OF AGRICULTURE', type: 'gov' },
    { name: 'SBI', type: 'bank' },
    { name: 'NITI AAYOG', type: 'gov' },
    { name: 'WORLD BANK', type: 'bank' },
    { name: 'NABARD', type: 'gov' },
    { name: 'ICICI BANK', type: 'bank' },
    { name: 'PMFBY', type: 'gov' },
    { name: 'AXIS BANK', type: 'bank' },
    { name: 'GOVT OF MAHARASHTRA', type: 'gov' },
    { name: 'KOTAK MAHINDRA', type: 'bank' },
    { name: 'FCI', type: 'gov' },
    { name: 'PUNJAB NATIONAL BANK', type: 'bank' },
    { name: 'e-NAM', type: 'gov' },
    { name: 'SIDBI', type: 'gov' },
    { name: 'CANARA BANK', type: 'bank' },
    { name: 'APEDA', type: 'gov' },
    { name: 'IDFC FIRST', type: 'bank' },
    { name: 'DISTRICT CO-OP BANKS', type: 'gov' },
    { name: 'BANK OF BARODA', type: 'bank' },
    { name: 'GOVT OF PUNJAB', type: 'gov' },
    { name: 'YES BANK', type: 'bank' },
    { name: 'CWC', type: 'gov' },
    { name: 'RBI', type: 'gov' },
    { name: 'EXIM BANK', type: 'bank' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-emerald-500/10 font-['Plus_Jakarta_Sans'] overflow-x-hidden">

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .scroll-animate {
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 60s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Navigation Header */}
      <nav className={`fixed top-0 left-0 w-full z-[100] px-6 lg:px-12 py-5 flex items-center justify-between transition-all duration-500 ${scrolled
          ? 'bg-slate-950/90 backdrop-blur-xl border-b border-white/10 shadow-2xl py-4'
          : 'bg-transparent border-transparent py-6'
        }`}>
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-11 h-11 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-emerald-500/30 group-hover:scale-110 group-hover:shadow-emerald-500/50 transition-all duration-300">
            <Globe className="text-white w-6 h-6" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight leading-none text-white">Kisaan Credit</span>
            <span className="text-[8px] font-bold text-emerald-400 uppercase tracking-[0.25em] mt-1">Yield-Based Lending</span>
          </div>
        </div>

        {/* CRED-Style Pill Navigation */}
        <div className="hidden lg:flex items-center relative p-1.5 bg-white/5 backdrop-blur-2xl rounded-full border border-white/10 shadow-xl shadow-black/5">
          <div
            className="absolute top-1.5 bottom-1.5 bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 backdrop-blur-xl rounded-full border border-white/20 shadow-lg shadow-emerald-500/20 transition-all duration-500 ease-out"
            style={{
              left: `${menuItems.indexOf(activeMenu) * 25 + 1.5}%`,
              width: '23%',
            }}
          />

          {menuItems.map((item) => (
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
          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Your Hard Work is <br />Your Collateral.
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Paper documents can be faked. A harvest cannot. We use satellite history to give loans to farmers based on <span className="text-emerald-400 font-semibold">what they actually grow</span>, not just what their credit score says.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-6 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <button
              onClick={onStart}
              className="px-10 py-4 bg-emerald-500 text-white text-sm font-semibold rounded-xl hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 group"
            >
              Start Assessment
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button className="px-10 py-4 bg-white/10 backdrop-blur-sm text-white text-sm font-semibold rounded-xl border border-white/20 hover:bg-white/20 hover:border-white/30 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 group">
              <PlayCircle size={18} className="group-hover:scale-110 transition-transform duration-300" />
              Watch How It Works
            </button>
          </div>
        </div>
      </section>

      {/* Social Proof Bar - Infinite Scroll */}
      <section className="py-16 bg-slate-900 border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <p className="text-xs uppercase font-semibold tracking-wider text-slate-400 text-center mb-10">Trusted by Forward-Thinking Teams At</p>

          <div className="relative mask-linear-fade">
            <div className="flex animate-scroll hover:cursor-grab active:cursor-grabbing">
              {/* Partner List - First Set */}
              {partnerList.map((partner, idx) => (
                <div key={`p1-${idx}`} className="flex-shrink-0 px-8 flex items-center gap-3 opacity-50 hover:opacity-100 transition-opacity duration-300 group">
                  {partner.type === 'bank' ? (
                    <Building2 className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                  ) : (
                    <Landmark className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                  )}
                  <span className="text-lg font-bold text-slate-300 group-hover:text-white transition-colors whitespace-nowrap">
                    {partner.name}
                  </span>
                </div>
              ))}

              {/* Partner List - Duplicate for Loop */}
              {partnerList.map((partner, idx) => (
                <div key={`p2-${idx}`} className="flex-shrink-0 px-8 flex items-center gap-3 opacity-50 hover:opacity-100 transition-opacity duration-300 group">
                  {partner.type === 'bank' ? (
                    <Building2 className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                  ) : (
                    <Landmark className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                  )}
                  <span className="text-lg font-bold text-slate-300 group-hover:text-white transition-colors whitespace-nowrap">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="about" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-8">
          <h2 className="text-4xl md:text-6xl font-bold text-center text-slate-900 mb-16 scroll-animate opacity-0 translate-y-10">
            Documents Lie. <br />The Soil Doesn't.
          </h2>

          <p className="text-xl text-slate-600 text-center max-w-3xl mx-auto mb-20 leading-relaxed scroll-animate opacity-0 translate-y-10">
            We don't ask for income tax returns or CIBIL scores that most farmers don't have. <span className="text-emerald-600 font-semibold">We ask the sky.</span>
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 scroll-animate opacity-0 translate-y-10 group">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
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

            <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 scroll-animate opacity-0 translate-y-10 group">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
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

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20 scroll-animate opacity-0 translate-y-10">
            <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
              Your Land's History. <br />Your Loan Decision.
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              We analyze years of yield data from your land to make fair, transparent lending decisions based on actual production.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {solutions.map((item, i) => (
              <div
                key={i}
                className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-emerald-300 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 scroll-animate opacity-0 translate-y-10 group"
              >
                <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 group-hover:scale-110 transition-all duration-300">
                  <item.icon className="text-emerald-600 group-hover:text-white transition-colors duration-300" size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="py-24 bg-slate-950 text-white">
        <div className="max-w-4xl mx-auto px-8 text-center scroll-animate opacity-0 translate-y-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            20 Hours of Computation. <br />3 Seconds of Decision.
          </h2>
          <p className="text-xl text-slate-300 mb-12 leading-relaxed">
            We process terabytes of Sentinel-2 satellite data so you don't have to.
          </p>
          <button
            onClick={onStart}
            className="px-10 py-4 bg-emerald-500 text-white text-sm font-semibold rounded-xl hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 mx-auto group"
          >
            Launch Dashboard
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 border-t border-white/5 py-16 text-white">
        <div className="max-w-7xl mx-auto px-8 text-center scroll-animate opacity-0 translate-y-10">
          <h3 className="text-3xl font-bold mb-4">Lend with Confidence.</h3>
          <p className="text-slate-400 mb-8">
            Bring the "Invisible" Farmers into the Banking System. Safe for the bank. Fair for the farmer.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button
              onClick={onStart}
              className="px-10 py-4 bg-emerald-500 text-white text-sm font-semibold rounded-xl hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 group"
            >
              Launch Dashboard
              <ArrowRight size={18} className="inline group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button className="px-10 py-4 bg-white/10 backdrop-blur-sm text-white text-sm font-semibold rounded-xl border border-white/20 hover:bg-white/20 hover:border-white/30 hover:-translate-y-0.5 transition-all duration-300">
              Contact Sales
            </button>
          </div>
          <p className="text-slate-500 text-sm mt-12">© 2024 Kisaan Credit. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;
