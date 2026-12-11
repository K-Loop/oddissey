import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiMinus, HiPlus } from 'react-icons/hi';

const FAQS = [
  {
    q: 'How do I order TVs, cabinets, or speakers?',
    a: 'Click "Enquire" on any product card to open a pre-filled WhatsApp chat with our store desk for live stock confirmation, GST billing, and same-day dispatch.',
  },
  {
    q: 'How long does laptop screen or battery replacement take?',
    a: 'Most display panels, batteries, SSD/RAM upgrades, and thermal services are completed the same day within 1 to 3 hours.',
  },
  {
    q: 'Is there a diagnostic fee for laptop repair?',
    a: 'Initial inspection and fault estimation are completely free. We proceed with repair only after you approve the transparent quote.',
  },
  {
    q: 'Do you offer warranty on electronics and repairs?',
    a: 'All retail electronics carry official brand warranties, and every laptop repair includes a 90-day Oddissey Lab warranty on replaced parts and workmanship.',
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="relative py-20 sm:py-24 bg-white text-[#050505] border-t border-black/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-[#050505]">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-[#4A4A4A] font-light">
              Quick answers about our retail store and laptop repair bench.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl bg-[#F6F6F6] border border-black/12 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-black/[0.02] transition-colors"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#050505]">
                      {item.q}
                    </span>
                    <span className="text-[#050505] shrink-0">
                      {isOpen ? <HiMinus className="w-4 h-4" /> : <HiPlus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm text-[#4A4A4A] leading-relaxed font-light border-t border-black/10 pt-3">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
