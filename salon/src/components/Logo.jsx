import React from 'react';
import AnimatedOddisseyLogo from './AnimatedOddisseyLogo';

export default function Logo({ className = '', scrolled = false, variant = 'navbar' }) {
  return (
    <a
      href="#home"
      className={`inline-flex items-center gap-3 group focus:outline-none ${className}`}
      aria-label="Oddissey Salon Home"
    >
      <AnimatedOddisseyLogo
        variant={variant}
        scrolled={scrolled}
        sizeClass={scrolled ? 'w-10 h-10' : 'w-11 h-11'}
      />

      <div className="flex flex-col leading-none">
        <span className="font-serif text-2xl sm:text-[26px] font-semibold tracking-[0.06em] text-gold-gradient uppercase">
          Oddissey
        </span>
        <span className="text-[9px] sm:text-[10px] tracking-[0.34em] uppercase text-[#B8B2A6] mt-0.5">
          Salon
        </span>
      </div>
    </a>
  );
}
