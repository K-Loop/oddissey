import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import CinematicIntro from './components/CinematicIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ActionModal from './components/ActionModal';

const INTRO_KEY = 'oddissey_tech_intro_seen';

export default function App() {
  const [modalMode, setModalMode] = useState(null); // 'enquiry' | 'demo' | null
  const [modalContext, setModalContext] = useState('');
  const [showIntro, setShowIntro] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('skip') !== '1';
  });
  const [introKey, setIntroKey] = useState(0);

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

  const openEnquiry = (label = '') => {
    setModalContext(label);
    setModalMode('enquiry');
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

      <Navbar onGetStarted={openEnquiry} />

      <main>
        <Hero onWatchDemo={() => setModalMode('demo')} />
        <Services onSelectService={openEnquiry} />
        <About />
        <WhyChooseUs />
        <Projects />
        <Testimonials />
        <Pricing onSelectPlan={openEnquiry} />
        <FAQ />
      </main>

      <Footer
        onContactClick={() => openEnquiry('Enterprise Consultation')}
        onReplayIntro={replayIntro}
      />

      <ActionModal
        mode={modalMode}
        contextLabel={modalContext}
        onClose={() => setModalMode(null)}
      />
    </div>
  );
}
