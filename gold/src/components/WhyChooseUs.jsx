import React from 'react';
import { motion } from 'framer-motion';
import {
  FaBolt,
  FaLock,
  FaMicroscope,
  FaShieldAlt,
  FaUserTie,
} from 'react-icons/fa';
import AnimatedOddisseyLogo from './AnimatedOddisseyLogo';

const TRUST_PILLARS = [
  {
    title: 'Transparent Evaluation',
    description: 'Every gram and karat is measured live in front of you on calibrated displays.',
    icon: FaShieldAlt,
  },
  {
    title: 'Advanced Purity Testing',
    description: 'Certified German XRF spectrometers determine exact purity without melting or damage.',
    icon: FaMicroscope,
  },
  {
    title: 'Secure Branch Visit',
    description: 'Private valuation suites with 24/7 CCTV monitoring and discreet concierge service.',
    icon: FaLock,
  },
  {
    title: 'Fast Payment',
    description: 'Receive immediate settlement via IMPS, NEFT, RTGS, or cash within minutes.',
    icon: FaBolt,
  },
  {
    title: 'Professional Assistance',
    description: 'Dedicated bullion specialists guide you through documentation and pledged gold release.',
    icon: FaUserTie,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="relative py-20 sm:py-24 bg-[#0B0B0B] border-y border-[#C0C0C0]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Platinum & Gold Trust Strip Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <AnimatedOddisseyLogo variant="section" sizeClass="w-10 h-10" />
              <span className="text-xs uppercase tracking-[0.28em] text-[#D4AF37] font-medium">
                Why Choose Oddissey
              </span>
              <span className="w-10 h-px bg-[#D4AF37]/60" />
            </div>
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
              Built on{' '}
              <span className="bg-gradient-to-r from-[#E5E4E2] via-[#E5C46B] to-[#D4AF37] bg-clip-text text-transparent italic font-medium">
                Precision &amp; Trust
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#B8B8B8] max-w-md font-light leading-relaxed">
            An international precious-metals exchange standard combining laboratory-grade testing with private-client discretion.
          </p>
        </motion.div>

        {/* 5-Column / Responsive Trust Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
          {TRUST_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group rounded-2xl bg-[#111111] border border-[#C0C0C0]/18 hover:border-[#D4AF37]/55 p-6 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-[#171717] border border-[#D4AF37]/30 flex items-center justify-center text-[#E5C46B] group-hover:bg-[#D4AF37] group-hover:text-[#050505] transition-all duration-300 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-['Cormorant_Garamond',serif] text-xl font-semibold text-[#E5E4E2] group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#B8B8B8] leading-relaxed font-light">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
