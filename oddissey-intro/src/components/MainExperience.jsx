import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaCoins, FaCut, FaMicrochip } from 'react-icons/fa';
import { HiArrowRight, HiChevronDown, HiExternalLink, HiLocationMarker, HiPhone, HiRefresh, HiSearch, HiX } from 'react-icons/hi';
import AnimatedOddisseyLogo from './AnimatedOddisseyLogo';
import RouteTransitionLoader from './RouteTransitionLoader';
import ScrollProgressBar from './ScrollProgressBar';

function resolveDivisionUrl(subdomain, envUrl, localPort) {
  if (envUrl) return envUrl;
  if (typeof window === 'undefined') return `/${subdomain}/`;

  const { hostname } = window.location;

  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    const currentPort = window.location.port;
    if (currentPort && currentPort !== '4173' && currentPort !== '8888') {
      return `http://${hostname}:${localPort}`;
    }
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

const DEFAULT_ALL_BRANCHES = {
  salon: [
    {
      id: 'sal-ashok-nagar',
      city: 'Chennai',
      name: 'Oddissey Salon — Ashok Nagar',
      address: 'Ashok Nagar, Chennai, Tamil Nadu',
      phone: '+91 79715 49236',
      hours: 'Tue - Sun: 10:00 AM - 8:00 PM',
      mapUrl: 'https://maps.app.goo.gl/61xtsaZFfZjsvSTv8',
    },
    {
      id: 'sal-mandaveli',
      city: 'Chennai',
      name: 'Oddissey Salon — Mandaveli',
      address: 'Mandaveli, Chennai, Tamil Nadu',
      phone: '+91 79715 49236',
      hours: 'Tue - Sun: 10:00 AM - 8:00 PM',
      mapUrl: 'https://maps.app.goo.gl/999Ns4KzVpNuCRsr7',
    },
    {
      id: 'sal-west-mambalam',
      city: 'Chennai',
      name: 'Oddissey Salon — West Mambalam',
      address: 'West Mambalam, Chennai, Tamil Nadu',
      phone: '+91 79715 49236',
      hours: 'Tue - Sun: 10:00 AM - 8:00 PM',
      mapUrl: 'https://maps.app.goo.gl/6eFLpCeMZ8xjwngw6',
    },
  ],
  tech: [
    {
      id: 'tech-chennai',
      city: 'Chennai',
      name: 'Oddissey Tech Store & Service Lab — Chennai',
      address: 'No. 38, 1st Floor, Burkit Road, T. Nagar, Chennai - 17',
      phone: '+91 78100 02531',
      hours: 'Mon - Sun: 10:00 AM - 8:30 PM',
      mapUrl: 'https://share.google/7DUWLSN0HxkCCPnTy',
    },
  ],
  gold: [
    {
      id: 'gold-chennai',
      city: 'Chennai',
      name: 'Oddissey Gold Exchange — Chennai',
      address: 'No. 38, 1st Floor, Burkit Road, T. Nagar, Chennai - 17',
      phone: '+91 78100 02531',
      hours: 'Mon - Sun: 10:00 AM - 8:00 PM',
      mapUrl: 'https://share.google/7DUWLSN0HxkCCPnTy',
    },
  ],
};

const BRAND_FAQS = [
  {
    q: 'What is ODDISSEY and what businesses operate under it?',
    a: 'ODDISSEY (also searched as Oddesy, Odissey, Odyssey, or Oddisey) is a parent brand operating three specialized businesses: Oddissey Salon (exclusive men’s grooming), Oddissey Tech (laptop & TV repair plus AE Smart TVs, Zebronics speakers & CPU cabinets), and Oddissey Gold (old gold buying and pledged gold release assistance).',
  },
  {
    q: 'Does Oddissey operate a men’s-only salon?',
    a: 'Yes. Oddissey Salon is exclusively a men’s salon offering men’s haircuts, beard sculpting, hot-towel straight-razor shaves, hair treatments, and groom packages across Ashok Nagar, Mandaveli, and West Mambalam in Chennai.',
  },
  {
    q: 'Does Oddissey provide laptop and TV repair services?',
    a: 'Yes. Oddissey Tech provides laptop chip-level motherboard, screen, and battery repairs as well as Smart TV panel, backlight, power/T-Con board, and WebOS/Android/Google TV software repairs, alongside selling AE Smart TVs, Zebronics speakers & woofers, and CPU cabinets.',
  },
  {
    q: 'Does Oddissey buy old gold and assist with pledged gold release?',
    a: 'Yes. Oddissey Gold purchases old, unused, and broken gold jewellery, gold coins, and gold bars after transparent purity and weight evaluation, and assists customers with releasing pledged gold from banks and NBFCs.',
  },
  {
    q: 'Where can I find all Oddissey branches?',
    a: 'Use the All Locations & Branch Directory below to filter by Oddissey Salon, Oddissey Tech, or Oddissey Gold and open live Google Maps directions for Ashok Nagar, Mandaveli, West Mambalam, and our Chennai Tech & Gold hub.',
  },
];

function loadAllDivisionBranches() {
  let source = DEFAULT_ALL_BRANCHES;
  try {
    const raw = localStorage.getItem('oddissey_admin_demo_db_v2');
    if (raw) {
      const parsed = JSON.parse(raw);
      source = {
        salon: parsed?.salon?.branches?.length ? parsed.salon.branches : DEFAULT_ALL_BRANCHES.salon,
        tech: parsed?.tech?.branches?.length ? parsed.tech.branches : DEFAULT_ALL_BRANCHES.tech,
        gold: parsed?.gold?.branches?.length ? parsed.gold.branches : DEFAULT_ALL_BRANCHES.gold,
      };
    }
  } catch {
    // Fallback
  }
  return [
    ...source.salon.map((b) => ({ ...b, division: 'salon', divisionLabel: 'Oddissey Salon' })),
    ...source.tech.map((b) => ({ ...b, division: 'tech', divisionLabel: 'Oddissey Tech' })),
    ...source.gold.map((b) => ({ ...b, division: 'gold', divisionLabel: 'Oddissey Gold' })),
  ];
}

export default function MainExperience({ onReplayIntro }) {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [transitionTarget, setTransitionTarget] = useState(null);
  const [allBranches, setAllBranches] = useState(() => loadAllDivisionBranches());
  const [branchFilter, setBranchFilter] = useState('all');
  const [branchQuery, setBranchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const [legalModal, setLegalModal] = useState(null);

  useEffect(() => {
    const sync = () => setAllBranches(loadAllDivisionBranches());
    window.addEventListener('storage', sync);
    window.addEventListener('focus', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('focus', sync);
    };
  }, []);

  const filteredBranches = useMemo(() => {
    const q = branchQuery.trim().toLowerCase();
    return allBranches.filter((b) => {
      if (branchFilter !== 'all' && b.division !== branchFilter) return false;
      if (!q) return true;
      return (
        (b.name || '').toLowerCase().includes(q) ||
        (b.address || '').toLowerCase().includes(q) ||
        (b.city || '').toLowerCase().includes(q) ||
        (b.divisionLabel || '').toLowerCase().includes(q)
      );
    });
  }, [allBranches, branchFilter, branchQuery]);

  const activeTheme = HOVER_THEMES[hoveredId] || HOVER_THEMES.default;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    const clearLoader = () => setTransitionTarget(null);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pageshow', clearLoader);
    window.addEventListener('pagehide', clearLoader);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pageshow', clearLoader);
      window.removeEventListener('pagehide', clearLoader);
    };
  }, []);

  const handleLaunchDivision = (div) => {
    setTransitionTarget(div);
    const targetUrl = div.getUrl();
    setTimeout(() => {
      window.location.href = targetUrl;
    }, 300);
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

          {/* Centralized Location & Branch Directory */}
          <section id="locations" className="mt-24 pt-16 border-t border-white/10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4AF37]">
                  Centralized Branch Directory ({filteredBranches.length})
                </span>
                <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-white mt-2">
                  All ODDISSEY Locations
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-full bg-[#111111] border border-white/12">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'salon', label: 'Salon' },
                    { id: 'tech', label: 'Tech' },
                    { id: 'gold', label: 'Gold' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setBranchFilter(tab.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        branchFilter === tab.id
                          ? 'bg-[#D4AF37] text-[#050505]'
                          : 'text-[#B8B2A6] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <HiSearch className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={branchQuery}
                    onChange={(e) => setBranchQuery(e.target.value)}
                    placeholder="Search Ashok Nagar, Mandaveli..."
                    className="w-full sm:w-64 pl-10 pr-4 py-2 rounded-full bg-[#111111] border border-white/15 text-xs text-white placeholder:text-[#B8B2A6]/60 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredBranches.map((branch) => {
                const divObj = DIVISIONS.find((d) => d.id === branch.division);
                return (
                  <div
                    key={`${branch.division}-${branch.id}`}
                    className="rounded-2xl bg-[#111111]/90 border border-white/12 hover:border-[#D4AF37]/50 p-6 flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[10px] uppercase tracking-[0.2em] px-2.5 py-0.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#F5D477]">
                          {branch.divisionLabel}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider text-[#B8B2A6]">
                          {branch.city}
                        </span>
                      </div>
                      <h3 className="font-['Cormorant_Garamond',serif] text-xl font-semibold text-white">
                        {branch.name}
                      </h3>
                      <p className="mt-2.5 flex items-start gap-2 text-xs text-[#B8B2A6]">
                        <HiLocationMarker className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{branch.address}</span>
                      </p>
                      <p className="mt-2 flex items-center gap-2 text-xs text-[#E5E4E2]">
                        <HiPhone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span>{branch.phone}</span>
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs">
                      <a
                        href={branch.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#F5D477] hover:underline"
                      >
                        <span>Directions</span>
                        <HiExternalLink className="w-3.5 h-3.5" />
                      </a>
                      {divObj && (
                        <button
                          type="button"
                          onClick={() => handleLaunchDivision(divObj)}
                          className="inline-flex items-center gap-1 text-white hover:text-[#F5D477] cursor-pointer"
                        >
                          <span>Visit Division</span>
                          <HiArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Parent Brand AEO FAQ */}
          <section id="faq" className="mt-20 pt-16 border-t border-white/10">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-10">
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4AF37]">
                  About ODDISSEY &amp; FAQs
                </span>
                <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-white mt-2">
                  Questions About Our Ecosystem
                </h2>
              </div>

              <div className="space-y-3">
                {BRAND_FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="rounded-2xl bg-[#111111] border border-white/12 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-medium text-white">
                          {item.q}
                        </span>
                        <HiChevronDown
                          className={`w-4 h-4 text-[#D4AF37] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-xs sm:text-sm text-[#B8B2A6] leading-relaxed border-t border-white/10 pt-3">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{ borderColor: activeTheme.borderColor }}
        className="relative z-10 border-t py-8 transition-colors duration-500"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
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

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#B8B2A6]">
            <a href="#locations" className="hover:text-white">All Locations</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-white">Sitemap</a>
            <button type="button" onClick={() => setLegalModal('privacy')} className="hover:text-white cursor-pointer">
              Privacy Policy
            </button>
            <button type="button" onClick={() => setLegalModal('terms')} className="hover:text-white cursor-pointer">
              Terms
            </button>
          </div>

          <p className="text-xs text-[#B8B2A6]/80">
            &copy; {new Date().getFullYear()} ODDISSEY. Beyond The Ordinary.
          </p>
        </div>
      </footer>

      {/* Privacy & Terms Modal */}
      <AnimatePresence>
        {legalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalModal(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-[#111111] border border-[#D4AF37]/30 p-6 sm:p-8 text-sm text-[#B8B2A6] space-y-4"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-white">
                  {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
                </h3>
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="text-[#B8B2A6] hover:text-white cursor-pointer"
                >
                  <HiX className="w-5 h-5" />
                </button>
              </div>
              {legalModal === 'privacy' ? (
                <p className="leading-relaxed text-xs sm:text-sm">
                  ODDISSEY collects enquiry details (name, phone number, city, and requested service) solely to coordinate appointments, repair diagnostics, or gold valuation visits across Oddissey Salon, Oddissey Tech, and Oddissey Gold. We never request bank passwords or OTPs.
                </p>
              ) : (
                <p className="leading-relaxed text-xs sm:text-sm">
                  All Salon appointments, Tech repair estimates, and Gold valuations are subject to in-branch verification, applicable market rates, and KYC/regulatory guidelines where required. Indicative rates shown online are for reference only.
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Premium Route Transition Loader */}
      <RouteTransitionLoader
        isVisible={Boolean(transitionTarget)}
        label={transitionTarget ? `Entering ${transitionTarget.name}...` : ''}
        monochrome={transitionTarget?.monochrome}
      />
    </motion.div>
  );
}
