import React from 'react';
import { motion } from 'framer-motion';
import { HiCheck } from 'react-icons/hi';
import AnimatedOddisseyLogo from './AnimatedOddisseyLogo';

const STORE_PERKS = [
  '100% Genuine Sealed-Box Electronics & TVs',
  'Direct WhatsApp Pricing & Custom PC Cabinet Builds',
  'Manufacturer Warranty & Same-Day Local Dispatch',
];

const REPAIR_PERKS = [
  'Free Initial Diagnostics & Transparent Repair Quote',
  '90-Day Warranty on All Replaced Parts & Labour',
  'No Fix, No Fee Policy for Motherboard Recoveries',
];

export default function About() {
  return (
    <section id="about" className="relative grid grid-cols-1 lg:grid-cols-2 border-t border-white/10">
      {/* Black Half: Retail Promise */}
      <motion.div
        initial={{ opacity: 0, x: -18 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
        className="bg-[#050505] text-white px-6 sm:px-10 lg:px-16 py-16 sm:py-20 flex flex-col justify-center"
      >
        <div className="max-w-lg mx-auto lg:ml-auto lg:mr-0 w-full">
          <div className="flex items-center gap-3 mb-4">
            <AnimatedOddisseyLogo variant="section" monochrome sizeClass="w-10 h-10" />
            <span className="text-xs uppercase tracking-[0.24em] text-[#A7A9AC]">
              Oddissey Store Standard
            </span>
          </div>
          <h3 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-white">
            Curated Hardware, Zero Guesswork
          </h3>
          <ul className="mt-6 space-y-3.5">
            {STORE_PERKS.map((perk) => (
              <li key={perk} className="flex items-start gap-3 text-sm text-[#B8B8B8]">
                <HiCheck className="w-4 h-4 text-white shrink-0 mt-0.5" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* White Half: Repair Lab Promise */}
      <motion.div
        initial={{ opacity: 0, x: 18 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
        className="bg-white text-[#050505] px-6 sm:px-10 lg:px-16 py-16 sm:py-20 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-black/10"
      >
        <div className="max-w-lg mx-auto lg:mr-auto lg:ml-0 w-full">
          <span className="inline-block text-xs uppercase tracking-[0.24em] text-[#525252] font-semibold mb-4">
            Oddissey Care Standard
          </span>
          <h3 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-[#050505]">
            Built to Fix, Not Replace
          </h3>
          <ul className="mt-6 space-y-3.5">
            {REPAIR_PERKS.map((perk) => (
              <li key={perk} className="flex items-start gap-3 text-sm text-[#333333]">
                <HiCheck className="w-4 h-4 text-[#050505] shrink-0 mt-0.5" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
