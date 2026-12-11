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
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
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
            opacity: 0.8,
            duration: 1.35,
            delay: 0.3,
            ease: 'power2.inOut',
            repeat: -1,
            repeatDelay: 5.0,
          }
        );
      }

      if (variant === 'hero') {
        if (sweepRef.current) {
          gsap.fromTo(
            sweepRef.current,
            { xPercent: -160, opacity: 0 },
            {
              xPercent: 220,
              opacity: 0.85,
              duration: 1.4,
              delay: 0.4,
              ease: 'power2.inOut',
              repeat: -1,
              repeatDelay: 6.5,
            }
          );
        }
        if (outerRingRef.current) {
          gsap.to(outerRingRef.current, {
            rotation: 360,
            duration: 28,
            repeat: -1,
            ease: 'none',
          });
        }
      }

      if (variant === 'footer' && sweepRef.current) {
        gsap.fromTo(
          sweepRef.current,
          { xPercent: -150, opacity: 0 },
          {
            xPercent: 220,
            opacity: 0.65,
            duration: 1.75,
            ease: 'power1.inOut',
            repeat: -1,
            repeatDelay: 3.5,
          }
        );
      }

      if (variant === 'loader') {
        if (outerRingRef.current) {
          gsap.to(outerRingRef.current, {
            rotation: 360,
            duration: 1.8,
            repeat: -1,
            ease: 'none',
          });
        }
        if (innerRingRef.current) {
          gsap.to(innerRingRef.current, {
            rotation: -360,
            duration: 2.6,
            repeat: -1,
            ease: 'none',
          });
        }
      }
    });

    return () => ctx.revert();
  }, [variant, prefersReduced]);

  const defaultSizes = {
    navbar: scrolled ? 'w-10 h-10' : 'w-11 h-11',
    hero: 'w-24 h-24 sm:w-28 sm:h-28',
    section: 'w-16 h-16 sm:w-18 sm:h-18',
    footer: 'w-11 h-11',
    loader: 'w-28 h-28 sm:w-32 sm:h-32',
  };

  const resolvedSize = sizeClass || defaultSizes[variant] || 'w-9 h-9';
  const colorTone = monochrome ? 'brightness-150 saturate-0' : '';
  const ringStroke = monochrome ? '#E5E4E2' : '#D4AF37';
  const ringAccent = monochrome ? '#FFFFFF' : '#F5D477';

  if (variant === 'loader') {
    return (
      <div className={`relative inline-flex items-center justify-center ${className}`}>
        <div
          className="pointer-events-none absolute -inset-6 rounded-full blur-2xl opacity-30"
          style={{ backgroundColor: ringStroke }}
          aria-hidden="true"
        />
        {/* Outer rotating precision SVG ring */}
        <svg
          ref={outerRingRef}
          viewBox="0 0 140 140"
          className="pointer-events-none absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)]"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="70"
            cy="70"
            r="66"
            stroke={ringStroke}
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <path
            d="M70 4 A66 66 0 0 1 136 70"
            stroke={ringAccent}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>

        {/* Counter-rotating dashed inner ring */}
        <svg
          ref={innerRingRef}
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -inset-1.5 w-[calc(100%+0.75rem)] h-[calc(100%+0.75rem)]"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="60"
            cy="60"
            r="56"
            stroke={ringStroke}
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
        </svg>

        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className={`relative overflow-hidden rounded-full ${resolvedSize}`}
        >
          <img
            src={oddisseyLogo}
            alt="ODDISSEY Loading"
            className={`w-full h-full object-contain scale-[2.5] mix-blend-lighten ${colorTone}`}
          />
        </motion.div>
      </div>
    );
  }

  if (variant === 'section') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.86 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        onViewportEnter={() => {
          if (!prefersReduced && sweepRef.current) {
            gsap.fromTo(
              sweepRef.current,
              { xPercent: -150, opacity: 0 },
              { xPercent: 220, opacity: 0.85, duration: 1.25, ease: 'power2.inOut' }
            );
          }
        }}
        className={`relative inline-flex items-center justify-center overflow-hidden rounded-full ${resolvedSize} ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-full blur-md opacity-20"
          style={{ backgroundColor: ringStroke }}
          aria-hidden="true"
        />
        <img
          src={oddisseyLogo}
          alt="ODDISSEY Emblem"
          className={`relative w-full h-full object-contain scale-[2.5] mix-blend-lighten ${colorTone}`}
        />
        <div
          ref={sweepRef}
          className="pointer-events-none absolute inset-y-0 w-8 -skew-x-12 bg-gradient-to-r from-transparent via-[#F5D477]/55 to-transparent opacity-0"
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
        className={`relative inline-flex items-center justify-center ${resolvedSize} ${className}`}
      >
        <div
          className="pointer-events-none absolute -inset-4 rounded-full bg-[#D4AF37]/15 blur-xl"
          aria-hidden="true"
        />
        <svg
          ref={outerRingRef}
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -inset-3 w-[calc(100%+1.5rem)] h-[calc(100%+1.5rem)] opacity-60"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="60"
            cy="60"
            r="56"
            stroke={ringStroke}
            strokeOpacity="0.35"
            strokeWidth="0.9"
            strokeDasharray="2 6"
          />
        </svg>
        <div className="relative w-full h-full overflow-hidden rounded-full">
          <img
            src={oddisseyLogo}
            alt="ODDISSEY Official Emblem"
            className={`relative w-full h-full object-contain scale-[2.5] mix-blend-lighten drop-shadow-[0_0_24px_rgba(212,175,55,0.28)] ${colorTone}`}
          />
          <div
            ref={sweepRef}
            className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-[#F5D477]/55 to-transparent opacity-0"
            aria-hidden="true"
          />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`group/logo relative inline-flex items-center justify-center overflow-hidden rounded-full transition-all duration-300 ${
        scrolled
          ? monochrome
            ? 'ring-1 ring-white/30 shadow-[0_0_14px_rgba(255,255,255,0.16)]'
            : 'ring-1 ring-[#D4AF37]/35 shadow-[0_0_16px_rgba(212,175,55,0.22)]'
          : ''
      } ${resolvedSize} ${className}`}
    >
      <img
        src={oddisseyLogo}
        alt="ODDISSEY Emblem"
        className={`w-full h-full object-contain scale-[2.6] mix-blend-lighten transition-all duration-300 group-hover/logo:drop-shadow-[0_0_14px_rgba(245,212,119,0.5)] ${colorTone}`}
      />
      <div
        ref={sweepRef}
        className="pointer-events-none absolute inset-y-0 w-7 -skew-x-12 bg-gradient-to-r from-transparent via-[#F5D477]/60 to-transparent opacity-0 group-hover/logo:opacity-95"
        aria-hidden="true"
      />
    </motion.div>
  );
}
