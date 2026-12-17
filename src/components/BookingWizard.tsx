import React, { useState } from 'react';
import { Service, PackageItem, Settings } from '../types';
import { X, Check, ArrowRight, ArrowLeft, Calendar, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';

interface BookingWizardProps {
  isOpen: boolean;
  onClose: () => void;
  services: Service[];
  packages: PackageItem[];
  settings: Settings;
  initialService?: string;
  initialPackage?: string;
}

export const BookingWizard: React.FC<BookingWizardProps> = ({
  isOpen,
  onClose,
  services,
  packages,
  settings,
  initialService,
  initialPackage
}) => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(initialService || services[0]?.name || 'Wedding Photography');
  const [selectedPackage, setSelectedPackage] = useState(initialPackage || packages[1]?.name || 'PACKAGE PREMIUM');
  
  const [details, setDetails] = useState({
    clientName: '',
    whatsapp: '',
    email: '',
    date: '',
    time: '09:00',
    location: '',
    notes: ''
  });

  const [addOns, setAddOns] = useState({
    extraPhotographer: false,
    extraVideographer: false,
    droneService: false,
    sameDayEdit: false,
    albumCetak: false,
    additionalHours: false
  });

  const [conflictWarning, setConflictWarning] = useState<any>(null);
  const [bookingResult, setBookingResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  // Calculate pricing
  const getBasePriceNum = (pkgName: string) => {
    if (pkgName.includes('BASIC')) return 2500000;
    if (pkgName.includes('PREMIUM')) return 5500000;
    if (pkgName.includes('EXCLUSIVE')) return 9800000;
    return 3500000;
  };

  let total = getBasePriceNum(selectedPackage);
  if (addOns.extraPhotographer) total += 750000;
  if (addOns.extraVideographer) total += 850000;
  if (addOns.droneService) total += 600000;
  if (addOns.sameDayEdit) total += 1500000;
  if (addOns.albumCetak) total += 700000;
  if (addOns.additionalHours) total += 500000;

  const formattedTotal = `Rp ${total.toLocaleString('id-ID')}`;

  const handleCheckConflictAndSubmit = async (confirmSubmit = false) => {
    setLoading(true);
    setConflictWarning(null);

    const randomCode = Math.floor(10000 + Math.random() * 90000);
    const dateStr = details.date ? details.date.replace(/-/g, '') : '20261217';
    const bookingId = `ACV-${dateStr}-${randomCode}`;

    const bookingPayload = {
      id: bookingId,
      clientName: details.clientName,
      whatsapp: details.whatsapp,
      email: details.email,
      service: selectedService,
      packageName: selectedPackage,
      date: details.date,
      time: details.time,
      location: details.location,
      status: 'Pending',
      totalPrice: formattedTotal,
      notes: details.notes + (addOns.extraPhotographer ? ' | +Extra Photographer' : '') + (addOns.droneService ? ' | +Drone' : ''),
      createdAt: new Date().toISOString(),
      checkConflictOnly: !confirmSubmit
    };

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingPayload)
      });
      const data = await res.json();

      if (data.conflict && !confirmSubmit) {
        setConflictWarning(data.existingBooking);
        setLoading(false);
        return;
      }

      if (confirmSubmit || data.success) {
        setBookingResult(bookingPayload);
        setStep(6); // Confirmation step
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const openWhatsAppOrder = () => {
    const text = encodeURIComponent(`Halo ACARAVIA,\nSaya ingin mengonfirmasi pemesanan jasa fotografi:\n\nBooking ID: ${bookingResult?.id}\nNama: ${details.clientName}\nLayanan: ${selectedService}\nPaket: ${selectedPackage}\nTanggal: ${details.date} pukul ${details.time}\nLokasi: ${details.location}\nEstimasi Total: ${formattedTotal}\n\nMohon informasi ketersediaan jadwal dan tata cara pembayaran.`);
    window.open(`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-neutral-900 border border-neutral-800 rounded-3xl max-w-3xl w-full p-6 sm:p-8 relative shadow-2xl my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-neutral-800 hover:bg-[#FF4545] text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Wizard Header */}
        <div className="mb-8 pb-6 border-b border-neutral-800">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-[#FF4545]" />
            <span className="font-grotesk text-xs tracking-widest text-[#FF4545] uppercase font-bold">ACARAVIA BOOKING SYSTEM</span>
          </div>
          <h2 className="font-display text-3xl text-white">
            {step === 1 && 'STEP 1: SELECT SERVICE'}
            {step === 2 && 'STEP 2: SELECT PACKAGE'}
            {step === 3 && 'STEP 3: BOOKING DETAILS'}
            {step === 4 && 'STEP 4: ADDITIONAL SERVICES'}
            {step === 5 && 'STEP 5: ORDER SUMMARY'}
            {step === 6 && 'STEP 6: BOOKING CONFIRMED!'}
          </h2>
          
          {/* Progress bar */}
          <div className="grid grid-cols-5 gap-2 mt-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <div 
                key={s} 
                className={`h-1.5 rounded-full transition-all ${
                  step >= s ? 'bg-[#FF4545]' : 'bg-neutral-800'
                }`}
              />
            ))}
          </div>
        </div>

        {/* STEP 1: SERVICE */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map((srv) => (
                <div
                  key={srv.id}
                  onClick={() => setSelectedService(srv.name)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-4 ${
                    selectedService === srv.name 
                      ? 'bg-[#FF4545]/10 border-[#FF4545]' 
                      : 'bg-neutral-950 border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  <img src={srv.coverImage} alt={srv.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                  <div>
                    <h4 className="font-display text-lg text-white">{srv.name}</h4>
                    <span className="font-grotesk text-xs text-[#FF4545]">Start {srv.startingPrice}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setStep(2)}
                className="px-8 py-3.5 rounded-xl bg-[#FF4545] hover:bg-[#e03b3b] text-white font-grotesk font-bold text-xs tracking-widest uppercase transition-all flex items-center gap-2 shadow-lg shadow-[#FF4545]/30"
              >
                Next Step
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: PACKAGE */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg.name)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                    selectedPackage === pkg.name 
                      ? 'bg-[#FF4545]/10 border-[#FF4545]' 
                      : 'bg-neutral-950 border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  <div>
                    <h4 className="font-display text-xl text-white mb-1">{pkg.name}</h4>
                    <span className="font-display text-2xl text-[#FF4545] block mb-4">{pkg.price}</span>
                    <ul className="space-y-2 mb-4">
                      {pkg.items.slice(0, 3).map((it, idx) => (
                        <li key={idx} className="font-grotesk text-xs text-neutral-300 flex items-center gap-1.5">
                          <Check className="w-3 h-3 text-[#FF4545]" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-neutral-800 text-center font-grotesk text-xs text-neutral-400">
                    {selectedPackage === pkg.name ? '✓ Selected' : 'Click to select'}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-3.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-grotesk font-bold text-xs tracking-widest uppercase transition-all flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-8 py-3.5 rounded-xl bg-[#FF4545] hover:bg-[#e03b3b] text-white font-grotesk font-bold text-xs tracking-widest uppercase transition-all flex items-center gap-2 shadow-lg shadow-[#FF4545]/30"
              >
                Next Step
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: DETAILS */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-grotesk text-xs text-neutral-300 uppercase tracking-wider mb-2">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={details.clientName}
                  onChange={(e) => setDetails({...details, clientName: e.target.value})}
                  placeholder="e.g. Dimas & Maharani"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white font-grotesk text-sm focus:outline-none focus:border-[#FF4545]"
                />
              </div>
              <div>
                <label className="block font-grotesk text-xs text-neutral-300 uppercase tracking-wider mb-2">WhatsApp Number</label>
                <input 
                  type="text" 
                  required
                  value={details.whatsapp}
                  onChange={(e) => setDetails({...details, whatsapp: e.target.value})}
                  placeholder="+6281234567890"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white font-grotesk text-sm focus:outline-none focus:border-[#FF4545]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-grotesk text-xs text-neutral-300 uppercase tracking-wider mb-2">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={details.email}
                  onChange={(e) => setDetails({...details, email: e.target.value})}
                  placeholder="dimas@gmail.com"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white font-grotesk text-sm focus:outline-none focus:border-[#FF4545]"
                />
              </div>
              <div>
                <label className="block font-grotesk text-xs text-neutral-300 uppercase tracking-wider mb-2">Event Date</label>
                <input 
                  type="date" 
                  required
                  value={details.date}
                  onChange={(e) => setDetails({...details, date: e.target.value})}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white font-grotesk text-sm focus:outline-none focus:border-[#FF4545]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-grotesk text-xs text-neutral-300 uppercase tracking-wider mb-2">Event Time</label>
                <input 
                  type="time" 
                  value={details.time}
                  onChange={(e) => setDetails({...details, time: e.target.value})}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white font-grotesk text-sm focus:outline-none focus:border-[#FF4545]"
                />
              </div>
              <div>
                <label className="block font-grotesk text-xs text-neutral-300 uppercase tracking-wider mb-2">Event Location / Venue</label>
                <input 
                  type="text" 
                  required
                  value={details.location}
                  onChange={(e) => setDetails({...details, location: e.target.value})}
                  placeholder="e.g. Singhasari Resort Malang"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white font-grotesk text-sm focus:outline-none focus:border-[#FF4545]"
                />
              </div>
            </div>

            <div>
              <label className="block font-grotesk text-xs text-neutral-300 uppercase tracking-wider mb-2">Additional Notes</label>
              <textarea
                rows={3}
                value={details.notes}
                onChange={(e) => setDetails({...details, notes: e.target.value})}
                placeholder="Any special requests or concept details..."
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white font-grotesk text-sm focus:outline-none focus:border-[#FF4545]"
              />
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-3.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-grotesk font-bold text-xs tracking-widest uppercase transition-all flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <button
                onClick={() => {
                  if (!details.clientName || !details.whatsapp || !details.date || !details.location) {
                    alert('Mohon lengkapi Nama, WhatsApp, Tanggal, dan Lokasi acara.');
                    return;
                  }
                  setStep(4);
                }}
                className="px-8 py-3.5 rounded-xl bg-[#FF4545] hover:bg-[#e03b3b] text-white font-grotesk font-bold text-xs tracking-widest uppercase transition-all flex items-center gap-2 shadow-lg shadow-[#FF4545]/30"
              >
                Next Step
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: ADD-ONS */}
        {step === 4 && (
          <div className="space-y-6">
            <p className="font-grotesk text-sm text-neutral-300">Pilih layanan tambahan opsional untuk melengkapi produksi visual Anda:</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { key: 'extraPhotographer', label: 'Extra Photographer', price: '+Rp 750.000', desc: 'Tambah 1 fotografer tambahan' },
                { key: 'extraVideographer', label: 'Extra Videographer', price: '+Rp 850.000', desc: 'Tambah 1 videografer tambahan' },
                { key: 'droneService', label: 'Drone Documentation', price: '+Rp 600.000', desc: 'Dokumentasi udara 4K FPV' },
                { key: 'sameDayEdit', label: 'Same Day Edit (SDE)', price: '+Rp 1.500.000', desc: 'Video highlight tayang di hari H' },
                { key: 'albumCetak', label: 'Custom Leather Album', price: '+Rp 700.000', desc: 'Album eksklusif cetak premium' },
                { key: 'additionalHours', label: 'Additional Hours', price: '+Rp 500.000', desc: 'Perpanjangan durasi 2 jam' }
              ].map((addon) => {
                const isChecked = (addOns as any)[addon.key];
                return (
                  <div
                    key={addon.key}
                    onClick={() => setAddOns({...addOns, [addon.key]: !isChecked})}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      isChecked ? 'bg-[#FF4545]/10 border-[#FF4545]' : 'bg-neutral-950 border-neutral-800'
                    }`}
                  >
                    <div>
                      <h4 className="font-display text-base text-white">{addon.label}</h4>
                      <p className="font-grotesk text-xs text-neutral-400">{addon.desc}</p>
                      <span className="font-grotesk text-xs text-[#FF4545] font-bold block mt-1">{addon.price}</span>
                    </div>
                    <div className={`w-6 h-6 rounded-lg border flex items-center justify-center ${isChecked ? 'bg-[#FF4545] border-[#FF4545] text-white' : 'border-neutral-700'}`}>
                      {isChecked && <Check className="w-4 h-4" />}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(3)}
                className="px-6 py-3.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-grotesk font-bold text-xs tracking-widest uppercase transition-all flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <button
                onClick={() => setStep(5)}
                className="px-8 py-3.5 rounded-xl bg-[#FF4545] hover:bg-[#e03b3b] text-white font-grotesk font-bold text-xs tracking-widest uppercase transition-all flex items-center gap-2 shadow-lg shadow-[#FF4545]/30"
              >
                View Summary
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: SUMMARY & CONFLICT CHECK */}
        {step === 5 && (
          <div className="space-y-6">
            <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 space-y-4">
              <h3 className="font-display text-xl text-white border-b border-neutral-800 pb-3">ORDER SUMMARY REVIEW</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-grotesk text-sm">
                <div>
                  <span className="block text-xs text-neutral-400 uppercase">Client Name</span>
                  <span className="text-white font-semibold">{details.clientName}</span>
                </div>
                <div>
                  <span className="block text-xs text-neutral-400 uppercase">WhatsApp & Email</span>
                  <span className="text-white font-semibold">{details.whatsapp} • {details.email}</span>
                </div>
                <div>
                  <span className="block text-xs text-neutral-400 uppercase">Selected Service</span>
                  <span className="text-white font-semibold">{selectedService}</span>
                </div>
                <div>
                  <span className="block text-xs text-neutral-400 uppercase">Package</span>
                  <span className="text-[#FF4545] font-semibold">{selectedPackage}</span>
                </div>
                <div>
                  <span className="block text-xs text-neutral-400 uppercase">Date & Time</span>
                  <span className="text-white font-semibold">{details.date} ({details.time})</span>
                </div>
                <div>
                  <span className="block text-xs text-neutral-400 uppercase">Event Location</span>
                  <span className="text-white font-semibold">{details.location}</span>
                </div>
              </div>

              {/* Add-ons summary */}
              <div className="pt-3 border-t border-neutral-800">
                <span className="block text-xs text-neutral-400 uppercase mb-2">Selected Add-ons</span>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(addOns).filter(([_, val]) => val).map(([key]) => (
                    <span key={key} className="px-3 py-1 rounded bg-neutral-900 text-xs text-white font-grotesk">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </span>
                  ))}
                  {Object.values(addOns).every(v => !v) && <span className="text-xs text-neutral-500 italic">No add-ons selected</span>}
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                <span className="font-display text-xl text-white">TOTAL ESTIMATED:</span>
                <span className="font-display text-3xl text-[#FF4545]">{formattedTotal}</span>
              </div>
            </div>

            {conflictWarning && (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="font-grotesk text-xs text-neutral-300">
                  <span className="font-bold text-amber-400 block mb-1">Perhatian Jadwal:</span>
                  Terdapat jadwal pemesanan lain pada tanggal {conflictWarning.date} ({conflictWarning.service}). Apakah Anda ingin tetap melanjutkan pemesanan?
                </div>
              </div>
            )}

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(4)}
                className="px-6 py-3.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-grotesk font-bold text-xs tracking-widest uppercase transition-all flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              
              <button
                onClick={() => handleCheckConflictAndSubmit(true)}
                disabled={loading}
                className="px-8 py-3.5 rounded-xl bg-[#FF4545] hover:bg-[#e03b3b] text-white font-grotesk font-bold text-xs tracking-widest uppercase transition-all flex items-center gap-2 shadow-lg shadow-[#FF4545]/30"
              >
                <ShieldCheck className="w-4 h-4" />
                {loading ? 'PROCESSING...' : 'SUBMIT & CONFIRM BOOKING'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 6: CONFIRMATION SUCCESS */}
        {step === 6 && bookingResult && (
          <div className="text-center py-8 space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40 animate-bounce">
              <Check className="w-10 h-10" />
            </div>
            
            <h3 className="font-display text-3xl text-white">BOOKING SUCCESSFUL!</h3>
            <p className="font-grotesk text-sm text-neutral-300 max-w-md mx-auto">
              Nomor Booking Resmi Anda: <span className="font-bold text-[#FF4545]">{bookingResult.id}</span>
            </p>

            <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 max-w-md mx-auto text-left font-grotesk text-xs space-y-2 text-neutral-300">
              <div className="flex justify-between">
                <span className="text-neutral-400">Nama:</span>
                <span className="font-bold text-white">{bookingResult.clientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Layanan:</span>
                <span className="font-bold text-white">{bookingResult.service} ({bookingResult.packageName})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Jadwal:</span>
                <span className="font-bold text-white">{bookingResult.date} • {bookingResult.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Lokasi:</span>
                <span className="font-bold text-white">{bookingResult.location}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-neutral-800">
                <span className="text-neutral-400">Total Harga:</span>
                <span className="font-bold text-[#FF4545] text-sm">{bookingResult.totalPrice}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={openWhatsAppOrder}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-black font-grotesk font-bold text-xs tracking-widest uppercase transition-all shadow-lg flex items-center justify-center gap-2"
              >
                Order via WhatsApp Now
              </button>
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-neutral-800 text-white font-grotesk font-bold text-xs tracking-widest uppercase hover:bg-neutral-700 transition-all"
              >
                Close & Return to Website
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
