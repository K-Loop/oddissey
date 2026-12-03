import React from 'react';
import { motion } from 'framer-motion';
import { FaBalanceScale, FaGem, FaIdCard, FaMoneyCheckAlt } from 'react-icons/fa';

const STEPS = [
  {
    number: '01',
    title: 'Bring Your Gold',
    subtitle: 'Along with a valid government ID',
    icon: FaIdCard,
  },
  {
    number: '02',
    title: 'Purity Testing',
    subtitle: 'Non-destructive German XRF technology',
    icon: FaGem,
  },
  {
    number: '03',
    title: 'Weight & Valuation',
    subtitle: 'Precision scale & live market pricing',
    icon: FaBalanceScale,
  },
  {
    number: '04',
    title: 'Accept Offer & Get Paid',
    subtitle: 'Instant IMPS / NEFT / RTGS or Cash',
    icon: FaMoneyCheckAlt,
  },
];

export default function Process() {
  return (
    <section className="relative py-20 sm:py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-4 mb-3">
            <span className="w-10 h-px bg-[#C0C0C0]/50" />
            <span className="text-xs uppercase tracking-[0.28em] text-[#E5E4E2] font-medium">
              How It Works
            </span>
            <span className="w-10 h-px bg-[#C0C0C0]/50" />
          </div>
          <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
            Our Simple{' '}
            <span className="text-[#D4AF37] italic font-medium">4-Step</span> Process
          </h2>
          <p className="mt-2.5 text-sm text-[#A7A9AC] tracking-wide">
            Fast. Transparent. Hassle-Free.
          </p>
        </motion.div>

        {/* Horizontal Timeline on Desktop / Vertical Timeline on Mobile */}
        <div className="relative">
          {/* Desktop Connecting Line */}
          <div
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-gradient-to-r from-[#C0C0C0]/20 via-[#D4AF37]/60 to-[#C0C0C0]/20"
            aria-hidden="true"
          />

          {/* Mobile Vertical Connecting Line */}
          <div
            className="lg:hidden absolute top-6 bottom-6 left-7 w-px bg-gradient-to-b from-[#D4AF37]/60 via-[#C0C0C0]/30 to-[#D4AF37]/60"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="relative flex lg:flex-col items-start lg:items-center text-left lg:text-center gap-5 lg:gap-4 pl-1 sm:pl-0"
                >
                  {/* Step Node */}
                  <div className="relative z-10 shrink-0 w-14 h-14 lg:w-22 lg:h-22 rounded-2xl bg-[#111111] border border-[#D4AF37]/40 flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
                    <Icon className="w-6 h-6 lg:w-7 lg:h-7 text-[#E5C46B]" />
                    <span className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-gradient-to-br from-[#E5C46B] to-[#D4AF37] text-[#050505] text-[11px] font-bold flex items-center justify-center">
                      {step.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-['Cormorant_Garamond',serif] text-xl sm:text-2xl font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#B8B8B8] font-light max-w-xs">
                      {step.subtitle}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
