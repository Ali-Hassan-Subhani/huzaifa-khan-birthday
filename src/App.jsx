import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AmbientBackdrop from './components/AmbientBackdrop';
import FloatingControls from './components/FloatingControls';
import QrCodeModal from './components/QrCodeModal';
import Scene1Welcome from './components/Scene1Welcome';
import Scene2CountdownReveal from './components/Scene2CountdownReveal';
import Scene3CakeWish from './components/Scene3CakeWish';
import Scene4Letter from './components/Scene4Letter';
import Scene5Slideshow from './components/Scene5Slideshow';
import Scene6Final from './components/Scene6Final';
import { COUPLE_PHOTOS } from './data/couplePhotos';
import {
  playOpenSurpriseChime,
  startRomanticMusic,
  toggleAudioMute,
} from './utils/romanticAudio';

export default function App() {
  const [currentScene, setCurrentScene] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [runId, setRunId] = useState(0);

  // Preload all couple slideshow images immediately so Scene 5 renders with zero loading lag
  useEffect(() => {
    COUPLE_PHOTOS.forEach((photo) => {
      const img = new Image();
      img.src = photo.src;
    });
  }, []);

  const handleOpenSurprise = useCallback(() => {
    startRomanticMusic();
    playOpenSurpriseChime();
    setIsPaused(false);
    setCurrentScene(2);
  }, []);

  const handleToggleMute = useCallback(() => {
    const nextMuted = toggleAudioMute();
    setIsMuted(nextMuted);
  }, []);

  const handleTogglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  const handleReplay = useCallback(() => {
    setIsPaused(false);
    setRunId((prev) => prev + 1);
    setCurrentScene(1);
  }, []);

  const goToScene = useCallback((sceneNumber) => {
    setCurrentScene(sceneNumber);
  }, []);

  return (
    <main
      className={`relative min-h-screen w-full bg-noir text-ivory overflow-hidden ${
        isPaused ? 'paused-animations' : ''
      }`}
    >
      {/* Persistent Dark Luxury Animated Backdrop */}
      <AmbientBackdrop
        showHearts={currentScene === 1 || currentScene === 6}
        intenseGold={currentScene === 2 || currentScene === 6}
      />

      {/* Minimal Top-Right Controls: Mute, Pause/Resume, Replay, QR Code */}
      <FloatingControls
        currentScene={currentScene}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        isPaused={isPaused}
        onTogglePause={handleTogglePause}
        onReplay={handleReplay}
        onOpenQr={() => setIsQrOpen(true)}
      />

      {/* Subtle Paused Pill Indicator */}
      <AnimatePresence>
        {isPaused && currentScene >= 2 && currentScene <= 5 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-40 px-4 py-1.5 rounded-full bg-black/65 border border-champagne/35 backdrop-blur-md text-[11px] uppercase tracking-[0.26em] text-champagne-pale"
          >
            Paused
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Scene Orchestrator */}
      <AnimatePresence mode="wait">
        {currentScene === 1 && (
          <Scene1Welcome
            key={`s1-${runId}`}
            onOpenSurprise={handleOpenSurprise}
          />
        )}

        {currentScene === 2 && (
          <Scene2CountdownReveal
            key={`s2-${runId}`}
            isPaused={isPaused}
            onComplete={() => goToScene(3)}
          />
        )}

        {currentScene === 3 && (
          <Scene3CakeWish
            key={`s3-${runId}`}
            isPaused={isPaused}
            onComplete={() => goToScene(4)}
          />
        )}

        {currentScene === 4 && (
          <Scene4Letter
            key={`s4-${runId}`}
            isPaused={isPaused}
            onComplete={() => goToScene(5)}
          />
        )}

        {currentScene === 5 && (
          <Scene5Slideshow
            key={`s5-${runId}`}
            isPaused={isPaused}
            onComplete={() => goToScene(6)}
          />
        )}

        {currentScene === 6 && (
          <Scene6Final
            key={`s6-${runId}`}
            onReplay={handleReplay}
            onOpenQr={() => setIsQrOpen(true)}
          />
        )}
      </AnimatePresence>

      {/* Downloadable QR Code Modal */}
      <QrCodeModal isOpen={isQrOpen} onClose={() => setIsQrOpen(false)} />
    </main>
  );
}
