import React from 'react';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import Logo from './Logo';
import DivisionSwitcher from './DivisionSwitcher';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
];

function InstagramIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className}>
      <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2V3z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function YouTubeIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.5l5 2.5-5 2.5V9.5z" fill="currentColor" stroke="none" />
    </svg>
  );
}

const SOCIALS = [
  { name: 'Instagram', href: 'https://instagram.com', icon: InstagramIcon },
  { name: 'Facebook', href: 'https://facebook.com', icon: FacebookIcon },
  { name: 'YouTube', href: 'https://youtube.com', icon: YouTubeIcon },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/15550192834',
    icon: MessageCircle,
  },
];

export default function Footer({ onReplayIntro, onNavigateDivision }) {
  return (
    <footer className="bg-[#080808] border-t border-[#D4A017]/15 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Row: Brand, Links, Contact, Socials */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/8 items-start">
          {/* Brand */}
          <div className="md:col-span-4 space-y-3">
            <Logo variant="footer" />
            <p className="text-sm text-[#B8B2A6] leading-relaxed max-w-xs font-light">
              An exclusive men&apos;s sanctuary for precision barbering, bespoke beard sculpting, and restorative grooming.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#D4A017] font-medium mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#B8B2A6] hover:text-[#F5D477] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#D4A017] font-medium mb-4">
              Visit &amp; Contact
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#B8B2A6]">
              <MapPin className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
              <span>428 Atelier Avenue, Mayfair District</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#B8B2A6]">
              <Phone className="w-4 h-4 text-[#D4A017] shrink-0" />
              <a href="tel:+15550192834" className="hover:text-[#F5D477] transition-colors">
                +1 (555) 019-2834
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#B8B2A6]">
              <Clock className="w-4 h-4 text-[#D4A017] shrink-0" />
              <span>Tue – Sun: 10:00 AM – 8:00 PM</span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="md:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#D4A017] font-medium mb-4">
              Follow Us
            </h3>
            <div className="flex items-center gap-2.5">
              {SOCIALS.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="w-9 h-9 rounded-full bg-[#121212] border border-[#D4A017]/25 flex items-center justify-center text-[#B8B2A6] hover:text-[#080808] hover:bg-[#D4A017] hover:border-[#D4A017] transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Group Switcher */}
        <div className="pt-6 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-[#B8B2A6]/80">
          <p>&copy; {new Date().getFullYear()} Oddissey Salon. All rights reserved.</p>
          <DivisionSwitcher current="salon" onNavigate={onNavigateDivision} />
          <div className="flex items-center gap-4">
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="text-xs text-[#F5D477] hover:underline cursor-pointer"
              >
                Replay Intro
              </button>
            )}
            <p className="tracking-wide text-[#B8B2A6]">
              Sharp. Confident. You. <span className="text-[#D4A017]">&hearts;</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
