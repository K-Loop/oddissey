import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineInformationCircle, HiTrendingUp } from 'react-icons/hi';

const DEMO_RATES = [
  {
    karat: '24K Gold',
    purity: '999.9 Pure Bullion',
    rate: '₹ 7,420',
    unit: '/ gm',
    badge: 'Benchmark',
  },
  {
    karat: '22K Gold',
    purity: '916 Hallmarked Jewellery',
    rate: '₹ 6,800',
    unit: '/ gm',
    badge: 'Most Popular',
  },
  {
    karat: '18K Gold',
    purity: '750 Fine Jewellery',
    rate: '₹ 5,565',
    unit: '/ gm',
    badge: 'Standard',
  },
];

export default function GoldRates() {
  return (
    <section id="rates" className="relative py-20 sm:py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl bg-[#111111] border border-[#D4AF37]/25 p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#C0C0C0]/15">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#D4AF37] mb-2">
                <HiTrendingUp className="w-4 h-4" />
                <span>Gold Rates Today (Demo Values)</span>
              </div>
              <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-white">
                Indicative Bullion &amp; Jewellery Rates
              </h2>
            </div>

            <div className="text-left md:text-right">
              <span className="inline-block px-3 py-1 rounded-full bg-[#171717] border border-[#C0C0C0]/25 text-xs text-[#E5E4E2]">
                Last Updated: Today, 10:30 AM IST (Sample)
              </span>
            </div>
          </div>

          {/* 3 Rate Cards: 24K, 22K, 18K */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
            {DEMO_RATES.map((item, idx) => (
              <motion.div
                key={item.karat}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="relative rounded-2xl bg-[#171717] border border-[#C0C0C0]/20 hover:border-[#D4AF37]/60 p-6 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#E5C46B]">
                    {item.karat}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-[#0B0B0B] border border-[#D4AF37]/30 text-[#E5E4E2]">
                    {item.badge}
                  </span>
                </div>

                <p className="text-xs text-[#A7A9AC] mb-3">{item.purity}</p>

                <div className="flex items-baseline gap-1.5">
                  <span className="font-['Cormorant_Garamond',serif] text-4xl font-bold text-white">
                    {item.rate}
                  </span>
                  <span className="text-sm text-[#A7A9AC]">{item.unit}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Disclaimer */}
          <div className="mt-7 flex items-start gap-2.5 text-xs text-[#A7A9AC] bg-[#0B0B0B] border border-[#C0C0C0]/12 rounded-xl p-4">
            <HiOutlineInformationCircle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[#E5E4E2] font-medium">Rate Disclaimer:</strong>{' '}
              Displayed figures are sample indicative demo rates for reference only. Final payout is calculated against live bullion market benchmarks at the exact time of XRF purity verification.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
