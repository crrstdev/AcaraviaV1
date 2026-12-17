import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppFloatProps {
  whatsappNumber: string;
}

export const WhatsAppFloat: React.FC<WhatsAppFloatProps> = ({ whatsappNumber }) => {
  const handleClick = () => {
    const text = encodeURIComponent('Halo ACARAVIA, saya ingin berkonsultasi mengenai jasa fotografi dan videografi.');
    window.open(`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-black shadow-2xl flex items-center justify-center transform hover:scale-110 transition-all duration-300 group"
      title="Chat WhatsApp ACARAVIA"
    >
      <MessageCircle className="w-7 h-7 fill-current" />
      <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white font-grotesk text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl pointer-events-none">
        Chat WhatsApp Kami
      </span>
    </button>
  );
};
