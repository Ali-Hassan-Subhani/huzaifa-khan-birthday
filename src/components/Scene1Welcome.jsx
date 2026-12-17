import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import LuxuryBalloons from './LuxuryBalloons';

export default function Scene1Welcome({ onOpenSurprise }) {
  return (
    <motion.section
      key="scene-1"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
      className="relative min-h-screen w-full flex items-center justify-center px-4 py-12 overflow-hidden"
    >
      {/* Luxury Hovering Balloons */}
      <LuxuryBalloons mode="hover" count={8} />

      {/* Center Luxury Invitation Envelope Card */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-xl"
      >
        {/* Outer Soft Burgundy & Gold Aura */}
        <div
          className="pointer-events-none absolute -inset-4 rounded-[2rem] blur-2xl opacity-60"
          style={{
            background:
              'radial-gradient(circle at 50% 40%, rgba(122, 28, 50, 0.55), rgba(35, 16, 46, 0.35), transparent 72%)',
          }}
        />

        <div className="relative rounded-2xl bg-gradient-to-b from-[#3B0A17]/95 via-[#1C0B13]/95 to-[#0E080D]/95 border border-champagne/45 p-7 sm:p-11 shadow-luxury-card backdrop-blur-md text-center overflow-hidden">
          {/* Envelope Flap Geometric Decorative Lines */}
          <svg
            className="pointer-events-none absolute top-0 left-0 w-full h-28 opacity-25"
            viewBox="0 0 600 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 0 L300 108 L600 0"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1.5"
            />
          </svg>

          {/* Subtle Inner Gold Double Border */}
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-champagne/20" />

          {/* Corner Gold Filigree Accents */}
          <div className="pointer-events-none absolute top-5 left-5 w-5 h-5 border-t border-l border-champagne/60" />
          <div className="pointer-events-none absolute top-5 right-5 w-5 h-5 border-t border-r border-champagne/60" />
          <div className="pointer-events-none absolute bottom-5 left-5 w-5 h-5 border-b border-l border-champagne/60" />
          <div className="pointer-events-none absolute bottom-5 right-5 w-5 h-5 border-b border-r border-champagne/60" />

          {/* Embossed Wine & Gold Wax Seal */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.7, ease: 'easeOut' }}
            className="mx-auto mb-6 relative w-16 h-16 rounded-full flex items-center justify-center border border-champagne/65 shadow-gold-glow"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, #96233E 0%, #580F22 65%, #2A050F 100%)',
            }}
          >
            <span className="font-serif italic text-xl text-champagne-pale tracking-wider">
              H
            </span>
            <Sparkles className="w-3.5 h-3.5 text-champagne-pale absolute -top-1 -right-1 opacity-85" />
          </motion.div>

          {/* Subtle Overline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="text-[11px] sm:text-xs uppercase tracking-[0.32em] text-champagne-light/85 mb-3"
          >
            Private Birthday Invitation
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-gold-shimmer mb-4"
          >
            A Special Surprise For You
          </motion.h1>

          {/* Ornamental Gold Divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="mx-auto w-28 h-[1px] bg-gradient-to-r from-transparent via-champagne to-transparent mb-5"
          />

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
            className="text-sm sm:text-base text-ivory-muted font-light max-w-md mx-auto leading-relaxed mb-9"
          >
            Someone has prepared something special for you...
          </motion.p>

          {/* Glowing CTA Button */}
          <motion.button
            type="button"
            onClick={onOpenSurprise}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            whileHover={{ scale: 1.035 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-medium text-sm sm:text-base text-champagne-pale border border-champagne/70 shadow-[0_0_32px_rgba(122,28,50,0.65),0_0_22px_rgba(212,175,55,0.28)] overflow-hidden transition-all"
            style={{
              background:
                'linear-gradient(135deg, #4A0E1C 0%, #7A1C32 50%, #4A0E1C 100%)',
            }}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-champagne/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <span className="relative z-10 tracking-wide">Open Your Surprise ❤️</span>
          </motion.button>
        </div>
      </motion.div>
    </motion.section>
  );
}
