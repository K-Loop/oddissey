import React from 'react';
import { motion } from 'framer-motion';
import {
  FaBolt,
  FaGem,
  FaHandshake,
  FaHeadset,
  FaShieldAlt,
} from 'react-icons/fa';

const REASONS = [
  { title: 'Lightning Fast Performance', icon: FaBolt },
  { title: 'Enterprise-Grade Security', icon: FaShieldAlt },
  { title: '24/7 Expert Support', icon: FaHeadset },
  { title: 'Flexible & Scalable Solutions', icon: FaHandshake },
  { title: 'Innovation Driven', icon: FaGem },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-20 sm:py-24 bg-[#0B0B0B] border-y border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-white">
            Why Choose Us
          </h2>
          <div className="mt-2 inline-flex items-center gap-3 text-xs text-[#A7A9AC]">
            <span className="w-8 h-px bg-white/25" />
            <span>More than just technology &mdash; a partner in your growth</span>
            <span className="w-8 h-px bg-white/25" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="group flex flex-col items-center text-center rounded-2xl bg-[#111111] border border-white/12 hover:border-white/40 p-6 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-[#171717] border border-white/15 flex items-center justify-center text-[#E5E4E2] group-hover:bg-white group-hover:text-[#050505] transition-all duration-300 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-medium text-[#E5E4E2] group-hover:text-white leading-snug">
                  {item.title}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
