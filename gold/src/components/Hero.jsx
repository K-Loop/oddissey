import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { HiArrowRight, HiTrendingUp } from 'react-icons/hi';
import { RiShieldCheckLine } from 'react-icons/ri';
import heroGoldImg from '../assets/hero-gold.jpg';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export default function Hero({ onValuationClick }) {
  const heroRef = useRef(null);
  const [rates, setRates] = useState({
    rate24k: 7420,
    rate22k: 6800,
    rate18k: 5565,
    source: 'Live Spot',
  });

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/gold/rates`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data?.rate24k) setRates(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[92vh] flex items-center bg-[#050505] overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      {/* Full-bleed Hero Jewellery Photography on Obsidian Velvet */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={heroGoldImg}
          alt=""
          className="w-full h-full object-cover object-right opacity-90"
        />
        {/* Dominant Obsidian Black Left Gradient for Crisp Editorial Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/85 to-[#050505]/25" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] via-[#050505]/65 to-transparent" />
      </div>

      {/* Subtle Ambient Metallic Gold Glow */}
      <div
        className="pointer-events-none absolute -left-24 top-1/3 w-96 h-96 rounded-full bg-[#D4AF37]/8 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          {/* Left Editorial Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="hero-stagger inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-[#111111]/90 border border-[#C0C0C0]/25 mb-6">
              <RiShieldCheckLine className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#E5E4E2] font-medium">
                Certified Precious Metals Exchange
              </span>
            </div>

            <h1 className="hero-stagger font-['Cormorant_Garamond',serif] text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight text-white">
              Turn Your Old Gold Into{' '}
              <span className="bg-gradient-to-r from-[#E5E4E2] via-[#E5C46B] to-[#D4AF37] bg-clip-text text-transparent italic font-medium">
                Instant Value.
              </span>
            </h1>

            <p className="hero-stagger mt-6 text-base sm:text-lg text-[#B8B8B8] max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              Sell your old, unused or broken gold jewellery with complete transparency, accurate valuation and immediate payment.
            </p>

            <div className="hero-stagger mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={() => onValuationClick('Sell Old Gold')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C46B] text-[#050505] text-sm font-semibold tracking-wide shadow-[0_6px_26px_rgba(212,175,55,0.3)] hover:shadow-[0_10px_34px_rgba(229,196,107,0.45)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <span>Get Instant Valuation</span>
                <HiArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-[#C0C0C0]/40 bg-[#111111]/70 text-[#E5E4E2] text-sm font-medium tracking-wide hover:border-[#D4AF37] hover:text-[#E5C46B] transition-all duration-300"
              >
                Explore Services
              </a>
            </div>

            {/* Subtle Platinum & Silver Trust Metrics */}
            <div className="hero-stagger mt-11 pt-7 border-t border-[#C0C0C0]/15 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-semibold text-[#E5E4E2]">
                  100%
                </p>
                <p className="text-xs text-[#A7A9AC] mt-0.5">Non-Destructive XRF</p>
              </div>
              <div>
                <p className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-semibold text-[#E5C46B]">
                  15 Min
                </p>
                <p className="text-xs text-[#A7A9AC] mt-0.5">Instant Settlement</p>
              </div>
              <div>
                <p className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-semibold text-[#E5E4E2]">
                  Zero
                </p>
                <p className="text-xs text-[#A7A9AC] mt-0.5">Hidden Deductions</p>
              </div>
            </div>
          </div>

          {/* Right Floating Indicative Gold Rate Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="w-full max-w-xs rounded-2xl bg-[#111111]/88 backdrop-blur-md border border-[#D4AF37]/30 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#C0C0C0]/15">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#A7A9AC]">
                  Indicative Rate
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#E5C46B] px-2.5 py-0.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30">
                  <HiTrendingUp className="w-3.5 h-3.5" />
                  Live
                </span>
              </div>

              <div className="mt-4">
                <p className="text-xs text-[#B8B8B8]">24K Pure Gold (999.9)</p>
                <p className="font-['Cormorant_Garamond',serif] text-4xl font-bold text-white mt-1">
                  ₹ {Number(rates.rate24k).toLocaleString('en-IN')}{' '}
                  <span className="text-base font-sans font-normal text-[#A7A9AC]">/ gm</span>
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 pt-4 border-t border-[#C0C0C0]/15 text-xs">
                <div className="p-2.5 rounded-xl bg-[#171717] border border-[#C0C0C0]/15">
                  <span className="block text-[#A7A9AC]">22K (916)</span>
                  <span className="block text-[#E5E4E2] font-semibold mt-0.5">
                    ₹ {Number(rates.rate22k).toLocaleString('en-IN')} / gm
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#171717] border border-[#C0C0C0]/15">
                  <span className="block text-[#A7A9AC]">18K (750)</span>
                  <span className="block text-[#E5E4E2] font-semibold mt-0.5">
                    ₹ {Number(rates.rate18k).toLocaleString('en-IN')} / gm
                  </span>
                </div>
              </div>

              <a
                href="#rates"
                className="mt-4 inline-flex items-center justify-between w-full text-xs text-[#E5C46B] hover:text-[#F2C75C] transition-colors"
              >
                <span>View All Indicative Rates</span>
                <HiArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
