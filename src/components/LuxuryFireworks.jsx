import React, { useEffect, useRef } from 'react';

const LIGHT_FIREWORK_COLORS = [
  '#C89D3C', // Champagne Gold
  '#B76E79', // Muted Rose
  '#D99B4E', // Warm Amber Gold
  '#964E5B', // Deep Rose
  '#DFBA62', // Soft Gold
];

export default function LuxuryFireworks() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const rockets = [];
    const sparks = [];

    const spawnRocket = () => {
      rockets.push({
        x: width * (0.16 + Math.random() * 0.68),
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.3,
        vy: -(height * 0.011 + Math.random() * 3.0),
        targetY: height * (0.16 + Math.random() * 0.34),
        color: LIGHT_FIREWORK_COLORS[Math.floor(Math.random() * LIGHT_FIREWORK_COLORS.length)],
      });
    };

    const explode = (x, y, baseColor) => {
      const count = 42;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.4 + Math.random() * 3.5;
        sparks.push({
          x,
          y,
          trail: [],
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: 0.013 + Math.random() * 0.01,
          size: 1.6 + Math.random() * 1.7,
          color: Math.random() > 0.3 ? baseColor : '#C89D3C',
        });
      }
    };

    spawnRocket();
    setTimeout(spawnRocket, 550);
    const launchTimer = setInterval(spawnRocket, 1500);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.03;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.8) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 5) s.trail.shift();

        s.vx *= 0.982;
        s.vy = s.vy * 0.982 + 0.042;
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        // Draw delicate light-theme trail
        for (let t = 0; t < s.trail.length; t += 1) {
          const pt = s.trail[t];
          ctx.globalAlpha = s.alpha * ((t + 1) / s.trail.length) * 0.45;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, s.size * 0.75, 0, Math.PI * 2);
          ctx.fillStyle = s.color;
          ctx.fill();
        }

        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      clearInterval(launchTimer);
      window.removeEventListener('resize', handleResize);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[3]"
      aria-hidden="true"
    />
  );
}
