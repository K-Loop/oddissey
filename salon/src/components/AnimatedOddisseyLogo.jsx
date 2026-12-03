import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import oddisseyLogo from '../assets/oddissey-logo.png';

/**
 * Website-wide animated ODDISSEY logo system.
 * Uses the exact official logo asset without redrawing or distorting proportions.
 * Variants: 'navbar' | 'hero' | 'section' | 'footer' | 'loader'
 */
export default function AnimatedOddisseyLogo({
  variant = 'navbar',
  scrolled = false,
  monochrome = false,
  sizeClass = '',
  className = '',
  onClick,
}) {
  const sweepRef = useRef(null);
  const ringRef = useRef(null);
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      if (variant === 'navbar' && sweepRef.current) {
        gsap.fromTo(
          sweepRef.current,
          { xPercent: -150, opacity: 0 },
          {
            xPercent: 220,
            opacity: 0.75,
            duration: 1.4,
            delay: 0.35,
            ease: 'power2.inOut',
            repeat: -1,
            repeatDelay: 5.5,
          }
        );
      }

      if (variant === 'hero' && sweepRef.current) {
        gsap.fromTo(
          sweepRef.current,
          { xPercent: -160, opacity: 0 },
          {
            xPercent: 220,
            opacity: 0.85,
            duration: 1.35,
            delay: 0.45,
            ease: 'power2.inOut',
          }
        );
      }

      if (variant === 'footer' && sweepRef.current) {
        gsap.fromTo(
          sweepRef.current,
          { xPercent: -150, opacity: 0 },
          {
            xPercent: 220,
            opacity: 0.6,
            duration: 1.8,
            ease: 'power1.inOut',
            repeat: -1,
            repeatDelay: 3.8,
          }
        );
      }

      if (variant === 'loader' && ringRef.current) {
        gsap.to(ringRef.current, {
          rotation: 360,
          duration: 1.5,
          repeat: -1,
          ease: 'none',
        });
      }
    });

    return () => ctx.revert();
  }, [variant, prefersReduced]);

  const defaultSizes = {
    navbar: scrolled ? 'w-8 h-8' : 'w-9 h-9',
    hero: 'w-20 h-20 sm:w-24 sm:h-24',
    section: 'w-14 h-14 sm:w-16 sm:h-16',
    footer: 'w-10 h-10',
    loader: 'w-24 h-24 sm:w-28 sm:h-28',
  };

  const resolvedSize = sizeClass || defaultSizes[variant] || 'w-9 h-9';
  const colorTone = monochrome ? 'brightness-150 saturate-0' : '';

  if (variant === 'loader') {
    return (
      <div className={`relative inline-flex items-center justify-center ${className}`}>
        <div
          className="pointer-events-none absolute -inset-4 rounded-full bg-[#D4AF37]/15 blur-xl"
          aria-hidden="true"
        />
        <div
          ref={ringRef}
          className="pointer-events-none absolute -inset-2.5 rounded-full border border-[#D4AF37]/20 border-t-[#F5D477] border-r-[#D4AF37]/60"
          aria-hidden="true"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className={`relative overflow-hidden rounded-full ${resolvedSize}`}
        >
          <img
            src={oddisseyLogo}
            alt="ODDISSEY Loading"
            className={`w-full h-full object-contain mix-blend-lighten ${colorTone}`}
          />
        </motion.div>
      </div>
    );
  }

  if (variant === 'section') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        onViewportEnter={() => {
          if (!prefersReduced && sweepRef.current) {
            gsap.fromTo(
              sweepRef.current,
              { xPercent: -150, opacity: 0 },
              { xPercent: 220, opacity: 0.8, duration: 1.25, ease: 'power2.inOut' }
            );
          }
        }}
        className={`relative inline-flex items-center justify-center overflow-hidden rounded-full ${resolvedSize} ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-full bg-[#D4AF37]/10 blur-md"
          aria-hidden="true"
        />
        <img
          src={oddisseyLogo}
          alt="ODDISSEY Emblem"
          className={`relative w-full h-full object-contain mix-blend-lighten ${colorTone}`}
        />
        <div
          ref={sweepRef}
          className="pointer-events-none absolute inset-y-0 w-8 -skew-x-12 bg-gradient-to-r from-transparent via-[#F5D477]/50 to-transparent opacity-0"
          aria-hidden="true"
        />
      </motion.div>
    );
  }

  if (variant === 'hero') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className={`relative inline-flex items-center justify-center overflow-hidden rounded-full ${resolvedSize} ${className}`}
      >
        <div
          className="pointer-events-none absolute -inset-3 rounded-full bg-[#D4AF37]/15 blur-xl"
          aria-hidden="true"
        />
        <img
          src={oddisseyLogo}
          alt="ODDISSEY Official Emblem"
          className={`relative w-full h-full object-contain mix-blend-lighten drop-shadow-[0_0_24px_rgba(212,175,55,0.28)] ${colorTone}`}
        />
        <div
          ref={sweepRef}
          className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-[#F5D477]/50 to-transparent opacity-0"
          aria-hidden="true"
        />
      </motion.div>
    );
  }

  // 'navbar' or 'footer'
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`group/logo relative inline-flex items-center justify-center overflow-hidden rounded-full transition-all duration-300 ${
        scrolled ? 'ring-1 ring-[#D4AF37]/30 shadow-[0_0_16px_rgba(212,175,55,0.2)]' : ''
      } ${resolvedSize} ${className}`}
    >
      <img
        src={oddisseyLogo}
        alt="ODDISSEY Emblem"
        className={`w-full h-full object-contain mix-blend-lighten transition-all duration-300 group-hover/logo:drop-shadow-[0_0_14px_rgba(245,212,119,0.5)] ${colorTone}`}
      />
      <div
        ref={sweepRef}
        className="pointer-events-none absolute inset-y-0 w-7 -skew-x-12 bg-gradient-to-r from-transparent via-[#F5D477]/55 to-transparent opacity-0 group-hover/logo:opacity-90"
        aria-hidden="true"
      />
    </motion.div>
  );
}
