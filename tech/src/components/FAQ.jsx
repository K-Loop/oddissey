import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiArrowRight, HiMinus, HiPlus } from 'react-icons/hi';

const FAQS = [
  {
    q: 'What services do you offer?',
    a: 'We deliver full-stack web applications, native/cross-platform mobile apps, cloud architecture, AI & data pipelines, and end-to-end UI/UX design systems.',
  },
  {
    q: 'How can I get started?',
    a: 'Click "Get Started" to share your project scope or preferred plan. Our engineering lead will schedule a discovery call within 24 hours.',
  },
  {
    q: 'Do you provide support after delivery?',
    a: 'Yes. Every deployment includes post-launch monitoring, security patching, and optional 24/7 SLA-backed maintenance retainers.',
  },
  {
    q: 'Can you integrate with our existing tech stack?',
    a: 'Absolutely. We routinely integrate with existing AWS/GCP/Azure infrastructure, legacy databases, ERP systems, and third-party APIs.',
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? FAQS : FAQS.slice(0, 3);

  return (
    <section id="faq" className="relative py-20 sm:py-24 bg-[#0B0B0B] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Heading */}
          <div className="lg:col-span-4">
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-white">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-[#A7A9AC] font-light">
              Find quick answers to common questions about our engineering workflow.
            </p>
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#171717] border border-white/20 text-xs font-medium text-white hover:border-white/50 transition-colors cursor-pointer"
            >
              <span>{showAll ? 'Show Fewer FAQs' : 'View All FAQs'}</span>
              <HiArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-8 space-y-3">
            {visibleFaqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl bg-[#111111] border border-white/12 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-white/[0.02] transition-colors"
                  >
                    <span className="text-sm sm:text-base font-medium text-white">
                      {item.q}
                    </span>
                    <span className="text-[#A7A9AC] shrink-0">
                      {isOpen ? <HiMinus className="w-4 h-4" /> : <HiPlus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm text-[#B8B8B8] leading-relaxed font-light border-t border-white/5 pt-3">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
