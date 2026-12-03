import React from 'react';
import { useReveal } from '../hooks/useReveal';

const SERVICES = [
  {
    id: 'haircuts',
    title: 'Signature Haircuts',
    description: 'Precision fades, classic tapers, and tailored scissor cuts.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <circle cx="15" cy="34" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="33" cy="34" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M17.8 30.3L31 11M30.2 30.3L17 11"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="24" cy="21" r="1.4" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'beard',
    title: 'Beard Sculpting',
    description: 'Crisp razor line-ups, hot-towel conditioning, and shaping.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path
          d="M14 19C14 28.5 18 35 24 37C30 35 34 28.5 34 19"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M18 22H30M20 27H28"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M14 15V19M34 15V19"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'shave',
    title: 'Royal Hot-Towel Shave',
    description: 'Straight-razor ritual with sandalwood lather and cold stone.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path
          d="M12 31L29 14L34 19L17 36H12V31Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M27 16L33 10C35 8.5 38 10.5 36.5 13L32 17.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'treatments',
    title: 'Scalp & Hair Rituals',
    description: 'Detoxifying scalp therapy, keratin smoothing, and grey blend.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <rect x="16" y="16" width="16" height="21" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M21 16V11H27V16M19 25H29" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'facial',
    title: "Gentleman's Facials",
    description: 'Activated charcoal detox, pore cleansing, and gold hydration.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path
          d="M24 12C17.5 12 13 17 13 24C13 31 17.5 36 24 36C30.5 36 35 31 35 24C35 17 30.5 12 24 12Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M18.5 22.5H22M26 22.5H29.5M20.5 29H27.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'groom',
    title: 'Groom & Event Styling',
    description: 'Complete wedding-day grooming, hair styling, and skin prep.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path
          d="M14 18L24 24L34 18V30L24 24L14 30V18Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24" r="2.2" fill="currentColor" />
      </svg>
    ),
  },
];

export default function Services({ onSelectService }) {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section id="services" className="relative py-20 sm:py-24 lg:py-28 bg-[#080808]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="h-px w-full gold-hairline mb-16 sm:mb-20" />

        <div
          ref={sectionRef}
          className={`transition-all duration-700 ${
            isVisible ? 'reveal-visible' : 'reveal-hidden'
          }`}
        >
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-4 mb-3">
              <span className="w-10 h-px bg-[#D4A017]/60" />
              <span className="text-xs sm:text-sm uppercase tracking-[0.26em] text-[#D4A017] font-medium">
                Men&apos;s Grooming Menu
              </span>
              <span className="w-10 h-px bg-[#D4A017]/60" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
              Precision <span className="text-gold-gradient italic font-medium">Grooming</span> Under One Roof
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {SERVICES.map((service, index) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.title)}
                style={{ transitionDelay: `${index * 60}ms` }}
                className="group relative flex flex-col items-center text-center p-6 sm:p-7 rounded-2xl bg-[#121212] border border-[#D4A017]/18 hover:border-[#F5D477]/65 hover:-translate-y-1.5 transition-all duration-400 shadow-[0_8px_24px_rgba(0,0,0,0.4)] hover:shadow-[0_14px_34px_rgba(212,160,23,0.14)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017]"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#D4A017]/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />

                <div className="relative mb-4 text-[#D4A017] group-hover:text-[#F5D477] transition-colors duration-300 group-hover:scale-105 transform">
                  {service.icon}
                </div>

                <h3 className="relative font-serif text-lg sm:text-xl font-medium text-white group-hover:text-[#F5D477] transition-colors duration-300 leading-snug">
                  {service.title}
                </h3>

                <p className="relative mt-2 text-xs text-[#B8B2A6] leading-relaxed line-clamp-2 opacity-85 group-hover:opacity-100 transition-opacity">
                  {service.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
