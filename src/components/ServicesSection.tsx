import React from 'react';
import { Service } from '../types';
import { ArrowUpRight, Calendar, Sparkles } from 'lucide-react';

interface ServicesSectionProps {
  services: Service[];
  onSelectService: (serviceId: string) => void;
  onOpenBooking: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectService,
  onOpenBooking
}) => {
  return (
    <section id="services" className="py-24 bg-[#080808] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#FF4545]/10 border border-[#FF4545]/30 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#FF4545]" />
              <span className="font-grotesk text-xs tracking-widest text-[#FF4545] uppercase font-bold">WHAT WE OFFER</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl text-white tracking-wider uppercase">
              FEATURED <span className="text-[#FF4545]">SERVICES</span>
            </h2>
          </div>
          <p className="font-grotesk text-neutral-400 text-sm max-w-md mt-4 md:mt-0">
            Professional visual production tailored for high-end weddings, cinematic preweddings, corporate events, and commercial branding.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id}
              className="group rounded-2xl bg-neutral-900 border border-neutral-800 overflow-hidden hover:border-[#FF4545]/50 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              <div>
                {/* Image Cover */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={service.coverImage} 
                    alt={service.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80" />
                  
                  {/* Price Tag */}
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-neutral-700 text-white font-grotesk text-xs font-bold">
                    Start {service.startingPrice}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-2xl text-white mb-3 group-hover:text-[#FF4545] transition-colors flex items-center justify-between">
                    {service.name}
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 text-[#FF4545] transition-opacity" />
                  </h3>
                  <p className="font-grotesk text-sm text-neutral-300 mb-4 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {/* Features tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.features.map((feat, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-md bg-neutral-800 text-neutral-300 font-grotesk text-[11px]">
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="px-6 pb-6 pt-0 grid grid-cols-2 gap-3 border-t border-neutral-800/60 pt-4">
                <button
                  onClick={() => onSelectService(service.id)}
                  className="py-2.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-grotesk text-xs font-bold tracking-wider uppercase transition-all text-center"
                >
                  VIEW PACKAGE
                </button>
                <button
                  onClick={onOpenBooking}
                  className="py-2.5 rounded-lg bg-[#FF4545] hover:bg-[#e03b3b] text-white font-grotesk text-xs font-bold tracking-wider uppercase transition-all text-center flex items-center justify-center gap-1.5 shadow-lg shadow-[#FF4545]/20"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  BOOK NOW
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
