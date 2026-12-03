import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import salonInteriorImg from '../assets/salon-interior.jpg';
import { useReveal } from '../hooks/useReveal';
import AnimatedOddisseyLogo from './AnimatedOddisseyLogo';

export default function About({ onBookClick }) {
  const [sectionRef, isVisible] = useReveal();
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-28 bg-[#080808]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div
          ref={sectionRef}
          className={`grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14 transition-all duration-700 ${
            isVisible ? 'reveal-visible' : 'reveal-hidden'
          }`}
        >
          {/* Interior Photograph */}
          <div className="lg:col-span-6">
            <div className="group relative rounded-2xl overflow-hidden border border-[#D4A017]/25 bg-[#121212] shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
              <img
                src={salonInteriorImg}
                alt="Oddissey Salon luxury interior with warm arched mirrors and brass accents"
                loading="lazy"
                className="w-full h-[300px] sm:h-[360px] lg:h-[400px] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#F5D477]/90 tracking-wider uppercase">
                <span className="px-3 py-1 rounded-full bg-[#080808]/80 border border-[#D4A017]/30 backdrop-blur-sm">
                  Private Styling Suites
                </span>
                <span className="px-3 py-1 rounded-full bg-[#080808]/80 border border-[#D4A017]/30 backdrop-blur-sm">
                  Est. 2018
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Story */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-3 mb-3">
              <AnimatedOddisseyLogo variant="section" sizeClass="w-9 h-9" />
              <span className="text-xs sm:text-sm uppercase tracking-[0.24em] text-[#D4A017] font-medium">
                About Oddissey
              </span>
              <span className="w-10 h-px bg-[#D4A017]/60" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-white">
              Where <span className="text-gold-gradient italic font-medium">Craft</span>
              <br />
              Meets <span className="text-gold-gradient italic font-medium">Precision</span>
            </h2>

            <p className="mt-5 text-sm sm:text-base text-[#B8B2A6] leading-relaxed font-light">
              At Oddissey Salon, men&apos;s grooming is an unhurried ritual. Our master barbers and dermal specialists pair razor-sharp technique with botanical formulations in an exclusive, candlelit gentleman&apos;s lounge.
            </p>

            {/* Expandable Atelier Details when "Know More" is clicked */}
            <div
              className={`overflow-hidden transition-all duration-500 ${
                expanded ? 'max-h-64 opacity-100 mt-4' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="p-4 rounded-xl bg-[#121212] border border-[#D4A017]/20 text-sm text-[#B8B2A6] space-y-2">
                <p className="flex items-center gap-2 text-[#F5D477] font-medium">
                  <Sparkles className="w-4 h-4 text-[#D4A017]" />
                  <span>The Gentleman&apos;s Standard</span>
                </p>
                <p className="leading-relaxed">
                  Every appointment begins with a one-on-one style consultation, eucalyptus hot-towel prep, and cedarwood &amp; argan elixirs tailored exclusively for men.
                </p>
              </div>
            </div>

            {/* Key Pillars */}
            <div className="mt-7 grid grid-cols-3 gap-4 border-y border-[#D4A017]/15 py-4">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5D477]">12+</p>
                <p className="text-xs text-[#B8B2A6] mt-0.5">Master Barbers</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5D477]">4.9★</p>
                <p className="text-xs text-[#B8B2A6] mt-0.5">Client Rating</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5D477]">5K+</p>
                <p className="text-xs text-[#B8B2A6] mt-0.5">Gentlemen Served</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D4A017] to-[#F5D477] text-[#080808] text-sm font-semibold tracking-wide shadow-[0_4px_18px_rgba(212,160,23,0.28)] hover:shadow-[0_6px_26px_rgba(245,212,119,0.45)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <span>{expanded ? 'Show Less' : 'Know More'}</span>
                <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${expanded ? 'rotate-90' : ''}`} />
              </button>

              {expanded && (
                <button
                  type="button"
                  onClick={() => onBookClick('Consultation')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#D4A017]/50 text-[#F5D477] text-sm font-medium hover:bg-[#D4A017]/10 transition-colors cursor-pointer"
                >
                  Book Consultation
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
