import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Arjun K.',
    service: 'Signature Fade & Beard Sculpt',
    initials: 'AK',
    rating: 5,
    quote:
      'Hands down the sharpest fade and beard line-up in the city. The barbers take their time and the hot-towel finish is unmatched.',
  },
  {
    id: 2,
    name: 'Vikram S.',
    service: 'Royal Hot-Towel Shave',
    initials: 'VS',
    rating: 5,
    quote:
      'From the eucalyptus steam to the straight-razor precision, Oddissey feels like a private gentlemen’s club. I walk out feeling razor-sharp every time.',
  },
  {
    id: 3,
    name: 'Daniel R.',
    service: "Gentleman's Charcoal Facial",
    initials: 'DR',
    rating: 5,
    quote:
      'Clean, quiet, and deeply professional. Their dermal specialist completely transformed my skin before a major corporate summit.',
  },
  {
    id: 4,
    name: 'Rohan M.',
    service: 'Groom & Event Styling',
    initials: 'RM',
    rating: 5,
    quote:
      'Booked the full groom package for my wedding weekend. Flawless haircut, sculpted beard, and zero stress.',
  },
];

export default function Reviews() {
  const [sectionRef, isVisible] = useReveal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="reviews" className="relative py-20 sm:py-24 bg-[#080808]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <div
          ref={sectionRef}
          className={`transition-all duration-700 ${
            isVisible ? 'reveal-visible' : 'reveal-hidden'
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-4 mb-3">
              <span className="w-10 h-px bg-[#D4A017]/60" />
              <span className="text-xs sm:text-sm uppercase tracking-[0.26em] text-[#D4A017] font-medium">
                Testimonials
              </span>
              <span className="w-10 h-px bg-[#D4A017]/60" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
              What Our <span className="text-gold-gradient italic font-medium">Clients</span> Say
            </h2>
          </div>

          {/* Testimonial Slider Card */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative rounded-2xl bg-[#121212] border border-[#D4A017]/22 p-7 sm:p-10 lg:p-12 shadow-[0_18px_45px_rgba(0,0,0,0.55)]"
          >
            <Quote
              className="hidden sm:block absolute top-8 right-10 w-10 h-10 text-[#D4A017]/15"
              aria-hidden="true"
            />

            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
              {/* Client Monogram Avatar */}
              <div className="shrink-0 flex flex-col items-center">
                <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full p-[2px] bg-gradient-to-br from-[#F5D477] via-[#D4A017] to-[#6E5108]">
                  <div className="w-full h-full rounded-full bg-[#121212] flex items-center justify-center">
                    <span className="font-serif text-2xl font-semibold text-[#F5D477]">
                      {current.initials}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quote & Metadata */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-1 mb-3">
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#D4A017] text-[#D4A017]"
                    />
                  ))}
                </div>

                <p className="text-base sm:text-lg lg:text-xl text-white/95 leading-relaxed font-light italic">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-serif text-xl font-medium text-[#F5D477]">
                      &mdash; {current.name}
                    </p>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#B8B2A6] mt-0.5">
                      {current.service}
                    </p>
                  </div>

                  {/* Slider Controls */}
                  <div className="flex items-center justify-center gap-4">
                    <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial">
                      {TESTIMONIALS.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`View review by ${item.name}`}
                          aria-selected={idx === activeIndex}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            idx === activeIndex
                              ? 'w-6 bg-[#D4A017]'
                              : 'w-2 bg-[#D4A017]/30 hover:bg-[#D4A017]/60'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous review"
                        className="w-9 h-9 rounded-full border border-[#D4A017]/35 flex items-center justify-center text-[#F5D477] hover:bg-[#D4A017] hover:text-[#080808] transition-all duration-300 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next review"
                        className="w-9 h-9 rounded-full border border-[#D4A017]/35 flex items-center justify-center text-[#F5D477] hover:bg-[#D4A017] hover:text-[#080808] transition-all duration-300 cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
