import React, { useMemo } from 'react';

const BALLOON_THEMES = [
  {
    name: 'burgundy',
    gradient: 'radial-gradient(circle at 32% 28%, #8F243D 0%, #580F22 52%, #24040D 100%)',
    glow: 'rgba(122, 28, 50, 0.35)',
  },
  {
    name: 'champagne',
    gradient: 'radial-gradient(circle at 32% 28%, #F8EDC2 0%, #D4AF37 52%, #7D5E12 100%)',
    glow: 'rgba(212, 175, 55, 0.3)',
  },
  {
    name: 'noir',
    gradient: 'radial-gradient(circle at 32% 28%, #3A3240 0%, #19141C 58%, #070508 100%)',
    glow: 'rgba(212, 175, 55, 0.16)',
  },
  {
    name: 'wine',
    gradient: 'radial-gradient(circle at 32% 28%, #A32A48 0%, #6A142B 55%, #2D0611 100%)',
    glow: 'rgba(150, 35, 62, 0.35)',
  },
  {
    name: 'plum',
    gradient: 'radial-gradient(circle at 32% 28%, #522866 0%, #2B1238 58%, #12061A 100%)',
    glow: 'rgba(82, 40, 102, 0.32)',
  },
];

export default function LuxuryBalloons({ mode = 'hover', count = 8 }) {
  const balloons = useMemo(() => {
    const hoverPositions = [
      { left: '4%', top: '16%', scale: 0.85 },
      { left: '11%', top: '60%', scale: 0.72 },
      { left: '84%', top: '18%', scale: 0.88 },
      { left: '89%', top: '58%', scale: 0.76 },
      { left: '18%', top: '34%', scale: 0.62 },
      { left: '77%', top: '38%', scale: 0.65 },
      { left: '7%', top: '78%', scale: 0.68 },
      { left: '88%', top: '78%', scale: 0.7 },
    ];

    return Array.from({ length: count }).map((_, idx) => {
      const theme = BALLOON_THEMES[idx % BALLOON_THEMES.length];
      const preset = hoverPositions[idx % hoverPositions.length];
      const leftPct = mode === 'rise' ? `${6 + ((idx * 88) / Math.max(count - 1, 1))}%` : preset.left;
      const scale = mode === 'rise' ? 0.68 + (idx % 3) * 0.16 : preset.scale;

      return {
        id: idx,
        theme,
        leftPct,
        topPct: preset.top,
        scale,
        riseDuration: `${12 + (idx % 5) * 2.2}s`,
        riseDelay: `${(idx % 6) * 0.85}s`,
        hoverDuration: `${5.2 + (idx % 4) * 1.1}s`,
        hoverDelay: `${idx * 0.45}s`,
        swayX: `${idx % 2 === 0 ? 18 : -18}px`,
      };
    });
  }, [count, mode]);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-[2]" aria-hidden="true">
      {balloons.map((b) => (
        <div
          key={b.id}
          className={mode === 'rise' ? 'absolute bottom-0 animate-balloon-rise' : 'absolute animate-balloon-hover hidden sm:block'}
          style={{
            left: b.leftPct,
            top: mode === 'hover' ? b.topPct : undefined,
            '--rise-duration': b.riseDuration,
            '--rise-delay': b.riseDelay,
            '--hover-duration': b.hoverDuration,
            '--hover-delay': b.hoverDelay,
            '--sway-x': b.swayX,
            '--balloon-opacity': '0.86',
          }}
        >
          <div
            className="relative flex flex-col items-center"
            style={{ transform: `scale(${b.scale})` }}
          >
            {/* Glossy Balloon Sphere */}
            <div
              className="relative w-14 h-[70px] rounded-[50%_50%_47%_47%/56%_56%_44%_44%] border border-white/10"
              style={{
                background: b.theme.gradient,
                boxShadow: `0 16px 35px ${b.theme.glow}, inset -6px -10px 18px rgba(0,0,0,0.45)`,
              }}
            >
              {/* Specular reflection */}
              <div
                className="absolute top-2.5 left-3 w-3.5 h-6 rounded-full opacity-45 rotate-[18deg]"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 100%)',
                }}
              />
            </div>

            {/* Knot */}
            <div
              className="w-2.5 h-2 -mt-0.5 rotate-45 rounded-xs"
              style={{ background: b.theme.gradient }}
            />

            {/* Champagne gold ribbon */}
            <svg
              width="18"
              height="68"
              viewBox="0 0 18 68"
              fill="none"
              className="opacity-55 -mt-0.5"
            >
              <path
                d="M9 0 C4 16, 14 30, 8 46 C4 56, 11 62, 9 68"
                stroke="#D4AF37"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
}
