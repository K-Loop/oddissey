import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import oddisseyLogo from '../assets/oddissey-logo.png';

const BRAND_LETTERS = 'ODDISSEY'.split('');

const THEME_TAGLINES = {
  intro: 'BEYOND THE ORDINARY.',
  salon: 'STYLE. CRAFT. LEGACY.',
  gold: 'BEYOND THE ORDINARY.',
  tech: 'BEYOND THE ORDINARY.',
};

/**
 * Film-grade 6-stage ODDISSEY Cinematic Brand Introduction (8.0s).
 * Stage 01 (0.0-1.5s): Pure darkness (#050505) + slow warm ambient glow
 * Stage 02 (1.5-3.0s): Circular black badge + SVG gold stroke-drawing + official icon + light sweep
 * Stage 03 (3.0-4.0s): Horizontal golden light line expanding from center behind icon
 * Stage 04 (4.0-5.5s): ODDISSEY serif character-by-character blur-to-sharp reveal
 * Stage 05 (5.5-6.5s): Thin gold divider + BEYOND THE ORDINARY. tagline reveal
 * Stage 06 (6.5-8.0s): Balanced final composition + breathing glow -> smooth exit
 */
export default function CinematicIntro({ theme = 'intro', onComplete, onSkip }) {
  const taglineText = THEME_TAGLINES[theme] || THEME_TAGLINES.intro;
  const [stageLabel, setStageLabel] = useState('01');

  const containerRef = useRef(null);
  const ambientGlowRef = useRef(null);
  const badgeRef = useRef(null);
  const strokeCircleRef = useRef(null);
  const strokeSpiralRef = useRef(null);
  const logoImgRef = useRef(null);
  const sweepRef = useRef(null);
  const horizontalLineRef = useRef(null);
  const lineHighlightRef = useRef(null);
  const lettersRef = useRef([]);
  const taglineDividerRef = useRef(null);
  const taglineRef = useRef(null);
  const progressLineRef = useRef(null);
  const stageGroupRef = useRef(null);

  const onCompleteRef = useRef(onComplete || onSkip);
  const completedRef = useRef(false);

  useEffect(() => {
    onCompleteRef.current = onComplete || onSkip;
  }, [onComplete, onSkip]);

  const triggerCompleteOnce = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onCompleteRef.current?.();
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const letters = lettersRef.current.filter(Boolean);

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        // Gentle opacity-only sequence for PCs with OS reduced-motion enabled
        const rTl = gsap.timeline({ onComplete: triggerCompleteOnce });
        rTl
          .fromTo(progressLineRef.current, { scaleX: 0 }, { scaleX: 1, duration: 4.8, ease: 'none' }, 0)
          .to(ambientGlowRef.current, { opacity: 0.7, duration: 0.9 }, 0.1)
          .to([badgeRef.current, logoImgRef.current], { opacity: 1, scale: 1, duration: 0.9 }, 0.6)
          .to(horizontalLineRef.current, { opacity: 1, scaleX: 1, duration: 0.8 }, 1.4)
          .to(letters, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, stagger: 0.04 }, 2.0)
          .to([taglineDividerRef.current, taglineRef.current], { opacity: 1, scaleX: 1, y: 0, duration: 0.7 }, 2.9)
          .to(stageGroupRef.current, { opacity: 0, duration: 0.6 }, 4.3);
        return;
      }

      // Prepare SVG stroke lengths for delicate drawing effect
      const circleEl = strokeCircleRef.current;
      const spiralEl = strokeSpiralRef.current;
      try {
        if (circleEl && typeof circleEl.getTotalLength === 'function') {
          const len = circleEl.getTotalLength() || 300;
          gsap.set(circleEl, { strokeDasharray: len, strokeDashoffset: len });
        }
        if (spiralEl && typeof spiralEl.getTotalLength === 'function') {
          const len = spiralEl.getTotalLength() || 220;
          gsap.set(spiralEl, { strokeDasharray: len, strokeDashoffset: len });
        }
      } catch {
        // Fallback if SVG geometry isn't measurable yet
      }

      const tl = gsap.timeline({
        onComplete: triggerCompleteOnce,
      });

      // Continuous subtle progress hairline across 8.0s
      tl.fromTo(
        progressLineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 7.8, ease: 'none' },
        0
      );

      // STAGE 01 (0.0s - 1.5s): Pure darkness -> slow warm golden ambient glow
      tl.call(() => setStageLabel('01'), null, 0).fromTo(
        ambientGlowRef.current,
        { opacity: 0, scale: 0.75 },
        { opacity: 0.65, scale: 1, duration: 1.5, ease: 'power1.inOut' },
        0.1
      );

      // STAGE 02 (1.5s - 3.0s): Circular black badge (0.75 -> 1) + SVG gold stroke drawing + official icon + light sweep
      tl.call(() => setStageLabel('02'), null, 1.5)
        .fromTo(
          badgeRef.current,
          { opacity: 0, scale: 0.75 },
          { opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out' },
          1.5
        )
        .to(
          circleEl,
          { strokeDashoffset: 0, duration: 0.95, ease: 'power2.inOut' },
          1.65
        )
        .to(
          spiralEl,
          { strokeDashoffset: 0, duration: 1.05, ease: 'power2.inOut' },
          1.8
        )
        .fromTo(
          logoImgRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.65, ease: 'power2.out' },
          2.25
        )
        .fromTo(
          sweepRef.current,
          { xPercent: -160, opacity: 0 },
          { xPercent: 220, opacity: 0.7, duration: 0.95, ease: 'power2.inOut' },
          2.35
        );

      // STAGE 03 (3.0s - 4.0s): Cinematic horizontal golden light line from center behind icon
      tl.call(() => setStageLabel('03'), null, 3.0)
        .fromTo(
          horizontalLineRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.95, ease: 'power3.inOut' },
          3.05
        )
        .fromTo(
          lineHighlightRef.current,
          { xPercent: -120, opacity: 0 },
          { xPercent: 120, opacity: 0.95, duration: 0.95, ease: 'power2.inOut' },
          3.1
        );

      // STAGE 04 (4.0s - 5.5s): ODDISSEY serif character-by-character blur-to-sharp reveal
      tl.call(() => setStageLabel('04'), null, 4.0).fromTo(
        letters,
        { opacity: 0, y: 14, filter: 'blur(8px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.85,
          stagger: 0.075,
          ease: 'power3.out',
        },
        4.0
      );

      // STAGE 05 (5.5s - 6.5s): Thin gold divider + BEYOND THE ORDINARY. tagline
      tl.fromTo(
        taglineDividerRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.65, ease: 'power2.out' },
        5.45
      ).fromTo(
        taglineRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
        5.65
      );

      // STAGE 06 (6.5s - 8.0s): Subtle breathing atmospheric glow + graceful fade to main website
      tl.to(
        ambientGlowRef.current,
        { opacity: 0.9, scale: 1.08, duration: 0.9, ease: 'sine.inOut' },
        6.5
      ).to(
        stageGroupRef.current,
        { opacity: 0, duration: 0.65, ease: 'power2.inOut' },
        7.35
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
      className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center overflow-hidden select-none"
      role="region"
      aria-label="ODDISSEY Cinematic Brand Introduction"
    >
      {/* Subtle Atmospheric Radial Golden Glow */}
      <div
        ref={ambientGlowRef}
        className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[500px] sm:h-[500px] rounded-full opacity-0"
        style={{
          background:
            'radial-gradient(circle, rgba(201,164,76,0.16) 0%, rgba(201,164,76,0.05) 42%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Central Composition Stage */}
      <div
        ref={stageGroupRef}
        className="relative z-10 w-full flex flex-col items-center justify-center -mt-6 px-6 text-center"
      >
        {/* Icon + Horizontal Line Anchor Row */}
        <div className="relative w-full flex items-center justify-center">
          {/* STAGE 03: Horizontal Golden Light Line Passing Behind Icon */}
          <div
            ref={horizontalLineRef}
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px origin-center opacity-0 overflow-hidden"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(201,164,76,0.38) 22%, rgba(228,204,138,0.55) 50%, rgba(201,164,76,0.38) 78%, transparent 100%)',
            }}
            aria-hidden="true"
          >
            <div
              ref={lineHighlightRef}
              className="w-1/3 h-full opacity-0"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(243,231,196,0.9), transparent)',
              }}
            />
          </div>

          {/* STAGE 02: Deep-Black Circular Badge + SVG Stroke Drawing + Official Icon */}
          <div
            ref={badgeRef}
            className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0A0A0A] flex items-center justify-center overflow-hidden opacity-0 shadow-[0_0_50px_rgba(201,164,76,0.16)]"
          >
            {/* Delicate SVG Stroke-Drawing Ring & Spiral */}
            <svg
              viewBox="0 0 100 100"
              className="pointer-events-none absolute inset-0 w-full h-full"
              fill="none"
              aria-hidden="true"
            >
              <circle
                ref={strokeCircleRef}
                cx="50"
                cy="50"
                r="47"
                stroke="#C9A44C"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <path
                ref={strokeSpiralRef}
                d="M50 26C36.7 26 26 36.7 26 50C26 63.3 36.7 74 50 74C61.2 74 70 65.2 70 54C70 44.5 62.5 37 53 37C45.3 37 39 43.3 39 51C39 57.1 43.9 62 50 62C54.4 62 58 58.4 58 54"
                stroke="#E4CC8A"
                strokeOpacity="0.65"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>

            {/* Official Supplied ODDISSEY Icon */}
            <img
              ref={logoImgRef}
              src={oddisseyLogo}
              alt="ODDISSEY Official Icon"
              className="relative w-full h-full object-contain scale-[2.5] mix-blend-lighten opacity-0"
            />

            {/* Subtle Light Sweep Across Icon */}
            <div
              ref={sweepRef}
              className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 opacity-0"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(243,231,196,0.45), transparent)',
              }}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* STAGE 04: ODDISSEY Luxury Serif Wordmark */}
        <h1
          className="mt-8 sm:mt-10 font-['Cormorant_Garamond',serif] text-3xl sm:text-5xl md:text-[56px] font-medium uppercase tracking-[0.38em] sm:tracking-[0.46em] pl-[0.38em] sm:pl-[0.46em] flex items-center justify-center"
          aria-label="ODDISSEY"
        >
          {BRAND_LETTERS.map((char, idx) => (
            <span
              key={idx}
              ref={(el) => {
                lettersRef.current[idx] = el;
              }}
              className="inline-block opacity-0 bg-gradient-to-b from-[#F5E9C9] via-[#D8B96E] to-[#A68438] bg-clip-text text-transparent"
            >
              {char}
            </span>
          ))}
        </h1>

        {/* STAGE 05: Thin Decorative Golden Line + Tagline */}
        <div
          ref={taglineDividerRef}
          className="mt-5 w-16 sm:w-24 h-px origin-center opacity-0"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(201,164,76,0.75), transparent)',
          }}
          aria-hidden="true"
        />

        <p
          ref={taglineRef}
          className="mt-4 text-[10px] sm:text-xs uppercase tracking-[0.34em] text-[#C8BC9E] font-light opacity-0"
        >
          {taglineText}
        </p>
      </div>

      {/* Bottom Interface Details */}
      <div className="fixed bottom-6 inset-x-6 sm:inset-x-10 z-20 flex items-center justify-between gap-4">
        {/* Bottom-Left: 01 / 04 Progress Indicator & Thin Golden Progress Line */}
        <div className="flex items-center gap-3">
          <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.22em] text-[#A89A78]">
            {stageLabel} / 04
          </span>
          <div className="w-24 sm:w-36 h-px bg-white/10 overflow-hidden">
            <div
              ref={progressLineRef}
              className="h-full origin-left bg-[#C9A44C]"
            />
          </div>
        </div>

        {/* Bottom-Right: Minimal Outlined Pill Skip Button */}
        <button
          type="button"
          onClick={triggerCompleteOnce}
          className="px-4 py-1.5 rounded-full bg-black/60 border border-white/15 text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#A89A78] hover:border-[#C9A44C] hover:text-[#F3E7C4] transition-all duration-300 cursor-pointer"
        >
          SKIP INTRO &rarr;
        </button>
      </div>
    </motion.div>
  );
}
