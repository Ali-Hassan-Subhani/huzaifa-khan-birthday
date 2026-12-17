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
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
      className="relative min-h-screen w-full flex items-center justify-center px-4 py-12 overflow-hidden"
    >
      {/* Soft Hovering Pearl, Blush & Champagne Balloons */}
      <LuxuryBalloons mode="hover" count={8} />

      {/* Center Frosted Ivory & Blush Invitation Envelope Card */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-xl mx-auto"
      >
        {/* Warm Blush & Champagne Aura Behind Card */}
        <div
          className="pointer-events-none absolute -inset-4 rounded-[2rem] blur-2xl opacity-75"
          style={{
            background:
              'radial-gradient(circle at 50% 40%, rgba(247, 215, 223, 0.85), rgba(242, 223, 176, 0.5), transparent 72%)',
          }}
        />

        <div className="relative rounded-2xl bg-gradient-to-b from-white/85 via-[#FFF8F5]/88 to-[#FDF0F3]/88 border border-champagne/45 p-7 sm:p-11 shadow-luxury-card backdrop-blur-xl text-center overflow-hidden">
          {/* Envelope Flap Delicate Champagne Line */}
          <svg
            className="pointer-events-none absolute top-0 left-0 w-full h-28 opacity-40"
            viewBox="0 0 600 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 0 L300 108 L600 0"
              fill="none"
              stroke="#C89D3C"
              strokeWidth="1.4"
            />
          </svg>

          {/* Botanical Corner Rose Flourishes */}
          <svg
            className="pointer-events-none absolute top-3 left-3 w-16 h-16 opacity-35 text-rose"
            viewBox="0 0 80 80"
            fill="none"
            aria-hidden="true"
          >
            <path d="M8 62 C12 36, 30 16, 62 10" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="22" cy="24" r="6" fill="#F4C4CF" stroke="currentColor" strokeWidth="1" />
            <ellipse cx="38" cy="14" rx="7" ry="3.5" transform="rotate(-18 38 14)" fill="#F7E3DC" stroke="currentColor" strokeWidth="0.9" />
            <ellipse cx="14" cy="40" rx="3.5" ry="7" transform="rotate(-15 14 40)" fill="#F7E3DC" stroke="currentColor" strokeWidth="0.9" />
          </svg>
          <svg
            className="pointer-events-none absolute bottom-3 right-3 w-16 h-16 opacity-35 text-rose rotate-180"
            viewBox="0 0 80 80"
            fill="none"
            aria-hidden="true"
          >
            <path d="M8 62 C12 36, 30 16, 62 10" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="22" cy="24" r="6" fill="#F4C4CF" stroke="currentColor" strokeWidth="1" />
            <ellipse cx="38" cy="14" rx="7" ry="3.5" transform="rotate(-18 38 14)" fill="#F7E3DC" stroke="currentColor" strokeWidth="0.9" />
            <ellipse cx="14" cy="40" rx="3.5" ry="7" transform="rotate(-15 14 40)" fill="#F7E3DC" stroke="currentColor" strokeWidth="0.9" />
          </svg>

          {/* Subtle Inner Champagne Double Border */}
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-champagne/25" />

          {/* Corner Gold Accents */}
          <div className="pointer-events-none absolute top-5 left-5 w-4 h-4 border-t border-l border-champagne/65" />
          <div className="pointer-events-none absolute top-5 right-5 w-4 h-4 border-t border-r border-champagne/65" />
          <div className="pointer-events-none absolute bottom-5 left-5 w-4 h-4 border-b border-l border-champagne/65" />
          <div className="pointer-events-none absolute bottom-5 right-5 w-4 h-4 border-b border-r border-champagne/65" />

          {/* Embossed Muted Rose & Champagne Wax Seal */}
          <motion.div
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.7, ease: 'easeOut' }}
            className="mx-auto mb-6 relative w-16 h-16 rounded-full flex items-center justify-center border border-champagne/65 shadow-rose-glow"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, #E7A8B5 0%, #B76E79 68%, #8F4956 100%)',
            }}
          >
            <span className="font-serif italic text-xl text-white tracking-wider drop-shadow-sm">
              H
            </span>
            <Sparkles className="w-3.5 h-3.5 text-champagne absolute -top-1 -right-1" />
          </motion.div>

          {/* Overline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="text-[11px] sm:text-xs uppercase tracking-[0.32em] text-rose-deep/90 font-medium mb-3"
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
            className="text-sm sm:text-base text-espresso-muted font-normal max-w-md mx-auto leading-relaxed mb-9"
          >
            Someone has prepared something special for you...
          </motion.p>

          {/* Smooth Responsive Muted Rose & Champagne CTA Button */}
          <motion.button
            type="button"
            onClick={onOpenSurprise}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            whileHover={{ scale: 1.035, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-medium text-sm sm:text-base text-white border border-champagne/65 shadow-rose-glow overflow-hidden transition-all"
            style={{
              background:
                'linear-gradient(135deg, #B76E79 0%, #9E5260 50%, #B76E79 100%)',
            }}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <span className="relative z-10 tracking-wide">Open Your Surprise ❤️</span>
          </motion.button>
        </div>
      </motion.div>
    </motion.section>
  );
}
