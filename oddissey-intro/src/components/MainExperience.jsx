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
    const rootDomain = hostname.replace(/^(www|salon|gold|tech)\./, '');
    return `${protocol}//${subdomain}.${rootDomain}`;
  }

  return `/${subdomain}/`;
}

const DIVISIONS = [
  {
    id: 'salon',
    name: 'Oddissey Salon',
    domainLabel: 'salon.oddissey',
    tag: 'Style. Craft. Legacy.',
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
    tag: 'Electronics & Laptop Lab',
    summary: 'Smart TVs, PC cabinets & speakers via WhatsApp, plus certified laptop repair.',
    icon: FaMicrochip,
    monochrome: true,
    getUrl: () =>
      resolveDivisionUrl('tech', import.meta.env.VITE_TECH_URL, 5176),
  },
];

const HOVER_THEMES = {
  default: {
    pageBg: '#080808',
    ambientGlow: 'radial-gradient(circle at 50% 35%, rgba(212,175,55,0.12) 0%, transparent 65%)',
    accentText: '#D4AF37',
    brandText: '#F5D477',
    headlineGradient: 'from-[#F5D477] via-[#D4AF37] to-[#B8860B]',
    borderColor: 'rgba(212,175,55,0.22)',
    monochrome: false,
  },
  salon: {
    pageBg: '#0A0805',
    ambientGlow: 'radial-gradient(circle at 50% 35%, rgba(212,160,23,0.22) 0%, rgba(245,212,119,0.06) 45%, transparent 72%)',
    accentText: '#F5D477',
    brandText: '#F5D477',
    headlineGradient: 'from-[#FFF1C2] via-[#F5D477] to-[#D4A017]',
    borderColor: 'rgba(245,212,119,0.38)',
    monochrome: false,
  },
  gold: {
    pageBg: '#050505',
    ambientGlow: 'radial-gradient(circle at 50% 35%, rgba(229,228,226,0.16) 0%, rgba(212,175,55,0.16) 42%, transparent 72%)',
    accentText: '#E5E4E2',
    brandText: '#E5C46B',
    headlineGradient: 'from-[#FFFFFF] via-[#E5E4E2] to-[#D4AF37]',
    borderColor: 'rgba(229,228,226,0.38)',
    monochrome: false,
  },
  tech: {
    pageBg: '#050505',
    ambientGlow: 'radial-gradient(circle at 50% 35%, rgba(255,255,255,0.18) 0%, rgba(192,192,192,0.06) 45%, transparent 72%)',
    accentText: '#FFFFFF',
    brandText: '#FFFFFF',
    headlineGradient: 'from-[#FFFFFF] via-[#E5E4E2] to-[#A7A9AC]',
    borderColor: 'rgba(255,255,255,0.35)',
    monochrome: true,
  },
};

export default function MainExperience({ onReplayIntro }) {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [transitionTarget, setTransitionTarget] = useState(null);

  const activeTheme = HOVER_THEMES[hoveredId] || HOVER_THEMES.default;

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
      style={{ backgroundColor: activeTheme.pageBg }}
      className="relative min-h-screen text-white flex flex-col justify-between transition-colors duration-700 overflow-hidden"
    >
      <ScrollProgressBar monochrome={activeTheme.monochrome} />

      {/* Dynamic Ambient Atmosphere Layer */}
      <div
        className="pointer-events-none fixed inset-0 transition-all duration-700"
        style={{ background: activeTheme.ambientGlow }}
        aria-hidden="true"
      />

      {/* Navbar */}
      <header
        style={{ borderColor: activeTheme.borderColor }}
        className={`sticky top-0 z-40 transition-all duration-500 border-b ${
          scrolled
            ? 'bg-[#080808]/95 backdrop-blur-md py-3 shadow-[0_10px_30px_rgba(0,0,0,0.75)]'
            : 'bg-[#080808]/75 backdrop-blur-sm py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          <a href="#top" className="inline-flex items-center gap-3 focus:outline-none">
            <AnimatedOddisseyLogo
              variant="navbar"
              scrolled={scrolled}
              monochrome={activeTheme.monochrome}
            />
            <span
              style={{ color: activeTheme.brandText }}
              className="font-['Cormorant_Garamond',serif] text-xl sm:text-2xl font-semibold tracking-[0.22em] transition-colors duration-500"
            >
              ODDISSEY
            </span>
          </a>

          <button
            type="button"
            onClick={onReplayIntro}
            style={{
              borderColor: activeTheme.borderColor,
              color: activeTheme.brandText,
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs uppercase tracking-[0.18em] hover:bg-white hover:text-[#050505] transition-all duration-300 cursor-pointer"
          >
            <HiRefresh className="w-3.5 h-3.5" />
            <span>Replay Intro</span>
          </button>
        </div>
      </header>

      {/* Hero & Divisions Gateway */}
      <main id="top" className="relative z-10 flex-1 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
          <div className="text-center max-w-3xl mx-auto">
            <div className="mb-6 flex justify-center">
              <AnimatedOddisseyLogo variant="hero" monochrome={activeTheme.monochrome} />
            </div>

            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              style={{ color: activeTheme.accentText }}
              className="inline-block text-xs uppercase tracking-[0.3em] mb-4 transition-colors duration-500"
            >
              {hoveredId === 'salon'
                ? 'Style. Craft. Legacy.'
                : hoveredId === 'gold'
                ? 'Certified Precious Metals Exchange'
                : hoveredId === 'tech'
                ? 'Electronics Store & Laptop Lab'
                : 'Beyond The Ordinary.'}
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25 }}
              className="font-['Cormorant_Garamond',serif] text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.06] text-white"
            >
              Crafted for{' '}
              <span
                className={`italic font-medium bg-gradient-to-r ${activeTheme.headlineGradient} bg-clip-text text-transparent transition-all duration-500`}
              >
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
              Hover to preview each division&apos;s atmosphere, or select a destination below to enter.
            </motion.p>
          </div>

          <div
            className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5"
            onMouseLeave={() => setHoveredId(null)}
          >
            {DIVISIONS.map((div, idx) => {
              const Icon = div.icon;
              const isHovered = hoveredId === div.id;
              const isDimmed = hoveredId !== null && !isHovered;

              return (
                <motion.button
                  key={div.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(div.id)}
                  onFocus={() => setHoveredId(div.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => handleLaunchDivision(div)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    borderColor: isHovered
                      ? div.monochrome
                        ? 'rgba(255,255,255,0.75)'
                        : 'rgba(245,212,119,0.75)'
                      : activeTheme.borderColor,
                  }}
                  className={`group relative text-left rounded-2xl bg-[#111111]/90 backdrop-blur-sm border p-7 transition-all duration-500 flex flex-col justify-between cursor-pointer overflow-hidden ${
                    isDimmed ? 'opacity-60' : 'opacity-100'
                  }`}
                >
                  <div className="relative">
                    <div className="mb-5 flex items-center justify-between">
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 ${
                          div.monochrome
                            ? 'bg-white text-[#050505] border-white/40'
                            : 'bg-[#171717] text-[#F5D477] border-[#D4AF37]/35'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[10px] uppercase tracking-[0.22em] ${
                          div.monochrome ? 'text-[#E5E4E2]' : 'text-[#D4AF37]'
                        }`}
                      >
                        {div.tag}
                      </span>
                    </div>
                    <h3
                      className={`font-['Cormorant_Garamond',serif] text-2xl font-semibold transition-colors ${
                        div.monochrome
                          ? 'text-white'
                          : 'text-white group-hover:text-[#F5D477]'
                      }`}
                    >
                      {div.name}
                    </h3>
                    <p className="mt-1 text-[11px] font-mono tracking-wider text-[#B8B2A6]/75">
                      {div.domainLabel}
                    </p>
                    <p className="mt-2.5 text-sm text-[#B8B2A6] leading-relaxed font-light">
                      {div.summary}
                    </p>
                  </div>

                  <div
                    className={`relative mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs uppercase tracking-[0.2em] ${
                      div.monochrome ? 'text-white' : 'text-[#E5C46B]'
                    }`}
                  >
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
      <footer
        style={{ borderColor: activeTheme.borderColor }}
        className="relative z-10 border-t py-8 transition-colors duration-500"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3">
            <AnimatedOddisseyLogo
              variant="footer"
              monochrome={activeTheme.monochrome}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="cursor-pointer"
            />
            <span
              style={{ color: activeTheme.brandText }}
              className="font-['Cormorant_Garamond',serif] text-lg tracking-[0.2em] transition-colors duration-500"
            >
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
