import React from 'react';
import { motion } from 'framer-motion';
import {
  FaBatteryFull,
  FaFan,
  FaHdd,
  FaLaptop,
  FaMicrochip,
  FaTint,
  FaWhatsapp,
} from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';
import { buildWhatsAppUrl } from './Navbar';

const REPAIR_SERVICES = [
  {
    id: 'screen',
    title: 'Screen & Display Replacement',
    turnaround: 'Same Day • 2–3 Hrs',
    description: 'Original FHD, 2K & OLED laptop panel replacements with zero dead-pixel warranty.',
    icon: FaLaptop,
  },
  {
    id: 'motherboard',
    title: 'Motherboard & Chip-Level Fix',
    turnaround: '24–48 Hrs',
    description: 'BGA rework, power-IC, no-display, and short-circuit diagnostics under microscope.',
    icon: FaMicrochip,
  },
  {
    id: 'battery',
    title: 'Battery & DC Jack Repair',
    turnaround: 'Same Day • 1–2 Hrs',
    description: 'OEM-grade laptop batteries, USB-C PD charging ports, and hinge restoration.',
    icon: FaBatteryFull,
  },
  {
    id: 'thermal',
    title: 'Thermal Repaste & Fan Service',
    turnaround: 'Same Day • 90 Min',
    description: 'Ultrasonic fan cleaning and high-conductivity thermal paste for silent cooling.',
    icon: FaFan,
  },
  {
    id: 'upgrade',
    title: 'NVMe SSD & RAM Upgrades',
    turnaround: 'Same Day • 60 Min',
    description: 'Clone your OS seamlessly onto ultra-fast Gen4 NVMe SSDs and DDR5 memory.',
    icon: FaHdd,
  },
  {
    id: 'liquid',
    title: 'Liquid Spill & Data Recovery',
    turnaround: 'Priority Bench',
    description: 'Ultrasonic PCB corrosion cleaning and secure sector-level data extraction.',
    icon: FaTint,
  },
];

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
              White Side &bull; Laptop Fixing Services
            </span>
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#050505] mt-2">
              Certified Laptop Repair Lab
            </h2>
            <p className="mt-2 text-sm text-[#4A4A4A] font-light max-w-xl">
              Transparent diagnostics, genuine replacement parts, and a 90-day service warranty across MacBook, Dell, HP, Lenovo, Asus &amp; MSI.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl('Hello Oddissey Tech! I need a laptop repair estimate.')}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start lg:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#050505] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#222222] transition-colors"
          >
            <FaWhatsapp className="w-4 h-4" />
            <span>WhatsApp Repair Desk</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
                className="group rounded-2xl bg-[#F6F6F6] border border-black/12 hover:border-black p-6 sm:p-7 flex flex-col justify-between transition-colors duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="relative w-12 h-12 rounded-xl bg-white border border-black/15 group-hover:bg-[#050505] group-hover:text-white flex items-center justify-center text-[#050505] transition-colors duration-300">
                      <div className="pointer-events-none absolute -inset-1 rounded-xl border border-dashed border-black/0 group-hover:border-black/35 group-hover:rotate-45 transition-all duration-500" />
                      <Icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-white border border-black/12 text-[#333333] font-medium">
                      {item.turnaround}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#050505]">
                    {item.title}
                  </h3>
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
