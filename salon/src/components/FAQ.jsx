import React, { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi';

const SALON_FAQS = [
  {
    q: 'Is Oddissey Salon exclusively a men’s salon?',
    a: 'Yes. Oddissey Salon is a dedicated men’s-only grooming salon. All our stylists, services, and lounge ambience are tailored exclusively for men’s haircuts, beard sculpting, hot-towel shaves, and men’s grooming.',
  },
  {
    q: 'Where are Oddissey Salon branches located?',
    a: 'We currently operate three branches in Chennai: Ashok Nagar, Mandaveli, and West Mambalam. You can view live Google Maps directions and contact details in our Branches section.',
  },
  {
    q: 'What men’s grooming services are offered at Oddissey Salon?',
    a: 'We offer precision men’s haircuts and skin fades, professional hairstyling and hair setting, beard trimming and sculpting, hot-towel straight-razor shaves, dermal and scalp care, and groom/event styling packages.',
  },
  {
    q: 'How can I book a men’s haircut or beard appointment?',
    a: 'Click “Book Appointment” anywhere on this page, call your preferred branch directly, or send us a WhatsApp message to reserve your chair.',
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="relative py-20 bg-[#080808] border-t border-[#D4A017]/15">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-[0.28em] text-[#D4A017] font-medium">
            Men&apos;s Grooming FAQs
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mt-2">
            Frequently Asked <span className="text-[#F5D477] italic">Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {SALON_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-[#121212] border border-[#D4A017]/20 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-medium text-white">{item.q}</span>
                  <HiChevronDown
                    className={`w-4 h-4 text-[#D4A017] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-3 border-t border-white/10 text-xs sm:text-sm text-[#B8B2A6] leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
