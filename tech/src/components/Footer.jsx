import React from 'react';
import { FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa';
import { TechAlckLogo, buildWhatsAppUrl } from './Navbar';
import DivisionSwitcher from './DivisionSwitcher';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Electronics', href: '#electronics' },
  { label: 'Laptop Repair', href: '#repair' },
  { label: 'Why Us', href: '#about' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export default function Footer({ onBookRepair, onReplayIntro, onNavigateDivision }) {
  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-12 pb-8 text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <TechAlckLogo size="lg" variant="footer" />
            <p className="text-xs text-[#A7A9AC] mt-1.5">
              Electronics Retail &amp; Certified Laptop Repair
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6" aria-label="Footer navigation">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-[#B8B8B8] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={buildWhatsAppUrl('Hello Oddissey Tech!')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-8 h-8 rounded-lg bg-[#111111] border border-white/15 flex items-center justify-center text-[#B8B8B8] hover:text-[#050505] hover:bg-white transition-colors"
            >
              <FaWhatsapp className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-lg bg-[#111111] border border-white/15 flex items-center justify-center text-[#B8B8B8] hover:text-[#050505] hover:bg-white transition-colors"
            >
              <FaInstagram className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-8 h-8 rounded-lg bg-[#111111] border border-white/15 flex items-center justify-center text-[#B8B8B8] hover:text-[#050505] hover:bg-white transition-colors"
            >
              <FaYoutube className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-[#A7A9AC]">
          <p>&copy; {new Date().getFullYear()} Oddissey Tech. All rights reserved.</p>
          <DivisionSwitcher current="tech" monochrome onNavigate={onNavigateDivision} />
          <div className="flex items-center gap-5">
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="text-white hover:underline cursor-pointer"
              >
                Replay Intro
              </button>
            )}
            <button
              type="button"
              onClick={onBookRepair}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Book Repair
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
