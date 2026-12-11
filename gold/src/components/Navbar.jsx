import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiArrowRight, HiMenuAlt3, HiX } from 'react-icons/hi';
import AnimatedOddisseyLogo from './AnimatedOddisseyLogo';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Gold Rates', href: '#rates' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export function AuricLogo({ size = 'md', scrolled = false, variant = 'navbar' }) {
  const sizeClass = size === 'lg' ? 'w-12 h-12' : scrolled ? 'w-10 h-10' : 'w-11 h-11';
  const titleSize = size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl';

  return (
    <a href="#home" className="inline-flex items-center gap-3 group focus:outline-none">
      <AnimatedOddisseyLogo variant={variant} scrolled={scrolled} sizeClass={sizeClass} />
      <div className="flex flex-col leading-none">
        <span
          className={`font-['Cormorant_Garamond',serif] ${titleSize} font-bold tracking-[0.12em] bg-gradient-to-r from-[#E5E4E2] via-[#E5C46B] to-[#D4AF37] bg-clip-text text-transparent`}
        >
          ODDISSEY
        </span>
        <span className="text-[9px] tracking-[0.3em] uppercase text-[#A7A9AC] mt-1">
          Gold Exchange
        </span>
      </div>
    </a>
  );
}

export default function Navbar({ onEnquireClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].href.slice(1));
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(NAV_LINKS[i].href);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#050505]/92 backdrop-blur-md border-b border-[#D4AF37]/20 py-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.8)]'
          : 'bg-gradient-to-b from-[#050505]/95 via-[#050505]/60 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
        <AuricLogo scrolled={scrolled} />

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const active = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveSection(item.href)}
                className={`relative text-sm tracking-wide transition-colors duration-300 py-1 ${
                  active ? 'text-[#E5C46B] font-medium' : 'text-[#B8B8B8] hover:text-[#E5E4E2]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#D4AF37] to-[#E5C46B] transition-all duration-300 ${
                    active ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Desktop Enquire CTA */}
        <div className="hidden lg:flex items-center">
          <button
            type="button"
            onClick={onEnquireClick}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C46B] text-[#050505] text-sm font-semibold tracking-wide shadow-[0_4px_20px_rgba(212,175,55,0.28)] hover:shadow-[0_6px_28px_rgba(229,196,107,0.45)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            <span>Enquire Now</span>
            <HiArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2 rounded-lg border border-[#C0C0C0]/25 text-[#E5E4E2] hover:border-[#D4AF37]/60 hover:text-[#E5C46B] transition-colors cursor-pointer"
        >
          {mobileOpen ? <HiX className="w-5 h-5" /> : <HiMenuAlt3 className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden bg-[#0B0B0B]/98 backdrop-blur-md border-t border-b border-[#D4AF37]/20"
            aria-label="Mobile navigation"
          >
            <div className="px-6 py-6 flex flex-col gap-3.5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveSection(item.href);
                    setMobileOpen(false);
                  }}
                  className={`text-base py-1.5 border-b border-white/5 transition-colors ${
                    activeSection === item.href
                      ? 'text-[#E5C46B] font-medium'
                      : 'text-[#B8B8B8] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onEnquireClick();
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C46B] text-[#050505] text-sm font-semibold tracking-wide cursor-pointer"
              >
                <span>Enquire Now</span>
                <HiArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
