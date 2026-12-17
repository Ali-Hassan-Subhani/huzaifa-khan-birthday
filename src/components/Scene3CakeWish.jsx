import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import LuxuryCake from './LuxuryCake';
import { usePausableElapsed } from '../hooks/usePausableTimeline';
import { triggerWishCelebrationConfetti } from '../utils/celebrationEffects';

/**
 * Scene 3 – Birthday Cake Surprise
 */
export default function Scene3CakeWish({ isPaused, onComplete }) {
  const [wishMade, setWishMade] = useState(false);
  const idleElapsedMs = usePausableElapsed(isPaused, !wishMade, 'scene-3-idle', 120);
  const postWishElapsedMs = usePausableElapsed(isPaused, wishMade, 'scene-3-post', 100);
  const completedRef = useRef(false);

  const handleMakeWish = () => {
    if (wishMade) return;
    setWishMade(true);
    triggerWishCelebrationConfetti();
  };

  useEffect(() => {
    if (!wishMade && idleElapsedMs >= 18000) {
      handleMakeWish();
    }
  }, [idleElapsedMs, wishMade]);

  useEffect(() => {
    if (wishMade && postWishElapsedMs >= 4600 && !completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  }, [wishMade, postWishElapsedMs, onComplete]);

  return (
    <motion.section
      key="scene-3"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
      transition={{ duration: 0.85, ease: 'easeInOut' }}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-12 overflow-hidden"
    >
      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-xs sm:text-sm uppercase tracking-[0.32em] text-rose-deep/90 font-medium mb-2"
        >
          Close Your Eyes
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8 }}
          className="font-serif text-3xl sm:text-5xl text-espresso mb-8 sm:mb-10"
        >
          {wishMade ? 'Your Wish Is In The Stars' : 'Make A Birthday Wish'}
        </motion.h2>

        {/* Large Cake */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.85 }}
          className="my-4 sm:my-6"
        >
          <LuxuryCake
            litCount={wishMade ? 0 : 5}
            showSmoke={wishMade}
            size="lg"
          />
        </motion.div>

        {/* Interactive Button OR Wish Message */}
        <div className="mt-8 min-h-[96px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!wishMade ? (
              <motion.button
                key="wish-button"
                type="button"
                onClick={handleMakeWish}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full border border-champagne/65 text-white font-medium text-sm sm:text-base shadow-rose-glow overflow-hidden transition-all"
                style={{
                  background:
                    'linear-gradient(135deg, #B76E79 0%, #9E5260 50%, #B76E79 100%)',
                }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <Sparkles className="w-4 h-4 text-champagne-pale relative z-10" />
                <span className="relative z-10 tracking-wide">Make a Wish</span>
              </motion.button>
            ) : (
              <motion.div
                key="wish-message"
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="px-7 py-4 rounded-2xl bg-white/75 border border-champagne/45 backdrop-blur-md shadow-luxury-card"
              >
                <p className="font-serif italic text-xl sm:text-3xl text-gold-shimmer">
                  May all your dreams come true, Huzaifa!
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
