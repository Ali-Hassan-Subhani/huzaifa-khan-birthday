
import React, { useCallback, useEffect, useRef, useState } from 'react';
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

const BIRTHDAY_AUDIO_SRC = '/audio/audio.mp3';

export default function App() {
  const [currentScene, setCurrentScene] = useState(1);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [runId, setRunId] = useState(0);

  const audioRef = useRef(null);

  useEffect(() => {
    COUPLE_PHOTOS.forEach((photo) => {
      const img = new Image();
      img.src = photo.src;
    });
  }, []);

  // Keep React state synchronized with actual audio
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const syncState = () => {
      setIsMusicPlaying(!audio.paused && !audio.ended);
      setIsMuted(audio.muted);
    };

    const handleError = () => {
      console.error('AUDIO LOAD ERROR:', {
        source: audio.currentSrc,
        errorCode: audio.error?.code,
        errorMessage: audio.error?.message,
      });
    };

    const handleCanPlay = () => {
      console.log('Birthday MP3 is ready to play.');
    };

    audio.addEventListener('play', syncState);
    audio.addEventListener('pause', syncState);
    audio.addEventListener('ended', syncState);
    audio.addEventListener('volumechange', syncState);
    audio.addEventListener('error', handleError);
    audio.addEventListener('canplay', handleCanPlay);

    return () => {
      audio.removeEventListener('play', syncState);
      audio.removeEventListener('pause', syncState);
      audio.removeEventListener('ended', syncState);
      audio.removeEventListener('volumechange', syncState);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('canplay', handleCanPlay);
    };
  }, []);

  // Start background music
  const startSuppliedAudio = useCallback(async () => {
    const audio = audioRef.current;

    console.log('Open Surprise clicked');
    console.log('Audio element:', audio);

    if (!audio) {
      console.error('Audio element not found!');
      return;
    }

    try {
      audio.volume = 1;
      audio.muted = false;

      console.log('Audio source:', audio.currentSrc);
      console.log('Audio ready state:', audio.readyState);

      await audio.play();

      setIsMuted(false);
      setIsMusicPlaying(true);

      console.log('AUDIO PLAYING SUCCESSFULLY');
    } catch (error) {
      setIsMusicPlaying(false);
      console.error('AUDIO PLAYBACK FAILED:', error.name, error.message);
    }
  }, []);

  // Open surprise and start music
  const handleOpenSurprise = useCallback(() => {
    console.log('SURPRISE BUTTON HANDLER CALLED');

    setIsPaused(false);
    setCurrentScene(2);

    startSuppliedAudio();
  }, [startSuppliedAudio]);

  // Play / Pause music
  const handleToggleMusicPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        audio.muted = false;
        await audio.play();
        setIsMuted(false);
        setIsMusicPlaying(true);
        console.log('Music started from floating control.');
      } catch (error) {
        setIsMusicPlaying(false);
        console.error('MUSIC BUTTON ERROR:', error.name, error.message);
      }
    } else {
      audio.pause();
      setIsMusicPlaying(false);
      console.log('Music paused.');
    }
  }, []);

  // Mute / Unmute
  const handleToggleMute = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted && audio.paused) {
      try {
        await audio.play();
        setIsMusicPlaying(true);
      } catch (error) {
        setIsMusicPlaying(false);
        console.error('UNMUTE ERROR:', error.name, error.message);
      }
    }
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
      className={`relative min-h-screen w-full bg-ivory text-espresso overflow-hidden ${
        isPaused ? 'paused-animations' : ''
      }`}
    >
      <audio
        ref={audioRef}
        src={BIRTHDAY_AUDIO_SRC}
        loop
        preload="auto"
        playsInline
      />

      <AmbientBackdrop
        showHearts={currentScene === 1 || currentScene === 6}
        intenseGold={currentScene === 2 || currentScene === 6}
      />

      <FloatingControls
        currentScene={currentScene}
        isMusicPlaying={isMusicPlaying}
        onToggleMusicPlay={handleToggleMusicPlay}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        isPaused={isPaused}
        onTogglePause={handleTogglePause}
        onReplay={handleReplay}
        onOpenQr={() => setIsQrOpen(true)}
      />

      <AnimatePresence>
        {isPaused && currentScene >= 2 && currentScene <= 5 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="fixed top-16 sm:top-5 left-1/2 -translate-x-1/2 z-40 px-4 py-1.5 rounded-full bg-white/85 border border-champagne/45 backdrop-blur-md shadow-sm text-[11px] uppercase tracking-[0.26em] text-rose-deep font-medium"
          >
            Paused
          </motion.div>
        )}
      </AnimatePresence>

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

      <QrCodeModal
        isOpen={isQrOpen}
        onClose={() => setIsQrOpen(false)}
      />
    </main>
  );
}
