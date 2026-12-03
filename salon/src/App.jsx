import React, { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import CinematicIntro from './components/CinematicIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import AppointmentCTA from './components/AppointmentCTA';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

const INTRO_KEY = 'oddissey_salon_intro_seen';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [showIntro, setShowIntro] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('skip') !== '1';
  });
  const [introKey, setIntroKey] = useState(0);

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

  const openBooking = (serviceName = '') => {
    setSelectedService(serviceName);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white font-sans">
      <AnimatePresence mode="wait">
        {showIntro && (
          <CinematicIntro
            key={introKey}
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
        <AppointmentCTA onBookClick={() => openBooking()} />
      </main>

      <Footer onReplayIntro={replayIntro} />

      <BookingModal
        isOpen={bookingOpen}
        initialService={selectedService}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
