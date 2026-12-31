import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { FaLaptopMedical, FaTv, FaVolumeUp, FaWhatsapp } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';
import { TECH_IMAGES } from '../data/techData';
import AnimatedOddisseyLogo from './AnimatedOddisseyLogo';
import { buildWhatsAppUrl } from './Navbar';

export default function Hero({ onOpenStore, onOpenService }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.split-hero-left', {
        x: -24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });
      gsap.from('.split-hero-right', {
        x: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[94vh] pt-16 grid grid-cols-1 lg:grid-cols-2 overflow-hidden"
    >
      {/* CENTER BRIDGING EMBLEM ON DESKTOP SEAM */}
      <div className="hidden lg:flex pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 items-center justify-center">
        <div className="p-2.5 rounded-full bg-[#050505] border border-white/25 shadow-[0_0_50px_rgba(0,0,0,0.65)]">
          <AnimatedOddisseyLogo variant="hero" monochrome sizeClass="w-16 h-16" />
        </div>
      </div>

      {/* LEFT HALF — BLACK: ELECTRONICS STORE */}
      <div className="relative bg-[#050505] text-white flex items-center justify-center px-6 sm:px-10 lg:px-16 py-20 lg:py-24 border-b lg:border-b-0 lg:border-r border-white/15 overflow-hidden">
        <img
          src={TECH_IMAGES.pcSetupImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/75 to-[#050505]/90" />

        <div className="relative z-10 max-w-lg w-full">
          <div className="split-hero-left inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111111] border border-white/15 mb-6">
            <FaTv className="w-3.5 h-3.5 text-white" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#E5E4E2]">
              Electronics Store
            </span>
          </div>

          <h1 className="split-hero-left font-['Cormorant_Garamond',serif] text-4xl sm:text-5xl xl:text-6xl font-semibold leading-[1.06] text-white">
            TVs, Cabinets &amp;{' '}
            <span className="italic font-medium text-[#C0C0C0]">Speakers.</span>
          </h1>

          <p className="split-hero-left mt-5 text-sm sm:text-base text-[#B8B8B8] leading-relaxed font-light">
            Curated 4K Smart TVs, tempered-glass PC cabinets, studio monitors, and electronic gear — instant pricing and availability on WhatsApp.
          </p>

          <div className="split-hero-left mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenStore}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#050505] text-sm font-semibold hover:bg-[#E5E4E2] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <span>Shop Electronics</span>
              <HiArrowRight className="w-4 h-4" />
            </button>

            <a
              href={buildWhatsAppUrl('Hello Oddissey Tech! I want to enquire about TVs, Cabinets, Speakers or Electronics.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 bg-[#111111] text-white text-sm font-medium hover:border-white/60 transition-colors"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>WhatsApp Store</span>
            </a>
          </div>

          <div className="split-hero-left mt-10 pt-6 border-t border-white/12 grid grid-cols-3 gap-4 text-xs">
            <div>
              <p className="font-semibold text-white">AE Smart TVs</p>
              <p className="text-[#A7A9AC] mt-0.5">24&Prime;&ndash;100&Prime; WebOS / Google</p>
            </div>
            <div>
              <p className="font-semibold text-white">CPU Cabinets</p>
              <p className="text-[#A7A9AC] mt-0.5">ATX &amp; Airflow</p>
            </div>
            <div>
              <p className="font-semibold text-white flex items-center gap-1.5">
                <FaVolumeUp className="w-3 h-3" /> Zebronics
              </p>
              <p className="text-[#A7A9AC] mt-0.5">Speakers &amp; Woofers</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT HALF — WHITE: LAPTOP FIXING SERVICES */}
      <div className="relative bg-white text-[#050505] flex items-center justify-center px-6 sm:px-10 lg:px-16 py-20 lg:py-24 overflow-hidden">
        <img
          src={TECH_IMAGES.repairBoardImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.07]"
        />

        <div className="relative z-10 max-w-lg w-full">
          <div className="split-hero-right inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F3F3F3] border border-black/15 mb-6">
            <FaLaptopMedical className="w-3.5 h-3.5 text-[#050505]" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#050505] font-medium">
              Laptop &amp; TV Repair Lab
            </span>
          </div>

          <h2 className="split-hero-right font-['Cormorant_Garamond',serif] text-4xl sm:text-5xl xl:text-6xl font-semibold leading-[1.06] text-[#050505]">
            Laptop &amp; TV{' '}
            <span className="italic font-medium text-[#525252]">Fixing.</span>
          </h2>

          <p className="split-hero-right mt-5 text-sm sm:text-base text-[#4A4A4A] leading-relaxed font-light">
            Chip-level laptop motherboard &amp; TV power/T-Con board repair, backlight &amp; display panel replacement, and Smart TV OS fixes with transparent diagnosis.
          </p>

          <div className="split-hero-right mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenService}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#050505] text-white text-sm font-semibold hover:bg-[#222222] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <span>Book Laptop &amp; TV Repair</span>
              <HiArrowRight className="w-4 h-4" />
            </button>

            <a
              href={buildWhatsAppUrl('Hello Oddissey Tech! I need laptop or TV repair service.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-black/25 bg-[#F5F5F5] text-[#050505] text-sm font-medium hover:border-black transition-colors"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>WhatsApp Service</span>
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 pt-6 border-t border-black/12 grid grid-cols-3 gap-4 text-xs"
          >
            <div>
              <p className="font-semibold text-[#050505]">Free Checkup</p>
              <p className="text-[#5A5A5A] mt-0.5">Instant Quote</p>
            </div>
            <div>
              <p className="font-semibold text-[#050505]">Same-Day Fix</p>
              <p className="text-[#5A5A5A] mt-0.5">Express Bench</p>
            </div>
            <div>
              <p className="font-semibold text-[#050505]">90-Day Warranty</p>
              <p className="text-[#5A5A5A] mt-0.5">Genuine Parts</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
