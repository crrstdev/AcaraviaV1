import React from 'react';
import { Camera, Instagram, Mail, MapPin } from 'lucide-react';
import { Settings } from '../types';

interface FooterProps {
  settings: Settings;
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, setActiveTab }) => {
  return (
    <footer className="bg-[#050505] border-t border-neutral-900 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Brand logo & Partner Logos bar matching reference image 2 */}
        <div className="text-center mb-16 pb-12 border-b border-neutral-900 space-y-6">
          <div className="inline-block bg-[#FF4545] text-black font-display font-extrabold px-6 py-2 rounded text-2xl tracking-wider">
            ACAR<span className="text-white">+</span>AVIA
          </div>
          
          <p className="font-grotesk text-xs text-neutral-400 max-w-md mx-auto">
            Professional creative photography & visual production agency in Malang, Indonesia. "MORE ART, MORE SOUL."
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 pt-4 text-neutral-500 font-grotesk text-xs tracking-widest uppercase">
            <span>• PHOTOGRAPHY</span>
            <span>• CINEMATIC</span>
            <span>• DRONE FPV</span>
            <span>• COMMERCIAL</span>
            <span>• WEDDING</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Col 1: Quick Navigation */}
          <div>
            <h4 className="font-display text-lg text-white mb-4 uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2.5 font-grotesk text-xs">
              {['home', 'adventure', 'services', 'packages', 'contact'].map((tab) => (
                <li key={tab}>
                  <button
                    onClick={() => {
                      setActiveTab(tab);
                      const el = document.getElementById(tab);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-neutral-400 hover:text-[#FF4545] uppercase tracking-wider transition-colors"
                  >
                    {tab}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 className="font-display text-lg text-white mb-4 uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5 font-grotesk text-xs text-neutral-400">
              <li>Wedding Photography</li>
              <li>Prewedding Cinematic</li>
              <li>Event Documentation</li>
              <li>Cinematic Videography</li>
              <li>Drone Aerial FPV</li>
              <li>Commercial Brand Production</li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h4 className="font-display text-lg text-white mb-4 uppercase tracking-wider">Studio Headquarters</h4>
            <ul className="space-y-3 font-grotesk text-xs text-neutral-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#FF4545] shrink-0 mt-0.5" />
                <span>{settings.officeAddress}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#FF4545] shrink-0" />
                <span>{settings.email}</span>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-[#FF4545] shrink-0" />
                <span>{settings.instagram}</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between font-grotesk text-xs text-neutral-500 gap-4">
          <p>© {new Date().getFullYear()} ACAR+AVIA Visual Production. All rights reserved. acaravia.com</p>
          <div className="flex items-center gap-6">
            <span>Malang Kota, Jawa Timur</span>
            <span>•</span>
            <span>Art Project & Creative Agency</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
