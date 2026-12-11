import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import CinematicIntro from './components/CinematicIntro';
import RouteTransitionLoader from './components/RouteTransitionLoader';
import ScrollProgressBar from './components/ScrollProgressBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import About from './components/About';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ActionModal from './components/ActionModal';

export default function App() {
  const [repairOpen, setRepairOpen] = useState(false);
  const [repairService, setRepairService] = useState('');
  const [showIntro, setShowIntro] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('skip') !== '1';
  });
  const [introKey, setIntroKey] = useState(0);
  const [routeTarget, setRouteTarget] = useState(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const finishIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  const replayIntro = useCallback(() => {
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  }, []);

  const openRepairModal = (label = 'Laptop Diagnostics & Repair') => {
    setRepairService(label);
    setRepairOpen(true);
  };

  const handleDivisionNavigate = (label, url) => {
    setRouteTarget(label);
    setTimeout(() => {
      window.location.href = url;
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-['Plus_Jakarta_Sans',sans-serif]">
      <ScrollProgressBar monochrome />

      <AnimatePresence mode="wait">
        {showIntro && (
          <CinematicIntro
            key={introKey}
            theme="tech"
            onComplete={finishIntro}
            onSkip={finishIntro}
          />
        )}
      </AnimatePresence>

      <Navbar />

      <main>
        <Hero onBookRepair={openRepairModal} />
        <Services />
        <Projects onBookRepair={openRepairModal} />
        <About />
        <Testimonials />
        <FAQ />
      </main>

      <Footer
        onBookRepair={() => openRepairModal('Laptop Diagnostics & Repair')}
        onReplayIntro={replayIntro}
        onNavigateDivision={handleDivisionNavigate}
      />

      <ActionModal
        isOpen={repairOpen}
        serviceLabel={repairService}
        onClose={() => setRepairOpen(false)}
      />

      <RouteTransitionLoader
        isVisible={Boolean(routeTarget)}
        label={routeTarget ? `Switching to Oddissey ${routeTarget}...` : ''}
        monochrome
      />
    </div>
  );
}
