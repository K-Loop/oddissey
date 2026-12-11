import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Arjun Mehta',
    role: '4K OLED TV & Soundbar Buyer (Demo)',
    initials: 'AM',
    quote:
      'Ordered our 55" OLED TV and Dolby soundbar directly via WhatsApp. Unbeatable pricing and same-day delivery.',
  },
  {
    id: 2,
    name: 'Sneha Reddy',
    role: 'MacBook Motherboard Repair (Demo)',
    initials: 'SR',
    quote:
      'Thought my laptop was dead after a spill. Oddissey Tech fixed the logic board in 36 hours with all data intact.',
  },
  {
    id: 3,
    name: 'Rahul Verma',
    role: 'Custom ATX Cabinet & Monitor (Demo)',
    initials: 'RV',
    quote:
      'Super clean cable management, genuine parts, and quick responses on WhatsApp whenever I needed advice.',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActive((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section id="testimonials" className="relative py-20 sm:py-24 bg-[#050505] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="inline-flex items-center gap-4 mb-2">
            <span className="w-8 h-px bg-white/25" />
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-white">
              What Our Customers Say
            </h2>
            <span className="w-8 h-px bg-white/25" />
          </div>
        </div>

        <div className="relative flex items-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="hidden md:flex shrink-0 w-10 h-10 rounded-full border border-white/20 items-center justify-center text-[#E5E4E2] hover:bg-white hover:text-[#050505] transition-colors cursor-pointer"
          >
            <HiChevronLeft className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 flex-1">
            {TESTIMONIALS.map((item, idx) => {
              const isHighlighted = idx === active;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0.7, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => setActive(idx)}
                  className={`rounded-2xl p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isHighlighted
                      ? 'bg-[#171717] border-white/40 shadow-[0_14px_34px_rgba(0,0,0,0.75)]'
                      : 'bg-[#111111] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div>
                    <FaQuoteLeft className="w-4 h-4 text-[#A7A9AC] mb-3" />
                    <p className="text-sm text-[#E5E4E2] leading-relaxed font-light italic">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 pt-4 border-t border-white/10">
                    <span className="w-9 h-9 rounded-full bg-[#050505] border border-white/20 flex items-center justify-center text-xs font-semibold text-white">
                      {item.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{item.name}</p>
                      <p className="text-[11px] text-[#A7A9AC]">{item.role}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="hidden md:flex shrink-0 w-10 h-10 rounded-full border border-white/20 items-center justify-center text-[#E5E4E2] hover:bg-white hover:text-[#050505] transition-colors cursor-pointer"
          >
            <HiChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-7 flex items-center justify-center gap-2">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Select testimonial ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === active ? 'w-6 bg-white' : 'w-2 bg-white/25'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
