
import React from 'react';
import {
  Music,
  Volume2,
  VolumeX,
  Pause,
  Play,
  RotateCcw,
  QrCode,
} from 'lucide-react';

export default function FloatingControls({
  currentScene,
  isMusicPlaying,
  onToggleMusicPlay,
  isMuted,
  onToggleMute,
  isPaused,
  onTogglePause,
  onReplay,
  onOpenQr,
}) {
  const showSlideshowControls = currentScene >= 2 && currentScene <= 5;
  const showReplay = currentScene >= 2;

  const handleMusicClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof onToggleMusicPlay === 'function') {
      onToggleMusicPlay();
    }
  };

  const handleMuteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof onToggleMute === 'function') {
      onToggleMute();
    }
  };

  return (
    <div className="fixed top-3.5 right-3.5 sm:top-6 sm:right-6 z-[9999] flex items-center gap-2 pointer-events-auto">

      {currentScene >= 2 && (
        <div
          className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/75 backdrop-blur-md border border-champagne/35 shadow-sm"
          aria-label={`Scene ${currentScene} of 6`}
        >
          {[2, 3, 4, 5, 6].map((sceneNum) => (
            <span
              key={sceneNum}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                currentScene === sceneNum
                  ? 'w-5 bg-rose shadow-[0_0_8px_rgba(183,110,121,0.55)]'
                  : currentScene > sceneNum
                  ? 'w-1.5 bg-champagne'
                  : 'w-1.5 bg-rose/25'
              }`}
            />
          ))}
        </div>
      )}

      {/* Music Player Controls */}
      <div
        className="relative z-[9999] flex items-center gap-1 px-2 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-champagne/40 shadow-luxury-card pointer-events-auto"
        role="group"
        aria-label="Music controls"
      >
        <button
          type="button"
          onClick={handleMusicClick}
          title={isMusicPlaying ? 'Pause music' : 'Play music'}
          aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
          className="relative z-[10000] inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium text-espresso hover:bg-blush-pale hover:text-rose-deep active:scale-95 transition cursor-pointer pointer-events-auto"
        >
          <Music className="w-3.5 h-3.5 text-rose-deep" />
          {isMusicPlaying ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current" />
          )}
        </button>

        <button
          type="button"
          onClick={handleMuteClick}
          title={isMuted ? 'Unmute music' : 'Mute music'}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          className="relative z-[10000] p-1.5 rounded-full text-espresso hover:bg-blush-pale hover:text-rose-deep active:scale-95 transition cursor-pointer pointer-events-auto"
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-rose-deep" />
          ) : (
            <Volume2 className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Experience Controls */}
      <div className="relative z-[9999] flex items-center gap-1 p-1.5 rounded-full bg-white/85 backdrop-blur-md border border-champagne/40 shadow-luxury-card pointer-events-auto">
        {showSlideshowControls && (
          <button
            type="button"
            onClick={onTogglePause}
            title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
            aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
            className="p-1.5 rounded-full text-espresso hover:bg-blush-pale hover:text-rose-deep active:scale-95 transition cursor-pointer"
          >
            {isPaused ? (
              <Play className="w-4 h-4 fill-current" />
            ) : (
              <Pause className="w-4 h-4" />
            )}
          </button>
        )}

        {showReplay && (
          <button
            type="button"
            onClick={onReplay}
            title="Replay from beginning"
            aria-label="Replay from beginning"
            className="p-1.5 rounded-full text-espresso hover:bg-blush-pale hover:text-rose-deep active:scale-95 transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={onOpenQr}
          title="QR Code Access"
          aria-label="Open QR Code Access"
          className="p-1.5 rounded-full text-espresso hover:bg-blush-pale hover:text-rose-deep active:scale-95 transition cursor-pointer"
        >
          <QrCode className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
