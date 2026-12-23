import React, { useEffect, useRef, useState } from 'react';
import { subscribeApiLoading } from '../../lib/api';

/**
 * Top progress bar tipis ala YouTube/Linear untuk seluruh request API aktif.
 * Memakai delay 80ms agar respons cepat/ter-cache tidak berkedip.
 */
export function TopProgressBar() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const delayTimerRef = useRef<number | null>(null);
  const trickleTimerRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    const clearTimers = () => {
      if (delayTimerRef.current !== null) {
        window.clearTimeout(delayTimerRef.current);
        delayTimerRef.current = null;
      }
      if (trickleTimerRef.current !== null) {
        window.clearInterval(trickleTimerRef.current);
        trickleTimerRef.current = null;
      }
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };

    const unsubscribe = subscribeApiLoading((count) => {
      if (count > 0) {
        if (hideTimerRef.current !== null) {
          window.clearTimeout(hideTimerRef.current);
          hideTimerRef.current = null;
        }
        if (visibleRef.current || delayTimerRef.current !== null) return;

        delayTimerRef.current = window.setTimeout(() => {
          delayTimerRef.current = null;
          visibleRef.current = true;
          setVisible(true);
          setProgress(18);

          trickleTimerRef.current = window.setInterval(() => {
            setProgress((prev) => {
              if (prev >= 88) return prev;
              const step = prev < 50 ? 10 : prev < 75 ? 5 : 2;
              return Math.min(88, prev + step);
            });
          }, 220);
        }, 80);
      } else {
        if (delayTimerRef.current !== null) {
          window.clearTimeout(delayTimerRef.current);
          delayTimerRef.current = null;
        }
        if (trickleTimerRef.current !== null) {
          window.clearInterval(trickleTimerRef.current);
          trickleTimerRef.current = null;
        }
        if (!visibleRef.current) return;

        setProgress(100);
        hideTimerRef.current = window.setTimeout(() => {
          visibleRef.current = false;
          setVisible(false);
          setProgress(0);
          hideTimerRef.current = null;
        }, 220);
      }
    });

    return () => {
      unsubscribe();
      clearTimers();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 inset-x-0 z-[100] h-[3px] bg-transparent overflow-hidden"
    >
      <div
        className="h-full bg-gradient-to-r from-[#0A58CA] via-[#0D6EFD] to-[#38BDF8] shadow-[0_0_8px_rgba(11,99,206,0.48)] transition-[width,opacity] duration-200 ease-out"
        style={{
          width: `${progress}%`,
          opacity: progress >= 100 ? 0 : 1,
        }}
      />
    </div>
  );
}
