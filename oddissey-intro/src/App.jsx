import React, { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import CinematicIntro from './components/CinematicIntro';
import MainExperience from './components/MainExperience';

export default function App() {
  const [showIntro, setShowIntro] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('skip') === '1') return false;
    try {
      return sessionStorage.getItem('oddissey_intro_seen') !== '1';
    } catch {
      return true;
    }
  });
  const [introKey, setIntroKey] = useState(0);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem('oddissey_intro_seen', '1');
    } catch {
      // Ignore
    }
    setShowIntro(false);
  }, []);

  const replayIntro = useCallback(() => {
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <AnimatePresence mode="wait">
        {showIntro ? (
          <CinematicIntro
            key={introKey}
            onComplete={finishIntro}
            onSkip={finishIntro}
          />
        ) : (
          <MainExperience key="main" onReplayIntro={replayIntro} />
        )}
      </AnimatePresence>
    </div>
  );
}
