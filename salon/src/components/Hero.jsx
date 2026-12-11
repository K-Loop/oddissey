import React from 'react';
import { ArrowRight } from 'lucide-react';
import teamHeroImg from '../assets/team-hero.jpg';

export default function Hero({ onBookClick }) {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-end lg:items-center bg-[#080808] overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Full-bleed Team in ODDISSEY Branded T-Shirts Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={teamHeroImg}
          alt="Oddissey Salon master barbers standing in branded company t-shirts"
          className="w-full h-full object-cover object-top lg:object-center opacity-85"
        />
        {/* Cinematic Dark Gradient for Editorial Readability while keeping all 4 team members visible */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/55 to-[#080808]/35" />
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#080808]/90 via-[#080808]/35 to-transparent" />
      </div>

      {/* Subtle Ambient Gold Glow */}
      <div
        className="pointer-events-none absolute left-[10%] bottom-[15%] w-[360px] h-[360px] rounded-full bg-[#D4A017]/12 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
        <div className="max-w-xl text-center lg:text-left">
          <div className="animate-fade-up inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#080808]/75 border border-[#D4A017]/35 backdrop-blur-sm mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5D477]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#F5D477] font-medium">
              The Oddissey Collective
            </span>
          </div>

          <h1 className="animate-fade-up font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[78px] font-semibold leading-[1.03] tracking-tight text-white">
            Style.{' '}
            <span className="text-gold-gradient italic font-medium">Craft.</span>{' '}
            Legacy.
          </h1>

          <p className="animate-fade-up-delay-1 mt-5 text-base sm:text-lg text-[#E5E0D5]/90 leading-relaxed font-light">
            More than a grooming lounge &mdash; a brotherhood of master craftsmen defining modern masculinity through precision, presence, and timeless heritage.
          </p>

          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <button
              type="button"
              onClick={() => onBookClick()}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4A017] to-[#F5D477] text-[#080808] text-sm font-semibold tracking-wide shadow-[0_6px_26px_rgba(212,160,23,0.32)] hover:shadow-[0_10px_34px_rgba(245,212,119,0.48)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <span>Reserve Your Chair</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#about"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-[#D4A017]/55 bg-[#080808]/65 backdrop-blur-sm text-white text-sm font-medium tracking-wide hover:border-[#F5D477] hover:text-[#F5D477] transition-all duration-300"
            >
              Our Brand Story
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
