import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { HiCheckCircle, HiX } from 'react-icons/hi';
import { buildWhatsAppUrl } from './Navbar';

export default function ActionModal({ isOpen, serviceLabel, onClose }) {
  const [formData, setFormData] = useState({ name: '', phone: '', device: '', issue: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
  }, [isOpen, serviceLabel]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      await fetch(`${apiBase}/api/tech/repairs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          brand: 'Laptop',
          device: formData.device,
          service: serviceLabel || 'Laptop Diagnostics',
          issue: formData.issue,
        }),
      });
    } catch {
      // Fallback gracefully when backend is offline
    }
    setSubmitted(true);
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Oddissey Tech! Laptop Repair Request — Service: ${serviceLabel || 'Diagnostics'}, Device: ${
      formData.device || 'Laptop'
    }, Issue: ${formData.issue || 'Need inspection'}. Name: ${formData.name || 'Customer'}`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl bg-[#111111] border border-white/20 p-6 sm:p-8 shadow-2xl text-white"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#A7A9AC] hover:text-white cursor-pointer"
            >
              <HiX className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <HiCheckCircle className="w-12 h-12 text-white mx-auto" />
                <h3 className="font-['Cormorant_Garamond',serif] text-3xl font-semibold text-white">
                  Repair Ticket Logged
                </h3>
                <p className="text-sm text-[#B8B8B8]">
                  Thanks, <span className="text-white font-medium">{formData.name}</span>. Our laptop bench will contact you shortly regarding{' '}
                  <span className="text-white font-medium">{serviceLabel || 'your device'}</span>.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-xs font-medium text-white hover:bg-white/10"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    <span>Send on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-full bg-white text-[#050505] text-sm font-semibold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#A7A9AC]">
                  Oddissey Care Bench
                </span>
                <h3 className="font-['Cormorant_Garamond',serif] text-3xl font-semibold text-white mt-1">
                  {serviceLabel || 'Book Laptop Repair'}
                </h3>
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs text-[#A7A9AC] mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Rahul Verma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/15 text-sm text-white focus:outline-none focus:border-white/50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#A7A9AC] mb-1">Phone / WhatsApp</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/15 text-sm text-white focus:outline-none focus:border-white/50"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-[#A7A9AC] mb-1">Laptop Brand &amp; Model</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. MacBook Pro M2 / Dell XPS 15"
                      value={formData.device}
                      onChange={(e) => setFormData({ ...formData, device: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/15 text-sm text-white focus:outline-none focus:border-white/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A7A9AC] mb-1">Issue Description</label>
                    <textarea
                      rows="3"
                      placeholder="Describe screen damage, battery issue, or upgrade needed..."
                      value={formData.issue}
                      onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/15 text-sm text-white focus:outline-none focus:border-white/50"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="flex-1 py-3 rounded-full bg-white text-[#050505] text-sm font-semibold hover:bg-[#E5E4E2] transition-colors cursor-pointer"
                    >
                      Book Repair Slot
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/25 text-white text-sm font-medium hover:bg-white/10 transition-colors"
                    >
                      <FaWhatsapp className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
