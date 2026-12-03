import React from 'react';
import { ArrowRight } from 'lucide-react';
import heroBgImg from '../assets/hero-bg.jpg';
import menHeroImg from '../assets/men-hero.jpg';

export default function Hero({ onBookClick }) {
  return (
    <section
      id="home"
      className="relative min-h-[88vh] lg:min-h-[92vh] flex items-center bg-[#080808] overflow-hidden pt-24 pb-0 lg:pt-28"
    >
      {/* Black & Gold Silk Wave Hero Background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={heroBgImg}
          alt=""
          className="w-full h-full object-cover object-center opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/80 via-[#080808]/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent" />
      </div>

      {/* Warm Ambient Gold Glow Behind Portrait */}
      <div
        className="pointer-events-none absolute right-[8%] top-1/2 -translate-y-1/2 w-[380px] h-[380px] lg:w-[520px] lg:h-[520px] rounded-full bg-[#D4A017]/12 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 text-center lg:text-left pb-6 lg:pb-16">
            <div className="animate-fade-up inline-flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-[#D4A017]" />
              <span className="text-xs sm:text-sm uppercase tracking-[0.28em] text-[#D4A017] font-medium">
                Gentlemen&apos;s Luxury Grooming
              </span>
            </div>

            <h1 className="animate-fade-up font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[82px] font-semibold leading-[1.03] tracking-tight text-white">
              Sharp Cut.
              <br />
              Refined <span className="text-gold-gradient italic font-medium">Presence.</span>
            </h1>

            <p className="animate-fade-up-delay-1 mt-6 text-base sm:text-lg text-[#B8B2A6] max-w-md mx-auto lg:mx-0 leading-relaxed font-light">
              Precision fades, tailored beard sculpting, and restorative hot-towel rituals crafted exclusively for the modern gentleman.
            </p>

            <div className="animate-fade-up-delay-2 mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={() => onBookClick()}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4A017] to-[#F5D477] text-[#080808] text-sm font-semibold tracking-wide shadow-[0_6px_26px_rgba(212,160,23,0.3)] hover:shadow-[0_10px_34px_rgba(245,212,119,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-[#D4A017]/55 text-white text-sm font-medium tracking-wide hover:border-[#F5D477] hover:bg-[#D4A017]/10 hover:text-[#F5D477] transition-all duration-300"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Gentleman Portrait Layered Over Hero Background */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end self-end">
            <div className="animate-subtle-zoom relative w-full max-w-[460px] sm:max-w-[520px] lg:max-w-[580px]">
              <img
                src={menHeroImg}
                alt="Oddissey Salon luxury men's grooming and beard styling portrait"
                className="w-full h-[390px] sm:h-[480px] lg:h-[560px] object-cover object-center mix-blend-lighten rounded-2xl select-none"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808] via-transparent to-[#080808]/60"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080808] via-[#080808]/65 to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
