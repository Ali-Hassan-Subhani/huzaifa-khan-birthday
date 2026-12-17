import confetti from 'canvas-confetti';

const ROMANTIC_LIGHT_PALETTE = [
  '#C89D3C', // Champagne Gold
  '#F2DFB0', // Pale Champagne
  '#F7D7DF', // Soft Blush Pink
  '#B76E79', // Muted Rose
  '#E3C376', // Warm Gold
  '#D99BA7', // Dusty Rose
];

export function triggerLuxuryRevealConfetti() {
  try {
    confetti({
      particleCount: 85,
      spread: 75,
      startVelocity: 38,
      origin: { y: 0.62 },
      colors: ROMANTIC_LIGHT_PALETTE,
      ticks: 220,
      scalar: 0.95,
    });

    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.65 },
        colors: ROMANTIC_LIGHT_PALETTE,
        ticks: 200,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.65 },
        colors: ROMANTIC_LIGHT_PALETTE,
        ticks: 200,
      });
    }, 320);
  } catch {
    // Non-fatal if canvas-confetti is unavailable
  }
}

export function triggerWishCelebrationConfetti() {
  try {
    confetti({
      particleCount: 65,
      spread: 85,
      startVelocity: 32,
      origin: { y: 0.56 },
      colors: ROMANTIC_LIGHT_PALETTE,
      ticks: 190,
      scalar: 0.9,
    });
  } catch {
    // Ignore safely
  }
}
