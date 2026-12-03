import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiCheckCircle, HiPlay, HiX } from 'react-icons/hi';

export default function ActionModal({ mode, contextLabel, onClose }) {
  const [formData, setFormData] = useState({ name: '', email: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
  }, [mode, contextLabel]);

  useEffect(() => {
    if (!mode) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {mode && (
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
            className="relative w-full max-w-lg rounded-2xl bg-[#111111] border border-white/20 p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#A7A9AC] hover:text-white cursor-pointer"
            >
              <HiX className="w-4 h-4" />
            </button>

            {mode === 'demo' ? (
              <div className="space-y-4">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#A7A9AC]">
                  Platform Walkthrough
                </span>
                <h3 className="font-['Cormorant_Garamond',serif] text-3xl font-semibold text-white">
                  Oddissey Architecture Demo
                </h3>
                <div className="aspect-video rounded-xl bg-[#050505] border border-white/15 flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-white text-[#050505] flex items-center justify-center mb-3">
                    <HiPlay className="w-6 h-6 ml-0.5" />
                  </div>
                  <p className="text-sm text-[#E5E4E2] font-medium">
                    99.9% Uptime Cloud &amp; AI Pipeline Overview
                  </p>
                  <p className="text-xs text-[#A7A9AC] mt-1">
                    Interactive preview ready for live product integration.
                  </p>
                </div>
              </div>
            ) : submitted ? (
              <div className="py-6 text-center space-y-3">
                <HiCheckCircle className="w-12 h-12 text-white mx-auto" />
                <h3 className="font-['Cormorant_Garamond',serif] text-3xl font-semibold text-white">
                  Request Confirmed
                </h3>
                <p className="text-sm text-[#B8B8B8]">
                  Thanks, <span className="text-white font-medium">{formData.name}</span>. Our team will reach out regarding{' '}
                  <span className="text-white font-medium">{contextLabel}</span>.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 px-6 py-2.5 rounded-full bg-white text-[#050505] text-sm font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#A7A9AC]">
                  Start a Project
                </span>
                <h3 className="font-['Cormorant_Garamond',serif] text-3xl font-semibold text-white mt-1">
                  {contextLabel ? `Get Started — ${contextLabel}` : 'Get Started with Oddissey'}
                </h3>
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs text-[#A7A9AC] mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Arjun Mehta"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/15 text-sm text-white focus:outline-none focus:border-white/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A7A9AC] mb-1">Work Email</label>
                    <input
                      type="email"
                      required
                      placeholder="arjun@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/15 text-sm text-white focus:outline-none focus:border-white/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#A7A9AC] mb-1">Project Brief</label>
                    <textarea
                      rows="3"
                      placeholder="Tell us about your timeline and goals..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/15 text-sm text-white focus:outline-none focus:border-white/50"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-white text-[#050505] text-sm font-semibold hover:bg-[#E5E4E2] transition-colors cursor-pointer"
                  >
                    Submit Request
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
