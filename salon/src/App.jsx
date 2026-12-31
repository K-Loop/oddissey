import React, { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import CinematicIntro from './components/CinematicIntro';
import RouteTransitionLoader from './components/RouteTransitionLoader';
import ScrollProgressBar from './components/ScrollProgressBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import BranchLocator from './components/BranchLocator';
import AppointmentCTA from './components/AppointmentCTA';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [showIntro, setShowIntro] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('skip') !== '1';
  });
  const [introKey, setIntroKey] = useState(0);
  const [routeTarget, setRouteTarget] = useState(null);

  const finishIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  const replayIntro = useCallback(() => {
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  }, []);

  const openBooking = (serviceName = '') => {
    setSelectedService(serviceName);
    setBookingOpen(true);
  };

  const handleDivisionNavigate = (label, url) => {
    setRouteTarget(label);
    setTimeout(() => {
      window.location.href = url;
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white font-sans">
      <ScrollProgressBar />

      <AnimatePresence mode="wait">
        {showIntro && (
          <CinematicIntro
            key={introKey}
            theme="salon"
            onComplete={finishIntro}
            onSkip={finishIntro}
          />
        )}
      </AnimatePresence>

      <Navbar onBookClick={() => openBooking()} />

      <main>
        <Hero onBookClick={() => openBooking()} />
        <Services onSelectService={(service) => openBooking(service)} />
        <About onBookClick={(service) => openBooking(service)} />
        <Gallery />
        <Reviews />
        <BranchLocator />
        <AppointmentCTA onBookClick={() => openBooking()} />
      </main>

      <Footer
        onReplayIntro={replayIntro}
        onNavigateDivision={handleDivisionNavigate}
      />

      <BookingModal
        isOpen={bookingOpen}
        initialService={selectedService}
        onClose={() => setBookingOpen(false)}
      />

      <RouteTransitionLoader
        isVisible={Boolean(routeTarget)}
        label={routeTarget ? `Switching to Oddissey ${routeTarget}...` : ''}
      />
    </div>
  );
}
