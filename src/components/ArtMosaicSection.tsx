import React from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';

export const ArtMosaicSection: React.FC = () => {
  const artworks = [
    { title: 'Urban Expressionism', artist: 'Alexandrio Varian', image: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=800' },
    { title: 'Cinematic Vows', artist: 'Nadira Paramita', image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800' },
    { title: 'Neon Cyber Soul', artist: 'Daffa Pratama', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800' },
    { title: 'Bromo Horizon FPV', artist: 'Rian Kusuma', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800' },
    { title: 'Malang Heritage Night', artist: 'Salsa Bella', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800' },
    { title: 'Streetwear Editorial', artist: 'Zaki Mahendra', image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800' },
    { title: 'Intimate Candlelight', artist: 'ACAR+AVIA Crew', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800' },
    { title: 'Summit Music Festival', artist: 'Soundscape Team', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800' },
  ];

  return (
    <section className="py-24 bg-[#0c0c0c] relative border-b border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching reference */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-grotesk text-xs tracking-[0.3em] text-[#FF4545] font-extrabold uppercase block mb-2">A ARTE / A TRANSFORMAÇÃO JÁ COMEÇOU</span>
          <h2 className="font-display text-4xl sm:text-6xl text-white tracking-wider uppercase mb-4">
            VISUAL ART <span className="text-[#FF4545]">GALLERY</span>
          </h2>
          <p className="font-grotesk text-neutral-400 text-sm">
            Setiap jepretan adalah karya seni mentah yang dirancang untuk menyampaikan emosi dan cerita tak terlupakan.
          </p>
        </div>

        {/* 4-Column Mosaic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {artworks.map((art, idx) => (
            <div 
              key={idx}
              className="group rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800 relative h-80 shadow-2xl"
            >
              <img 
                src={art.image} 
                alt={art.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

              <div className="absolute inset-0 p-6 flex flex-col justify-end transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <span className="font-grotesk text-[10px] text-[#FF4545] font-extrabold tracking-widest uppercase mb-1">
                  ARTIST: {art.artist}
                </span>
                <h3 className="font-display text-xl text-white flex items-center justify-between">
                  {art.title}
                  <ArrowUpRight className="w-5 h-5 text-[#FF4545] opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 rounded-full bg-neutral-900 border border-neutral-700 hover:border-[#FF4545] text-white font-grotesk font-bold text-xs tracking-widest uppercase transition-all shadow-xl">
            + CARREGAR MAIS...
          </button>
        </div>

      </div>
    </section>
  );
};
