import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgressBar({ monochrome = false }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className={`fixed top-0 inset-x-0 h-[2px] origin-left z-[90] pointer-events-none ${
        monochrome
          ? 'bg-gradient-to-r from-[#A7A9AC] via-white to-[#E5E4E2]'
          : 'bg-gradient-to-r from-[#9A7209] via-[#D4AF37] to-[#F5D477]'
      }`}
      aria-hidden="true"
    />
  );
}
