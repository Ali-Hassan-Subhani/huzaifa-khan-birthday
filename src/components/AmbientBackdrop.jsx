import React, { useMemo } from 'react';

const PETAL_COLORS = [
  { main: '#F5C6D0', highlight: '#FCE6EB' }, // Soft blush
  { main: '#E7A8B5', highlight: '#F8D8DF' }, // Muted rose
  { main: '#F7E3DC', highlight: '#FFF6F2' }, // Cream rose
  { main: '#DF9EA9', highlight: '#F6CFD6' }, // Dusty blush
];

export default function AmbientBackdrop({ showHearts = false, intenseGold = false }) {
  // Subtle four-point sparkles
  const sparkles = useMemo(
    () =>
      Array.from({ length: intenseGold ? 34 : 24 }).map((_, i) => ({
        id: i,
        left: `${(i * 37 + 9) % 96}%`,
        top: `${(i * 53 + 7) % 92}%`,
        size: i % 4 === 0 ? 12 : i % 2 === 0 ? 8 : 6,
        duration: `${3.0 + (i % 5) * 0.9}s`,
        delay: `${(i % 7) * 0.55}s`,
      })),
    [intenseGold]
  );

  // Warm fairy lights along top graceful arc
  const fairyLights = useMemo(
    () =>
      Array.from({ length: 15 }).map((_, i) => {
        const xPct = 4 + i * 6.5;
        const arcDip = Math.sin((i / 14) * Math.PI) * 26;
        return {
          id: i,
          left: `${xPct}%`,
          top: `${10 + arcDip}px`,
          duration: `${2.4 + (i % 4) * 0.7}s`,
          delay: `${(i % 5) * 0.4}s`,
        };
      }),
    []
  );

  // Realistic falling flower petals
  const petals = useMemo(
    () =>
      Array.from({ length: 16 }).map((_, i) => {
        const palette = PETAL_COLORS[i % PETAL_COLORS.length];
        return {
          id: i,
          left: `${(i * 23 + 6) % 95}%`,
          size: 13 + (i % 4) * 4,
          duration: `${11 + (i % 5) * 2.4}s`,
          delay: `${(i % 8) * 1.35}s`,
          sway: `${i % 2 === 0 ? 42 : -42}px`,
          opacity: 0.65 + (i % 3) * 0.1,
          palette,
        };
      }),
    []
  );

  // Soft golden dust particles
  const particles = useMemo(() => {
    const count = intenseGold ? 24 : 15;
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${(i * 29 + 5) % 96}%`,
      top: `${16 + ((i * 41) % 78)}%`,
      size: i % 4 === 0 ? 6 : 4,
      duration: `${7.5 + (i % 5) * 1.8}s`,
      delay: `${(i % 8) * 0.85}s`,
      driftX: `${i % 2 === 0 ? 20 : -20}px`,
      opacity: intenseGold ? 0.75 : 0.5,
    }));
  }, [intenseGold]);

  // Floating romantic hearts
  const hearts = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        id: i,
        left: `${6 + ((i * 7.1) % 88)}%`,
        size: 14 + (i % 4) * 5,
        duration: `${10.5 + (i % 5) * 2.0}s`,
        delay: `${(i % 6) * 1.2}s`,
        sway: `${i % 2 === 0 ? 22 : -22}px`,
        color: i % 3 === 0 ? '#C89D3C' : i % 2 === 0 ? '#D99BA7' : '#B76E79',
        opacity: i % 3 === 0 ? 0.48 : 0.55,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Warm Ivory, Cream & Soft Blush Gradient Canvas */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 50% 10%, #FFFDF9 0%, #FBF4E9 45%, #F8E5EA 100%)',
        }}
      />

      {/* Soft Blush & Champagne Ambient Glow Orbs */}
      <div
        className="absolute -top-24 -left-24 w-[52vw] h-[52vw] max-w-[540px] max-h-[540px] rounded-full blur-3xl opacity-55"
        style={{
          background: 'radial-gradient(circle, rgba(247, 215, 223, 0.75) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-[56vw] h-[56vw] max-w-[580px] max-h-[580px] rounded-full blur-3xl opacity-50"
        style={{
          background: 'radial-gradient(circle, rgba(242, 223, 176, 0.65) 0%, transparent 70%)',
        }}
      />

      {/* Delicate Top Fairy Lights Garland */}
      <svg
        className="absolute top-0 left-0 w-full h-14 opacity-45"
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
      >
        <path
          d="M0 8 Q 600 54 1200 8"
          fill="none"
          stroke="#C89D3C"
          strokeWidth="1.2"
          strokeDasharray="3 4"
        />
      </svg>
      {fairyLights.map((light) => (
        <div
          key={`fairy-${light.id}`}
          className="absolute animate-sparkle"
          style={{
            left: light.left,
            top: light.top,
            '--twinkle-duration': light.duration,
            '--twinkle-delay': light.delay,
          }}
        >
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{
              background: 'radial-gradient(circle, #FFFDF5 0%, #F2CF7E 55%, rgba(200,157,60,0) 100%)',
              boxShadow: '0 0 12px 3px rgba(227, 195, 118, 0.75)',
            }}
          />
        </div>
      ))}

      {/* Subtle Four-Point Champagne Sparkles */}
      {sparkles.map((sp) => (
        <svg
          key={`sparkle-${sp.id}`}
          width={sp.size}
          height={sp.size}
          viewBox="0 0 24 24"
          className="absolute animate-sparkle"
          style={{
            left: sp.left,
            top: sp.top,
            '--twinkle-duration': sp.duration,
            '--twinkle-delay': sp.delay,
          }}
        >
          <path
            d="M12 0 L14.4 9.6 L24 12 L14.4 14.4 L12 24 L9.6 14.4 L0 12 L9.6 9.6 Z"
            fill="#C89D3C"
            fillOpacity="0.65"
          />
        </svg>
      ))}

      {/* Soft Golden Dust Motes */}
      {particles.map((p) => (
        <span
          key={`particle-${p.id}`}
          className="absolute rounded-full animate-particle"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: 'radial-gradient(circle, #FFFDF5 0%, #DFBA62 55%, transparent 100%)',
            boxShadow: '0 0 10px rgba(200, 157, 60, 0.55)',
            '--particle-duration': p.duration,
            '--particle-delay': p.delay,
            '--drift-x': p.driftX,
            '--particle-opacity': p.opacity,
          }}
        />
      ))}

      {/* Realistic Falling Rose Petals */}
      {petals.map((pt) => (
        <div
          key={`petal-${pt.id}`}
          className="absolute -top-8 animate-petal"
          style={{
            left: pt.left,
            '--petal-duration': pt.duration,
            '--petal-delay': pt.delay,
            '--petal-sway': pt.sway,
            '--petal-opacity': pt.opacity,
          }}
        >
          <svg
            width={pt.size}
            height={pt.size * 1.2}
            viewBox="0 0 24 28"
            style={{ filter: 'drop-shadow(0 3px 4px rgba(150, 78, 91, 0.16))' }}
          >
            <defs>
              <linearGradient id={`pg-${pt.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={pt.palette.highlight} />
                <stop offset="100%" stopColor={pt.palette.main} />
              </linearGradient>
            </defs>
            <path
              d="M12 2 C18 4, 22 11, 20 18 C18 24, 13 26, 11 26 C7 26, 3 21, 4 14 C5 7, 8 3, 12 2 Z"
              fill={`url(#pg-${pt.id})`}
            />
          </svg>
        </div>
      ))}

      {/* Floating Romantic Hearts */}
      {showHearts &&
        hearts.map((h) => (
          <div
            key={`heart-${h.id}`}
            className="absolute -bottom-10 animate-heart-rise"
            style={{
              left: h.left,
              '--heart-duration': h.duration,
              '--heart-delay': h.delay,
              '--heart-sway': h.sway,
              '--heart-opacity': h.opacity,
            }}
          >
            <svg
              width={h.size}
              height={h.size}
              viewBox="0 0 24 24"
              fill={h.color}
              style={{ filter: 'drop-shadow(0 4px 8px rgba(183, 110, 121, 0.28))' }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        ))}
    </div>
  );
}
