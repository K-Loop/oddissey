import React from 'react';
import { ArrowRight } from 'lucide-react';
import teamHeroImg from '../assets/team-hero.jpg';

export default function Hero({ onBookClick }) {
  return (
    <section
      id="home"
      className="relative bg-[#080808] overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 w-[520px] h-[320px] rounded-full bg-[#D4A017]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
        {/* Top Centered Editorial Branding Header (Never Covers Team) */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="animate-fade-up inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#121212] border border-[#D4A017]/35 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5D477]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#F5D477] font-medium">
              The Oddissey Collective
            </span>
          </div>

          <h1 className="animate-fade-up font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[82px] font-semibold leading-[1.03] tracking-tight text-white">
            Style.{' '}
            <span className="text-gold-gradient italic font-medium">Craft.</span>{' '}
            Legacy.
          </h1>

          <p className="animate-fade-up-delay-1 mt-5 text-base sm:text-lg text-[#B8B2A6] max-w-2xl mx-auto leading-relaxed font-light">
            More than a grooming lounge &mdash; a brotherhood of master craftsmen defining modern masculinity through precision, presence, and timeless heritage.
          </p>

          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center justify-center gap-4">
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
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-[#D4A017]/55 bg-[#121212]/75 text-white text-sm font-medium tracking-wide hover:border-[#F5D477] hover:text-[#F5D477] transition-all duration-300"
            >
              Our Brand Story
            </a>
          </div>
        </div>

        {/* Unobstructed Framed Editorial Team Showcase */}
        <div className="animate-subtle-zoom mt-12 relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D4A017]/30 bg-[#121212] shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
          <img
            src={teamHeroImg}
            alt="Oddissey Salon master barbers standing in branded company t-shirts"
            className="w-full h-[280px] sm:h-[400px] lg:h-[500px] object-cover object-top"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080808]/85 via-[#080808]/35 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.22em] text-[#F5D477]/90">
            <span>Oddissey Master Collective</span>
            <span className="text-[#B8B2A6]">Style &bull; Craft &bull; Legacy</span>
          </div>
        </div>
      </div>
    </section>
  );
}
