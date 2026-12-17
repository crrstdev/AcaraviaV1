import React from 'react';
import { PackageItem } from '../types';
import { Check, Sparkles, Star } from 'lucide-react';

interface PackagesSectionProps {
  packages: PackageItem[];
  onSelectPackage: (packageName: string) => void;
  onOpenBooking: () => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  packages,
  onSelectPackage,
  onOpenBooking
}) => {
  return (
    <section id="packages" className="py-24 bg-[#0c0c0c] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF4545]/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#FF4545]/10 border border-[#FF4545]/30 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#FF4545]" />
            <span className="font-grotesk text-xs tracking-widest text-[#FF4545] uppercase font-bold">INVESTMENT & PRICING</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl text-white tracking-wider uppercase mb-4">
            MAKE EVERY MOMENT <span className="text-[#FF4545]">ICONIC</span>
          </h2>
          <p className="font-grotesk text-neutral-400 text-base">
            Transparent, professional photography and videography packages designed to deliver timeless visual masterpieces for your milestone events.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => (
            <div 
              key={pkg.id}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                pkg.popular 
                  ? 'bg-gradient-to-b from-neutral-900 to-[#140808] border-2 border-[#FF4545] shadow-2xl shadow-[#FF4545]/10 transform lg:-translate-y-4' 
                  : 'bg-neutral-950/80 border border-neutral-800 hover:border-neutral-700'
              }`}
            >
              {/* Badge */}
              {pkg.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#FF4545] text-white font-grotesk text-xs font-bold tracking-widest uppercase shadow-lg flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-white" />
                  {pkg.badge}
                </div>
              )}

              <div>
                <h3 className="font-display text-2xl text-white text-center mb-2">{pkg.name}</h3>
                <div className="text-center mb-8 pb-6 border-b border-neutral-800">
                  <span className="font-display text-4xl sm:text-5xl text-[#FF4545]">{pkg.price}</span>
                  <span className="block font-grotesk text-xs text-neutral-400 mt-1">All-inclusive session rate</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {pkg.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 font-grotesk text-sm text-neutral-300">
                      <div className="w-5 h-5 rounded-full bg-[#FF4545]/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#FF4545]" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  onSelectPackage(pkg.name);
                  onOpenBooking();
                }}
                className={`w-full py-4 rounded-xl font-grotesk font-bold text-xs tracking-widest uppercase transition-all shadow-lg ${
                  pkg.popular
                    ? 'bg-[#FF4545] hover:bg-[#e03b3b] text-white shadow-[#FF4545]/30'
                    : 'bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700'
                }`}
              >
                BOOK THIS PACKAGE
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
