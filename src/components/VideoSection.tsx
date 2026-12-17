import React from 'react';
import { Play } from 'lucide-react';

interface VideoSectionProps {
  onOpenBooking: () => void;
}

export const VideoSection: React.FC<VideoSectionProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative py-36 overflow-hidden flex flex-col items-center justify-center bg-[#050505] border-b border-neutral-900">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=2000" 
          alt="Community Video Background" 
          className="w-full h-full object-cover filter brightness-30 contrast-125"
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
        <span className="font-grotesk text-xs tracking-[0.3em] text-[#FF4545] font-extrabold uppercase block">VISUAL COMMUNITY</span>
        <h2 className="font-display text-4xl sm:text-6xl text-white uppercase tracking-wider">
          POR QUE UMA CIDADE MAIS <span className="text-[#FF4545]">COLORIDA E ARTÍSTICA?</span>
        </h2>
        <p className="font-grotesk text-neutral-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Kami percaya bahwa setiap pernikahan, prewedding, dan kisah hidup berhak diabadikan dengan warna, emosi, dan komposisi artistik kelas dunia.
        </p>

        <div className="pt-8">
          <button
            onClick={onOpenBooking}
            className="w-24 h-24 rounded-full bg-[#FF4545] hover:bg-white text-black flex items-center justify-center mx-auto shadow-2xl shadow-[#FF4545]/60 transform hover:scale-110 transition-all duration-300 group"
          >
            <Play className="w-10 h-10 fill-current ml-1 group-hover:text-black" />
          </button>
          <span className="block font-grotesk text-xs text-neutral-400 uppercase tracking-widest mt-4">PLAY SHOWREEL ACAR+AVIA</span>
        </div>
      </div>
    </section>
  );
};
