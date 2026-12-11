import React from 'react';
import { motion } from 'framer-motion';

const BRAND_PILLARS = [
  {
    number: '01',
    word: 'Style.',
    title: 'Signature Identity',
    description:
      'Every cut and silhouette is tailored to bone structure, personal character, and effortless everyday presence.',
  },
  {
    number: '02',
    word: 'Craft.',
    title: 'Master Brotherhood',
    description:
      'A disciplined collective of barbers and grooming specialists united by precision blade work and unhurried detail.',
  },
  {
    number: '03',
    word: 'Legacy.',
    title: 'Timeless Standard',
    description:
      'Built to endure beyond passing trends — an atmosphere of quiet confidence, camaraderie, and classic elegance.',
  },
];

const COMPACT_RITUALS = [
  'Signature Cuts',
  'Beard Sculpting',
  'Hot-Towel Shave',
  'Dermal & Scalp Care',
];

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="relative py-20 sm:py-24 bg-[#080808]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="h-px w-full gold-hairline mb-16 sm:mb-20" />

        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-4 mb-3">
            <span className="w-10 h-px bg-[#D4A017]/60" />
            <span className="text-xs sm:text-sm uppercase tracking-[0.26em] text-[#D4A017] font-medium">
              Brand Manifesto
            </span>
            <span className="w-10 h-px bg-[#D4A017]/60" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
            Built on <span className="text-gold-gradient italic font-medium">Style. Craft. Legacy.</span>
          </h2>
        </div>

        {/* 3 Brand Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BRAND_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.word}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative rounded-2xl bg-[#121212] border border-[#D4A017]/22 hover:border-[#F5D477]/65 p-7 sm:p-8 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="font-serif text-3xl font-semibold text-gold-gradient italic">
                  {pillar.word}
                </span>
                <span className="text-xs font-mono tracking-widest text-[#D4A017]/70">
                  {pillar.number}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-medium text-white">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm text-[#B8B2A6] leading-relaxed font-light">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Subtle, Understated Rituals Strip (secondary to branding) */}
        <div className="mt-10 pt-8 border-t border-white/8 flex flex-wrap items-center justify-center gap-3">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#B8B2A6] mr-2">
            Signature Experiences:
          </span>
          {COMPACT_RITUALS.map((ritual) => (
            <button
              key={ritual}
              type="button"
              onClick={() => onSelectService(ritual)}
              className="px-4 py-1.5 rounded-full bg-[#121212] border border-[#D4A017]/25 text-xs text-[#E5E0D5] hover:border-[#F5D477] hover:text-[#F5D477] transition-colors cursor-pointer"
            >
              {ritual}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
