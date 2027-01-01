import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import RouteTransitionLoader from './components/RouteTransitionLoader';
import { STORE_PRODUCTS } from './data/techData';
import ScrollProgressBar from './components/ScrollProgressBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import About from './components/About';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import BranchLocator from './components/BranchLocator';
import Footer from './components/Footer';
import ActionModal from './components/ActionModal';
import EcommercePage from './components/EcommercePage';
import ProductDetailPage from './components/ProductDetailPage';
import ServicePage from './components/ServicePage';

function parseHashState() {
  if (typeof window === 'undefined') return { page: 'home', product: null };
  const h = window.location.hash || '';
  if (h === '#store') return { page: 'store', product: null };
  if (h === '#service') return { page: 'service', product: null };
  if (h.startsWith('#product=')) {
    const id = decodeURIComponent(h.slice('#product='.length));
    const found = STORE_PRODUCTS.find((p) => p.id === id) || null;
    if (found) return { page: 'product', product: found };
  }
  return { page: 'home', product: null };
}

export default function App() {
  const [activePage, setActivePage] = useState(() => parseHashState().page); // 'home' | 'store' | 'service' | 'product'
  const [selectedProduct, setSelectedProduct] = useState(() => parseHashState().product);
  const [repairOpen, setRepairOpen] = useState(false);
  const [repairService, setRepairService] = useState('');
  const [initialRepairIssue, setInitialRepairIssue] = useState('');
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

  useEffect(() => {
    const onPopState = () => {
      const next = parseHashState();
      setActivePage(next.page);
      setSelectedProduct(next.product);
      if (next.page === 'home' && window.location.hash && window.location.hash !== '#home') {
        const target = document.getElementById(window.location.hash.slice(1));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const replayIntro = useCallback(() => {
    window.location.href = '/';
  }, []);

  const openRepairModal = (label = 'Laptop Diagnostics & Repair') => {
    setInitialRepairIssue(label);
    navigatePage('service');
  };

  const openProductPage = (product) => {
    setSelectedProduct(product);
    navigatePage('product', null, product);
  };

  const navigatePage = (nextPage, scrollTargetId = null, productOverride = null) => {
    const prod = productOverride || selectedProduct;
    if (nextPage === activePage && !scrollTargetId && nextPage !== 'product') return;
    if (nextPage === activePage && scrollTargetId) {
      window.history.pushState({ page: 'home', section: scrollTargetId }, '', `#${scrollTargetId}`);
      const el = document.getElementById(scrollTargetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const nextHash =
      nextPage === 'store'
        ? '#store'
        : nextPage === 'service'
        ? '#service'
        : nextPage === 'product' && prod?.id
        ? `#product=${encodeURIComponent(prod.id)}`
        : scrollTargetId
        ? `#${scrollTargetId}`
        : '#home';

    window.history.pushState({ page: nextPage, productId: prod?.id || null }, '', nextHash);

    const labels = {
      home: 'Oddissey Home',
      store: 'Electronics Store',
      service: 'Laptop & TV Service Lab',
      product: prod?.name || 'Product Details',
    };
    setRouteTarget(labels[nextPage]);
    setTimeout(() => {
      setActivePage(nextPage);
      setRouteTarget(null);
      setTimeout(() => {
        if (scrollTargetId) {
          const el = document.getElementById(scrollTargetId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }, 40);
    }, 180);
  };

  const jumpToSection = (sectionId) => {
    navigatePage('home', sectionId);
  };

  const handleDivisionNavigate = (label, url) => {
    setRouteTarget(`Oddissey ${label}`);
    setTimeout(() => {
      window.location.href = url;
    }, 300);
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

      <Navbar
        activePage={activePage}
        bagCount={bagCount}
        onNavigatePage={navigatePage}
        onJumpSection={jumpToSection}
      />

      <AnimatePresence mode="wait">
        {activePage === 'product' && selectedProduct ? (
          <ProductDetailPage
            key={`product-${selectedProduct.id}`}
            product={selectedProduct}
            onBackToStore={() => navigatePage('store')}
            onAddToBag={addToBag}
            onSelectProduct={openProductPage}
            onSwitchToService={() => navigatePage('service')}
          />
        ) : activePage === 'store' ? (
          <EcommercePage
            key="store-page"
            bag={bag}
            onAddToBag={addToBag}
            onUpdateQty={updateQty}
            onRemoveFromBag={removeFromBag}
            onClearBag={() => setBag([])}
            onBackHome={() => navigatePage('home')}
            onSwitchToService={() => navigatePage('service')}
            onSelectProduct={openProductPage}
          />
        ) : activePage === 'service' ? (
          <ServicePage
            key="service-page"
            initialIssue={initialRepairIssue}
            onBackHome={() => navigatePage('home')}
            onSwitchToStore={() => navigatePage('store')}
          />
        ) : (
          <main key="home-page">
            <Hero
              onOpenStore={() => navigatePage('store')}
              onOpenService={() => navigatePage('service')}
            />
            <Services onSelectProduct={openProductPage} />
            <Projects onBookRepair={openRepairModal} />
            <About />
            <Testimonials />
            <FAQ />
            <BranchLocator />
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
