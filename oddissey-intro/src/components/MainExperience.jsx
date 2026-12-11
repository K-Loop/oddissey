import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaCoins, FaCut, FaMicrochip } from 'react-icons/fa';
import { HiArrowRight, HiRefresh } from 'react-icons/hi';
import AnimatedOddisseyLogo from './AnimatedOddisseyLogo';
import RouteTransitionLoader from './RouteTransitionLoader';
import ScrollProgressBar from './ScrollProgressBar';

function resolveDivisionUrl(subdomain, envUrl, localPort) {
  if (envUrl) return envUrl;
  if (typeof window === 'undefined') return `/${subdomain}/`;

  const { hostname, protocol } = window.location;

  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    const currentPort = window.location.port;
    if (currentPort && currentPort !== '4173' && currentPort !== '8888') {
      return `http://${hostname}:${localPort}`;
    }
    return `/${subdomain}/`;
  }

  if (!hostname.endsWith('netlify.app')) {
    const rootDomain = hostname.replace(/^www\./, '');
    return `${protocol}//${subdomain}.${rootDomain}`;
  }

  return `/${subdomain}/`;
}

const DIVISIONS = [
  {
    id: 'salon',
    name: 'Oddissey Salon',
    domainLabel: 'salon.oddissey',
    tag: "Men's Luxury Grooming",
    summary: 'Precision fades, bespoke beard sculpting, and royal hot-towel rituals.',
    icon: FaCut,
    monochrome: false,
    getUrl: () =>
      resolveDivisionUrl('salon', import.meta.env.VITE_SALON_URL, 5174),
  },
  {
    id: 'gold',
    name: 'Oddissey Gold',
    domainLabel: 'gold.oddissey',
    tag: 'Precious Metals Exchange',
    summary: 'Certified non-destructive XRF purity valuation and instant settlement.',
    icon: FaCoins,
    monochrome: false,
    getUrl: () =>
      resolveDivisionUrl('gold', import.meta.env.VITE_GOLD_URL, 5175),
  },
  {
    id: 'tech',
    name: 'Oddissey Tech',
    domainLabel: 'tech.oddissey',
    tag: 'Digital & AI Engineering',
    summary: 'Scalable cloud architecture, mobile apps, and intelligent enterprise systems.',
    icon: FaMicrochip,
    monochrome: true,
    getUrl: () =>
      resolveDivisionUrl('tech', import.meta.env.VITE_TECH_URL, 5176),
  },
];

export default function MainExperience({ onReplayIntro }) {
  const [scrolled, setScrolled] = useState(false);
  const [transitionTarget, setTransitionTarget] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLaunchDivision = (div) => {
    setTransitionTarget(div);
    const targetUrl = div.getUrl();
    setTimeout(() => {
      window.location.href = targetUrl;
    }, 950);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="min-h-screen bg-[#080808] text-white flex flex-col justify-between"
    >
      <ScrollProgressBar />

      {/* Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#080808]/95 backdrop-blur-md border-b border-[#D4AF37]/25 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.75)]'
            : 'bg-[#080808]/80 backdrop-blur-sm border-b border-[#D4AF37]/12 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          <a href="#top" className="inline-flex items-center gap-3 focus:outline-none">
            <AnimatedOddisseyLogo variant="navbar" scrolled={scrolled} />
            <span className="font-['Cormorant_Garamond',serif] text-xl sm:text-2xl font-semibold tracking-[0.22em] text-[#F5D477]">
              ODDISSEY
            </span>
          </a>

          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/35 text-xs uppercase tracking-[0.18em] text-[#E5C46B] hover:bg-[#D4AF37] hover:text-[#080808] transition-all duration-300 cursor-pointer"
          >
            <HiRefresh className="w-3.5 h-3.5" />
            <span>Replay Intro</span>
          </button>
        </div>
      </header>

      {/* Hero & Divisions Gateway */}
      <main id="top" className="flex-1 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
          <div className="text-center max-w-3xl mx-auto">
            <div className="mb-6 flex justify-center">
              <AnimatedOddisseyLogo variant="hero" />
            </div>

            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="inline-block text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-4"
            >
              Beyond The Ordinary.
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25 }}
              className="font-['Cormorant_Garamond',serif] text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.06] text-white"
            >
              Crafted for{' '}
              <span className="italic font-medium bg-gradient-to-r from-[#F5D477] via-[#D4AF37] to-[#B8860B] bg-clip-text text-transparent">
                Timeless
              </span>{' '}
              Excellence.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-5 text-sm sm:text-base text-[#B8B2A6] max-w-xl mx-auto font-light leading-relaxed"
            >
              Select an ODDISSEY division below to enter its dedicated experience.
            </motion.p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
            {DIVISIONS.map((div, idx) => {
              const Icon = div.icon;
              return (
                <motion.button
                  key={div.id}
                  type="button"
                  onClick={() => handleLaunchDivision(div)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative text-left rounded-2xl bg-[#111111] border border-[#D4AF37]/22 hover:border-[#F5D477]/65 p-7 transition-colors duration-300 flex flex-col justify-between cursor-pointer overflow-hidden"
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#D4AF37]/[0.06] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  <div className="relative">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-[#171717] border border-[#D4AF37]/30 flex items-center justify-center text-[#F5D477] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                        {div.tag}
                      </span>
                    </div>
                    <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-white group-hover:text-[#F5D477] transition-colors">
                      {div.name}
                    </h3>
                    <p className="mt-1 text-[11px] font-mono tracking-wider text-[#B8B2A6]/75">
                      {div.domainLabel}
                    </p>
                    <p className="mt-2.5 text-sm text-[#B8B2A6] leading-relaxed font-light">
                      {div.summary}
                    </p>
                  </div>

                  <div className="relative mt-6 pt-4 border-t border-white/8 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#E5C46B]">
                    <span>Enter {div.name.replace('Oddissey ', '')}</span>
                    <HiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#D4AF37]/15 py-8 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3">
            <AnimatedOddisseyLogo
              variant="footer"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="cursor-pointer"
            />
            <span className="font-['Cormorant_Garamond',serif] text-lg tracking-[0.2em] text-[#F5D477]">
              ODDISSEY
            </span>
          </div>
          <p className="text-xs text-[#B8B2A6]/80">
            &copy; {new Date().getFullYear()} ODDISSEY. Beyond The Ordinary.
          </p>
        </div>
      </footer>

      {/* Premium Route Transition Loader */}
      <RouteTransitionLoader
        isVisible={Boolean(transitionTarget)}
        label={transitionTarget ? `Entering ${transitionTarget.name}...` : ''}
        monochrome={transitionTarget?.monochrome}
      />
    </motion.div>
  );
}
