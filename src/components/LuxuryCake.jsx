import React from 'react';
import { motion } from 'framer-motion';

/**
 * Realistic Luxury Two-Tier Dark Velvet & Champagne Gold Birthday Cake
 * Supports:
 * - litCount: number of candles currently lit (0..5) for staggered candle lighting
 * - showSmoke: renders rising smoke wisps when candles have just been blown out
 * - size: 'md' | 'lg'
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
      {/* Ambient Warm Candlelight Aura behind cake */}
      <div
        className="pointer-events-none absolute -top-10 w-64 h-40 rounded-full blur-3xl transition-opacity duration-700"
        style={{
          opacity: litCount > 0 ? 0.65 : 0.12,
          background:
            'radial-gradient(circle, rgba(255, 198, 92, 0.52) 0%, rgba(212, 175, 55, 0.22) 45%, transparent 75%)',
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
                    className="w-2.5 h-2.5 rounded-full bg-ivory/40 blur-[3px] animate-smoke"
                    style={{ '--smoke-x': idx % 2 === 0 ? '9px' : '-9px' }}
                  />
                  <span
                    className="w-3.5 h-3.5 rounded-full bg-champagne-pale/25 blur-[5px] animate-smoke"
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
                {/* Outer Warm Glow */}
                <div
                  className="absolute -top-3 w-7 h-9 rounded-full blur-md animate-candle-halo"
                  style={{
                    background: 'radial-gradient(circle, rgba(255,214,120,0.85) 0%, rgba(255,140,40,0) 72%)',
                  }}
                />
                {/* Teardrop Realistic Flame */}
                <div
                  className="relative w-3 h-5 rounded-[50%_50%_50%_50%/68%_68%_32%_32%] animate-flame"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 72%, #FFF9E6 0%, #FFD166 38%, #F77F00 82%, rgba(214,40,40,0.6) 100%)',
                  }}
                >
                  <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-2.5 rounded-full bg-white/90 blur-[0.5px]" />
                </div>
              </motion.div>

              {/* Wick */}
              <div className="w-[1.5px] h-2 bg-[#2B1F23] rounded-full" />

              {/* Luxury Tapered Ivory & Gold Candle Body */}
              <div
                className="relative w-2.5 sm:w-3 rounded-t-sm shadow-md overflow-hidden"
                style={{
                  height: `${candle.height}px`,
                  background:
                    'linear-gradient(90deg, #D9CEBA 0%, #F7EFE2 40%, #E7D9C1 75%, #B8A88E 100%)',
                  boxShadow: isLit
                    ? '0 0 10px rgba(255, 200, 100, 0.25), inset 0 2px 3px rgba(255,255,255,0.6)'
                    : 'inset 0 2px 3px rgba(255,255,255,0.4)',
                }}
              >
                {/* Subtle gold spiral stripe */}
                <div
                  className="absolute inset-0 opacity-45"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(135deg, transparent, transparent 6px, rgba(212,175,55,0.55) 6px, rgba(212,175,55,0.55) 8px)',
                  }}
                />
                {/* Wax drip accent */}
                <div className="absolute top-0 right-0.5 w-1 h-3 rounded-b-full bg-[#FBF6EE]/85" />
              </div>

              {/* Gold candle holder base */}
              <div
                className="w-4 h-1.5 rounded-full -mt-0.5"
                style={{
                  background: 'linear-gradient(90deg, #8F6D19, #F3E5AB, #B38A22)',
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Top Tier — Deep Burgundy Velvet with Champagne Gold Drip */}
      <div className="relative z-10 w-44 sm:w-52 h-16 sm:h-[72px] rounded-t-2xl overflow-hidden shadow-2xl border-t border-champagne/40"
        style={{
          background:
            'linear-gradient(90deg, #2B0711 0%, #581023 30%, #731830 50%, #4E0D1E 78%, #22050D 100%)',
          boxShadow: 'inset 0 6px 14px rgba(243, 229, 171, 0.14), 0 10px 25px rgba(0,0,0,0.65)',
        }}
      >
        {/* Top Champagne Gold Glaze & Organic Drips */}
        <div
          className="absolute top-0 inset-x-0 h-3.5"
          style={{
            background: 'linear-gradient(90deg, #A88424 0%, #F3E5AB 38%, #D4AF37 65%, #9B771D 100%)',
          }}
        />
        <div className="absolute top-3 left-4 w-2.5 h-5 rounded-b-full bg-gradient-to-b from-[#E8C97B] to-[#A88424]" />
        <div className="absolute top-3 left-11 w-2 h-7 rounded-b-full bg-gradient-to-b from-[#F3E5AB] to-[#B08A22]" />
        <div className="absolute top-3 left-20 w-3 h-4 rounded-b-full bg-gradient-to-b from-[#D4AF37] to-[#98741B]" />
        <div className="absolute top-3 right-12 w-2.5 h-6 rounded-b-full bg-gradient-to-b from-[#F3E5AB] to-[#A88424]" />
        <div className="absolute top-3 right-5 w-2 h-4.5 rounded-b-full bg-gradient-to-b from-[#E8C97B] to-[#98741B]" />

        {/* Subtle Gold Foil Flecks */}
        <div className="absolute bottom-3 left-7 w-1.5 h-1.5 rotate-45 bg-champagne-pale/70 blur-[0.3px]" />
        <div className="absolute bottom-4 right-9 w-2 h-1 rotate-12 bg-champagne/65" />
        <div className="absolute bottom-2.5 left-1/2 w-1.5 h-1.5 rounded-full bg-champagne-light/60" />

        {/* Bottom Gold Ribbon Trim */}
        <div
          className="absolute bottom-0 inset-x-0 h-1.5"
          style={{
            background: 'linear-gradient(90deg, #8F6D19, #F3E5AB, #D4AF37, #8F6D19)',
          }}
        />
      </div>

      {/* Bottom Tier — Matte Dark Chocolate Noir with Velvet Sheen & Gold Trim */}
      <div
        className="relative z-10 w-60 sm:w-72 h-20 sm:h-24 rounded-t-xl rounded-b-md overflow-hidden shadow-2xl border-t border-champagne/30"
        style={{
          background:
            'linear-gradient(90deg, #100A0E 0%, #24151D 28%, #341D28 50%, #201219 76%, #0D080B 100%)',
          boxShadow: 'inset 0 8px 18px rgba(212, 175, 55, 0.1), 0 18px 40px rgba(0, 0, 0, 0.85)',
        }}
      >
        {/* Top Burgundy & Gold Piping */}
        <div
          className="absolute top-0 inset-x-0 h-2.5 opacity-90"
          style={{
            background: 'linear-gradient(90deg, #581023, #96233E, #581023)',
          }}
        />

        {/* Subtle Vertical Velvet Ribbing */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 14px)',
          }}
        />

        {/* Center Monogram Plaque */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-4 py-1 rounded-full border border-champagne/45 bg-noir/70 backdrop-blur-sm shadow-inner">
            <span className="font-serif italic text-[11px] sm:text-xs tracking-[0.22em] text-champagne-pale uppercase">
              Huzaifa
            </span>
          </div>
        </div>

        {/* Bottom Champagne Gold Band */}
        <div
          className="absolute bottom-0 inset-x-0 h-2"
          style={{
            background: 'linear-gradient(90deg, #8A6816 0%, #F3E5AB 35%, #D4AF37 65%, #7C5C10 100%)',
          }}
        />
      </div>

      {/* Luxury Gold Cake Pedestal Stand */}
      <div className="relative flex flex-col items-center -mt-0.5">
        <div
          className="w-72 sm:w-80 h-3 rounded-full shadow-xl"
          style={{
            background: 'linear-gradient(90deg, #755712 0%, #E8C97B 28%, #F8EDC2 50%, #D4AF37 72%, #6E5110 100%)',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.85)',
          }}
        />
        <div
          className="w-12 h-5 rounded-b-sm"
          style={{
            background: 'linear-gradient(90deg, #5F450C, #D4AF37, #5F450C)',
          }}
        />
        <div
          className="w-36 h-2.5 rounded-full"
          style={{
            background: 'linear-gradient(90deg, #5F450C, #E8C97B, #5F450C)',
            boxShadow: '0 6px 20px rgba(0,0,0,0.8)',
          }}
        />
      </div>
    </div>
  );
}
