import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { HiArrowRight } from 'react-icons/hi';
import oddisseyLogo from '../assets/oddissey-logo.png';
import GoldParticles from './GoldParticles';

const BRAND_LETTERS = 'ODDISSEY'.split('');
const TAGLINE_WORDS = ['Beyond', 'The', 'Ordinary.'];

export default function CinematicIntro({ onComplete, onSkip }) {
  const containerRef = useRef(null);
  const sparkRef = useRef(null);
  const beamRef = useRef(null);
  const ambientGlowRef = useRef(null);
  const logoWrapRef = useRef(null);
  const sweepRef = useRef(null);
  const lettersRef = useRef([]);
  const dividerRef = useRef(null);
  const taglineRef = useRef([]);
  const ringRef = useRef(null);
  const flashRef = useRef(null);
  const stageRef = useRef(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const letters = lettersRef.current.filter(Boolean);
    const taglines = taglineRef.current.filter(Boolean);

    if (prefersReduced) {
      gsap.set([ambientGlowRef.current, logoWrapRef.current, dividerRef.current, ...letters, ...taglines], {
        opacity: 1,
        scale: 1,
        y: 0,
        scaleX: 1,
      });
      const timer = setTimeout(() => onCompleteRef.current?.(), 1800);
      return () => clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => onCompleteRef.current?.(),
      });

      // Scene 1: Darkness -> Single golden spark -> Traveling light beam -> Ambient glow
      tl.fromTo(
        sparkRef.current,
        { opacity: 0, scale: 0.2 },
        { opacity: 1, scale: 1.25, duration: 0.65, ease: 'power2.out' },
        0.15
      )
        .to(
          sparkRef.current,
          { opacity: 0, scale: 2.5, duration: 0.65, ease: 'power2.in' },
          0.9
        )
        .fromTo(
          beamRef.current,
          { xPercent: -120, opacity: 0 },
          { xPercent: 120, opacity: 0.9, duration: 1.6, ease: 'power2.inOut' },
          0.4
        )
        .to(beamRef.current, { opacity: 0, duration: 0.35 }, 1.7)
        .fromTo(
          ambientGlowRef.current,
          { opacity: 0, scale: 0.75 },
          { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out' },
          0.85
        );

      // Scene 2: Official Logo Reveal + Diagonal Metallic Gold Light Sweep
      tl.fromTo(
        logoWrapRef.current,
        { opacity: 0, scale: 0.88 },
        { opacity: 1, scale: 1, duration: 1.3, ease: 'power3.out' },
        1.65
      ).fromTo(
        sweepRef.current,
        { xPercent: -160, opacity: 0 },
        { xPercent: 220, opacity: 0.85, duration: 1.25, ease: 'power2.inOut' },
        2.25
      );

      // Scene 3: Brand Identity ("ODDISSEY" + hairline + "Beyond The Ordinary.")
      tl.fromTo(
        letters,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.065,
          ease: 'power3.out',
        },
        3.45
      )
        .fromTo(
          dividerRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.7, ease: 'power2.out' },
          4.3
        )
        .fromTo(
          taglines,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.14,
            ease: 'power3.out',
          },
          4.6
        );

      // Scene 4: Expanding Golden Light Ring -> Subtle Cinematic Flash -> Graceful Exit
      tl.fromTo(
        ringRef.current,
        { scale: 0.45, opacity: 0 },
        { scale: 4.4, opacity: 0.75, duration: 1.05, ease: 'power2.out' },
        5.8
      )
        .to(ringRef.current, { opacity: 0, duration: 0.45, ease: 'power1.out' }, 6.6)
        .fromTo(
          flashRef.current,
          { opacity: 0 },
          { opacity: 0.24, duration: 0.35, ease: 'power2.out' },
          6.05
        )
        .to(flashRef.current, { opacity: 0, duration: 0.55, ease: 'power2.in' }, 6.4)
        .to(
          stageRef.current,
          { opacity: 0, scale: 1.04, duration: 0.85, ease: 'power2.inOut' },
          6.4
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] bg-[#080808] flex items-center justify-center overflow-hidden select-none"
      role="region"
      aria-label="ODDISSEY Cinematic Brand Introduction"
    >
      <GoldParticles active />

      {/* Subtle Ambient Gold Glow */}
      <div
        ref={ambientGlowRef}
        className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] rounded-full bg-[#D4AF37]/16 blur-[120px] opacity-0"
        aria-hidden="true"
      />

      {/* Scene 1: Initial Golden Spark */}
      <div
        ref={sparkRef}
        className="pointer-events-none absolute w-2.5 h-2.5 rounded-full bg-[#F5D477] shadow-[0_0_24px_8px_rgba(212,175,55,0.75)] opacity-0"
        aria-hidden="true"
      />

      {/* Scene 1: Thin Traveling Golden Light Beam */}
      <div
        ref={beamRef}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-[#F5D477] to-transparent opacity-0"
        aria-hidden="true"
      />

      {/* Scene 4: Expanding Golden Light Ring */}
      <div
        ref={ringRef}
        className="pointer-events-none absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-[#E5C46B]/75 shadow-[0_0_50px_rgba(212,175,55,0.35)] opacity-0"
        aria-hidden="true"
      />

      {/* Scene 4: Subtle Cinematic Flash */}
      <div
        ref={flashRef}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,212,119,0.35)_0%,rgba(212,175,55,0.12)_35%,transparent_70%)] opacity-0"
        aria-hidden="true"
      />

      {/* Central Identity Stage */}
      <div
        ref={stageRef}
        className="relative z-20 flex flex-col items-center justify-center px-6 text-center"
      >
        {/* Official Untouched ODDISSEY Logo with Metallic Light Sweep */}
        <div
          ref={logoWrapRef}
          className="relative w-32 h-32 sm:w-44 sm:h-44 flex items-center justify-center overflow-hidden rounded-full opacity-0"
        >
          <img
            src={oddisseyLogo}
            alt="ODDISSEY Official Logo"
            className="w-full h-full object-contain mix-blend-lighten drop-shadow-[0_0_28px_rgba(212,175,55,0.22)]"
          />
          {/* Diagonal Gold Light Sweep */}
          <div
            ref={sweepRef}
            className="pointer-events-none absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-[#F5D477]/45 to-transparent opacity-0"
            aria-hidden="true"
          />
        </div>

        {/* Scene 3: Brand Name */}
        <h1
          className="mt-6 sm:mt-8 font-['Cormorant_Garamond',serif] text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[0.34em] sm:tracking-[0.42em] pl-[0.34em] sm:pl-[0.42em] text-white flex items-center justify-center"
          aria-label="ODDISSEY"
        >
          {BRAND_LETTERS.map((char, idx) => (
            <span
              key={idx}
              ref={(el) => {
                lettersRef.current[idx] = el;
              }}
              className="inline-block opacity-0 bg-gradient-to-b from-[#FFFFFF] via-[#F5D477] to-[#D4AF37] bg-clip-text text-transparent"
            >
              {char}
            </span>
          ))}
        </h1>

        {/* Hairline Gold Divider */}
        <div
          ref={dividerRef}
          className="mt-4 w-28 sm:w-36 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent opacity-0 origin-center"
          aria-hidden="true"
        />

        {/* Tagline */}
        <p className="mt-4 text-xs sm:text-sm uppercase tracking-[0.28em] text-[#B8B2A6] font-light flex items-center gap-2.5">
          {TAGLINE_WORDS.map((word, idx) => (
            <span
              key={word}
              ref={(el) => {
                taglineRef.current[idx] = el;
              }}
              className="inline-block opacity-0"
            >
              {word}
            </span>
          ))}
        </p>
      </div>

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={onSkip}
        className="fixed bottom-7 right-7 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#121212]/80 border border-[#D4AF37]/30 text-[11px] uppercase tracking-[0.22em] text-[#B8B2A6] hover:text-[#F5D477] hover:border-[#F5D477]/70 transition-colors cursor-pointer"
      >
        <span>Skip Intro</span>
        <HiArrowRight className="w-3.5 h-3.5" />
      </button>
    </motion.div>
  );
}
