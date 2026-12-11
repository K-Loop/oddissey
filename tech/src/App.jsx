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
import EcommercePage from './components/EcommercePage';
import ServicePage from './components/ServicePage';

export default function App() {
  const [activePage, setActivePage] = useState('home'); // 'home' | 'store' | 'service'
  const [repairOpen, setRepairOpen] = useState(false);
  const [repairService, setRepairService] = useState('');
  const [showIntro, setShowIntro] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('skip') !== '1';
  });
  const [introKey, setIntroKey] = useState(0);
  const [routeTarget, setRouteTarget] = useState(null);
  const [bag, setBag] = useState([]);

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

  const navigatePage = (nextPage) => {
    if (nextPage === activePage) return;
    const labels = {
      home: 'Oddissey Split Home',
      store: 'Electronics Store',
      service: 'Laptop Service Lab',
    };
    setRouteTarget(labels[nextPage]);
    setTimeout(() => {
      setActivePage(nextPage);
      window.scrollTo({ top: 0, behavior: 'auto' });
      setRouteTarget(null);
    }, 450);
  };

  const handleDivisionNavigate = (label, url) => {
    setRouteTarget(`Oddissey ${label}`);
    setTimeout(() => {
      window.location.href = url;
    }, 900);
  };

  const addToBag = (product) => {
    setBag((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      setBag((prev) => prev.filter((i) => i.id !== id));
    } else {
      setBag((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
    }
  };

  const removeFromBag = (id) => {
    setBag((prev) => prev.filter((i) => i.id !== id));
  };

  const bagCount = bag.reduce((sum, item) => sum + item.qty, 0);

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

      <Navbar
        activePage={activePage}
        bagCount={bagCount}
        onNavigatePage={navigatePage}
      />

      <AnimatePresence mode="wait">
        {activePage === 'store' ? (
          <EcommercePage
            key="store-page"
            bag={bag}
            onAddToBag={addToBag}
            onUpdateQty={updateQty}
            onRemoveFromBag={removeFromBag}
            onClearBag={() => setBag([])}
            onBackHome={() => navigatePage('home')}
            onSwitchToService={() => navigatePage('service')}
          />
        ) : activePage === 'service' ? (
          <ServicePage
            key="service-page"
            onBackHome={() => navigatePage('home')}
            onSwitchToStore={() => navigatePage('store')}
          />
        ) : (
          <main key="home-page">
            <Hero
              onOpenStore={() => navigatePage('store')}
              onOpenService={() => navigatePage('service')}
            />
            <Services />
            <Projects onBookRepair={openRepairModal} />
            <About />
            <Testimonials />
            <FAQ />
          </main>
        )}
      </AnimatePresence>

      <Footer
        onBookRepair={() => navigatePage('service')}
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
        label={routeTarget ? `Loading ${routeTarget}...` : ''}
        monochrome
      />
    </div>
  );
}
