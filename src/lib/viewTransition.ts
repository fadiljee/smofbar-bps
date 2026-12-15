import { flushSync } from 'react-dom';

type DocumentWithVT = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

/**
 * Jalankan update state React di dalam View Transitions API bawaan browser
 * jika didukung dan user tidak mengaktifkan prefers-reduced-motion.
 * Otomatis fallback ke update biasa (yang memakai animasi CSS .page-enter/.tab-enter).
 */
export function runViewTransition(update: () => void): void {
  if (typeof document === 'undefined') {
    update();
    return;
  }

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const doc = document as DocumentWithVT;

  if (!prefersReduced && typeof doc.startViewTransition === 'function') {
    doc.documentElement.classList.add('vt-active');
    const transition = doc.startViewTransition(() => {
      flushSync(update);
    });
    transition.finished.finally(() => {
      doc.documentElement.classList.remove('vt-active');
    });
    return;
  }

  update();
}
