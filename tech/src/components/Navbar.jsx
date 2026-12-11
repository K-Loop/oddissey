import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import AnimatedOddisseyLogo from './AnimatedOddisseyLogo';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Electronics', href: '#electronics' },
  { label: 'Laptop Repair', href: '#repair' },
  { label: 'Why Us', href: '#about' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export const WHATSAPP_NUMBER = '919876543210';

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function TechAlckLogo({ size = 'md', scrolled = false, variant = 'navbar' }) {
  const sizeClass = size === 'lg' ? 'w-10 h-10' : scrolled ? 'w-7 h-7' : 'w-8 h-8';
  const textSize = size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <a href="#home" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <AnimatedOddisseyLogo
        variant={variant}
        scrolled={scrolled}
        monochrome
        sizeClass={sizeClass}
      />
      <span className={`${textSize} font-semibold tracking-tight text-white`}>
        Oddissey <span className="text-[#A7A9AC] font-normal">Tech</span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].href.slice(1));
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveHash(NAV_LINKS[i].href);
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
          ? 'bg-[#050505]/95 backdrop-blur-md border-b border-white/15 py-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.8)]'
          : 'bg-[#050505]/80 backdrop-blur-sm border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
        <TechAlckLogo scrolled={scrolled} />

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const active = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHash(link.href)}
                className={`relative text-sm transition-colors duration-200 py-1 ${
                  active ? 'text-white font-medium' : 'text-[#A7A9AC] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-white transition-all duration-300 ${
                    active ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Desktop WhatsApp CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href={buildWhatsAppUrl('Hello Oddissey Tech! I would like to enquire about electronics or laptop repair.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#050505] text-sm font-semibold hover:bg-[#E5E4E2] hover:-translate-y-0.5 transition-all duration-300"
          >
            <FaWhatsapp className="w-4 h-4" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2 rounded-lg border border-white/15 text-[#E5E4E2] hover:border-white/40 transition-colors cursor-pointer"
        >
          {mobileOpen ? <HiX className="w-5 h-5" /> : <HiMenuAlt3 className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28 }}
            className="lg:hidden overflow-hidden bg-[#0B0B0B]/98 backdrop-blur-md border-t border-b border-white/10"
            aria-label="Mobile navigation"
          >
            <div className="px-6 py-6 flex flex-col gap-3.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveHash(link.href);
                    setMobileOpen(false);
                  }}
                  className={`text-base py-1.5 border-b border-white/5 ${
                    activeHash === link.href ? 'text-white font-medium' : 'text-[#A7A9AC]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={buildWhatsAppUrl('Hello Oddissey Tech! I would like to enquire about electronics or laptop repair.')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-[#050505] text-sm font-semibold"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
