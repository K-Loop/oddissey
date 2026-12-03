import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiMinus, HiPlus } from 'react-icons/hi';

const FAQS = [
  {
    q: 'Do you buy broken gold jewellery?',
    a: 'Yes. We purchase broken, damaged, tangled, single-piece, or outdated gold jewellery of any karat (14K, 18K, 22K, or 24K) based strictly on its actual gold purity and net weight.',
  },
  {
    q: 'How is gold purity tested?',
    a: 'We use certified German XRF (X-Ray Fluorescence) spectrometer machines that measure exact gold percentage non-destructively in seconds—without melting, cutting, or damaging your ornaments.',
  },
  {
    q: 'How is the gold price calculated?',
    a: 'Your payout is calculated by multiplying the net gold weight (after excluding stones/enamel) by the verified XRF purity percentage and the live benchmark market gold rate at the time of transaction.',
  },
  {
    q: 'What documents are required?',
    a: 'For compliance and security, please bring one valid government-issued photo ID (such as Aadhaar, Passport, or Driving Licence) and PAN card for transactions above applicable statutory limits.',
  },
  {
    q: 'How does pledged gold release work?',
    a: 'Our specialist accompanies you to your bank or gold-loan branch, settles the outstanding loan principal and interest on your behalf, retrieves your ornaments, tests them transparently, and pays you the remaining market value immediately.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative py-20 sm:py-24 bg-[#0B0B0B] border-t border-[#C0C0C0]/10">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.28em] text-[#D4AF37] font-medium">
            Clarity &amp; Compliance
          </span>
          <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-2">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? 'bg-[#111111] border-[#D4AF37]/45'
                    : 'bg-[#111111]/70 border-[#C0C0C0]/15 hover:border-[#C0C0C0]/35'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-['Cormorant_Garamond',serif] text-lg sm:text-xl font-medium text-white">
                    {item.q}
                  </span>
                  <span className="shrink-0 w-8 h-8 rounded-full bg-[#171717] border border-[#D4AF37]/30 flex items-center justify-center text-[#E5C46B]">
                    {isOpen ? <HiMinus className="w-4 h-4" /> : <HiPlus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm text-[#B8B8B8] leading-relaxed font-light border-t border-white/5 pt-3.5">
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
    </section>
  );
}
