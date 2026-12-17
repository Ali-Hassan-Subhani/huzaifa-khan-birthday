import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { usePausableElapsed } from '../hooks/usePausableTimeline';
import { playOpenSurpriseChime } from '../utils/romanticAudio';

const LETTER_PARAGRAPHS = [
  'Happy Birthday, Huzaifa Khan! ❤️',
  'Today is all about you, and I just want to remind you how special you are.',
  'May your life always be filled with happiness, success, endless smiles and beautiful memories.',
  'You deserve all the love, peace and wonderful things this world has to offer.',
  'Thank you for being someone so special. I hope this birthday brings you countless reasons to smile.',
  'Keep shining, keep smiling and never stop chasing your dreams.',
  'With lots of love,\nYour Special Someone ❤️',
];

const TOTAL_CHARS = LETTER_PARAGRAPHS.reduce((sum, p) => sum + p.length, 0);

/**
 * Scene 4 – Romantic Birthday Letter
 * Timeline (pausable):
 * 0.0s - 1.5s : Envelope flap opens & burgundy gold-bordered card unfolds smoothly
 * 1.5s - 13.5s: Elegant character-by-character typing reveal (~38 chars/sec)
 * 13.5s - 19.5s: Comfortable reading pause
 * 19.5s       : Auto-transition to Scene 5
 */
export default function Scene4Letter({ isPaused, onComplete }) {
  const elapsedMs = usePausableElapsed(isPaused, true, 'scene-4', 50);
  const completedRef = useRef(false);
  const chimePlayedRef = useRef(false);

  const isCardOpen = elapsedMs >= 650;
  const typingElapsed = Math.max(0, elapsedMs - 1450);
  const charsRevealed = Math.min(TOTAL_CHARS, Math.floor(typingElapsed * 0.042));
  const typingDone = charsRevealed >= TOTAL_CHARS;

  useEffect(() => {
    if (isCardOpen && !chimePlayedRef.current) {
      chimePlayedRef.current = true;
      playOpenSurpriseChime();
    }
  }, [isCardOpen]);

  useEffect(() => {
    // Allow ~6s after full message is typed before transitioning
    if (elapsedMs >= 19800 && !completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  }, [elapsedMs, onComplete]);

  // Slice cumulative character count across paragraphs
  let remaining = charsRevealed;
  const renderedParagraphs = LETTER_PARAGRAPHS.map((text) => {
    if (remaining <= 0) return '';
    const sliceLen = Math.min(text.length, remaining);
    remaining -= sliceLen;
    return text.slice(0, sliceLen);
  });

  return (
    <motion.section
      key="scene-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
      className="relative min-h-screen w-full flex items-center justify-center px-4 py-14 sm:py-16 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-2xl perspective-[1400px]">
        {/* Envelope Flap Opening Animation Above Card */}
        <motion.div
          initial={{ rotateX: 0, opacity: 1 }}
          animate={{
            rotateX: isCardOpen ? -165 : 0,
            opacity: isCardOpen ? 0 : 0.95,
          }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'top center' }}
          className="pointer-events-none absolute -top-2 inset-x-4 h-28 z-20 rounded-t-2xl border border-champagne/50 bg-gradient-to-b from-[#5A1124] to-[#340814] shadow-2xl"
        />

        {/* Luxury Dark Burgundy & Gold Invitation Card */}
        <motion.article
          initial={{ opacity: 0, y: 42, scale: 0.92, rotateX: 16 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
          }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl bg-gradient-to-b from-[#450B1A]/95 via-[#2C0712]/95 to-[#16070D]/95 border border-champagne/65 px-6 py-8 sm:px-12 sm:py-11 shadow-luxury-card backdrop-blur-md"
        >
          {/* Double Inner Champagne Gold Frame */}
          <div className="pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-xl border border-champagne/30" />
          <div className="pointer-events-none absolute inset-4 sm:inset-5 rounded-lg border border-champagne/15" />

          {/* Corner Gold Ornaments */}
          <div className="pointer-events-none absolute top-5 left-5 sm:top-6 sm:left-6 w-5 h-5 border-t-2 border-l-2 border-champagne/70" />
          <div className="pointer-events-none absolute top-5 right-5 sm:top-6 sm:right-6 w-5 h-5 border-t-2 border-r-2 border-champagne/70" />
          <div className="pointer-events-none absolute bottom-5 left-5 sm:bottom-6 sm:left-6 w-5 h-5 border-b-2 border-l-2 border-champagne/70" />
          <div className="pointer-events-none absolute bottom-5 right-5 sm:bottom-6 sm:right-6 w-5 h-5 border-b-2 border-r-2 border-champagne/70" />

          {/* Top Small Crest */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-10 h-[1px] bg-gradient-to-r from-transparent to-champagne/70" />
            <span className="text-[11px] uppercase tracking-[0.34em] text-champagne-pale/90">
              For Huzaifa
            </span>
            <span className="w-10 h-[1px] bg-gradient-to-l from-transparent to-champagne/70" />
          </div>

          {/* Typed Romantic Letter Body */}
          <div className="relative z-10 space-y-3.5 sm:space-y-4 text-left sm:text-center">
            {LETTER_PARAGRAPHS.map((fullText, idx) => {
              const visibleText = renderedParagraphs[idx];
              const isGreeting = idx === 0;
              const isSignature = idx === LETTER_PARAGRAPHS.length - 1;
              const isCurrentlyTypingHere =
                !typingDone &&
                visibleText.length > 0 &&
                visibleText.length < fullText.length;

              return (
                <p
                  key={idx}
                  className={
                    isGreeting
                      ? 'font-serif text-xl sm:text-2xl font-semibold text-gold-shimmer pb-1'
                      : isSignature
                      ? 'font-serif italic text-lg sm:text-xl text-champagne-pale whitespace-pre-line pt-2'
                      : 'text-[13.5px] sm:text-[15px] leading-relaxed text-ivory/92 font-light'
                  }
                >
                  {visibleText || '\u00A0'}
                  {isCurrentlyTypingHere && (
                    <span className="inline-block w-[1.5px] h-4 ml-0.5 align-middle bg-champagne-pale animate-pulse" />
                  )}
                </p>
              );
            })}
          </div>
        </motion.article>
      </div>
    </motion.section>
  );
}
