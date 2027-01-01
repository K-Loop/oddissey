import React from 'react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp, FaYoutube } from 'react-icons/fa';
import { HiLocationMarker, HiMail, HiPhone } from 'react-icons/hi';
import { AuricLogo } from './Navbar';
import DivisionSwitcher from './DivisionSwitcher';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Gold Rates', href: '#rates' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

const SOCIALS = [
  { name: 'Facebook', href: 'https://facebook.com', icon: FaFacebookF },
  { name: 'Instagram', href: 'https://instagram.com', icon: FaInstagram },
  { name: 'YouTube', href: 'https://youtube.com', icon: FaYoutube },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: FaLinkedinIn },
];

export default function Footer({ onReplayIntro, onNavigateDivision }) {
  return (
    <footer className="bg-[#050505] border-t border-[#D4AF37]/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#C0C0C0]/12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <AuricLogo size="lg" variant="footer" />
            <p className="text-sm text-[#B8B8B8] leading-relaxed max-w-xs font-light">
              International-grade precious metals exchange offering XRF-certified purity testing and instant payouts.
            </p>
            <a
              href="https://wa.me/917810002531?text=Hello%20Oddissey%20Gold%20Exchange%2C%20I%20would%20like%20a%20gold%20valuation."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] border border-[#D4AF37]/40 text-xs uppercase tracking-wider text-[#E5C46B] hover:bg-[#D4AF37] hover:text-[#050505] transition-all duration-300"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.24em] text-[#D4AF37] font-medium mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#B8B8B8] hover:text-[#E5C46B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.24em] text-[#D4AF37] font-medium mb-4">
              Get in Touch
            </h3>
            <div className="flex items-center gap-2.5 text-sm text-[#B8B8B8]">
              <HiPhone className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <a href="tel:+917810002531" className="hover:text-[#E5C46B] transition-colors">
                +91 78100 02531
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#B8B8B8]">
              <HiMail className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <a href="mailto:info@oddisey.in" className="hover:text-[#E5C46B] transition-colors">
                info@oddisey.in
              </a>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-[#B8B8B8]">
              <HiLocationMarker className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>No. 38, 1st Floor, Burkit Road, T. Nagar, Chennai - 17</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.24em] text-[#D4AF37] font-medium mb-4">
              Connect
            </h3>
            <div className="flex items-center gap-2.5">
              {SOCIALS.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="w-9 h-9 rounded-full bg-[#111111] border border-[#C0C0C0]/25 flex items-center justify-center text-[#B8B8B8] hover:text-[#050505] hover:bg-[#D4AF37] hover:border-[#D4AF37] transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-[#A7A9AC]">
          <p>&copy; {new Date().getFullYear()} Oddissey Gold Exchange. All rights reserved.</p>
          <DivisionSwitcher current="gold" onNavigate={onNavigateDivision} />
          <div className="flex items-center gap-4">
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="text-xs text-[#E5C46B] hover:underline cursor-pointer"
              >
                Replay Intro
              </button>
            )}
            <p>Obsidian &amp; Precious Metals Standard</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
