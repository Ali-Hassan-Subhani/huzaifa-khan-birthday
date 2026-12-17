import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COUPLE_PHOTOS } from '../data/couplePhotos';
import { usePausableElapsed } from '../hooks/usePausableTimeline';

const SLIDE_DURATION_MS = 5000;

/**
 * Scene 5 – Romantic Couple Photo Slideshow
 * Displays 6 aesthetic dark-romantic couple scenes with fade, Ken Burns zoom, and gentle parallax.
 * Each slide transitions automatically every ~5 seconds, then advances to Scene 6.
 */
export default function Scene5Slideshow({ isPaused, onComplete }) {
  const elapsedMs = usePausableElapsed(isPaused, true, 'scene-5', 80);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const completedRef = useRef(false);

  const totalSlides = COUPLE_PHOTOS.length;
  const totalDuration = totalSlides * SLIDE_DURATION_MS;
  const slideIndex = Math.min(
    totalSlides - 1,
    Math.floor(elapsedMs / SLIDE_DURATION_MS)
  );
  const activeSlide = COUPLE_PHOTOS[slideIndex];
  const slideProgress = Math.min(
    100,
    ((elapsedMs % SLIDE_DURATION_MS) / SLIDE_DURATION_MS) * 100
  );

  useEffect(() => {
    if (elapsedMs >= totalDuration && !completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  }, [elapsedMs, totalDuration, onComplete]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: normX * -14,
      y: normY * -10,
    });
  };

  return (
    <motion.section
      key="scene-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(8px)' }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
      onMouseMove={handlePointerMove}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-12 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* Section Overline */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-champagne-light/85 mb-4"
        >
          Moments I Cherish
        </motion.p>

        {/* Luxury Cinematic Photo Frame */}
        <div className="relative w-full aspect-[4/5] sm:aspect-[16/10] rounded-2xl overflow-hidden border border-champagne/40 bg-noir-soft shadow-luxury-card">
          <AnimatePresence mode="sync">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, scale: 1.07 }}
              animate={{
                opacity: 1,
                scale: 1.0,
                x: parallax.x,
                y: parallax.y,
              }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{
                opacity: { duration: 1.15, ease: 'easeInOut' },
                scale: { duration: 5.2, ease: 'easeOut' },
                x: { duration: 0.4, ease: 'easeOut' },
                y: { duration: 0.4, ease: 'easeOut' },
              }}
              className="absolute inset-0"
            >
              <img
                src={activeSlide.src}
                alt={activeSlide.alt}
                className="w-full h-full object-cover will-change-transform"
                style={{ objectPosition: activeSlide.focalPoint || 'center center' }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Moody Vignette & Warm Burgundy/Noir Gradient Overlay */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(9,7,11,0.35) 0%, rgba(9,7,11,0.06) 40%, rgba(20,6,12,0.58) 76%, rgba(9,7,11,0.92) 100%)',
            }}
          />

          {/* Subtle Inner Gold Frame */}
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-champagne/25" />

          {/* Scene Tag Top Left */}
          <div className="absolute top-5 left-5 sm:top-6 sm:left-6 z-10">
            <span className="inline-block px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-champagne/35 text-[10px] sm:text-xs uppercase tracking-[0.22em] text-champagne-pale">
              {activeSlide.sceneLabel}
            </span>
          </div>

          {/* Caption Overlay Bottom */}
          <div className="absolute bottom-6 inset-x-6 sm:bottom-8 sm:inset-x-10 z-10 text-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={`caption-${activeSlide.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.7 }}
                className="font-serif italic text-lg sm:text-2xl md:text-[26px] text-ivory drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]"
              >
                “{activeSlide.caption}”
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Minimal Slide Progress Indicators */}
        <div className="mt-5 flex items-center justify-center gap-2.5">
          {COUPLE_PHOTOS.map((photo, idx) => {
            const isActive = idx === slideIndex;
            const isPast = idx < slideIndex;
            return (
              <div
                key={photo.id}
                className="relative h-1 rounded-full overflow-hidden bg-white/15 transition-all duration-300"
                style={{ width: isActive ? '34px' : '12px' }}
              >
                <div
                  className="h-full bg-gradient-to-r from-champagne to-champagne-pale"
                  style={{
                    width: isPast ? '100%' : isActive ? `${slideProgress}%` : '0%',
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
