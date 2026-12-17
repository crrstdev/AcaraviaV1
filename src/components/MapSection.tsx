import React, { useState } from 'react';
import { MapPin, Search, Calendar, Check, ExternalLink } from 'lucide-react';

interface MapSectionProps {
  onOpenBooking: () => void;
}

export const MapSection: React.FC<MapSectionProps> = ({ onOpenBooking }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPin, setSelectedPin] = useState({
    name: 'ACAR+AVIA Studio Central',
    address: 'Jl. Soekarno Hatta No. 42, Malang Kota',
    photographer: 'Alexandrio Varian',
    status: 'Available for Booking'
  });

  const locations = [
    { id: 1, name: 'ACAR+AVIA Studio Central', area: 'Lowokwaru, Malang', status: 'Available' },
    { id: 2, name: 'Mount Bromo Scenic Point', area: 'Probolinggo / Malang', status: 'Reserved' },
    { id: 3, name: 'Coban Rondo Forest', area: 'Batu, Malang', status: 'Available' },
    { id: 4, name: 'Kayutangan Heritage Street', area: 'Malang Kota', status: 'Available' }
  ];

  return (
    <section id="adventure" className="py-20 bg-[#080808] relative border-b border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title matching reference */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="font-grotesk text-xs tracking-[0.3em] text-[#FF4545] font-extrabold uppercase block mb-2">MAPA INTERATIVO / STUDIO LOCATIONS</span>
            <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wider uppercase">
              FIND YOUR <span className="text-[#FF4545]">SHOOTING SPOT</span>
            </h2>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Procure uma rua, bairro..."
                className="bg-neutral-900 border border-neutral-800 rounded-full pl-10 pr-4 py-2 text-xs text-white font-grotesk focus:outline-none focus:border-[#FF4545] w-64"
              />
            </div>
          </div>
        </div>

        {/* Interactive Map Container */}
        <div className="relative rounded-3xl overflow-hidden border border-neutral-800 bg-neutral-950 shadow-2xl h-[500px]">
          {/* Floating Pin Card Popup matching reference */}
          <div className="absolute top-6 left-6 z-20 bg-neutral-900/95 backdrop-blur-md p-5 rounded-2xl border border-neutral-700 max-w-sm shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded bg-[#FF4545]/20 text-[#FF4545] font-grotesk text-[10px] font-bold uppercase tracking-wider">
                {selectedPin.status}
              </span>
              <span className="font-grotesk text-[10px] text-neutral-400">ID: #ACV-MAP</span>
            </div>
            <h4 className="font-display text-xl text-white">{selectedPin.name}</h4>
            <p className="font-grotesk text-xs text-neutral-300 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#FF4545] shrink-0" />
              {selectedPin.address}
            </p>
            <p className="font-grotesk text-xs text-neutral-400">Lead Creator: <strong className="text-white">{selectedPin.photographer}</strong></p>
            
            <button
              onClick={onOpenBooking}
              className="w-full py-3 rounded-xl bg-[#FF4545] hover:bg-[#e03b3b] text-white font-grotesk font-extrabold text-xs tracking-widest uppercase transition-all shadow-lg flex items-center justify-center gap-2 mt-2"
            >
              <Calendar className="w-4 h-4" />
              RESERVAR ESPAÇO ✓
            </button>
          </div>

          {/* Embedded Map */}
          <iframe 
            title="ACAR+AVIA Interactive Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.4423456!2d112.616!3d-7.942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwNTUnMzEuMiJTIDExMsKwMzYnNTcuNiJF!5e0!3m2!1sen!2sid!4v1234567890" 
            className="w-full h-full border-0 filter invert contrast-125"
            allowFullScreen={false} 
            loading="lazy"
          />

          {/* Location selector pills at bottom of map */}
          <div className="absolute bottom-6 left-6 right-6 z-20 flex items-center gap-3 overflow-x-auto pb-2">
            {locations.map((loc) => (
              <button
                key={loc.id}
                onClick={() => setSelectedPin({ name: loc.name, address: loc.area, photographer: 'ACAR+AVIA Team', status: loc.status })}
                className="px-4 py-2.5 rounded-full bg-neutral-900/90 backdrop-blur-md border border-neutral-700 hover:border-[#FF4545] text-white font-grotesk text-xs whitespace-nowrap shadow-xl transition-all flex items-center gap-2"
              >
                <MapPin className="w-3.5 h-3.5 text-[#FF4545]" />
                {loc.name}
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
