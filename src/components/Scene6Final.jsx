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
      {/* Champagne & Muted Rose Celebration Fireworks */}
      <LuxuryFireworks />

      {/* Center Final Romantic Glass Card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-2xl mx-auto rounded-2xl bg-gradient-to-b from-white/85 via-[#FFF8F5]/88 to-[#FDF0F3]/90 border border-champagne/50 p-8 sm:p-12 text-center shadow-luxury-card backdrop-blur-xl"
      >
        <div className="pointer-events-none absolute inset-3 rounded-xl border border-champagne/25" />

        {/* Pulsing Muted Rose Heart Emblem */}
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-6 w-14 h-14 rounded-full bg-blush-pale border border-champagne/55 flex items-center justify-center shadow-rose-glow"
        >
          <Heart className="w-6 h-6 text-rose-deep fill-rose" />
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
          className="text-sm sm:text-lg text-espresso-muted font-normal leading-relaxed max-w-xl mx-auto mb-9"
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
          <motion.button
            type="button"
            onClick={onReplay}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-champagne/60 text-xs sm:text-sm font-medium text-white shadow-rose-glow transition"
            style={{
              background:
                'linear-gradient(135deg, #B76E79 0%, #9E5260 50%, #B76E79 100%)',
            }}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Replay Experience</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={onOpenQr}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/80 border border-champagne/50 text-xs sm:text-sm font-medium text-espresso hover:bg-blush-pale hover:border-rose/50 transition shadow-sm"
          >
            <QrCode className="w-4 h-4 text-rose-deep" />
            <span>Download QR Code</span>
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
