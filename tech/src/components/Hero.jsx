import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { HiArrowRight, HiPlay } from 'react-icons/hi';

const CLIENT_BADGES = ['AM', 'SR', 'RV', 'DK'];

export default function Hero({ onWatchDemo }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tech-hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.11,
        ease: 'power3.out',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[92vh] flex items-center bg-[#050505] overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      {/* Subtle Monochrome Radial Glow & Silk Wave Lines */}
      <div
        className="pointer-events-none absolute right-[12%] top-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full bg-white/[0.06] blur-[120px]"
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-40 opacity-30"
        viewBox="0 0 1440 160"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 110C320 45 580 145 920 90C1140 55 1310 75 1440 105"
          stroke="url(#hero-silver-wave)"
          strokeWidth="1.2"
        />
        <defs>
          <linearGradient id="hero-silver-wave" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#E5E4E2" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="tech-hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111111] border border-white/15 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span className="text-[11px] tracking-[0.2em] uppercase text-[#E5E4E2]">
                Innovate &bull; Build &bull; Grow
              </span>
            </div>

            <h1 className="tech-hero-stagger font-['Cormorant_Garamond',serif] text-5xl sm:text-6xl lg:text-7xl xl:text-[78px] font-semibold leading-[1.02] tracking-tight text-white">
              Turn Ideas
              <br />
              into{' '}
              <span className="italic font-medium bg-gradient-to-r from-white via-[#E5E4E2] to-[#A7A9AC] bg-clip-text text-transparent">
                Reality
              </span>
            </h1>

            <p className="tech-hero-stagger mt-6 text-base sm:text-lg text-[#B8B8B8] max-w-md mx-auto lg:mx-0 leading-relaxed font-light">
              Cutting-edge technology. Scalable solutions. A smarter tomorrow engineered for ambitious teams.
            </p>

            <div className="tech-hero-stagger mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#services"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#050505] text-sm font-semibold tracking-wide hover:bg-[#E5E4E2] hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Explore Services</span>
                <HiArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onWatchDemo}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/25 bg-[#111111]/80 text-white text-sm font-medium hover:border-white/60 hover:bg-[#171717] transition-all duration-300 cursor-pointer"
              >
                <HiPlay className="w-4 h-4 text-[#E5E4E2]" />
                <span>Watch Demo</span>
              </button>
            </div>

            {/* Trusted Avatar Stack */}
            <div className="tech-hero-stagger mt-10 flex items-center justify-center lg:justify-start gap-3">
              <div className="flex -space-x-2.5">
                {CLIENT_BADGES.map((initials) => (
                  <span
                    key={initials}
                    className="w-8 h-8 rounded-full bg-[#171717] border border-white/25 flex items-center justify-center text-[11px] font-semibold text-[#E5E4E2]"
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <p className="text-xs text-[#A7A9AC]">
                Trusted by <span className="text-white font-medium">10K+</span> happy clients
              </p>
            </div>
          </div>

          {/* Right Sleek Hardware + Orbital Ring + 99.9% Uptime Card */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px] flex items-center justify-center py-6">
              {/* Glowing Monochrome Orbital Ring */}
              <div
                className="w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-white/40 shadow-[0_0_80px_rgba(255,255,255,0.18),inset_0_0_50px_rgba(255,255,255,0.08)] flex items-center justify-center relative"
                aria-hidden="true"
              >
                <div className="w-[82%] h-[82%] rounded-full border border-white/10" />
              </div>

              {/* Sleek Dark-Metallic Laptop Mockup */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.2 }}
                className="absolute inset-x-4 sm:inset-x-8 top-1/2 -translate-y-1/2"
              >
                <div className="rounded-t-2xl bg-[#111111] border border-white/20 p-2.5 shadow-[0_24px_70px_rgba(0,0,0,0.9)]">
                  <div className="rounded-xl bg-gradient-to-br from-[#171717] via-[#0B0B0B] to-[#050505] border border-white/10 p-5 sm:p-6">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#A7A9AC]">
                        Oddissey Cloud Core
                      </span>
                    </div>

                    {/* Stylized Abstract Wave & Telemetry UI */}
                    <div className="space-y-3">
                      <div className="h-24 rounded-lg bg-[#050505] border border-white/10 p-3 flex items-end gap-2">
                        {[38, 62, 48, 84, 72, 95, 78, 88, 64, 92].map((h, i) => (
                          <motion.div
                            key={i}
                            initial={{ scaleY: 0.3 }}
                            animate={{ scaleY: [0.65, 1, 0.72] }}
                            transition={{
                              duration: 2.4,
                              delay: i * 0.12,
                              repeat: Infinity,
                              repeatType: 'reverse',
                              ease: 'easeInOut',
                            }}
                            style={{ height: `${h}%` }}
                            className="flex-1 origin-bottom rounded-t bg-gradient-to-t from-white/15 to-white/75"
                          />
                        ))}
                      </div>
                      <div className="grid grid-cols-3 gap-2.5 text-[11px]">
                        <div className="rounded-lg bg-[#0B0B0B] border border-white/10 p-2.5">
                          <span className="text-[#A7A9AC] block">Latency</span>
                          <span className="text-white font-semibold">12 ms</span>
                        </div>
                        <div className="rounded-lg bg-[#0B0B0B] border border-white/10 p-2.5">
                          <span className="text-[#A7A9AC] block">Deploy</span>
                          <span className="text-white font-semibold">0.8 s</span>
                        </div>
                        <div className="rounded-lg bg-[#0B0B0B] border border-white/10 p-2.5">
                          <span className="text-[#A7A9AC] block">Status</span>
                          <span className="text-[#E5E4E2] font-semibold">Optimal</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Laptop Base Lip */}
                <div className="h-3 mx-auto w-[104%] -ml-[2%] rounded-b-xl bg-gradient-to-b from-[#2A2A2A] to-[#111111] border-x border-b border-white/20" />
              </motion.div>

              {/* Floating 99.9% Uptime Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="absolute top-2 right-0 sm:-right-2 rounded-2xl bg-[#111111]/95 backdrop-blur-md border border-white/20 px-4 py-3 shadow-[0_14px_34px_rgba(0,0,0,0.85)]"
              >
                <div className="flex items-end gap-3">
                  <div>
                    <p className="font-['Cormorant_Garamond',serif] text-3xl font-bold text-white leading-none">
                      99.9%
                    </p>
                    <p className="text-[11px] text-[#A7A9AC] mt-1">Uptime SLA</p>
                  </div>
                  <div className="flex items-end gap-1 h-6 pb-0.5" aria-hidden="true">
                    <span className="w-1 h-2 bg-white/40 rounded-full" />
                    <span className="w-1 h-3.5 bg-white/60 rounded-full" />
                    <span className="w-1 h-5 bg-white/80 rounded-full" />
                    <span className="w-1 h-6 bg-white rounded-full" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
