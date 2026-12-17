import React from 'react';
import { Camera, ArrowRight, Sparkles, Play } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreGallery: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onExploreGallery }) => {
  return (
    <section id="home" className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Background using user attached reference image 2 */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/assets/aistudio/4c9fd5fbc3c2f0725b071c142308b94a_430ade28.jpg" 
          alt="ACAR+AVIA Colorful Graffiti Mural" 
          className="w-full h-full object-cover filter brightness-50 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/50 to-transparent" />
        <div className="absolute inset-0 grain-overlay pointer-events-none" />
        
        {/* Neon accent glows */}
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-[#FF4545]/20 rounded-full filter blur-[160px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16 flex flex-col items-center">
        
        {/* Tag Pill */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-neutral-900/90 border border-neutral-700 backdrop-blur-md mb-8 shadow-2xl">
          <Sparkles className="w-4 h-4 text-[#FF4545]" />
          <span className="font-grotesk text-xs tracking-widest text-neutral-200 uppercase font-bold">ACAR+AVIA VISUAL PRODUCTION • MALANG KOTA</span>
        </div>

        {/* Huge Bold Headline matching reference image style */}
        <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-white tracking-wider uppercase mb-6 drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] max-w-4xl">
          MORE ART, <br /><span className="text-[#FF4545]">MORE SOUL.</span>
        </h1>

        {/* Subheadline */}
        <p className="font-grotesk text-base sm:text-xl text-neutral-200 max-w-2xl mx-auto mb-10 font-medium leading-relaxed drop-shadow-md">
          Seni menyala di setiap sudut kota. Saatnya mengabadikan momen berharga, pernikahan, prewedding, dan produksi komersial dengan standar internasional.
        </p>

        {/* Dual Pill Action Buttons (Matching Reference) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#FF4545] hover:bg-[#e03b3b] text-white font-grotesk font-extrabold text-sm tracking-widest uppercase transition-all shadow-2xl shadow-[#FF4545]/50 flex items-center justify-center gap-3 transform hover:-translate-y-0.5"
          >
            <Camera className="w-4 h-4" />
            BOOK A SESSION ✓
          </button>
          
          <button
            onClick={onExploreGallery}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-neutral-900/90 border border-neutral-700 hover:border-white text-white font-grotesk font-bold text-sm tracking-widest uppercase transition-all flex items-center justify-center gap-3 backdrop-blur-md shadow-xl"
          >
            EXPLORE SERVICES
            <ArrowRight className="w-4 h-4 text-[#FF4545]" />
          </button>
        </div>

      </div>
    </section>
  );
};
