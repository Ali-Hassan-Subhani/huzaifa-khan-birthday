import React from 'react';
import { motion } from 'framer-motion';

/**
 * Elegant Light-Theme Two-Tier Ivory, Blush Rose & Champagne Gold Birthday Cake
 */
export default function LuxuryCake({ litCount = 5, showSmoke = false, size = 'md' }) {
  const candles = [
    { id: 0, height: 42, offsetClass: 'translate-y-1' },
    { id: 1, height: 50, offsetClass: '-translate-y-0.5' },
    { id: 2, height: 56, offsetClass: '-translate-y-1.5' },
    { id: 3, height: 50, offsetClass: '-translate-y-0.5' },
    { id: 4, height: 42, offsetClass: 'translate-y-1' },
  ];

  const isLarge = size === 'lg';
  const scaleClass = isLarge ? 'scale-100 sm:scale-110' : 'scale-[0.82] sm:scale-95';

  return (
    <div className={`relative flex flex-col items-center select-none ${scaleClass}`}>
      {/* Soft Warm Candlelight Halo behind cake */}
      <div
        className="pointer-events-none absolute -top-10 w-64 h-40 rounded-full blur-3xl transition-opacity duration-700"
        style={{
          opacity: litCount > 0 ? 0.65 : 0.15,
          background:
            'radial-gradient(circle, rgba(246, 203, 115, 0.55) 0%, rgba(247, 215, 223, 0.35) 50%, transparent 75%)',
        }}
      />

      {/* Candles Row */}
      <div className="relative z-20 flex items-end justify-center gap-3.5 sm:gap-4 -mb-2">
        {candles.map((candle, idx) => {
          const isLit = idx < litCount;
          return (
            <div key={candle.id} className={`relative flex flex-col items-center ${candle.offsetClass}`}>
              {/* Rising Smoke Wisps after Blow-Out */}
              {showSmoke && !isLit && (
                <div className="pointer-events-none absolute -top-12 flex flex-col items-center">
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-espresso/30 blur-[3px] animate-smoke"
                    style={{ '--smoke-x': idx % 2 === 0 ? '9px' : '-9px' }}
                  />
                  <span
                    className="w-3.5 h-3.5 rounded-full bg-rose/25 blur-[4px] animate-smoke"
                    style={{
                      '--smoke-x': idx % 2 === 0 ? '-7px' : '7px',
                      animationDelay: '0.18s',
                    }}
                  />
                </div>
              )}

              {/* Candle Flame */}
              <motion.div
                initial={false}
                animate={{
                  opacity: isLit ? 1 : 0,
                  scale: isLit ? 1 : 0.2,
                  y: isLit ? 0 : 4,
                }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="relative flex flex-col items-center mb-0.5"
              >
                <div
                  className="absolute -top-3 w-7 h-9 rounded-full blur-md animate-candle-halo"
                  style={{
                    background: 'radial-gradient(circle, rgba(255,205,105,0.75) 0%, rgba(255,165,70,0) 72%)',
                  }}
                />
                <div
                  className="relative w-3 h-5 rounded-[50%_50%_50%_50%/68%_68%_32%_32%] animate-flame"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 72%, #FFFBE8 0%, #FFD166 42%, #F48C2E 85%, rgba(210,85,85,0.6) 100%)',
                  }}
                >
                  <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-2.5 rounded-full bg-white/95 blur-[0.4px]" />
                </div>
              </motion.div>

              {/* Wick */}
              <div className="w-[1.5px] h-2 bg-espresso/75 rounded-full" />

              {/* Pearl Blush & Champagne Candle Body */}
              <div
                className="relative w-2.5 sm:w-3 rounded-t-sm shadow-sm overflow-hidden border border-rose/15"
                style={{
                  height: `${candle.height}px`,
                  background:
                    'linear-gradient(90deg, #F3DDE2 0%, #FFF8F9 42%, #F9E6EA 76%, #E3BAC4 100%)',
                }}
              >
                <div
                  className="absolute inset-0 opacity-50"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(135deg, transparent, transparent 6px, rgba(200,157,60,0.45) 6px, rgba(200,157,60,0.45) 8px)',
                  }}
                />
                <div className="absolute top-0 right-0.5 w-1 h-3 rounded-b-full bg-white/85" />
              </div>

              {/* Champagne Holder Base */}
              <div
                className="w-4 h-1.5 rounded-full -mt-0.5"
                style={{
                  background: 'linear-gradient(90deg, #A88024, #F2DFB0, #C89D3C)',
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Top Tier — Soft Blush Rose Fondant with Champagne Gold Drip */}
      <div
        className="relative z-10 w-44 sm:w-52 h-16 sm:h-[72px] rounded-t-2xl overflow-hidden border-t border-white/80"
        style={{
          background:
            'linear-gradient(90deg, #DFAEB9 0%, #F9E1E7 30%, #FFF0F3 52%, #F3CED7 78%, #D69EA9 100%)',
          boxShadow: 'inset 0 6px 14px rgba(255, 255, 255, 0.6), 0 12px 24px rgba(150, 78, 91, 0.16)',
        }}
      >
        {/* Top Champagne Gold Glaze & Organic Drips */}
        <div
          className="absolute top-0 inset-x-0 h-3.5"
          style={{
            background: 'linear-gradient(90deg, #B88B2E 0%, #F6E7C1 38%, #DFBA62 65%, #A97F24 100%)',
          }}
        />
        <div className="absolute top-3 left-4 w-2.5 h-5 rounded-b-full bg-gradient-to-b from-[#F2DFB0] to-[#C89D3C]" />
        <div className="absolute top-3 left-11 w-2 h-7 rounded-b-full bg-gradient-to-b from-[#F6E7C1] to-[#B88B2E]" />
        <div className="absolute top-3 left-20 w-3 h-4 rounded-b-full bg-gradient-to-b from-[#E3C376] to-[#B88B2E]" />
        <div className="absolute top-3 right-12 w-2.5 h-6 rounded-b-full bg-gradient-to-b from-[#F6E7C1] to-[#C89D3C]" />
        <div className="absolute top-3 right-5 w-2 h-4.5 rounded-b-full bg-gradient-to-b from-[#E3C376] to-[#B88B2E]" />

        {/* Subtle Rose & Gold Foil Accents */}
        <div className="absolute bottom-3 left-7 w-1.5 h-1.5 rotate-45 bg-champagne/70" />
        <div className="absolute bottom-4 right-9 w-2 h-1 rotate-12 bg-champagne-light/80" />
        <div className="absolute bottom-2.5 left-1/2 w-1.5 h-1.5 rounded-full bg-rose/45" />

        {/* Bottom Champagne Ribbon */}
        <div
          className="absolute bottom-0 inset-x-0 h-1.5"
          style={{
            background: 'linear-gradient(90deg, #B88B2E, #F6E7C1, #C89D3C, #B88B2E)',
          }}
        />
      </div>

      {/* Bottom Tier — Warm Ivory Cream with Pleated Piping & Monogram */}
      <div
        className="relative z-10 w-60 sm:w-72 h-20 sm:h-24 rounded-t-xl rounded-b-md overflow-hidden border-t border-white"
        style={{
          background:
            'linear-gradient(90deg, #E8D9C7 0%, #FDF8F0 28%, #FFFFFF 52%, #F9EFE2 78%, #E2D0BC 100%)',
          boxShadow: 'inset 0 6px 14px rgba(255, 255, 255, 0.8), 0 18px 34px rgba(110, 68, 78, 0.18)',
        }}
      >
        {/* Top Muted Rose Piping */}
        <div
          className="absolute top-0 inset-x-0 h-2.5 opacity-90"
          style={{
            background: 'linear-gradient(90deg, #C7838F, #EBB9C6, #C7838F)',
          }}
        />

        {/* Delicate Vertical Buttercream Ribbing */}
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(183,110,121,0.14) 0px, rgba(183,110,121,0.14) 1px, transparent 1px, transparent 14px)',
          }}
        />

        {/* Center Monogram Plaque */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-4 py-1 rounded-full border border-champagne/55 bg-white/85 backdrop-blur-sm shadow-sm">
            <span className="font-serif italic text-[11px] sm:text-xs tracking-[0.22em] text-rose-deep uppercase">
              Huzaifa
            </span>
          </div>
        </div>

        {/* Bottom Champagne Band */}
        <div
          className="absolute bottom-0 inset-x-0 h-2"
          style={{
            background: 'linear-gradient(90deg, #B88B2E 0%, #F6E7C1 35%, #DFBA62 65%, #A97F24 100%)',
          }}
        />
      </div>

      {/* Brushed Champagne Gold Pedestal Stand */}
      <div className="relative flex flex-col items-center -mt-0.5">
        <div
          className="w-72 sm:w-80 h-3 rounded-full"
          style={{
            background: 'linear-gradient(90deg, #B88B2E 0%, #F6E7C1 30%, #FFF9E6 50%, #DFBA62 72%, #A97F24 100%)',
            boxShadow: '0 8px 20px rgba(130, 88, 70, 0.22)',
          }}
        />
        <div
          className="w-12 h-5 rounded-b-sm"
          style={{
            background: 'linear-gradient(90deg, #A97F24, #F2DFB0, #A97F24)',
          }}
        />
        <div
          className="w-36 h-2.5 rounded-full"
          style={{
            background: 'linear-gradient(90deg, #A97F24, #F6E7C1, #A97F24)',
            boxShadow: '0 6px 16px rgba(130, 88, 70, 0.18)',
          }}
        />
      </div>
    </div>
  );
}
