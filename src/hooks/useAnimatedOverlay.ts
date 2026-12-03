import { useEffect, useState } from 'react';

interface UseAnimatedOverlayOptions {
  closeDelayMs?: number;
  onOpen?: () => void;
  onEntered?: () => void;
}

export function useAnimatedOverlay(
  isOpen: boolean,
  options: UseAnimatedOverlayOptions = {}
) {
  const { closeDelayMs = 240, onOpen, onEntered } = options;
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    if (isOpen) {
      onOpen?.();
      setShouldRender(true);
      let innerRaf = 0;
      const outerRaf = requestAnimationFrame(() => {
        innerRaf = requestAnimationFrame(() => {
          setAnimateIn(true);
          onEntered?.();
        });
      });
      return () => {
        cancelAnimationFrame(outerRaf);
        cancelAnimationFrame(innerRaf);
      };
    }

    setAnimateIn(false);
    const timer = setTimeout(() => setShouldRender(false), closeDelayMs);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, closeDelayMs]);

  return { shouldRender, animateIn };
}
