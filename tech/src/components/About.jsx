import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiArrowRight, HiOutlineRocketLaunch, HiOutlineStar, HiOutlineUsers } from 'react-icons/hi2';
import AnimatedOddisseyLogo from './AnimatedOddisseyLogo';

const METRICS = [
  { value: '5+', label: 'Years of Experience', icon: HiOutlineRocketLaunch },
  { value: '1K+', label: 'Happy Clients', icon: HiOutlineUsers },
  { value: '4.9/5', label: 'Client Satisfaction', icon: HiOutlineStar },
];

export default function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="relative py-20 sm:py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12"
        >
          {/* Left Studio Architectural Visual */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden bg-[#111111] border border-white/15 p-8 sm:p-10 aspect-[4/3] flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
              {/* Architectural LED Light Lines */}
              <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
                <div className="absolute top-6 left-6 right-6 h-px bg-gradient-to-r from-white/50 via-white/15 to-transparent" />
                <div className="absolute top-6 left-1/3 w-px h-24 bg-gradient-to-b from-white/40 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black to-transparent" />
              </div>

              <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#A7A9AC]">
                <span>Engineering Studio</span>
                <span className="px-2.5 py-1 rounded-full bg-[#171717] border border-white/15 text-white">
                  Est. 2021
                </span>
              </div>

              <div className="relative z-10 my-auto text-center">
                <div className="mb-3 flex justify-center">
                  <AnimatedOddisseyLogo variant="section" monochrome sizeClass="w-16 h-16" />
                </div>
                <p className="font-['Cormorant_Garamond',serif] text-2xl font-semibold tracking-wide text-white">
                  Oddissey Atelier
                </p>
                <p className="text-xs text-[#A7A9AC] mt-1">Architecture &bull; Cloud &bull; AI</p>
              </div>

              <div className="relative z-10 flex items-center justify-between text-xs text-[#B8B8B8] border-t border-white/10 pt-3">
                <span>SOC-2 Ready Workflows</span>
                <span className="text-white font-medium">Global Delivery</span>
              </div>
            </div>
          </div>

          {/* Center Copy */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="text-xs uppercase tracking-[0.22em] text-[#A7A9AC]">
                About Oddissey
              </span>
              <span className="w-8 h-px bg-white/30" />
            </div>

            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-white leading-tight">
              Building the Future with Innovation
            </h2>

            <p className="mt-4 text-sm text-[#B8B8B8] leading-relaxed font-light">
              We are a passionate team of engineers, designers, and AI architects dedicated to crafting resilient digital products that help modern businesses scale.
            </p>

            {expanded && (
              <p className="mt-3 text-xs text-[#A7A9AC] leading-relaxed border-l-2 border-white/30 pl-3">
                From zero-to-one MVP launches to high-throughput cloud migrations, our squads ship production code with automated testing, CI/CD, and 24/7 observability.
              </p>
            )}

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#050505] text-sm font-semibold hover:bg-[#E5E4E2] transition-colors cursor-pointer"
            >
              <span>{expanded ? 'Show Less' : 'Know More'}</span>
              <HiArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Vertical Metrics */}
          <div className="lg:col-span-3 space-y-6 lg:border-l lg:border-white/10 lg:pl-8">
            {METRICS.map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.label} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#111111] border border-white/15 flex items-center justify-center text-[#E5E4E2] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white leading-none">{m.value}</p>
                    <p className="text-xs text-[#A7A9AC] mt-1">{m.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
