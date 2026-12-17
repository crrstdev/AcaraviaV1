import React, { useState } from 'react';
import { Settings } from '../types';
import { MapPin, Phone, Mail, Instagram, Send, CheckCircle2, Sparkles } from 'lucide-react';

interface ContactSectionProps {
  settings: Settings;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ settings }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    service: 'Wedding Photography',
    date: '',
    location: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const openWhatsAppChat = () => {
    const text = encodeURIComponent(`Halo ACARAVIA, saya ${formData.name || 'Pelanggan'} ingin berkonsultasi mengenai layanan ${formData.service} untuk acara di ${formData.location || 'Malang'} pada tanggal ${formData.date || 'secepatnya'}. Pesan: ${formData.message}`);
    window.open(`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-[#080808] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#FF4545]/10 border border-[#FF4545]/30 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#FF4545]" />
            <span className="font-grotesk text-xs tracking-widest text-[#FF4545] uppercase font-bold">GET IN TOUCH</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl text-white tracking-wider uppercase mb-4">
            LET'S CREATE SOMETHING <span className="text-[#FF4545]">AMAZING</span>
          </h2>
          <p className="font-grotesk text-neutral-400 text-base">
            Ready to immortalize your unforgettable moments? Reach out to our studio in Malang or send us a message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left: Info & Google Maps */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800">
                <div className="w-12 h-12 rounded-xl bg-[#FF4545]/10 flex items-center justify-center mb-4 text-[#FF4545]">
                  <MapPin className="w-6 h-6" />
                </div>
                <h4 className="font-display text-lg text-white mb-2">Office Headquarters</h4>
                <p className="font-grotesk text-xs text-neutral-400 leading-relaxed">{settings.officeAddress}</p>
              </div>

              <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800">
                <div className="w-12 h-12 rounded-xl bg-[#FF4545]/10 flex items-center justify-center mb-4 text-[#FF4545]">
                  <Phone className="w-6 h-6" />
                </div>
                <h4 className="font-display text-lg text-white mb-2">WhatsApp & Phone</h4>
                <p className="font-grotesk text-xs text-neutral-400 leading-relaxed">{settings.whatsappNumber}</p>
                <button 
                  onClick={openWhatsAppChat}
                  className="mt-3 text-xs text-[#FF4545] font-grotesk font-bold uppercase hover:underline flex items-center gap-1"
                >
                  Chat Direct WhatsApp →
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800">
                <div className="w-12 h-12 rounded-xl bg-[#FF4545]/10 flex items-center justify-center mb-4 text-[#FF4545]">
                  <Mail className="w-6 h-6" />
                </div>
                <h4 className="font-display text-lg text-white mb-2">Email Studio</h4>
                <p className="font-grotesk text-xs text-neutral-400 leading-relaxed">{settings.email}</p>
              </div>

              <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800">
                <div className="w-12 h-12 rounded-xl bg-[#FF4545]/10 flex items-center justify-center mb-4 text-[#FF4545]">
                  <Instagram className="w-6 h-6" />
                </div>
                <h4 className="font-display text-lg text-white mb-2">Instagram Official</h4>
                <p className="font-grotesk text-xs text-neutral-400 leading-relaxed">{settings.instagram}</p>
              </div>
            </div>

            {/* Google Maps embed */}
            <div className="rounded-2xl overflow-hidden border border-neutral-800 h-64 shadow-xl">
              <iframe 
                title="ACARAVIA Office Location Malang"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.4423456!2d112.616!3d-7.942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwNTUnMzEuMiJTIDExMsKwMzYnNTcuNiJF!5e0!3m2!1sen!2sid!4v1234567890" 
                className="w-full h-full border-0 filter invert contrast-125"
                allowFullScreen={false} 
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="rounded-3xl bg-neutral-900 border border-neutral-800 p-8 shadow-2xl relative">
            {submitted ? (
              <div className="py-16 text-center space-y-6">
                <div className="w-20 h-20 rounded-full bg-[#FF4545]/20 text-[#FF4545] flex items-center justify-center mx-auto border border-[#FF4545]/40 animate-bounce">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-display text-3xl text-white">MESSAGE RECEIVED!</h3>
                <p className="font-grotesk text-sm text-neutral-300 max-w-md mx-auto">
                  Thank you for reaching out to ACARAVIA. Our team will review your inquiry and contact you via WhatsApp shortly.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={openWhatsAppChat}
                    className="px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-black font-grotesk font-bold text-xs tracking-widest uppercase transition-all shadow-lg flex items-center gap-2"
                  >
                    Continue via WhatsApp
                  </button>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', whatsapp: '', service: 'Wedding Photography', date: '', location: '', message: '' }); }}
                    className="px-6 py-3.5 rounded-xl bg-neutral-800 text-white font-grotesk font-bold text-xs tracking-widest uppercase hover:bg-neutral-700 transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-display text-2xl text-white mb-2">SEND AN INQUIRY</h3>
                
                <div>
                  <label className="block font-grotesk text-xs text-neutral-300 uppercase tracking-wider mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g. Andhika Pratama"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white font-grotesk text-sm focus:outline-none focus:border-[#FF4545]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-grotesk text-xs text-neutral-300 uppercase tracking-wider mb-2">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="andhika@gmail.com"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white font-grotesk text-sm focus:outline-none focus:border-[#FF4545]"
                    />
                  </div>
                  <div>
                    <label className="block font-grotesk text-xs text-neutral-300 uppercase tracking-wider mb-2">WhatsApp Number</label>
                    <input 
                      type="text" 
                      required
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                      placeholder="+6281234567890"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white font-grotesk text-sm focus:outline-none focus:border-[#FF4545]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-grotesk text-xs text-neutral-300 uppercase tracking-wider mb-2">Service Interested</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white font-grotesk text-sm focus:outline-none focus:border-[#FF4545]"
                    >
                      <option value="Wedding Photography">Wedding Photography</option>
                      <option value="Prewedding Photography">Prewedding Photography</option>
                      <option value="Event Photography">Event Photography</option>
                      <option value="Cinematic Videography">Cinematic Videography</option>
                      <option value="Drone Photography">Drone Photography</option>
                      <option value="Commercial Production">Commercial Production</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-grotesk text-xs text-neutral-300 uppercase tracking-wider mb-2">Event Date</label>
                    <input 
                      type="date" 
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white font-grotesk text-sm focus:outline-none focus:border-[#FF4545]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-grotesk text-xs text-neutral-300 uppercase tracking-wider mb-2">Event Location / Venue</label>
                  <input 
                    type="text" 
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    placeholder="e.g. Hotel Tugu Malang"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white font-grotesk text-sm focus:outline-none focus:border-[#FF4545]"
                  />
                </div>

                <div>
                  <label className="block font-grotesk text-xs text-neutral-300 uppercase tracking-wider mb-2">Message / Notes</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Tell us about your dream concept or event schedule..."
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white font-grotesk text-sm focus:outline-none focus:border-[#FF4545]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-[#FF4545] hover:bg-[#e03b3b] text-white font-grotesk font-bold text-xs tracking-widest uppercase transition-all shadow-xl shadow-[#FF4545]/30 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  {loading ? 'SENDING...' : 'SEND INQUIRY'}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
