import React from 'react';
import { motion } from 'framer-motion';
import { HiCheck } from 'react-icons/hi';

const PLANS = [
  {
    name: 'Starter',
    subtitle: 'Perfect for small projects',
    price: '₹0',
    period: '/ month',
    features: ['Basic Support', 'Core Features', 'Community Access'],
    cta: 'Get Started',
    featured: false,
  },
  {
    name: 'Pro',
    subtitle: 'For growing businesses',
    price: '₹999',
    period: '/ month',
    features: ['Priority Support', 'Advanced Features', 'Dedicated Manager'],
    cta: 'Get Started',
    featured: true,
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    subtitle: 'Custom solutions for large teams',
    price: "Let's Talk",
    period: '',
    features: ['Tailored Solutions', 'Dedicated Support', 'SLA Guarantee'],
    cta: 'Contact Us',
    featured: false,
  },
];

export default function Pricing({ onSelectPlan }) {
  return (
    <section id="pricing" className="relative py-20 sm:py-24 bg-[#050505]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-4 mb-2">
            <span className="w-8 h-px bg-white/25" />
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-white">
              Simple &amp; Transparent Pricing
            </h2>
            <span className="w-8 h-px bg-white/25" />
          </div>
          <p className="text-xs text-[#A7A9AC]">Choose the plan that fits your needs</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PLANS.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className={`relative rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 ${
                plan.featured
                  ? 'bg-gradient-to-b from-[#171512] to-[#111111] border border-[#D4AF37]/60 shadow-[0_18px_50px_rgba(212,175,55,0.12)]'
                  : 'bg-[#111111] border border-white/12 hover:border-white/30'
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#C8B08A] to-[#E5C46B] text-[#050505] text-[10px] uppercase tracking-[0.18em] font-bold">
                  {plan.badge}
                </span>
              )}

              <div>
                <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                <p className="text-xs text-[#A7A9AC] mt-1">{plan.subtitle}</p>

                <div className="mt-6 pb-6 border-b border-white/10 flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-bold text-white">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-xs text-[#A7A9AC]">{plan.period}</span>
                  )}
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-sm text-[#E5E4E2]">
                      <HiCheck
                        className={`w-4 h-4 shrink-0 ${
                          plan.featured ? 'text-[#E5C46B]' : 'text-[#A7A9AC]'
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(plan.name)}
                className={`mt-8 w-full py-3 rounded-lg text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  plan.featured
                    ? 'bg-gradient-to-r from-[#C8B08A] to-[#E5C46B] text-[#050505] hover:brightness-110'
                    : plan.name === 'Starter'
                    ? 'bg-white text-[#050505] hover:bg-[#E5E4E2]'
                    : 'bg-[#171717] border border-white/25 text-white hover:bg-white hover:text-[#050505]'
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
