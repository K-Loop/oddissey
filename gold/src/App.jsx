import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import CinematicIntro from './components/CinematicIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import WhyChooseUs from './components/WhyChooseUs';
import GoldRates from './components/GoldRates';
import ValuationForm from './components/ValuationForm';
import BranchLocator from './components/BranchLocator';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const INTRO_KEY = 'oddissey_gold_intro_seen';

export default function App() {
  const [selectedService, setSelectedService] = useState('Sell Old Gold');
  const [showIntro, setShowIntro] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('skip') !== '1';
  });
  const [introKey, setIntroKey] = useState(0);
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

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
    try {
      sessionStorage.setItem(INTRO_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
    setShowIntro(false);
  }, []);

  const replayIntro = useCallback(() => {
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  }, []);

  const scrollToValuation = (serviceTitle = 'Sell Old Gold') => {
    setSelectedService(serviceTitle);
    const target = document.getElementById('valuation');
    if (target) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -80 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-['Plus_Jakarta_Sans',sans-serif]">
      <AnimatePresence mode="wait">
        {showIntro && (
          <CinematicIntro
            key={introKey}
            onComplete={finishIntro}
            onSkip={finishIntro}
          />
        )}
      </AnimatePresence>

      <Navbar onEnquireClick={() => scrollToValuation('Sell Old Gold')} />

      <main>
        <Hero onValuationClick={scrollToValuation} />
        <Services onSelectService={scrollToValuation} />
        <Process />
        <WhyChooseUs />
        <GoldRates />
        <ValuationForm preselectedService={selectedService} />
        <BranchLocator />
        <Testimonials />
        <FAQ />
      </main>

      <Footer onReplayIntro={replayIntro} />
    </div>
  );
}
