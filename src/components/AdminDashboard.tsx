import React, { useState } from 'react';
import { AppData, Booking, Message } from '../types';
import { X, Shield, Calendar, Users, Image as ImageIcon, Briefcase, Settings as SettingsIcon, Trash2, CheckCircle, Clock, AlertTriangle, Plus, Save, LogOut } from 'lucide-react';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  data: AppData;
  onRefreshData: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  data,
  onRefreshData
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'messages' | 'services' | 'packages' | 'gallery' | 'team' | 'settings'>('overview');

  const [settingsForm, setSettingsForm] = useState(data.settings);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'acaravia2026' || password === 'admin') {
      setIsAuthenticated(true);
    } else {
      alert('Password salah! Coba "acaravia2026"');
    }
  };

  const updateBookingStatus = async (id: string, status: string) => {
    try {
      await fetch(`/api/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      onRefreshData();
    } catch (e) {
      console.error(e);
    }
  };

  const deleteBooking = async (id: string) => {
    if (!confirm('Hapus pemesanan ini?')) return;
    try {
      await fetch(`/api/bookings/${id}`, { method: 'DELETE' });
      onRefreshData();
    } catch (e) {
      console.error(e);
    }
  };

  const deleteMessage = async (id: string) => {
    if (!confirm('Hapus pesan ini?')) return;
    try {
      await fetch(`/api/messages/${id}`, { method: 'DELETE' });
      onRefreshData();
    } catch (e) {
      console.error(e);
    }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settingsForm)
      });
      alert('Pengaturan berhasil disimpan!');
      onRefreshData();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 overflow-y-auto">
      <div className="bg-neutral-900 border border-neutral-800 rounded-3xl max-w-6xl w-full p-6 sm:p-8 relative shadow-2xl my-8 min-h-[80vh] flex flex-col">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-neutral-800 hover:bg-[#FF4545] text-white transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {!isAuthenticated ? (
          <div className="max-w-md mx-auto my-auto py-12 text-center space-y-6 w-full">
            <div className="w-16 h-16 rounded-2xl bg-[#FF4545]/20 text-[#FF4545] flex items-center justify-center mx-auto border border-[#FF4545]/40">
              <Shield className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-display text-3xl text-white">ADMIN DASHBOARD</h3>
              <p className="font-grotesk text-xs text-neutral-400 mt-1">ACARAVIA Underground Creative Portal</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <input 
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (coba: acaravia2026)"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3.5 text-white font-grotesk text-sm focus:outline-none focus:border-[#FF4545]"
              />
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#FF4545] hover:bg-[#e03b3b] text-white font-grotesk font-bold text-xs tracking-widest uppercase transition-all shadow-lg shadow-[#FF4545]/30"
              >
                LOGIN ADMIN
              </button>
            </form>
          </div>
        ) : (
          <div className="flex flex-col flex-grow">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-neutral-800 mb-6 gap-4">
              <div>
                <span className="font-grotesk text-xs text-[#FF4545] font-bold uppercase tracking-widest">SECURE ADMIN PORTAL</span>
                <h2 className="font-display text-3xl text-white">ACARAVIA CONTROL PANEL</h2>
              </div>
              <button
                onClick={() => setIsAuthenticated(false)}
                className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white font-grotesk text-xs font-bold uppercase tracking-wider flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 border-b border-neutral-800">
              {[
                { id: 'overview', label: 'Overview', icon: Shield },
                { id: 'bookings', label: `Bookings (${data.bookings.length})`, icon: Calendar },
                { id: 'messages', label: `Messages (${data.messages.length})`, icon: Clock },
                { id: 'services', label: 'Services', icon: Briefcase },
                { id: 'packages', label: 'Packages', icon: Briefcase },
                { id: 'gallery', label: 'Gallery', icon: ImageIcon },
                { id: 'team', label: 'Team', icon: Users },
                { id: 'settings', label: 'Settings', icon: SettingsIcon },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-4 py-2.5 rounded-xl font-grotesk text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-2 whitespace-nowrap ${
                      activeTab === tab.id 
                        ? 'bg-[#FF4545] text-white shadow-lg shadow-[#FF4545]/30' 
                        : 'bg-neutral-950 text-neutral-400 hover:text-white hover:bg-neutral-800'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex-grow overflow-y-auto">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800">
                      <span className="font-grotesk text-xs text-neutral-400 uppercase">Total Bookings</span>
                      <span className="block font-display text-4xl text-white mt-2">{data.bookings.length}</span>
                    </div>
                    <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800">
                      <span className="font-grotesk text-xs text-neutral-400 uppercase">Incoming Messages</span>
                      <span className="block font-display text-4xl text-[#FF4545] mt-2">{data.messages.length}</span>
                    </div>
                    <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800">
                      <span className="font-grotesk text-xs text-neutral-400 uppercase">Active Services</span>
                      <span className="block font-display text-4xl text-white mt-2">{data.services.length}</span>
                    </div>
                    <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800">
                      <span className="font-grotesk text-xs text-neutral-400 uppercase">Team Members</span>
                      <span className="block font-display text-4xl text-[#FF4545] mt-2">{data.team.length}</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'bookings' && (
                <div className="space-y-4">
                  <h3 className="font-display text-xl text-white mb-4">Manage Client Bookings</h3>
                  <div className="space-y-4">
                    {data.bookings.map((b) => (
                      <div key={b.id} className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1 font-grotesk text-xs">
                          <span className="font-bold text-[#FF4545]">{b.id}</span>
                          <h4 className="font-display text-lg text-white">{b.clientName} ({b.whatsapp})</h4>
                          <p className="text-neutral-300">{b.service} - {b.packageName}</p>
                          <p className="text-neutral-300">{b.date} ({b.time}) at {b.location}</p>
                          <p className="text-[#FF4545] font-bold">{b.totalPrice}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <select
                            value={b.status}
                            onChange={(e) => updateBookingStatus(b.id, e.target.value)}
                            className="bg-neutral-900 border border-neutral-700 rounded-xl px-3 py-2 text-white font-grotesk text-xs"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                          <button onClick={() => deleteBooking(b.id)} className="p-2 rounded-xl bg-neutral-900 hover:bg-red-500/20 text-neutral-400 hover:text-red-400">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'messages' && (
                <div className="space-y-4">
                  <h3 className="font-display text-xl text-white mb-4">Contact Inquiries</h3>
                  <div className="space-y-4">
                    {data.messages.map((m) => (
                      <div key={m.id} className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 flex justify-between">
                        <div>
                          <h4 className="font-display text-lg text-white">{m.name} ({m.whatsapp})</h4>
                          <p className="text-xs text-neutral-300">{m.service} - {m.location}</p>
                          <p className="text-xs text-neutral-400 mt-2">"{m.message}"</p>
                        </div>
                        <button onClick={() => deleteMessage(m.id)} className="p-2 text-red-400">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="max-w-xl mx-auto space-y-6">
                  <h3 className="font-display text-xl text-white mb-4">Studio Settings</h3>
                  <form onSubmit={saveSettings} className="space-y-4 font-grotesk text-xs">
                    <div>
                      <label className="block text-neutral-300 uppercase tracking-wider mb-2">WhatsApp Number</label>
                      <input 
                        type="text"
                        value={settingsForm.whatsappNumber}
                        onChange={(e) => setSettingsForm({...settingsForm, whatsappNumber: e.target.value})}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-300 uppercase tracking-wider mb-2">Office Address</label>
                      <input 
                        type="text"
                        value={settingsForm.officeAddress}
                        onChange={(e) => setSettingsForm({...settingsForm, officeAddress: e.target.value})}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white text-sm"
                      />
                    </div>
                    <button type="submit" className="w-full py-4 rounded-xl bg-[#FF4545] text-white font-grotesk font-bold text-xs uppercase tracking-widest">
                      SAVE SETTINGS
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
