import React from 'react';
import { ArrowRight, Calendar, MessageCircle } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const WHATSAPP_NUMBER = '15550192834';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hello Oddissey Salon! I would like to book an appointment.'
);

export default function AppointmentCTA({ onBookClick }) {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section className="relative py-12 sm:py-16 bg-[#080808]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div
          ref={sectionRef}
          className={`relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#121212] border border-[#D4A017]/28 px-6 py-8 sm:px-10 sm:py-11 lg:px-14 shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-all duration-700 ${
            isVisible ? 'reveal-visible' : 'reveal-hidden'
          }`}
        >
          {/* Subtle Gold Botanical Watermark */}
          <svg
            className="pointer-events-none absolute right-24 -bottom-6 w-52 h-52 text-[#D4A017]/[0.06]"
            viewBox="0 0 120 120"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M60 12C45 34 44 62 60 88C76 62 75 34 60 12Z" />
            <path d="M60 88C34 78 16 60 12 36C34 40 50 58 60 88Z" />
            <path d="M60 88C86 78 104 60 108 36C86 40 70 58 60 88Z" />
          </svg>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-7">
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-5">
              <div className="w-14 h-14 rounded-2xl bg-[#080808] border border-[#D4A017]/35 flex items-center justify-center text-[#D4A017] shrink-0">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white">
                  Book Your Appointment Today
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-[#B8B2A6] font-light">
                  Treat yourself to the best care. Reserve your private styling or spa session effortlessly.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5 shrink-0">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#D4A017]/45 text-[#F5D477] text-sm font-medium hover:bg-[#D4A017]/10 transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onBookClick()}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D4A017] to-[#F5D477] text-[#080808] text-sm font-semibold tracking-wide shadow-[0_6px_24px_rgba(212,160,23,0.3)] hover:shadow-[0_10px_32px_rgba(245,212,119,0.45)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <span>Book Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
