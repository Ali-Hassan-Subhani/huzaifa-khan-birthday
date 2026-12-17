import React from 'react';
import { Volume2, VolumeX, Pause, Play, RotateCcw, QrCode } from 'lucide-react';

export default function FloatingControls({
  currentScene,
  isMuted,
  onToggleMute,
  isPaused,
  onTogglePause,
  onReplay,
  onOpenQr,
}) {
  const showPlaybackControls = currentScene >= 2 && currentScene <= 5;
  const showReplay = currentScene >= 2;

  return (
    <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40 flex items-center gap-2">
      {/* Subtle Scene Progress Dots (Scenes 2-6) */}
      {currentScene >= 2 && (
        <div
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-full bg-black/50 backdrop-blur-md border border-champagne/20 mr-1"
          aria-label={`Scene ${currentScene} of 6`}
        >
          {[2, 3, 4, 5, 6].map((sceneNum) => (
            <span
              key={sceneNum}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                currentScene === sceneNum
                  ? 'w-5 bg-champagne shadow-[0_0_8px_rgba(212,175,55,0.75)]'
                  : currentScene > sceneNum
                  ? 'w-1.5 bg-champagne/60'
                  : 'w-1.5 bg-white/20'
              }`}
            />
          ))}
        </div>
      )}

      <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-[#120B12]/75 backdrop-blur-md border border-champagne/30 shadow-luxury-card">
        {/* Mute / Unmute */}
        <button
          type="button"
          onClick={onToggleMute}
          title={isMuted ? 'Unmute music' : 'Mute music'}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          className="p-2 rounded-full text-champagne-pale hover:bg-burgundy/60 hover:text-white transition"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        {/* Pause / Resume (Scenes 2-5) */}
        {showPlaybackControls && (
          <button
            type="button"
            onClick={onTogglePause}
            title={isPaused ? 'Resume experience' : 'Pause experience'}
            aria-label={isPaused ? 'Resume experience' : 'Pause experience'}
            className="p-2 rounded-full text-champagne-pale hover:bg-burgundy/60 hover:text-white transition"
          >
            {isPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4" />}
          </button>
        )}

        {/* Replay */}
        {showReplay && (
          <button
            type="button"
            onClick={onReplay}
            title="Replay from beginning"
            aria-label="Replay from beginning"
            className="p-2 rounded-full text-champagne-pale hover:bg-burgundy/60 hover:text-white transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}

        {/* QR Code Pass */}
        <button
          type="button"
          onClick={onOpenQr}
          title="QR Code Access"
          aria-label="Open QR Code Access"
          className="p-2 rounded-full text-champagne-pale hover:bg-burgundy/60 hover:text-white transition"
        >
          <QrCode className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
