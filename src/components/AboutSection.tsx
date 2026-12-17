import React from 'react';
import { Sparkles, MapPin, Search, Play, Award, Film } from 'lucide-react';

interface AboutSectionProps {
  onOpenBooking: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenBooking }) => {
  return (
    <>
      {/* 1. MAP & STUDIO LOCATION SECTION (Matching Reference Image 2 Map Block) */}
      <section id="adventure" className="py-20 bg-[#0c0c0c] relative overflow-hidden border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-grotesk text-xs tracking-[0.3em] text-[#FF4545] font-extrabold uppercase block mb-2">STUDIO MAPPING & LOCATIONS</span>
            <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wider uppercase">
              FIND OUR BASE IN <span className="text-[#FF4545]">MALANG KOTA</span>
            </h2>
          </div>

          {/* Map mockup card matching reference image */}
          <div className="relative rounded-3xl overflow-hidden border border-neutral-800 bg-neutral-950 shadow-2xl p-6 sm:p-10">
            <div className="absolute top-6 left-6 z-20 bg-black/80 backdrop-blur-md px-4 py-3 rounded-2xl border border-neutral-700 max-w-xs shadow-xl">
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="w-4 h-4 text-[#FF4545]" />
                <span className="font-grotesk text-xs font-bold text-white">ACAR+AVIA HEADQUARTERS</span>
              </div>
              <p className="font-grotesk text-[11px] text-neutral-400">Jl. Soekarno Hatta No. 42, Lowokwaru, Malang Kota, Jawa Timur</p>
              <button 
                onClick={onOpenBooking}
                className="mt-3 w-full py-2 rounded-xl bg-[#FF4545] text-black font-grotesk font-extrabold text-[10px] uppercase tracking-wider hover:bg-white transition-all"
              >
                RESERVE STUDIO ✓
              </button>
            </div>

            {/* Embedded interactive map */}
            <div className="rounded-2xl overflow-hidden h-[400px] w-full border border-neutral-800">
              <iframe 
                title="ACAR+AVIA Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.4423456!2d112.616!3d-7.942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwNTUnMzEuMiJTIDExMsKwMzYnNTcuNiJF!5e0!3m2!1sen!2sid!4v1234567890" 
                className="w-full h-full border-0 filter invert contrast-125"
                allowFullScreen={false} 
                loading="lazy"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 2. COLLAGE GRID SECTION (Matching Reference Image 2 Collage Mosaic) */}
      <section className="py-24 bg-[#080808] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="font-grotesk text-xs tracking-[0.3em] text-[#FF4545] font-extrabold uppercase block mb-2">A TRANSFORMAÇÃO JÁ COMEÇOU</span>
            <h2 className="font-display text-4xl sm:text-6xl text-white tracking-wider uppercase">
              VISUAL REVOLUTION <span className="text-[#FF4545]">MOMENTS</span>
            </h2>
          </div>

          {/* Mosaic Grid matching reference image 2 layout */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800',
              'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800',
              'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
              'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800',
              'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800',
              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800',
              'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800',
              'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800'
            ].map((img, idx) => (
              <div key={idx} className="group rounded-2xl overflow-hidden border border-neutral-800 h-64 relative bg-neutral-900 shadow-xl">
                <img 
                  src={img} 
                  alt="Mosaic Item" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="font-grotesk text-xs font-bold text-[#FF4545] uppercase tracking-wider">ACAR+AVIA PRODUCTION</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. VIDEO REEL BANNER SECTION (Matching Reference Image 2 Video Circular Banner) */}
      <section className="relative py-32 overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=2000" 
            alt="Video Reel" 
            className="w-full h-full object-cover filter brightness-40 contrast-125"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center space-y-6">
          <h3 className="font-display text-3xl sm:text-5xl text-white uppercase tracking-wider">
            POR QUE UMA PRODUÇÃO <span className="text-[#FF4545]">MAIS CRIATIVA?</span>
          </h3>
          <p className="font-grotesk text-neutral-300 text-sm sm:text-base max-w-xl mx-auto">
            Kami menggabungkan estetika sinematik internasional dengan sentuhan seni urban lokal untuk menghasilkan karya visual yang tak lekang oleh waktu.
          </p>

          <div className="pt-6">
            <button
              onClick={onOpenBooking}
              className="w-20 h-20 rounded-full bg-[#FF4545] hover:bg-white text-black flex items-center justify-center mx-auto shadow-2xl shadow-[#FF4545]/50 transform hover:scale-110 transition-all duration-300 group"
            >
              <Play className="w-8 h-8 fill-current ml-1 group-hover:text-black" />
            </button>
            <span className="block font-grotesk text-xs text-neutral-400 uppercase tracking-widest mt-4">WATCH SHOWREEL</span>
          </div>
        </div>
      </section>
    </>
  );
};
