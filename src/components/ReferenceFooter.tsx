import React from 'react';
import { Settings } from '../types';
import { translations, Lang } from '../i18n';

interface ReferenceFooterProps {
  settings: Settings;
  setActiveTab: (tab: string) => void;
  lang: Lang;
}

export const ReferenceFooter: React.FC<ReferenceFooterProps> = ({ settings, setActiveTab, lang }) => {
  const t = translations[lang];

  return (
    <footer className="bg-white text-neutral-900 pt-16 pb-12 border-t border-neutral-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
        
        {/* Big Logo in Footer matching reference */}
        <div className="inline-block bg-[#080808] text-white font-display font-extrabold px-6 py-2 rounded text-2xl tracking-wider">
          ACAR<span className="text-[#FF4545]">+</span>AVIA
        </div>

        {/* Partner Logos Row */}
        <div className="py-6 border-y border-neutral-200">
          <span className="block font-grotesk text-[10px] uppercase tracking-[0.3em] text-neutral-500 mb-4">
            COM O APOIO DOS AMIGOS DO GOOGLE & PARTNERS
          </span>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16 font-display text-lg text-neutral-700 tracking-widest">
            <span className="font-bold">LOD</span>
            <span className="font-bold">VIOLA</span>
            <span className="font-bold">MOVES</span>
            <span className="font-bold">MWA VIPRI</span>
            <span className="font-bold">AXT</span>
            <span className="font-bold">CATRACA LIVRE</span>
          </div>
        </div>

        {/* Art Project & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between font-grotesk text-xs text-neutral-600 gap-4 pt-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded bg-neutral-900 text-white font-bold text-[10px]">Art Project</span>
            <span className="font-semibold">Google & ACAR+AVIA Creative</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#contact" className="hover:text-[#FF4545] transition-colors">{lang === 'id' ? 'Kebijakan Privasi' : 'Privacy Policy'}</a>
            <span>•</span>
            <a href="#contact" className="hover:text-[#FF4545] transition-colors">{lang === 'id' ? 'Ketentuan Layanan' : 'Terms of Service'}</a>
          </div>
          <p>© {new Date().getFullYear()} ACARAVIA. {t.footerRights}</p>
        </div>

      </div>
    </footer>
  );
};
