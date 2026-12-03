import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

const DEMO_TESTIMONIALS = [
  {
    id: 1,
    name: 'Priya S.',
    city: 'Mumbai (Demo)',
    initials: 'PS',
    rating: 5,
    quote:
      'Very professional and transparent process. They tested my heirloom bangles on the XRF machine right in front of me and transferred the full payout within ten minutes.',
  },
  {
    id: 2,
    name: 'Rohit M.',
    city: 'Delhi NCR (Demo)',
    initials: 'RM',
    rating: 5,
    quote:
      'The purity test and clear valuation really impressed me. Zero hidden deductions and instant IMPS settlement as promised.',
  },
  {
    id: 3,
    name: 'Anitha K.',
    city: 'Bengaluru (Demo)',
    initials: 'AK',
    rating: 5,
    quote:
      'Oddissey helped me release pledged gold from a bank smoothly. Their executive handled the closure and paid the balance difference on the spot.',
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + DEMO_TESTIMONIALS.length) % DEMO_TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % DEMO_TESTIMONIALS.length);

  const current = DEMO_TESTIMONIALS[index];

  return (
    <section id="reviews" className="relative py-20 sm:py-24 bg-[#050505]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="inline-flex items-center gap-4 mb-3">
            <span className="w-10 h-px bg-[#D4AF37]/60" />
            <span className="text-xs uppercase tracking-[0.28em] text-[#D4AF37] font-medium">
              Client Reviews (Demo)
            </span>
            <span className="w-10 h-px bg-[#D4AF37]/60" />
          </div>
          <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
            What Our Customers Say
          </h2>
        </div>

        {/* Framer Motion Carousel */}
        <div className="relative rounded-3xl bg-[#111111] border border-[#D4AF37]/25 p-7 sm:p-11 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8"
            >
              {/* Platinum & Gold Monogram */}
              <div className="shrink-0 w-18 h-18 rounded-full p-[2px] bg-gradient-to-br from-[#E5E4E2] via-[#D4AF37] to-[#6E5410]">
                <div className="w-full h-full rounded-full bg-[#111111] flex items-center justify-center">
                  <span className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#E5C46B]">
                    {current.initials}
                  </span>
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-1 mb-3">
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <FaStar key={idx} className="w-4 h-4 text-[#D4AF37]" />
                  ))}
                </div>

                <p className="text-base sm:text-lg lg:text-xl text-[#E5E4E2] leading-relaxed font-light italic">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="mt-5">
                  <p className="font-['Cormorant_Garamond',serif] text-xl font-semibold text-[#E5C46B]">
                    {current.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#A7A9AC] mt-0.5">
                    {current.city}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="mt-8 pt-6 border-t border-[#C0C0C0]/12 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {DEMO_TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`View review ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === index ? 'w-7 bg-[#D4AF37]' : 'w-2 bg-[#C0C0C0]/30 hover:bg-[#D4AF37]/60'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-9 h-9 rounded-full border border-[#C0C0C0]/30 flex items-center justify-center text-[#E5E4E2] hover:border-[#D4AF37] hover:text-[#E5C46B] transition-colors cursor-pointer"
              >
                <HiChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="w-9 h-9 rounded-full border border-[#C0C0C0]/30 flex items-center justify-center text-[#E5E4E2] hover:border-[#D4AF37] hover:text-[#E5C46B] transition-colors cursor-pointer"
              >
                <HiChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
