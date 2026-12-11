import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AnimatedOddisseyLogo from './AnimatedOddisseyLogo';

/**
 * Full-screen luxury route & division transition loader.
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
          initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.9 }}
          animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
          exit={{ clipPath: 'inset(100% 0 0 0)', opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[110] bg-[#060606]/98 backdrop-blur-lg flex flex-col items-center justify-center gap-6 select-none"
          role="status"
          aria-live="polite"
        >
          <AnimatedOddisseyLogo variant="loader" monochrome={monochrome} />

          <div className="text-center space-y-2">
            <p
              className={`text-xs uppercase tracking-[0.32em] font-medium ${
                monochrome ? 'text-[#E5E4E2]' : 'text-[#F5D477]'
              }`}
            >
              {label}
            </p>
            <div className="w-32 h-[1.5px] mx-auto bg-white/10 overflow-hidden rounded-full">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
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
