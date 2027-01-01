import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import RouteTransitionLoader from './components/RouteTransitionLoader';
import ScrollProgressBar from './components/ScrollProgressBar';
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

export default function App() {
  const [selectedService, setSelectedService] = useState('Sell Old Gold');
  const [routeTarget, setRouteTarget] = useState(null);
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

    const clearLoader = () => setRouteTarget(null);
    window.addEventListener('pageshow', clearLoader);
    window.addEventListener('pagehide', clearLoader);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pageshow', clearLoader);
      window.removeEventListener('pagehide', clearLoader);
      lenis.destroy();
    };
  }, []);

  const replayIntro = useCallback(() => {
    window.location.href = '/';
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

  const handleDivisionNavigate = (label, url) => {
    setRouteTarget(label);
    setTimeout(() => {
      window.location.href = url;
    }, 300);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-['Plus_Jakarta_Sans',sans-serif]">
      <ScrollProgressBar />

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

      <Footer
        onReplayIntro={replayIntro}
        onNavigateDivision={handleDivisionNavigate}
      />

      <RouteTransitionLoader
        isVisible={Boolean(routeTarget)}
        label={routeTarget ? `Switching to Oddissey ${routeTarget}...` : ''}
      />
    </div>
  );
}
