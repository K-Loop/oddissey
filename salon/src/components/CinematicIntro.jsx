import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { HiArrowRight } from 'react-icons/hi';
import oddisseyLogo from '../assets/oddissey-logo.png';
import GoldParticles from './GoldParticles';

const BRAND_LETTERS = 'ODDISSEY'.split('');

const THEME_CONFIG = {
  intro: {
    tagline: ['Beyond', 'The', 'Ordinary.'],
    monochrome: false,
    accent: '#D4AF37',
    light: '#F5D477',
  },
  salon: {
    tagline: ["Gentleman's", 'Grooming', 'Atelier.'],
    monochrome: false,
    accent: '#D4A017',
    light: '#F5D477',
  },
  gold: {
    tagline: ['Certified', 'Bullion', 'Exchange.'],
    monochrome: false,
    accent: '#D4AF37',
    light: '#E5C46B',
  },
  tech: {
    tagline: ['Engineering', 'Tomorrow,', 'Today.'],
    monochrome: true,
    accent: '#C0C0C0',
    light: '#FFFFFF',
  },
};

export default function CinematicIntro({ theme = 'intro', onComplete, onSkip }) {
  const cfg = THEME_CONFIG[theme] || THEME_CONFIG.intro;
  const [sceneStep, setSceneStep] = useState('01');

  const containerRef = useRef(null);
  const sparkRef = useRef(null);
  const beamRef = useRef(null);
  const ambientGlowRef = useRef(null);
  const orbitOuterRef = useRef(null);
  const orbitInnerRef = useRef(null);
  const logoWrapRef = useRef(null);
  const sweepRef = useRef(null);
  const lettersRef = useRef([]);
  const dividerRef = useRef(null);
  const taglineRef = useRef([]);
  const ringRef = useRef(null);
  const flashRef = useRef(null);
  const stageRef = useRef(null);
  const topCurtainRef = useRef(null);
  const bottomCurtainRef = useRef(null);
  const progressBarRef = useRef(null);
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
      const timer = setTimeout(() => onCompleteRef.current?.(), 1600);
      return () => clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => onCompleteRef.current?.(),
      });

      // Continuous subtle orbital rings rotation
      gsap.to(orbitOuterRef.current, {
        rotation: 360,
        duration: 24,
        repeat: -1,
        ease: 'none',
      });
      gsap.to(orbitInnerRef.current, {
        rotation: -360,
        duration: 18,
        repeat: -1,
        ease: 'none',
      });

      // Bottom hairline timeline progress
      tl.fromTo(
        progressBarRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 7.2, ease: 'none' },
        0
      );

      // Scene 1: Darkness -> Golden spark -> Traveling light beam -> Ambient glow
      tl.call(() => setSceneStep('01'), null, 0)
        .fromTo(
          sparkRef.current,
          { opacity: 0, scale: 0.2 },
          { opacity: 1, scale: 1.25, duration: 0.65, ease: 'power2.out' },
          0.15
        )
        .to(
          sparkRef.current,
          { opacity: 0, scale: 2.5, duration: 0.65, ease: 'power2.in' },
          0.85
        )
        .fromTo(
          beamRef.current,
          { xPercent: -120, opacity: 0 },
          { xPercent: 120, opacity: 0.9, duration: 1.55, ease: 'power2.inOut' },
          0.35
        )
        .to(beamRef.current, { opacity: 0, duration: 0.3 }, 1.65)
        .fromTo(
          ambientGlowRef.current,
          { opacity: 0, scale: 0.75 },
          { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out' },
          0.8
        );

      // Scene 2: Official Logo Reveal + Orbital Rings + Metallic Sweep
      tl.call(() => setSceneStep('02'), null, 1.6)
        .fromTo(
          [orbitOuterRef.current, orbitInnerRef.current],
          { opacity: 0, scale: 0.75 },
          { opacity: 0.75, scale: 1, duration: 1.35, stagger: 0.15, ease: 'power3.out' },
          1.6
        )
        .fromTo(
          logoWrapRef.current,
          { opacity: 0, scale: 0.86 },
          { opacity: 1, scale: 1, duration: 1.3, ease: 'power3.out' },
          1.65
        )
        .fromTo(
          sweepRef.current,
          { xPercent: -160, opacity: 0 },
          { xPercent: 220, opacity: 0.9, duration: 1.25, ease: 'power2.inOut' },
          2.25
        );

      // Scene 3: Brand Identity ("ODDISSEY" + Hairline + Division Tagline)
      tl.call(() => setSceneStep('03'), null, 3.4)
        .fromTo(
          letters,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.06,
            ease: 'power3.out',
          },
          3.4
        )
        .fromTo(
          dividerRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.65, ease: 'power2.out' },
          4.25
        )
        .fromTo(
          taglines,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.13,
            ease: 'power3.out',
          },
          4.5
        );

      // Scene 4: Expanding Ring -> Flash -> Dual-Curtain Split Reveal
      tl.call(() => setSceneStep('04'), null, 5.7)
        .fromTo(
          ringRef.current,
          { scale: 0.45, opacity: 0 },
          { scale: 4.5, opacity: 0.75, duration: 1.0, ease: 'power2.out' },
          5.7
        )
        .to(ringRef.current, { opacity: 0, duration: 0.4, ease: 'power1.out' }, 6.5)
        .fromTo(
          flashRef.current,
          { opacity: 0 },
          { opacity: 0.24, duration: 0.32, ease: 'power2.out' },
          5.95
        )
        .to(flashRef.current, { opacity: 0, duration: 0.5, ease: 'power2.in' }, 6.27)
        .to(
          stageRef.current,
          { opacity: 0, scale: 1.05, duration: 0.7, ease: 'power2.inOut' },
          6.25
        )
        .to(
          topCurtainRef.current,
          { yPercent: -100, duration: 0.85, ease: 'power4.inOut' },
          6.55
        )
        .to(
          bottomCurtainRef.current,
          { yPercent: 100, duration: 0.85, ease: 'power4.inOut' },
          6.55
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none pointer-events-auto"
      role="region"
      aria-label="ODDISSEY Cinematic Brand Introduction"
    >
      {/* Dual Split Obsidian Curtains */}
      <div
        ref={topCurtainRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#080808] border-b border-white/5"
        aria-hidden="true"
      />
      <div
        ref={bottomCurtainRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#080808] border-t border-white/5"
        aria-hidden="true"
      />

      <GoldParticles active={!cfg.monochrome} />

      {/* Ambient Glow */}
      <div
        ref={ambientGlowRef}
        className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] rounded-full blur-[120px] opacity-0"
        style={{ backgroundColor: `${cfg.accent}26` }}
        aria-hidden="true"
      />

      {/* Scene 1: Golden/Platinum Spark */}
      <div
        ref={sparkRef}
        className="pointer-events-none absolute w-2.5 h-2.5 rounded-full opacity-0"
        style={{
          backgroundColor: cfg.light,
          boxShadow: `0 0 24px 8px ${cfg.accent}B3`,
        }}
        aria-hidden="true"
      />

      {/* Scene 1: Traveling Horizontal Beam */}
      <div
        ref={beamRef}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px opacity-0"
        style={{
          background: `linear-gradient(90deg, transparent, ${cfg.light}, transparent)`,
        }}
        aria-hidden="true"
      />

      {/* Scene 4: Expanding Light Ring */}
      <div
        ref={ringRef}
        className="pointer-events-none absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full border opacity-0"
        style={{
          borderColor: `${cfg.light}BF`,
          boxShadow: `0 0 50px ${cfg.accent}59`,
        }}
        aria-hidden="true"
      />

      {/* Scene 4: Subtle Flash */}
      <div
        ref={flashRef}
        className="pointer-events-none absolute inset-0 opacity-0"
        style={{
          background: `radial-gradient(circle at center, ${cfg.light}4D 0%, ${cfg.accent}1A 35%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Central Stage */}
      <div
        ref={stageRef}
        className="relative z-20 flex flex-col items-center justify-center px-6 text-center"
      >
        {/* Concentric Orbital Precision Rings + Untouched Official Logo */}
        <div className="relative flex items-center justify-center">
          <svg
            ref={orbitOuterRef}
            viewBox="0 0 220 220"
            className="pointer-events-none absolute w-52 h-52 sm:w-64 sm:h-64 opacity-0"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="110"
              cy="110"
              r="104"
              stroke={cfg.accent}
              strokeOpacity="0.28"
              strokeWidth="0.9"
              strokeDasharray="3 8"
            />
            <circle cx="110" cy="6" r="2.2" fill={cfg.light} />
          </svg>

          <svg
            ref={orbitInnerRef}
            viewBox="0 0 180 180"
            className="pointer-events-none absolute w-44 h-44 sm:w-52 sm:h-52 opacity-0"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="90"
              cy="90"
              r="84"
              stroke={cfg.light}
              strokeOpacity="0.22"
              strokeWidth="0.8"
            />
            <path
              d="M90 6 A84 84 0 0 1 174 90"
              stroke={cfg.light}
              strokeOpacity="0.65"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>

          <div
            ref={logoWrapRef}
            className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center overflow-hidden rounded-full opacity-0"
          >
            <img
              src={oddisseyLogo}
              alt="ODDISSEY Official Logo"
              className={`w-full h-full object-contain mix-blend-lighten ${
                cfg.monochrome ? 'brightness-150 saturate-0' : ''
              }`}
            />
            <div
              ref={sweepRef}
              className="pointer-events-none absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Brand Name */}
        <h1
          className="mt-7 sm:mt-9 font-['Cormorant_Garamond',serif] text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[0.34em] sm:tracking-[0.42em] pl-[0.34em] sm:pl-[0.42em] text-white flex items-center justify-center"
          aria-label="ODDISSEY"
        >
          {BRAND_LETTERS.map((char, idx) => (
            <span
              key={idx}
              ref={(el) => {
                lettersRef.current[idx] = el;
              }}
              className={`inline-block opacity-0 bg-clip-text text-transparent ${
                cfg.monochrome
                  ? 'bg-gradient-to-b from-white via-[#E5E4E2] to-[#A7A9AC]'
                  : 'bg-gradient-to-b from-white via-[#F5D477] to-[#D4AF37]'
              }`}
            >
              {char}
            </span>
          ))}
        </h1>

        <div
          ref={dividerRef}
          className="mt-4 w-28 sm:w-36 h-px opacity-0 origin-center"
          style={{
            background: `linear-gradient(90deg, transparent, ${cfg.accent}, transparent)`,
          }}
          aria-hidden="true"
        />

        <p className="mt-4 text-xs sm:text-sm uppercase tracking-[0.26em] text-[#B8B2A6] font-light flex flex-wrap items-center justify-center gap-2.5">
          {cfg.tagline.map((word, idx) => (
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

      {/* Bottom Scene Progress & Skip Control */}
      <div className="fixed bottom-6 inset-x-6 sm:inset-x-10 z-30 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono tracking-widest text-[#B8B2A6]">
            {sceneStep} / 04
          </span>
          <div className="w-24 sm:w-36 h-[1.5px] bg-white/10 overflow-hidden rounded-full">
            <div
              ref={progressBarRef}
              className="h-full origin-left"
              style={{ backgroundColor: cfg.light }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onSkip}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#121212]/85 border border-white/15 text-[11px] uppercase tracking-[0.22em] text-[#B8B2A6] hover:text-white hover:border-white/45 transition-colors cursor-pointer"
        >
          <span>Skip Intro</span>
          <HiArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
