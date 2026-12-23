import { useEffect, useState } from 'react';

interface UseCountUpOptions {
  durationMs?: number;
  enabled?: boolean;
}

/**
 * Animasi count-up halus untuk angka stat (cubic ease-out).
 * Otomatis menampilkan nilai akhir tanpa animasi jika prefers-reduced-motion aktif.
 */
export function useCountUp(
  target: number,
  { durationMs = 700, enabled = true }: UseCountUpOptions = {}
): number {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const shouldAnimate = enabled && !prefersReduced && target > 0;
  const [value, setValue] = useState<number>(() => (shouldAnimate ? 0 : target));

  useEffect(() => {
    if (!shouldAnimate) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, durationMs, shouldAnimate]);

  return value;
}
