/**
 * Continuous Romantic Ambient Piano & Warm Pad Synthesizer (Web Audio API)
 * Zero external MP3 dependencies — guaranteed no broken links or loading delays.
 */

let audioCtx = null;
let masterGain = null;
let reverbBus = null;
let bgmTimer = null;
let isPlaying = false;
let isMuted = false;
let stepIndex = 0;

// Lush late-night romantic progression in Fmaj7 -> Em7 -> Dm9 -> Cmaj7 (in Hz)
const CHORD_PROGRESSION = [
  // Fmaj7: F3, A3, C4, E4, A4, C5
  { bass: 174.61, pad: [220.0, 261.63, 329.63], arp: [349.23, 440.0, 523.25, 659.25, 523.25, 440.0, 659.25, 523.25] },
  // Em7: E3, G3, B3, D4, G4, B4
  { bass: 164.81, pad: [196.0, 246.94, 293.66], arp: [329.63, 392.0, 493.88, 587.33, 493.88, 392.0, 587.33, 493.88] },
  // Dm9: D3, F3, A3, C4, E4
  { bass: 146.83, pad: [174.61, 220.0, 261.63], arp: [293.66, 349.23, 440.0, 523.25, 659.25, 523.25, 440.0, 349.23] },
  // Cmaj7: C3, E3, G3, B3, E4
  { bass: 130.81, pad: [196.0, 246.94, 329.63], arp: [261.63, 329.63, 392.0, 493.88, 659.25, 493.88, 392.0, 329.63] },
];

function ensureAudioGraph() {
  if (typeof window === 'undefined') return null;

  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(isMuted ? 0 : 0.72, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);

    // Warm stereo-like feedback delay reverb bus
    const delay = audioCtx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.36, audioCtx.currentTime);

    const feedback = audioCtx.createGain();
    feedback.gain.setValueAtTime(0.34, audioCtx.currentTime);

    const reverbFilter = audioCtx.createBiquadFilter();
    reverbFilter.type = 'lowpass';
    reverbFilter.frequency.setValueAtTime(1400, audioCtx.currentTime);

    reverbBus = audioCtx.createGain();
    reverbBus.gain.setValueAtTime(0.55, audioCtx.currentTime);

    reverbBus.connect(delay);
    delay.connect(reverbFilter);
    reverbFilter.connect(feedback);
    feedback.connect(delay);
    reverbFilter.connect(masterGain);
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }

  return audioCtx;
}

function playPianoNote(freq, startTime, duration, volume = 0.08) {
  const ctx = ensureAudioGraph();
  if (!ctx || !masterGain) return;

  const oscPrimary = ctx.createOscillator();
  const oscHarmonic = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  oscPrimary.type = 'sine';
  oscPrimary.frequency.setValueAtTime(freq, startTime);

  oscHarmonic.type = 'triangle';
  oscHarmonic.frequency.setValueAtTime(freq * 2, startTime);

  const harmonicGain = ctx.createGain();
  harmonicGain.gain.setValueAtTime(0.16, startTime);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1600, startTime);
  filter.frequency.exponentialRampToValueAtTime(550, startTime + duration);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.035);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscPrimary.connect(filter);
  oscHarmonic.connect(harmonicGain);
  harmonicGain.connect(filter);

  filter.connect(gain);
  gain.connect(masterGain);
  if (reverbBus) {
    gain.connect(reverbBus);
  }

  oscPrimary.start(startTime);
  oscHarmonic.start(startTime);
  oscPrimary.stop(startTime + duration + 0.05);
  oscHarmonic.stop(startTime + duration + 0.05);
}

function playWarmPadChord(bassFreq, padFreqs, startTime, duration) {
  const ctx = ensureAudioGraph();
  if (!ctx || !masterGain) return;

  [bassFreq, ...padFreqs].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = idx === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(idx === 0 ? 420 : 850, startTime);

    const peak = idx === 0 ? 0.07 : 0.028;
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.9);
    gain.gain.setValueAtTime(peak * 0.85, startTime + duration - 0.8);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  });
}

export function startRomanticMusic() {
  const ctx = ensureAudioGraph();
  if (!ctx) return;

  if (isPlaying) return;
  isPlaying = true;

  const tickStep = () => {
    if (!isPlaying || !audioCtx) return;
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }

    const chordIndex = Math.floor(stepIndex / 8) % CHORD_PROGRESSION.length;
    const arpIndex = stepIndex % 8;
    const chord = CHORD_PROGRESSION[chordIndex];
    const now = audioCtx.currentTime + 0.04;

    if (arpIndex === 0) {
      playWarmPadChord(chord.bass, chord.pad, now, 3.6);
    }

    const noteFreq = chord.arp[arpIndex];
    playPianoNote(noteFreq, now, 1.5, arpIndex === 0 ? 0.095 : 0.07);

    stepIndex += 1;
  };

  tickStep();
  bgmTimer = setInterval(tickStep, 460);
}

export function stopRomanticMusic() {
  isPlaying = false;
  if (bgmTimer) {
    clearInterval(bgmTimer);
    bgmTimer = null;
  }
}

export function setAudioMuted(muted) {
  isMuted = muted;
  if (audioCtx && masterGain) {
    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(muted ? 0 : 0.72, now, 0.08);
  }
  return isMuted;
}

export function toggleAudioMute() {
  return setAudioMuted(!isMuted);
}

export function getAudioMuted() {
  return isMuted;
}

export function playOpenSurpriseChime() {
  if (isMuted) return;
  const ctx = ensureAudioGraph();
  if (!ctx) return;
  const now = ctx.currentTime;
  [349.23, 440.0, 523.25, 659.25, 783.99].forEach((freq, i) => {
    playPianoNote(freq, now + i * 0.09, 1.4, 0.09);
  });
}

export function playCountdownPulse(number) {
  if (isMuted) return;
  const ctx = ensureAudioGraph();
  if (!ctx) return;
  const now = ctx.currentTime;
  const freqMap = { 3: 261.63, 2: 293.66, 1: 329.63 };
  playPianoNote(freqMap[number] || 293.66, now, 0.9, 0.11);
}

export function playCelebrationChord() {
  if (isMuted) return;
  const ctx = ensureAudioGraph();
  if (!ctx) return;
  const now = ctx.currentTime;
  [261.63, 329.63, 392.0, 523.25, 659.25, 783.99].forEach((freq, i) => {
    playPianoNote(freq, now + i * 0.055, 2.0, 0.085);
  });
}

export function playWishSparkleChime() {
  if (isMuted) return;
  const ctx = ensureAudioGraph();
  if (!ctx) return;
  const now = ctx.currentTime;
  [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51].forEach((freq, i) => {
    playPianoNote(freq, now + i * 0.07, 1.8, 0.075);
  });
}
