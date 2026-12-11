import React from 'react';
import { FaGithub, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { TechAlckLogo } from './Navbar';
import DivisionSwitcher from './DivisionSwitcher';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

const SOCIALS = [
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: FaLinkedinIn },
  { name: 'GitHub', href: 'https://github.com', icon: FaGithub },
  { name: 'YouTube', href: 'https://youtube.com', icon: FaYoutube },
  { name: 'X', href: 'https://x.com', icon: FaXTwitter },
  { name: 'Instagram', href: 'https://instagram.com', icon: FaInstagram },
];

export default function Footer({ onContactClick, onReplayIntro, onNavigateDivision }) {
  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <TechAlckLogo size="lg" variant="footer" />
            <p className="text-xs text-[#A7A9AC] mt-1.5">Innovate. Build. Grow.</p>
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
            {SOCIALS.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="w-8 h-8 rounded-lg bg-[#111111] border border-white/15 flex items-center justify-center text-[#B8B8B8] hover:text-[#050505] hover:bg-white transition-colors"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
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
            <a href="#faq" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <button
              type="button"
              onClick={onContactClick}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
