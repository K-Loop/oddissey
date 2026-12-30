import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, MessageCircle, Sparkles, X } from 'lucide-react';

const SERVICE_OPTIONS = [
  'Signature Haircuts',
  'Beard Sculpting',
  'Royal Hot-Towel Shave',
  'Scalp & Hair Rituals',
  "Gentleman's Facials",
  'Groom & Event Styling',
  'Consultation',
];

export default function BookingModal({ isOpen, initialService = '', onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: initialService || SERVICE_OPTIONS[0],
    date: '',
    time: '11:00 AM',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      await fetch(`${apiBase}/api/salon/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
    } catch {
      // Fallback gracefully when backend is offline
    }
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  const whatsappUrl = `https://wa.me/15550192834?text=${encodeURIComponent(
    `Hello Oddissey Salon! I would like to book ${formData.service}${
      formData.date ? ` on ${formData.date}` : ''
    }${formData.time ? ` at ${formData.time}` : ''}. Name: ${formData.name || 'Guest'}`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-[#121212] border border-[#D4A017]/35 p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close booking dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-[#B8B2A6] hover:text-[#F5D477] hover:border-[#D4A017]/50 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#D4A017]/15 border border-[#D4A017]/40 flex items-center justify-center text-[#F5D477]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-3xl font-semibold text-white">
              Reservation Requested
            </h3>
            <p className="text-sm text-[#B8B2A6] max-w-sm mx-auto leading-relaxed">
              Thank you, <span className="text-[#F5D477] font-medium">{formData.name}</span>. Our concierge has received your request for{' '}
              <span className="text-white font-medium">{formData.service}</span> and will confirm shortly.
            </p>
            <div className="pt-3 flex flex-wrap justify-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D4A017]/45 text-[#F5D477] text-sm font-medium hover:bg-[#D4A017]/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D4A017] to-[#F5D477] text-[#080808] text-sm font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#D4A017] mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Private Concierge</span>
              </div>
              <h3 id="booking-modal-title" className="font-serif text-3xl font-semibold text-white">
                Book Your Appointment
              </h3>
              <p className="text-sm text-[#B8B2A6] mt-1">
                Select your desired ritual and preferred time.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="guest-name" className="block text-xs uppercase tracking-wider text-[#B8B2A6] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    required
                    placeholder="Arjun Kapoor"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/12 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#D4A017]"
                  />
                </div>
                <div>
                  <label htmlFor="guest-phone" className="block text-xs uppercase tracking-wider text-[#B8B2A6] mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="guest-phone"
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/12 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#D4A017]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="guest-service" className="block text-xs uppercase tracking-wider text-[#B8B2A6] mb-1.5">
                  Service
                </label>
                <select
                  id="guest-service"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/12 text-sm text-white focus:outline-none focus:border-[#D4A017]"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#121212]">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="guest-date" className="block text-xs uppercase tracking-wider text-[#B8B2A6] mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    id="guest-date"
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/12 text-sm text-white focus:outline-none focus:border-[#D4A017] [color-scheme:dark]"
                  />
                </div>
                <div>
                  <label htmlFor="guest-time" className="block text-xs uppercase tracking-wider text-[#B8B2A6] mb-1.5">
                    Preferred Time
                  </label>
                  <select
                    id="guest-time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/12 text-sm text-white focus:outline-none focus:border-[#D4A017]"
                  >
                    {['10:00 AM', '11:00 AM', '12:30 PM', '2:30 PM', '4:30 PM', '6:00 PM'].map((t) => (
                      <option key={t} value={t} className="bg-[#121212]">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D4A017] to-[#F5D477] text-[#080808] text-sm font-semibold tracking-wide shadow-[0_6px_22px_rgba(212,160,23,0.3)] hover:shadow-[0_8px_28px_rgba(245,212,119,0.45)] transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Confirm Appointment</span>
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#D4A017]/40 text-[#F5D477] text-sm font-medium hover:bg-[#D4A017]/10 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
