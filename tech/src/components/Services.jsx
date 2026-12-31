import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaHeadphones, FaWhatsapp } from 'react-icons/fa';
import { STORE_CATEGORIES, STORE_PRODUCTS } from '../data/techData';
import { buildWhatsAppUrl } from './Navbar';

export default function Services({ onSelectProduct }) {
  const [activeCat, setActiveCat] = useState('All');

  const filtered =
    activeCat === 'All'
      ? STORE_PRODUCTS
      : STORE_PRODUCTS.filter((item) => item.category === activeCat);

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
              AE TVs, Cabinets, Speakers &amp; Woofers
            </h2>
            <p className="mt-2 text-sm text-[#B8B8B8] font-light">
              Hover on any photo for specs or click to open its dedicated product page.
            </p>
          </div>

          {/* Category Filter */}
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-[#111111] border border-white/12">
            {STORE_CATEGORIES.map((cat) => {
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
        <motion.div layout className="flex flex-wrap justify-center gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  whileHover={{ y: -5 }}
                  className="group w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)] rounded-2xl bg-[#111111] border border-white/12 hover:border-white/45 p-6 flex flex-col justify-between transition-colors duration-300"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectProduct?.(item)}
                      className="group/img relative w-full h-36 rounded-xl overflow-hidden bg-[#050505] border border-white/10 mb-4 block text-left cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-center opacity-85 group-hover/img:scale-105 group-hover/img:opacity-30 transition-all duration-500"
                      />
                      <span className="absolute top-2.5 right-2.5 text-[10px] uppercase tracking-[0.18em] text-white px-2.5 py-0.5 rounded-full bg-[#050505]/80 border border-white/15">
                        {item.badge || item.category}
                      </span>
                      <div className="absolute inset-0 p-3 flex flex-col justify-end opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 bg-[#050505]/70">
                        <p className="text-[11px] text-[#E5E4E2] line-clamp-2">{item.spec}</p>
                        <span className="mt-1 text-[10px] uppercase tracking-wider text-white underline underline-offset-2">
                          Open Product Page &rarr;
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectProduct?.(item)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="text-base font-semibold text-white group-hover:text-[#E5E4E2] leading-snug">
                        {item.name}
                      </h3>
                    </button>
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
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
