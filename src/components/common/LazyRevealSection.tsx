import React, { useEffect, useRef, useState } from 'react';

interface LazyRevealSectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  skeletonHeight?: number;
  skeletonVariant?: 'bento' | 'matrix' | 'sage' | 'potret' | 'cards' | 'inline-card';
  loadDelayMs?: number;
  compact?: boolean;
}

export function LazyRevealSection({
  children,
  id,
  className = '',
  skeletonHeight = 420,
  skeletonVariant = 'cards',
  loadDelayMs = 420,
  compact = false,
}: LazyRevealSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasTriggeredRef = useRef(false);
  const [phase, setPhase] = useState<'idle' | 'loading' | 'ready'>('idle');

  useEffect(() => {
    const el = containerRef.current;
    if (!el || hasTriggeredRef.current) return;

    let timer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting && !hasTriggeredRef.current) {
          hasTriggeredRef.current = true;
          setPhase('loading');
          observer.disconnect();
          timer = setTimeout(() => {
            setPhase('ready');
          }, loadDelayMs);
        }
      },
      {
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.05,
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [loadDelayMs]);

  return (
    <div id={id} ref={containerRef} className={`w-full ${className}`}>
      {phase !== 'ready' ? (
        <div
          className={
            compact
              ? 'w-full py-2'
              : 'max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[64px]'
          }
          style={{ minHeight: skeletonHeight }}
        >
          <div className="max-w-[1280px] mx-auto flex flex-col gap-5 animate-pulse">
            {/* Header Skeleton */}
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="h-3 w-48 rounded bg-[#134f5c]/20" />
                {!compact && (
                  <div className="h-8 w-96 max-w-full rounded-lg bg-[#0c343d]/15" />
                )}
              </div>
              {phase === 'loading' && (
                <div className="flex items-center gap-2 bg-white/90 border border-[#d6e0de] px-3.5 py-1.5 rounded-full shadow-2xs">
                  <span className="size-2 rounded-full bg-[#134f5c] animate-ping" />
                  <span className="font-fira text-[11px] font-semibold text-[#134f5c]">
                    Memuat seksi...
                  </span>
                </div>
              )}
            </div>

            {skeletonVariant === 'bento' && (
              <>
                <div className="flex flex-col lg:flex-row gap-5">
                  <div className="w-full lg:w-[560px] h-[214px] rounded-[16px] bg-[#0c343d]/20" />
                  <div className="flex-1 h-[214px] rounded-[16px] bg-[#d6e0de]/60" />
                  <div className="flex-1 h-[214px] rounded-[16px] bg-[#d6e0de]/60" />
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                  <div className="h-[108px] rounded-[12px] bg-[#d6e0de]/50" />
                  <div className="h-[108px] rounded-[12px] bg-[#d6e0de]/50" />
                  <div className="h-[108px] rounded-[12px] bg-[#d6e0de]/50" />
                  <div className="h-[108px] rounded-[12px] bg-[#d6e0de]/50" />
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <div key={n} className="h-[65px] rounded-[10px] bg-[#d6e0de]/45" />
                  ))}
                </div>
              </>
            )}

            {skeletonVariant === 'matrix' && (
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="w-full lg:w-[740px] h-[480px] rounded-[16px] bg-[#d6e0de]/55" />
                <div className="flex-1 flex flex-col gap-5">
                  <div className="flex-1 min-h-[225px] rounded-[16px] bg-[#d6e0de]/50" />
                  <div className="flex-1 min-h-[225px] rounded-[16px] bg-[#d6e0de]/50" />
                </div>
              </div>
            )}

            {skeletonVariant === 'sage' && (
              <div className="w-full h-[540px] rounded-[16px] bg-[#0c343d]/10 border border-[#c4d5c0]" />
            )}

            {skeletonVariant === 'potret' && (
              <div className="flex flex-col xl:flex-row gap-8 items-center">
                <div className="w-full xl:w-[464px] grid grid-cols-2 gap-4">
                  <div className="h-[100px] rounded-[12px] bg-[#d6e0de]/60" />
                  <div className="h-[100px] rounded-[12px] bg-[#d6e0de]/60" />
                  <div className="h-[100px] rounded-[12px] bg-[#d6e0de]/60" />
                  <div className="h-[100px] rounded-[12px] bg-[#d6e0de]/60" />
                </div>
                <div className="w-full xl:w-[778px] h-[480px] rounded-[16px] bg-[#d6e0de]/60" />
              </div>
            )}

            {skeletonVariant === 'cards' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="h-[180px] rounded-[14px] bg-[#d6e0de]/55" />
                <div className="h-[180px] rounded-[14px] bg-[#d6e0de]/55" />
              </div>
            )}

            {skeletonVariant === 'inline-card' && (
              <div
                className="w-full rounded-[16px] bg-[#d6e0de]/50 border border-[#d6e0de]"
                style={{ height: Math.max(120, skeletonHeight - 44) }}
              />
            )}
          </div>
        </div>
      ) : (
        <div className="animate-scroll-reveal">{children}</div>
      )}
    </div>
  );
}
