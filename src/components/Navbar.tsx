import React, { useState, useEffect } from 'react';
import { Camera, Menu, X, Calendar, Shield } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
  whatsappNumber: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenBooking,
  onOpenAdmin,
  whatsappNumber
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'adventure', label: 'MAPPING' },
    { id: 'services', label: 'SERVICES' },
    { id: 'packages', label: 'PACKAGES' },
    { id: 'contact', label: 'CONTACT' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#080808]/95 backdrop-blur-md border-b border-neutral-800 py-3 shadow-xl' : 'bg-gradient-to-b from-[#080808]/90 to-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo matching ACAR+AVIA block style */}
        <div 
          onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="cursor-pointer flex items-center gap-2 group"
        >
          <div className="bg-[#FF4545] text-black font-display font-extrabold px-3 py-1 rounded text-lg tracking-wider">
            ACAR<span className="text-white">+</span>AVIA
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                const el = document.getElementById(item.id);
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className={`font-grotesk text-xs tracking-widest font-bold transition-colors duration-200 uppercase py-1 relative group ${
                activeTab === item.id ? 'text-[#FF4545]' : 'text-neutral-300 hover:text-white'
              }`}
            >
              {item.label}
              <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#FF4545] transition-all duration-300 ${activeTab === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
            </button>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenAdmin}
            title="Admin Dashboard"
            className="p-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-all"
          >
            <Shield className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenBooking}
            className="px-5 py-2.5 rounded-full bg-[#FF4545] hover:bg-[#e03b3b] text-white font-grotesk font-extrabold text-xs tracking-widest uppercase transition-all shadow-lg shadow-[#FF4545]/20 flex items-center gap-2 transform hover:-translate-y-0.5"
          >
            <Calendar className="w-4 h-4" />
            BOOK A SESSION ✓
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={onOpenBooking}
            className="px-3 py-1.5 rounded-full bg-[#FF4545] text-white font-grotesk text-xs font-bold uppercase"
          >
            Book
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-neutral-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#080808]/98 border-b border-neutral-800 py-6 px-6 shadow-2xl backdrop-blur-xl flex flex-col gap-4 animate-fadeIn">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
                const el = document.getElementById(item.id);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`text-left font-grotesk text-sm font-bold tracking-widest py-2 border-b border-neutral-900 ${
                activeTab === item.id ? 'text-[#FF4545]' : 'text-neutral-300'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAdmin(); }}
              className="w-full py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 font-grotesk text-xs uppercase flex items-center justify-center gap-2"
            >
              <Shield className="w-4 h-4 text-[#FF4545]" />
              Admin Dashboard
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}
              className="w-full py-3 rounded-full bg-[#FF4545] text-white font-grotesk font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2 shadow-lg shadow-[#FF4545]/30"
            >
              <Calendar className="w-4 h-4" />
              Book A Session ✓
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
