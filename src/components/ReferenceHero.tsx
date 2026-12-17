import React from 'react';
import { Camera, ArrowRight, Sparkles, Globe } from 'lucide-react';
import { translations, Lang } from '../i18n';

interface ReferenceHeroProps {
  onOpenBooking: () => void;
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export const ReferenceHero: React.FC<ReferenceHeroProps> = ({ onOpenBooking, lang, setLang }) => {
  const t = translations[lang];

  return (
    <>
      {/* 1. TOP HEADER BAR with Language Switcher */}
      <div className="bg-[#111111] border-b border-neutral-800 py-3 px-4 sm:px-8 flex items-center justify-between text-xs font-grotesk tracking-widest text-neutral-300">
        <div className="flex items-center gap-4">
          <span className="bg-[#FF4545] text-black font-extrabold px-3 py-1 rounded">ACAR+AVIA</span>
          <span className="hidden md:inline text-neutral-400">MALANG KOTA • EAST JAVA</span>
        </div>
        <div className="hidden lg:flex items-center gap-6 font-bold">
          <a href="#home" className="hover:text-[#FF4545] transition-colors">{t.home}</a>
          <a href="#adventure" className="hover:text-[#FF4545] transition-colors">{t.map}</a>
          <a href="#arte" className="hover:text-[#FF4545] transition-colors">{t.art}</a>
          <a href="#services" className="hover:text-[#FF4545] transition-colors">{t.services}</a>
        </div>
        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <button
            onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
            className="px-3 py-1 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white font-bold flex items-center gap-1.5 transition-all text-[11px]"
          >
            <Globe className="w-3.5 h-3.5 text-[#FF4545]" />
            {lang === 'id' ? 'EN 🇬🇧' : 'ID 🇮🇩'}
          </button>
          <button 
            onClick={onOpenBooking}
            className="px-4 py-1.5 rounded-full bg-[#FF4545] hover:bg-[#e03b3b] text-white font-bold transition-all shadow-md shadow-[#FF4545]/30 hidden sm:block"
          >
            {t.bookSession}
          </button>
        </div>
      </div>

      {/* 2. HERO SECTION with updated cinematic street art / graffiti hero background */}
      <section id="home" className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden py-20 px-4">
        {/* Background using high-end cinematic street photography & graffiti mural */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=2000" 
            alt="ACAR+AVIA Cinematic Street Art Hero" 
            className="w-full h-full object-cover filter brightness-40 contrast-125 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/50 to-black/70" />
          <div className="absolute inset-0 grain-overlay pointer-events-none" />
          
          {/* Neon Glows */}
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#FF4545]/20 rounded-full filter blur-[140px] pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-block px-4 py-1.5 rounded-full bg-black/60 border border-neutral-700 backdrop-blur-md">
            <span className="font-grotesk text-xs tracking-[0.3em] text-[#FF4545] font-extrabold uppercase">
              CREATIVE VISUAL PRODUCTION & STREET ART AGENCY
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-white tracking-wider uppercase drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)]">
            {t.heroTitle.split(',')[0]}, <br /><span className="text-[#FF4545]">{t.heroTitle.split(',')[1] || 'MORE SOUL.'}</span>
          </h1>

          <p className="font-grotesk text-sm sm:text-lg text-neutral-200 max-w-2xl mx-auto leading-relaxed font-medium">
            {t.heroDesc}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenBooking}
              className="px-8 py-4 rounded-full bg-[#FF4545] hover:bg-[#e03b3b] text-white font-grotesk font-extrabold text-xs tracking-widest uppercase transition-all shadow-xl shadow-[#FF4545]/40 flex items-center gap-2"
            >
              {t.doarEspaco}
            </button>
            <button
              onClick={onOpenBooking}
              className="px-8 py-4 rounded-full bg-neutral-900/90 border border-neutral-700 hover:border-white text-white font-grotesk font-bold text-xs tracking-widest uppercase transition-all backdrop-blur-md shadow-xl"
            >
              {t.queroPintar}
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
