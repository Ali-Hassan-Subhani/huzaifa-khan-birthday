import React, { useMemo } from 'react';

export default function AmbientBackdrop({ showHearts = false, intenseGold = false }) {
  const stars = useMemo(
    () =>
      Array.from({ length: 42 }).map((_, i) => ({
        id: i,
        left: `${(i * 37 + 11) % 98}%`,
        top: `${(i * 53 + 7) % 96}%`,
        size: i % 5 === 0 ? 3 : i % 2 === 0 ? 2 : 1.5,
        duration: `${3.2 + (i % 5) * 1.1}s`,
        delay: `${(i % 7) * 0.6}s`,
      })),
    []
  );

  const particles = useMemo(() => {
    const count = intenseGold ? 28 : 18;
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${(i * 29 + 5) % 96}%`,
      top: `${18 + ((i * 41) % 78)}%`,
      size: i % 4 === 0 ? 5 : 3,
      duration: `${7 + (i % 5) * 1.8}s`,
      delay: `${(i % 8) * 0.9}s`,
      driftX: `${i % 2 === 0 ? 22 : -22}px`,
      opacity: intenseGold ? 0.78 : 0.52,
    }));
  }, [intenseGold]);

  const hearts = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        id: i,
        left: `${5 + ((i * 7.2) % 90)}%`,
        size: 14 + (i % 4) * 5,
        duration: `${10 + (i % 5) * 2.1}s`,
        delay: `${(i % 6) * 1.3}s`,
        sway: `${i % 2 === 0 ? 22 : -22}px`,
        color: i % 3 === 0 ? '#D4AF37' : i % 2 === 0 ? '#96233E' : '#7A1C32',
        opacity: i % 3 === 0 ? 0.45 : 0.58,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Luxury Deep Velvet Base Gradients */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 15%, rgba(74, 14, 28, 0.42) 0%, rgba(35, 16, 46, 0.35) 42%, rgba(9, 7, 11, 1) 100%)',
        }}
      />
      <div
        className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[120vw] h-[55vh] rounded-full blur-3xl opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(122, 28, 50, 0.42) 0%, rgba(35, 16, 46, 0.25) 45%, transparent 72%)',
        }}
      />

      {/* Subtle Twinkling Stars */}
      {stars.map((s) => (
        <span
          key={`star-${s.id}`}
          className="absolute rounded-full bg-[#F3E5AB] animate-star"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            boxShadow: '0 0 6px rgba(243, 229, 171, 0.7)',
            '--twinkle-duration': s.duration,
            '--twinkle-delay': s.delay,
          }}
        />
      ))}

      {/* Glowing Champagne Gold Dust Particles */}
      {particles.map((p) => (
        <span
          key={`particle-${p.id}`}
          className="absolute rounded-full animate-particle"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: 'radial-gradient(circle, #F8EDC2 0%, #D4AF37 60%, transparent 100%)',
            boxShadow: '0 0 10px rgba(212, 175, 55, 0.85)',
            '--particle-duration': p.duration,
            '--particle-delay': p.delay,
            '--drift-x': p.driftX,
            '--particle-opacity': p.opacity,
          }}
        />
      ))}

      {/* Floating Luxury Hearts */}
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
              style={{ filter: `drop-shadow(0 0 8px ${h.color})` }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        ))}
    </div>
  );
}
