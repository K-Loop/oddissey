import React from 'react';
import { motion } from 'framer-motion';
import { FaCoins, FaExchangeAlt, FaHandHoldingUsd, FaUnlockAlt } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';

const SERVICES = [
  {
    id: 'sell-old-gold',
    title: 'Sell Old Gold',
    description:
      'Unlock maximum market value for old, unused, or broken gold jewellery with transparent XRF testing and instant settlement.',
    icon: FaHandHoldingUsd,
    highlight: 'Instant Bank / Cash Payout',
  },
  {
    id: 'release-pledged-gold',
    title: 'Release Pledged Gold',
    description:
      'Settle bank or NBFC gold loans effortlessly. We accompany you, clear the dues, and buy your gold at live market rates.',
    icon: FaUnlockAlt,
    highlight: 'Zero-Hassle Loan Closure',
  },
  {
    id: 'gold-coins-bars',
    title: 'Gold Coins & Bars',
    description:
      'Sell 24K minted coins, medallions, and Swiss-grade bullion bars at benchmark bullion pricing with zero melting loss.',
    icon: FaCoins,
    highlight: '999.9 Bullion Valuation',
  },
  {
    id: 'gold-exchange',
    title: 'Gold Exchange',
    description:
      'Upgrade heirloom or outdated ornaments into certified 22K/24K bullion or modern designs with full purity credit.',
    icon: FaExchangeAlt,
    highlight: 'Full Purity Credit',
  },
];

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="relative py-20 sm:py-24 bg-[#0B0B0B] border-t border-[#C0C0C0]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-4 mb-3">
            <span className="w-10 h-px bg-[#D4AF37]/60" />
            <span className="text-xs uppercase tracking-[0.28em] text-[#D4AF37] font-medium">
              Our Services
            </span>
            <span className="w-10 h-px bg-[#D4AF37]/60" />
          </div>
          <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
            Comprehensive Gold Solutions,{' '}
            <span className="bg-gradient-to-r from-[#E5E4E2] to-[#E5C46B] bg-clip-text text-transparent italic font-medium">
              Under One Roof
            </span>
          </h2>
        </motion.div>

        {/* 4 Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between rounded-2xl bg-[#111111] border border-[#D4AF37]/22 hover:border-[#D4AF37]/70 p-6 sm:p-7 transition-colors duration-300 shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
              >
                <div>
                  <div className="relative w-13 h-13 rounded-xl bg-[#171717] border border-[#C0C0C0]/20 group-hover:border-[#D4AF37]/60 flex items-center justify-center text-[#D4AF37] group-hover:text-[#F2C75C] transition-all duration-300 mb-5">
                    <div className="pointer-events-none absolute -inset-1 rounded-xl border border-dashed border-[#D4AF37]/0 group-hover:border-[#D4AF37]/45 group-hover:rotate-45 transition-all duration-500" />
                    <Icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  </div>

                  <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-[#A7A9AC] mb-2">
                    {service.highlight}
                  </span>

                  <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-white group-hover:text-[#E5C46B] transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#B8B8B8] leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="mt-6 pt-4 border-t border-[#C0C0C0]/12 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#E5E4E2] group-hover:text-[#E5C46B] transition-colors cursor-pointer"
                >
                  <span>Explore Service</span>
                  <span className="w-7 h-7 rounded-full bg-[#171717] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#050505] transition-all">
                    <HiArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
