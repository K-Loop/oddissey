import React from 'react';
import { motion } from 'framer-motion';
import {
  FaCloud,
  FaCode,
  FaMicrochip,
  FaMobileAlt,
  FaPenNib,
} from 'react-icons/fa';

const SERVICES = [
  {
    title: 'Web Development',
    description: 'Modern & scalable web applications built for speed.',
    icon: FaCode,
  },
  {
    title: 'Mobile Apps',
    description: 'Native-feel iOS & Android apps engineered with precision.',
    icon: FaMobileAlt,
  },
  {
    title: 'Cloud Solutions',
    description: 'Secure, resilient & auto-scaling cloud infrastructure.',
    icon: FaCloud,
  },
  {
    title: 'AI & Data Science',
    description: 'Turn raw enterprise data into predictive intelligence.',
    icon: FaMicrochip,
  },
  {
    title: 'UI/UX Design',
    description: 'Minimalist digital experiences that convert and inspire.',
    icon: FaPenNib,
  },
];

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="relative py-20 sm:py-24 bg-[#0B0B0B] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-4 mb-2.5">
            <span className="w-10 h-px bg-white/25" />
            <span className="text-xs uppercase tracking-[0.26em] text-[#E5E4E2] font-medium">
              Our Services
            </span>
            <span className="w-10 h-px bg-white/25" />
          </div>
          <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-white">
            End-to-End Tech Solutions for Your Business
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.button
                key={service.title}
                type="button"
                onClick={() => onSelectService(service.title)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                whileHover={{ y: -5 }}
                className="group text-center flex flex-col items-center rounded-2xl bg-[#111111] border border-white/12 hover:border-white/45 p-6 sm:p-7 transition-all duration-300 shadow-[0_12px_30px_rgba(0,0,0,0.55)] cursor-pointer"
              >
                <div className="relative w-12 h-12 rounded-xl bg-[#171717] border border-white/15 group-hover:border-white/50 flex items-center justify-center text-[#E5E4E2] group-hover:text-white transition-colors mb-5">
                  <div className="pointer-events-none absolute -inset-1 rounded-xl border border-dashed border-white/0 group-hover:border-white/40 group-hover:rotate-45 transition-all duration-500" />
                  <Icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-base font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs text-[#A7A9AC] leading-relaxed font-light">
                  {service.description}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
