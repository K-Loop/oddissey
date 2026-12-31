import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import oddisseyLogo from '../assets/oddissey-logo.png';

/**
 * Full-screen luxury route & division transition loader.
 * Uses CSS spin animation so the circular loader never stalls or freezes.
 */
export default function RouteTransitionLoader({
  isVisible,
  label = 'Loading Experience...',
  monochrome = false,
}) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[110] bg-[#060606]/95 backdrop-blur-lg flex flex-col items-center justify-center gap-6 select-none"
          role="status"
          aria-live="polite"
        >
          <div className="relative w-24 h-24 rounded-full flex items-center justify-center">
            <span
              className={`absolute inset-0 rounded-full border-2 border-transparent animate-spin ${
                monochrome
                  ? 'border-t-white border-r-white/40'
                  : 'border-t-[#F5D477] border-r-[#D4AF37]/40'
              }`}
              style={{ animationDuration: '0.85s' }}
              aria-hidden="true"
            />
            <span
              className="absolute inset-2 rounded-full border border-white/10"
              aria-hidden="true"
            />
            <div className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center">
              <img
                src={oddisseyLogo}
                alt="ODDISSEY"
                className="w-[160px] h-[160px] max-w-none shrink-0 object-contain mix-blend-lighten"
              />
            </div>
          </div>

          <div className="text-center space-y-2">
            <p
              className={`text-xs uppercase tracking-[0.32em] font-medium ${
                monochrome ? 'text-[#E5E4E2]' : 'text-[#F5D477]'
              }`}
            >
              {label}
            </p>
            <div className="w-36 h-[2px] mx-auto bg-white/10 overflow-hidden rounded-full">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '200%' }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                className={`w-1/2 h-full ${
                  monochrome
                    ? 'bg-gradient-to-r from-transparent via-white to-transparent'
                    : 'bg-gradient-to-r from-transparent via-[#F5D477] to-transparent'
                }`}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
