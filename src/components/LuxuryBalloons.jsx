import React, { useMemo } from 'react';

const BALLOON_THEMES = [
  {
    name: 'blush',
    gradient: 'radial-gradient(circle at 32% 28%, #FFF5F7 0%, #F4C4CF 52%, #D490A0 100%)',
    glow: 'rgba(212, 144, 160, 0.28)',
  },
  {
    name: 'champagne',
    gradient: 'radial-gradient(circle at 32% 28%, #FFFDF5 0%, #EED492 52%, #C29634 100%)',
    glow: 'rgba(200, 157, 60, 0.25)',
  },
  {
    name: 'ivory',
    gradient: 'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #F7EFE3 56%, #DECDB8 100%)',
    glow: 'rgba(183, 148, 120, 0.22)',
  },
  {
    name: 'muted-rose',
    gradient: 'radial-gradient(circle at 32% 28%, #F8DCE1 0%, #CC828F 54%, #9A5260 100%)',
    glow: 'rgba(183, 110, 121, 0.26)',
  },
  {
    name: 'cream-peach',
    gradient: 'radial-gradient(circle at 32% 28%, #FFF9F2 0%, #F4D8CA 54%, #D2A391 100%)',
    glow: 'rgba(210, 163, 145, 0.24)',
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
            '--balloon-opacity': '0.9',
          }}
        >
          <div
            className="relative flex flex-col items-center"
            style={{ transform: `scale(${b.scale})` }}
          >
            {/* Pearl Glossy Balloon Sphere */}
            <div
              className="relative w-14 h-[70px] rounded-[50%_50%_47%_47%/56%_56%_44%_44%] border border-white/55"
              style={{
                background: b.theme.gradient,
                boxShadow: `0 14px 28px ${b.theme.glow}, inset -5px -8px 14px rgba(130, 78, 88, 0.16)`,
              }}
            >
              {/* Soft Specular Reflection */}
              <div
                className="absolute top-2.5 left-3 w-3.5 h-6 rounded-full opacity-70 rotate-[18deg]"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0) 100%)',
                }}
              />
            </div>

            {/* Knot */}
            <div
              className="w-2.5 h-2 -mt-0.5 rotate-45 rounded-xs"
              style={{ background: b.theme.gradient }}
            />

            {/* Champagne Gold Ribbon */}
            <svg
              width="18"
              height="68"
              viewBox="0 0 18 68"
              fill="none"
              className="opacity-65 -mt-0.5"
            >
              <path
                d="M9 0 C4 16, 14 30, 8 46 C4 56, 11 62, 9 68"
                stroke="#C89D3C"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
}
