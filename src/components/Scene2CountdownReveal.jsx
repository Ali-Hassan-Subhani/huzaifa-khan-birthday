import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LuxuryBalloons from './LuxuryBalloons';
import LuxuryCake from './LuxuryCake';
import { usePausableElapsed } from '../hooks/usePausableTimeline';
import { playCelebrationChord, playCountdownPulse } from '../utils/romanticAudio';
import { triggerLuxuryRevealConfetti } from '../utils/celebrationEffects';

/**
 * Scene 2 – Countdown & Birthday Reveal
 * Timeline (pausable):
 * 0.0s - 1.2s : "3"
 * 1.2s - 2.4s : "2"
 * 2.4s - 3.6s : "1"
 * 3.6s+       : Reveal "HAPPY BIRTHDAY / HUZAIFA KHAN ❤️", rising balloons, confetti, candles lighting 1..5
 * 11.2s       : Auto-advance to Scene 3
 */
export default function Scene2CountdownReveal({ isPaused, onComplete }) {
  const elapsedMs = usePausableElapsed(isPaused, true, 'scene-2', 80);
  const [litCount, setLitCount] = useState(0);

  const lastBeepRef = useRef(null);
  const revealedRef = useRef(false);
  const completedRef = useRef(false);

  const countdownNum =
    elapsedMs < 1200 ? 3 : elapsedMs < 2400 ? 2 : elapsedMs < 3600 ? 1 : 0;
  const isRevealed = elapsedMs >= 3600;

  // Countdown audio pulse
  useEffect(() => {
    if (countdownNum > 0 && lastBeepRef.current !== countdownNum) {
      lastBeepRef.current = countdownNum;
      playCountdownPulse(countdownNum);
    }
  }, [countdownNum]);

  // Trigger confetti & chord once upon reveal
  useEffect(() => {
    if (isRevealed && !revealedRef.current) {
      revealedRef.current = true;
      playCelebrationChord();
      triggerLuxuryRevealConfetti();
    }
  }, [isRevealed]);

  // Stagger candle lighting after reveal
  useEffect(() => {
    if (!isRevealed) {
      setLitCount(0);
      return;
    }
    const revealElapsed = elapsedMs - 3600;
    const targetLit = Math.min(5, Math.floor(revealElapsed / 520) + 1);
    if (targetLit !== litCount) {
      setLitCount(targetLit);
    }
  }, [elapsedMs, isRevealed, litCount]);

  // Auto transition to Scene 3 once celebration finishes
  useEffect(() => {
    if (elapsedMs >= 11200 && !completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  }, [elapsedMs, onComplete]);

  return (
    <motion.section
      key="scene-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98, filter: 'blur(6px)' }}
      transition={{ duration: 0.85, ease: 'easeInOut' }}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-12 overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {!isRevealed ? (
          <motion.div
            key={`count-${countdownNum}`}
            initial={{ opacity: 0, scale: 0.45, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1.05, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.55, filter: 'blur(8px)' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center justify-center"
          >
            {/* Glowing Halo Ring */}
            <div className="relative flex items-center justify-center w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-champagne/35 bg-burgundy-deep/30 backdrop-blur-sm shadow-[0_0_70px_rgba(212,175,55,0.28)]">
              <div className="absolute inset-3 rounded-full border border-champagne/20" />
              <span
                className="font-serif text-7xl sm:text-9xl font-semibold text-gold-shimmer"
                style={{
                  textShadow: '0 0 38px rgba(212, 175, 55, 0.55)',
                }}
              >
                {countdownNum}
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="birthday-reveal"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto"
          >
            {/* Rising Luxury Balloons */}
            <LuxuryBalloons mode="rise" count={10} />

            {/* Subtle Celebration Tag */}
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.2em' }}
              animate={{ opacity: 1, letterSpacing: '0.35em' }}
              transition={{ duration: 0.9 }}
              className="text-xs sm:text-sm uppercase text-champagne-light/90 mb-3"
            >
              A Celebration Of You
            </motion.p>

            {/* HAPPY BIRTHDAY */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-[0.08em] text-ivory drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]"
            >
              HAPPY BIRTHDAY
            </motion.h1>

            {/* HUZAIFA KHAN ❤️ */}
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.9 }}
              className="font-serif text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[0.1em] text-gold-shimmer mt-2 mb-6"
              style={{
                filter: 'drop-shadow(0 0 22px rgba(212, 175, 55, 0.35))',
              }}
            >
              HUZAIFA KHAN ❤️
            </motion.h2>

            {/* Decorative Gold Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.65, duration: 0.8 }}
              className="w-36 h-[1px] bg-gradient-to-r from-transparent via-champagne to-transparent mb-8"
            />

            {/* Realistic Cake with Candles Lighting Up */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.55, duration: 1.0, ease: 'easeOut' }}
            >
              <LuxuryCake litCount={litCount} size="md" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
