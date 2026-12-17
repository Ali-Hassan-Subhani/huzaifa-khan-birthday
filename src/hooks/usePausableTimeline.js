import { useEffect, useRef, useState } from 'react';

/**
 * Tracks elapsed active milliseconds while respecting pause state.
 * Resets to 0 whenever `resetKey` changes.
 */
export function usePausableElapsed(isPaused, active = true, resetKey = 0, tickMs = 100) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const lastTickRef = useRef(null);

  useEffect(() => {
    setElapsedMs(0);
    lastTickRef.current = null;
  }, [resetKey]);

  useEffect(() => {
    if (!active || isPaused) {
      lastTickRef.current = null;
      return undefined;
    }

    lastTickRef.current = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      const delta = now - (lastTickRef.current ?? now);
      lastTickRef.current = now;
      setElapsedMs((prev) => prev + delta);
    }, tickMs);

    return () => clearInterval(timer);
  }, [active, isPaused, tickMs]);

  return elapsedMs;
}
