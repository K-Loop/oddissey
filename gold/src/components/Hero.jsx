import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { HiArrowRight, HiTrendingUp } from 'react-icons/hi';
import { RiShieldCheckLine } from 'react-icons/ri';
import heroGoldImg from '../assets/hero-gold.jpg';

const RATE_PILLS = [
  { karat: '24K (999.9)', price: '₹ 7,420 / gm' },
  { karat: '22K (916)', price: '₹ 6,800 / gm' },
  { karat: '18K (750)', price: '₹ 5,565 / gm' },
];

export default function Hero({ onValuationClick }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 24,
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
      className="relative min-h-[94vh] flex items-center justify-center bg-[#050505] overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Full-bleed Atmospheric Gold Jewellery Backdrop with Centered Radial Vignette */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={heroGoldImg}
          alt=""
          className="w-full h-full object-cover object-center opacity-45 scale-105"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,5,5,0.72)_0%,rgba(5,5,5,0.88)_55%,#050505_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
      </div>

      {/* Subtle Centered Metallic Gold Ambient Halo */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#D4AF37]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 w-full text-center">
        {/* Centered Eyebrow Pill */}
        <div className="hero-stagger inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#111111]/90 border border-[#D4AF37]/30 mb-7 shadow-[0_6px_20px_rgba(0,0,0,0.6)]">
          <RiShieldCheckLine className="w-4 h-4 text-[#D4AF37]" />
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#E5E4E2] font-medium">
            Certified Precious Metals Exchange
          </span>
        </div>

        {/* Centered Monumental Serif Headline */}
        <h1 className="hero-stagger font-['Cormorant_Garamond',serif] text-5xl sm:text-6xl lg:text-7xl xl:text-[84px] font-semibold leading-[1.03] tracking-tight text-white">
          Turn Your Old Gold Into{' '}
          <span className="block sm:inline bg-gradient-to-r from-[#E5E4E2] via-[#E5C46B] to-[#D4AF37] bg-clip-text text-transparent italic font-medium">
            Instant Value.
          </span>
        </h1>

        <p className="hero-stagger mt-6 text-base sm:text-lg text-[#B8B8B8] max-w-2xl mx-auto leading-relaxed font-light">
          Sell your old, unused or broken gold jewellery with complete transparency, accurate XRF valuation and immediate payment.
        </p>

        {/* Centered Dual CTAs */}
        <div className="hero-stagger mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onValuationClick('Sell Old Gold')}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C46B] text-[#050505] text-sm font-semibold tracking-wide shadow-[0_8px_28px_rgba(212,175,55,0.32)] hover:shadow-[0_12px_36px_rgba(229,196,107,0.48)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            <span>Get Instant Valuation</span>
            <HiArrowRight className="w-4 h-4" />
          </button>

          <a
            href="#services"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-[#C0C0C0]/40 bg-[#111111]/80 backdrop-blur-sm text-[#E5E4E2] text-sm font-medium tracking-wide hover:border-[#D4AF37] hover:text-[#E5C46B] transition-all duration-300"
          >
            Explore Services
          </a>
        </div>

        {/* Centered Docked Gold Rate & Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35 }}
          className="mt-12 rounded-2xl bg-[#111111]/88 backdrop-blur-md border border-[#D4AF37]/25 p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
            {/* Indicative Live Rates */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#E5C46B] px-3 py-1 rounded-full bg-[#D4AF37]/12 border border-[#D4AF37]/30">
                <HiTrendingUp className="w-3.5 h-3.5" />
                <span>Demo Rates</span>
              </span>

              {RATE_PILLS.map((item) => (
                <div
                  key={item.karat}
                  className="px-3.5 py-2 rounded-xl bg-[#171717] border border-[#C0C0C0]/15 text-left"
                >
                  <span className="block text-[10px] uppercase tracking-wider text-[#A7A9AC]">
                    {item.karat}
                  </span>
                  <span className="block text-sm font-semibold text-white">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px h-10 bg-[#C0C0C0]/15" aria-hidden="true" />

            {/* 3 Trust Highlights */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 text-center">
              <div>
                <p className="font-['Cormorant_Garamond',serif] text-xl sm:text-2xl font-semibold text-[#E5E4E2]">
                  100%
                </p>
                <p className="text-[11px] text-[#A7A9AC]">Non-Destructive XRF</p>
              </div>
              <div>
                <p className="font-['Cormorant_Garamond',serif] text-xl sm:text-2xl font-semibold text-[#E5C46B]">
                  15 Min
                </p>
                <p className="text-[11px] text-[#A7A9AC]">Instant Settlement</p>
              </div>
              <div>
                <p className="font-['Cormorant_Garamond',serif] text-xl sm:text-2xl font-semibold text-[#E5E4E2]">
                  Zero
                </p>
                <p className="text-[11px] text-[#A7A9AC]">Hidden Deductions</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
