import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw, QrCode } from 'lucide-react';
import LuxuryFireworks from './LuxuryFireworks';
import { triggerLuxuryRevealConfetti } from '../utils/celebrationEffects';

export default function Scene6Final({ onReplay, onOpenQr }) {
  useEffect(() => {
    triggerLuxuryRevealConfetti();
  }, []);

  return (
    <motion.section
      key="scene-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.0, ease: 'easeInOut' }}
      className="relative min-h-screen w-full flex items-center justify-center px-4 py-14 overflow-hidden"
    >
      {/* Luxury Golden & Wine Fireworks */}
      <LuxuryFireworks />

      {/* Center Final Romantic Card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-2xl rounded-2xl bg-gradient-to-b from-[#3A0A17]/80 via-[#190910]/85 to-[#0C070B]/90 border border-champagne/45 p-8 sm:p-12 text-center shadow-luxury-card backdrop-blur-md"
      >
        <div className="pointer-events-none absolute inset-3 rounded-xl border border-champagne/20" />

        {/* Pulsing Romantic Emblem */}
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-6 w-14 h-14 rounded-full bg-burgundy/80 border border-champagne/55 flex items-center justify-center shadow-gold-glow"
        >
          <Heart className="w-6 h-6 text-champagne-pale fill-wine-light" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.9 }}
          className="font-serif text-3xl sm:text-5xl font-semibold leading-tight text-gold-shimmer mb-5"
        >
          Once Again, Happy Birthday Huzaifa! ❤️
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.45, duration: 0.8 }}
          className="mx-auto w-28 h-[1px] bg-gradient-to-r from-transparent via-champagne to-transparent mb-6"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.9 }}
          className="text-sm sm:text-lg text-ivory/90 font-light leading-relaxed max-w-xl mx-auto mb-9"
        >
          May your smile never fade and may every new year of your life be more beautiful than the last.
        </motion.p>

        {/* Minimal Replay & QR Code Actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7 }}
          className="relative z-10 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#4A0E1C] via-[#7A1C32] to-[#4A0E1C] border border-champagne/60 text-xs sm:text-sm font-medium text-champagne-pale shadow-wine-glow hover:brightness-110 active:scale-[0.98] transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Replay Experience</span>
          </button>

          <button
            type="button"
            onClick={onOpenQr}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black/50 border border-champagne/35 text-xs sm:text-sm font-medium text-ivory hover:border-champagne/70 hover:text-champagne-pale active:scale-[0.98] transition"
          >
            <QrCode className="w-4 h-4" />
            <span>Download QR Code</span>
          </button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
