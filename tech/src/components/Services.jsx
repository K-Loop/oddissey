import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaDesktop,
  FaHeadphones,
  FaPlug,
  FaServer,
  FaTv,
  FaVolumeUp,
  FaWhatsapp,
} from 'react-icons/fa';
import { TECH_IMAGES } from '../data/techData';
import { buildWhatsAppUrl } from './Navbar';

const CATEGORIES = ['All', 'Smart TVs', 'PC Cabinets', 'Speakers', 'Electronic Items'];

const PRODUCTS = [
  {
    id: 'oled-55',
    category: 'Smart TVs',
    name: '55" 4K OLED Cinema Smart TV',
    spec: '120Hz Dolby Vision • Ultra-Slim Bezel • HDMI 2.1',
    price: '₹ 74,990',
    image: TECH_IMAGES.tvOledImg,
    icon: FaTv,
  },
  {
    id: 'qled-43',
    category: 'Smart TVs',
    name: '43" 4K QLED Pro Google TV',
    spec: 'HDR10+ • 40W Dolby Atmos • Voice Remote',
    price: '₹ 32,490',
    image: TECH_IMAGES.tvOledImg,
    icon: FaTv,
  },
  {
    id: 'cab-obsidian',
    category: 'PC Cabinets',
    name: 'Obsidian ATX Tempered Glass Cabinet',
    spec: 'Dual-Chamber • 4x ARGB PWM Fans • USB-C Front I/O',
    price: '₹ 6,490',
    image: TECH_IMAGES.pcCaseImg,
    icon: FaServer,
  },
  {
    id: 'cab-mesh',
    category: 'PC Cabinets',
    name: 'Monolith High-Airflow Mesh Tower',
    spec: '360mm AIO Support • Magnetic Dust Filters • Steel Frame',
    price: '₹ 4,850',
    image: TECH_IMAGES.pcCaseImg,
    icon: FaServer,
  },
  {
    id: 'spk-studio',
    category: 'Speakers',
    name: 'Studio Reference 2.0 Monitor Speakers',
    spec: '120W RMS • Bluetooth 5.3 • Optical & TRS Inputs',
    price: '₹ 14,990',
    image: TECH_IMAGES.speakerImg,
    icon: FaVolumeUp,
  },
  {
    id: 'spk-soundbar',
    category: 'Speakers',
    name: '5.1 Wireless Dolby Soundbar & Sub',
    spec: '420W Output • Wireless Subwoofer • eARC',
    price: '₹ 19,490',
    image: TECH_IMAGES.speakerImg,
    icon: FaVolumeUp,
  },
  {
    id: 'elec-monitor',
    category: 'Electronic Items',
    name: '27" QHD 165Hz IPS Creator Monitor',
    spec: '99% sRGB • Height-Adjustable Stand • 1ms',
    price: '₹ 18,990',
    image: TECH_IMAGES.pcSetupImg,
    icon: FaDesktop,
  },
  {
    id: 'elec-ups-hub',
    category: 'Electronic Items',
    name: '100W GaN Dock & Surge Power Strip',
    spec: '4K60 HDMI • Gigabit Ethernet • Surge Protected',
    price: '₹ 3,490',
    image: TECH_IMAGES.pcSetupImg,
    icon: FaPlug,
  },
];

export default function Services() {
  const [activeCat, setActiveCat] = useState('All');

  const filtered =
    activeCat === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCat);

  return (
    <section
      id="electronics"
      className="relative py-20 sm:py-24 bg-[#050505] text-white border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-3 mb-2">
              <FaHeadphones className="w-3.5 h-3.5 text-[#C0C0C0]" />
              <span className="text-xs uppercase tracking-[0.26em] text-[#A7A9AC] font-medium">
                Electronics Store
              </span>
            </div>
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
              TVs, Cabinets, Speakers &amp; Gear
            </h2>
            <p className="mt-2 text-sm text-[#B8B8B8] font-light">
              Direct WhatsApp enquiry for live stock, bundle pricing, and same-day dispatch.
            </p>
          </div>

          {/* Category Filter */}
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-[#111111] border border-white/12">
            {CATEGORIES.map((cat) => {
              const active = cat === activeCat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer ${
                    active ? 'bg-white text-[#050505]' : 'text-[#A7A9AC] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl bg-[#111111] border border-white/12 hover:border-white/45 p-6 flex flex-col justify-between transition-colors duration-300"
                >
                  <div>
                    <div className="relative h-32 rounded-xl overflow-hidden bg-[#050505] border border-white/10 mb-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-85 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                      />
                      <span className="absolute top-2.5 right-2.5 text-[10px] uppercase tracking-[0.18em] text-white px-2.5 py-0.5 rounded-full bg-[#050505]/80 border border-white/15">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-white group-hover:text-[#E5E4E2] leading-snug">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#A7A9AC] leading-relaxed font-light">
                      {item.spec}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#A7A9AC]">
                        Indicative
                      </span>
                      <span className="text-base font-bold text-white">{item.price}</span>
                    </div>

                    <a
                      href={buildWhatsAppUrl(
                        `Hello Oddissey Tech! I would like to enquire about ${item.name} (${item.price}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-[#050505] text-xs font-semibold hover:bg-[#E5E4E2] transition-colors"
                    >
                      <FaWhatsapp className="w-3.5 h-3.5" />
                      <span>Enquire</span>
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
