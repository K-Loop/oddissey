import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';
import { REPAIR_SERVICES } from '../data/techData';
import { buildWhatsAppUrl } from './Navbar';

export default function Projects({ onBookRepair }) {
  return (
    <section
      id="repair"
      className="relative py-20 sm:py-24 bg-white text-[#050505] border-t border-black/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.26em] text-[#525252] font-semibold">
              Laptop &amp; TV Fixing Services
            </span>
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#050505] mt-2">
              Certified Laptop &amp; TV Repair Lab
            </h2>
            <p className="mt-2 text-sm text-[#4A4A4A] font-light max-w-xl">
              Transparent diagnostics, genuine replacement parts, and a 90-day service warranty for all Laptops &amp; Smart TVs. Click any card to choose your brand and book.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl('Hello Oddissey Tech! I need a laptop or TV repair estimate.')}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start lg:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#050505] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#222222] transition-colors"
          >
            <FaWhatsapp className="w-4 h-4" />
            <span>WhatsApp Repair Desk</span>
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-5">
          {REPAIR_SERVICES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className="group w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.875rem)] rounded-2xl bg-[#F6F6F6] border border-black/12 hover:border-black p-6 sm:p-7 flex flex-col justify-between transition-colors duration-300"
              >
                <div>
                  <div className="relative h-36 rounded-xl overflow-hidden mb-5 bg-black/5">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2.5 left-2.5 text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-[#050505] text-white font-semibold">
                      {item.deviceType} Repair
                    </span>
                    <span className="absolute top-2.5 right-2.5 text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-white/90 border border-black/12 text-[#050505] font-medium">
                      {item.turnaround}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-[#050505] shrink-0" />
                    <h3 className="text-lg font-semibold text-[#050505]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-[#4A4A4A] leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onBookRepair(item.title)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-semibold text-[#050505] hover:opacity-70 transition-opacity cursor-pointer"
                  >
                    <span>Book Service</span>
                    <HiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(`Hello Oddissey Tech! I need help with ${item.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp about ${item.title}`}
                    className="w-8 h-8 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#050505] hover:bg-[#050505] hover:text-white transition-colors"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
