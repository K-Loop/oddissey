import React, { useCallback, useEffect, useState } from 'react';
import RouteTransitionLoader from './components/RouteTransitionLoader';
import ScrollProgressBar from './components/ScrollProgressBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import BranchLocator from './components/BranchLocator';
import FAQ from './components/FAQ';
import AppointmentCTA from './components/AppointmentCTA';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [routeTarget, setRouteTarget] = useState(null);

  useEffect(() => {
    const clearLoader = () => setRouteTarget(null);
    window.addEventListener('pageshow', clearLoader);
    window.addEventListener('pagehide', clearLoader);
    return () => {
      window.removeEventListener('pageshow', clearLoader);
      window.removeEventListener('pagehide', clearLoader);
    };
  }, []);

  const replayIntro = useCallback(() => {
    window.location.href = '/';
  }, []);

  const openBooking = (serviceName = '') => {
    setSelectedService(serviceName);
    setBookingOpen(true);
  };

  const handleDivisionNavigate = (label, url) => {
    setRouteTarget(label);
    setTimeout(() => {
      window.location.href = url;
    }, 300);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white font-sans">
      <ScrollProgressBar />

      <Navbar onBookClick={() => openBooking()} />

      <main>
        <Hero onBookClick={() => openBooking()} />
        <Services onSelectService={(service) => openBooking(service)} />
        <About onBookClick={(service) => openBooking(service)} />
        <Gallery />
        <Reviews />
        <BranchLocator />
        <FAQ />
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
