import { useEffect, useState } from 'react';

interface UseAutoSlideOptions {
  total: number;
  intervalMs: number;
  initialIndex?: number;
}

export function useAutoSlide({
  total,
  intervalMs,
  initialIndex = 0,
}: UseAutoSlideOptions) {
  const [index, setIndex] = useState(initialIndex);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || total <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [paused, total, intervalMs]);

  const next = () => setIndex((prev) => (prev + 1) % total);
  const prev = () => setIndex((prev) => (prev - 1 + total) % total);
  const togglePause = () => setPaused((p) => !p);

  return {
    index,
    setIndex,
    paused,
    setPaused,
    next,
    prev,
    togglePause,
  };
}
