import React, { useState, useEffect } from 'react';
import { AppData } from './types';
import { Lang } from './i18n';
import { ReferenceHero } from './components/ReferenceHero';
import { MapSection } from './components/MapSection';
import { ArtMosaicSection } from './components/ArtMosaicSection';
import { VideoSection } from './components/VideoSection';
import { ServicesSection } from './components/ServicesSection';
import { PackagesSection } from './components/PackagesSection';
import { ContactSection } from './components/ContactSection';
import { BookingWizard } from './components/BookingWizard';
import { AdminDashboard } from './components/AdminDashboard';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { ReferenceFooter } from './components/ReferenceFooter';

export default function App() {
  const [data, setData] = useState<AppData | null>(null);
  const [activeTab, setActiveTab] = useState('home');
  const [lang, setLang] = useState<Lang>('id');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>();
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>();

  const fetchData = async () => {
    try {
      const res = await fetch('/api/data');
      const json = await res.json();
      setData(json);
    } catch (e) {
      console.error('Failed to fetch data:', e);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (!data) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center text-white font-grotesk">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 rounded-full border-2 border-[#FF4545] border-t-transparent animate-spin mx-auto" />
          <p className="text-sm tracking-widest uppercase">Loading ACAR+AVIA Studio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] text-neutral-100 font-grotesk selection:bg-[#FF4545] selection:text-white">
      {/* Top Header & Hero with Language Switcher */}
      <ReferenceHero
        onOpenBooking={() => { setSelectedService(undefined); setSelectedPackage(undefined); setBookingOpen(true); }}
        lang={lang}
        setLang={setLang}
      />

      {/* Main Sections */}
      <main>
        <MapSection
          onOpenBooking={() => { setSelectedService(undefined); setSelectedPackage(undefined); setBookingOpen(true); }}
        />

        <div id="arte">
          <ArtMosaicSection />
        </div>

        <VideoSection
          onOpenBooking={() => { setSelectedService(undefined); setSelectedPackage(undefined); setBookingOpen(true); }}
        />

        <div id="services">
          <ServicesSection
            services={data.services}
            onSelectService={(serviceId) => {
              const srv = data.services.find(s => s.id === serviceId);
              if (srv) setSelectedService(srv.name);
              setBookingOpen(true);
            }}
            onOpenBooking={() => { setSelectedService(undefined); setBookingOpen(true); }}
          />
        </div>

        <div id="packages">
          <PackagesSection
            packages={data.packages}
            onSelectPackage={(pkgName) => {
              setSelectedPackage(pkgName);
            }}
            onOpenBooking={() => setBookingOpen(true)}
          />
        </div>

        <div id="contact">
          <ContactSection settings={data.settings} />
        </div>
      </main>

      {/* Footer with Language Support */}
      <ReferenceFooter
        settings={data.settings}
        setActiveTab={setActiveTab}
        lang={lang}
      />

      {/* Floating Admin & WhatsApp Buttons */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => setAdminOpen(true)}
          title="Admin Dashboard"
          className="w-12 h-12 rounded-full bg-neutral-900 border border-neutral-700 text-white shadow-2xl flex items-center justify-center hover:bg-[#FF4545] transition-colors"
        >
          ⚙️
        </button>
      </div>

      <WhatsAppFloat whatsappNumber={data.settings.whatsappNumber} />

      {/* Booking Wizard Modal */}
      <BookingWizard
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        services={data.services}
        packages={data.packages}
        settings={data.settings}
        initialService={selectedService}
        initialPackage={selectedPackage}
      />

      {/* Admin Dashboard Modal */}
      <AdminDashboard
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        data={data}
        onRefreshData={fetchData}
      />
    </div>
  );
}
