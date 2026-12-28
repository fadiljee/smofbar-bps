import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export interface StoryChapter {
  id: string;
  num: string;
  label: string;
}

export interface HomeScrollTarget {
  id: string;
  targetY: number;
  seq: number;
}

export const HOME_STORY_CHAPTERS: StoryChapter[] = [
  { id: 'section-hero', num: '01', label: 'Beranda' },
  { id: 'section-direktori', num: '02', label: 'Direktori' },
  { id: 'section-matriks', num: '03', label: 'Matriks' },
  { id: 'section-struktur', num: '04', label: 'Struktur Tim' },
  { id: 'section-potret', num: '05', label: 'Potret Statistik' },
  { id: 'section-evaluasi', num: '06', label: 'Evaluasi' },
];

const HEADER_OFFSET = 92;
const TOP_THRESHOLD = 32;
const BOTTOM_THRESHOLD = 32;
const BACK_TO_TOP_THRESHOLD = 240;
const CHAPTER_ROW_STRIDE_PX = 36;
const MANUAL_SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

function computeActiveChapterId(): string {
  if (window.scrollY <= TOP_THRESHOLD) {
    return HOME_STORY_CHAPTERS[0].id;
  }

  const maxScrollBottom = document.documentElement.scrollHeight - BOTTOM_THRESHOLD;
  if (window.scrollY + window.innerHeight >= maxScrollBottom) {
    return HOME_STORY_CHAPTERS[HOME_STORY_CHAPTERS.length - 1].id;
  }

  const activationLine = Math.max(
    HEADER_OFFSET + 24,
    Math.min(220, Math.round(window.innerHeight * 0.28))
  );

  let currentId = HOME_STORY_CHAPTERS[0].id;
  for (const ch of HOME_STORY_CHAPTERS) {
    const el = document.getElementById(ch.id);
    if (!el) continue;
    if (el.getBoundingClientRect().top <= activationLine) {
      currentId = ch.id;
    } else {
      break;
    }
  }
  return currentId;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
}

interface HomeStoryRailProps {
  onScrollToSection: (id: string) => void;
  scrollTarget?: HomeScrollTarget | null;
}

export function HomeStoryRail({ onScrollToSection, scrollTarget }: HomeStoryRailProps) {
  const [activeId, setActiveId] = useState<string>(HOME_STORY_CHAPTERS[0].id);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPinnedOpen, setIsPinnedOpen] = useState(false);
  const [canScrollTop, setCanScrollTop] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollLockRef = useRef<{ targetId: string; targetY: number; expiresAt: number } | null>(
    null
  );
  const lockTimerRef = useRef<number | null>(null);
  const syncNowRef = useRef<() => void>(() => {});
  const isExpanded = isHovered || isFocused || isPinnedOpen;
  const activeIndex = Math.max(
    0,
    HOME_STORY_CHAPTERS.findIndex((ch) => ch.id === activeId)
  );

  // Fallback scroll listener only when CSS scroll-timeline is unsupported.
  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return;

    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('animation-timeline', 'scroll()');
    if (supportsScrollTimeline) return;

    const noMotionPref = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    if (!noMotionPref) {
      bar.style.transform = 'scaleX(0)';
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    bar.style.transformOrigin = '0 50%';
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;

    const clearLock = () => {
      scrollLockRef.current = null;
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
        lockTimerRef.current = null;
      }
    };

    const syncNow = () => {
      rafId = 0;
      setCanScrollTop(window.scrollY > BACK_TO_TOP_THRESHOLD);

      const lock = scrollLockRef.current;
      if (lock) {
        const arrived = Math.abs(window.scrollY - lock.targetY) <= 8;
        const expired = performance.now() >= lock.expiresAt;
        if (!arrived && !expired) {
          return;
        }
        clearLock();
      }

      const nextId = computeActiveChapterId();
      setActiveId((prev) => (prev === nextId ? prev : nextId));
    };

    const scheduleSync = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncNow);
      }
    };

    const onScrollEnd = () => {
      if (scrollLockRef.current) {
        clearLock();
      }
      scheduleSync();
    };

    const onManualInterrupt = () => {
      if (!scrollLockRef.current) return;
      clearLock();
      scheduleSync();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!scrollLockRef.current) return;
      if (navRef.current?.contains(e.target as Node | null)) return;
      clearLock();
      scheduleSync();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!scrollLockRef.current) return;
      if (isEditableTarget(e.target)) return;
      if (!MANUAL_SCROLL_KEYS.has(e.key)) return;
      clearLock();
      scheduleSync();
    };

    syncNowRef.current = syncNow;
    syncNow();

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    window.addEventListener('scrollend', onScrollEnd, { passive: true });
    window.addEventListener('wheel', onManualInterrupt, { passive: true });
    window.addEventListener('touchstart', onManualInterrupt, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    let resizeObserver: ResizeObserver | null = null;
    const mainEl = document.getElementById('main-content');
    if (mainEl && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleSync);
      resizeObserver.observe(mainEl);
    }

    return () => {
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      window.removeEventListener('scrollend', onScrollEnd);
      window.removeEventListener('wheel', onManualInterrupt);
      window.removeEventListener('touchstart', onManualInterrupt);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      resizeObserver?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
        lockTimerRef.current = null;
      }
      syncNowRef.current = () => {};
    };
  }, []);

  useEffect(() => {
    if (!scrollTarget) return;

    if (lockTimerRef.current !== null) {
      window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = null;
    }

    setActiveId(scrollTarget.id);

    if (Math.abs(window.scrollY - scrollTarget.targetY) <= 8) {
      scrollLockRef.current = null;
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lockMs = reduced ? 120 : 1200;

    scrollLockRef.current = {
      targetId: scrollTarget.id,
      targetY: scrollTarget.targetY,
      expiresAt: performance.now() + lockMs,
    };

    lockTimerRef.current = window.setTimeout(() => {
      scrollLockRef.current = null;
      lockTimerRef.current = null;
      syncNowRef.current();
    }, lockMs + 60);
  }, [scrollTarget]);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 inset-x-0 z-40 h-1 bg-transparent overflow-hidden"
      >
        <div
          ref={progressBarRef}
          className="smofbar-scroll-progress-bar h-full w-full origin-left bg-[#0B63CE]"
        />
      </div>

      <nav
        ref={navRef}
        aria-label="Navigasi bab beranda"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsFocused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsFocused(false);
          }
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setIsPinnedOpen((p) => !p);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setIsHovered(false);
            setIsFocused(false);
            setIsPinnedOpen(false);
            (document.activeElement as HTMLElement | null)?.blur?.();
          }
        }}
        className={`story-rail-capsule hidden xl:flex fixed right-3 top-1/2 -translate-y-1/2 z-30 flex-col rounded-[16px] p-1.5 overflow-hidden transition-[transform,opacity] duration-150 ${
          isExpanded ? 'w-[200px]' : 'w-10'
        }`}
      >
        <div className="relative flex flex-col gap-1">
          <span
            aria-hidden="true"
            style={{ transform: `translate3d(0, ${activeIndex * CHAPTER_ROW_STRIDE_PX}px, 0)` }}
            className={`nav-active-pill pointer-events-none absolute inset-x-0 top-0 z-0 h-8 rounded-xl transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              isExpanded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          {HOME_STORY_CHAPTERS.map((ch) => {
            const isActive = activeId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={(e) => {
                  if (e.detail > 0) e.currentTarget.blur();
                  setIsPinnedOpen(false);
                  onScrollToSection(ch.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                aria-label={`Lompat ke bab ${ch.num}: ${ch.label}`}
                className={`group/item relative z-10 h-8 w-full rounded-xl flex items-center justify-end transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] ${
                  isExpanded && !isActive ? 'hover:bg-[#E8F3FF]' : ''
                }`}
              >
                <span
                  className={`relative z-10 flex items-center gap-2 overflow-hidden whitespace-nowrap ${
                    isExpanded
                      ? 'flex-1 pl-2.5 pr-1 opacity-100'
                      : 'hidden'
                  }`}
                >
                  <span
                    className={`text-[12px] font-mono font-semibold tabular-nums ${
                      isActive ? 'text-[#0A58CA]' : 'text-[#526075]'
                    }`}
                  >
                    {ch.num}
                  </span>
                  <span
                    className={`text-[12px] truncate ${
                      isActive
                        ? 'font-semibold text-[#0A58CA]'
                        : 'font-medium text-[#334155] group-hover/item:text-[#0F172A]'
                    }`}
                  >
                    {ch.label}
                  </span>
                </span>
                <span className="relative z-10 w-7 h-full shrink-0 flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className={`rounded-full transition-colors duration-150 ${
                      isActive
                        ? 'w-1.5 h-4 bg-[#0B63CE]'
                        : 'w-1 h-2 bg-[#64748B] group-hover/item:bg-[#0B63CE]'
                    }`}
                  />
                </span>
              </button>
            );
          })}
        </div>

        <div aria-hidden="true" className="mx-1 my-1.5 h-px bg-[#DCE5F0]" />
        <button
          type="button"
          disabled={!canScrollTop}
          onClick={(e) => {
            if (e.detail > 0) e.currentTarget.blur();
            setIsPinnedOpen(false);
            onScrollToSection(HOME_STORY_CHAPTERS[0].id);
          }}
          aria-label="Kembali ke atas"
          className={`group/top relative h-8 w-full rounded-xl flex items-center justify-end transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] ${
            canScrollTop
              ? 'text-[#334155] hover:text-[#0A58CA] hover:bg-[#E8F3FF]'
              : 'text-[#94A3B8] opacity-55'
          }`}
        >
          <span
            className={
              isExpanded
                ? 'flex-1 pl-2.5 pr-1 text-left text-[12px] font-medium whitespace-nowrap'
                : 'hidden'
            }
          >
            Kembali ke atas
          </span>
          <span className="w-7 h-full shrink-0 flex items-center justify-center">
            <ArrowUp aria-hidden="true" className="size-3.5" />
          </span>
        </button>
      </nav>
    </>
  );
}
