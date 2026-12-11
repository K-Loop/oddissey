import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaShoppingBag, FaWhatsapp } from 'react-icons/fa';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import AnimatedOddisseyLogo from './AnimatedOddisseyLogo';

export const WHATSAPP_NUMBER = '919876543210';

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function TechAlckLogo({ size = 'md', scrolled = false, variant = 'navbar', onClick }) {
  const sizeClass = size === 'lg' ? 'w-10 h-10' : scrolled ? 'w-7 h-7' : 'w-8 h-8';
  const textSize = size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 group focus:outline-none cursor-pointer"
    >
      <AnimatedOddisseyLogo
        variant={variant}
        scrolled={scrolled}
        monochrome
        sizeClass={sizeClass}
      />
      <span className={`${textSize} font-semibold tracking-tight text-white`}>
        Oddissey <span className="text-[#A7A9AC] font-normal">Tech</span>
      </span>
    </button>
  );
}

export default function Navbar({ activePage = 'home', bagCount = 0, onNavigatePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'store', label: 'Store (Black)' },
    { id: 'service', label: 'Service (White)' },
  ];

  const handlePageClick = (pageId) => {
    setMobileOpen(false);
    if (onNavigatePage) onNavigatePage(pageId);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#050505]/95 backdrop-blur-md border-b border-white/15 py-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.8)]'
          : 'bg-[#050505]/85 backdrop-blur-sm border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
        <TechAlckLogo scrolled={scrolled} onClick={() => handlePageClick('home')} />

        {/* Desktop Page Switcher + Section Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePageClick(item.id)}
                className={`relative text-sm transition-colors duration-200 py-1 cursor-pointer ${
                  active ? 'text-white font-semibold' : 'text-[#A7A9AC] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-white transition-all duration-300 ${
                    active ? 'w-full' : 'w-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Desktop Bag + WhatsApp CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {bagCount > 0 && (
            <button
              type="button"
              onClick={() => handlePageClick('store')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/25 bg-[#111111] text-white text-xs font-medium hover:border-white/60 transition-colors cursor-pointer"
            >
              <FaShoppingBag className="w-3.5 h-3.5" />
              <span>Bag ({bagCount})</span>
            </button>
          )}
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
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handlePageClick(item.id)}
                  className={`text-left text-base py-1.5 border-b border-white/5 cursor-pointer ${
                    activePage === item.id ? 'text-white font-semibold' : 'text-[#A7A9AC]'
                  }`}
                >
                  {item.label}
                </button>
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
