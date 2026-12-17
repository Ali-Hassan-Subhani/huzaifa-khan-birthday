import confetti from 'canvas-confetti';

const LUXURY_PALETTE = [
  '#D4AF37', // Champagne Gold
  '#F3E5AB', // Pale Gold
  '#E8C97B', // Warm Gold
  '#7A1C32', // Wine Red
  '#4A0E1C', // Deep Burgundy
  '#C98A6B', // Rose Bronze
];

export function triggerLuxuryRevealConfetti() {
  try {
    confetti({
      particleCount: 85,
      spread: 75,
      startVelocity: 38,
      origin: { y: 0.62 },
      colors: LUXURY_PALETTE,
      ticks: 220,
      scalar: 0.95,
    });

    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.65 },
        colors: LUXURY_PALETTE,
        ticks: 200,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.65 },
        colors: LUXURY_PALETTE,
        ticks: 200,
      });
    }, 320);
  } catch {
    // Non-fatal if canvas-confetti is unavailable in headless environments
  }
}

export function triggerWishCelebrationConfetti() {
  try {
    confetti({
      particleCount: 65,
      spread: 85,
      startVelocity: 32,
      origin: { y: 0.56 },
      colors: ['#D4AF37', '#F3E5AB', '#E8C97B', '#96233E'],
      ticks: 190,
      scalar: 0.9,
    });
  } catch {
    // Ignore safely
  }
}
