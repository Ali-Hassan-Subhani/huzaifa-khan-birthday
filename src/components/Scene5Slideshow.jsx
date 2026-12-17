import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COUPLE_PHOTOS } from '../data/couplePhotos';
import { usePausableElapsed } from '../hooks/usePausableTimeline';

const SLIDE_DURATION_MS = 4800;

/**
 * Scene 5 – Romantic Couple Slideshow
 * All images and frames are strictly centered horizontally & vertically with consistent
 * responsive dimensions, equal left/right margins, and object-fit: contain to prevent cropping.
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
      x: normX * -10,
      y: normY * -8,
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
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 sm:px-6 py-16 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center justify-center">
        {/* Section Overline */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-rose-deep font-medium text-center mb-4"
        >
          Moments I Cherish
        </motion.p>

        {/* Symmetrical Frosted Ivory & Champagne Showcase Card */}
        <div className="relative w-full mx-auto rounded-3xl p-4 sm:p-6 bg-white/75 backdrop-blur-xl border border-champagne/45 shadow-luxury-card flex flex-col items-center">
          {/* Consistent, Centered, Symmetrical Image Frame */}
          <div className="relative w-full max-w-[310px] sm:max-w-[400px] md:max-w-[430px] h-[390px] sm:h-[490px] md:h-[520px] mx-auto rounded-2xl overflow-hidden bg-[#FAF2E8] border border-champagne/35 shadow-inner">
            {/* Soft Ambient Blurred Echo Centered */}
            <AnimatePresence mode="sync">
              <motion.img
                key={`bg-${activeSlide.id}`}
                src={activeSlide.src}
                alt=""
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.32 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.0 }}
                className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center blur-2xl scale-110"
              />
            </AnimatePresence>

            {/* Warm Ivory Translucent Wash */}
            <div className="pointer-events-none absolute inset-0 bg-[#FFF8F2]/30" />

            {/* Absolute-Overlay Centered Slide Wrapper so crossfades never push images left/right */}
            <AnimatePresence mode="sync">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{
                  opacity: 1,
                  scale: 1.0,
                  x: parallax.x,
                  y: parallax.y,
                }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  opacity: { duration: 1.0, ease: 'easeInOut' },
                  scale: { duration: 4.8, ease: 'easeOut' },
                  x: { duration: 0.4, ease: 'easeOut' },
                  y: { duration: 0.4, ease: 'easeOut' },
                }}
                className="absolute inset-0 z-[1] flex items-center justify-center p-3 sm:p-4"
              >
                <img
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  className="w-full h-full object-contain object-center mx-auto rounded-xl drop-shadow-[0_12px_28px_rgba(80,45,55,0.2)] will-change-transform"
                />
              </motion.div>
            </AnimatePresence>

            {/* Symmetrical Centered Scene Tag */}
            <div className="pointer-events-none absolute top-3.5 inset-x-0 z-10 flex justify-center">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white/85 backdrop-blur-md border border-champagne/40 text-[10px] sm:text-xs uppercase tracking-[0.22em] text-rose-deep font-medium shadow-sm">
                {activeSlide.sceneLabel}
              </span>
            </div>
          </div>

          {/* Centered Caption Area */}
          <div className="w-full pt-4 pb-1 px-2 sm:px-6 text-center min-h-[68px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={`caption-${activeSlide.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.65 }}
                className="font-serif italic text-base sm:text-xl md:text-[22px] text-espresso leading-snug text-center"
              >
                “{activeSlide.caption}”
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Centered Slide Progress Indicators */}
        <div className="mt-5 flex items-center justify-center gap-2">
          {COUPLE_PHOTOS.map((photo, idx) => {
            const isActive = idx === slideIndex;
            const isPast = idx < slideIndex;
            return (
              <div
                key={photo.id}
                className="relative h-1.5 rounded-full overflow-hidden bg-rose/20 transition-all duration-300"
                style={{ width: isActive ? '34px' : '12px' }}
              >
                <div
                  className="h-full bg-gradient-to-r from-rose to-champagne"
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
