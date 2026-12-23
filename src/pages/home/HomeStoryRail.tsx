import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export interface StoryChapter {
  id: string;
  num: string;
  label: string;
}

export const HOME_STORY_CHAPTERS: StoryChapter[] = [
  { id: 'section-hero', num: '01', label: 'Beranda' },
  { id: 'section-direktori', num: '02', label: 'Direktori' },
  { id: 'section-matriks', num: '03', label: 'Matriks' },
  { id: 'section-struktur', num: '04', label: 'Struktur Tim' },
  { id: 'section-potret', num: '05', label: 'Potret Statistik' },
  { id: 'section-evaluasi', num: '06', label: 'Evaluasi' },
];

interface HomeStoryRailProps {
  onScrollToSection: (id: string) => void;
}

export function HomeStoryRail({ onScrollToSection }: HomeStoryRailProps) {
  const [activeId, setActiveId] = useState<string>(HOME_STORY_CHAPTERS[0].id);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPinnedOpen, setIsPinnedOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isExpanded = isHovered || isFocused || isPinnedOpen;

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
    const elements = HOME_STORY_CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .toSorted((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const hero = document.getElementById('section-hero');
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowBackToTop(!entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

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
        <div className="flex flex-col gap-1">
          {HOME_STORY_CHAPTERS.map((ch) => {
            const isActive = activeId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setActiveId(ch.id);
                  onScrollToSection(ch.id);
                  setIsPinnedOpen(false);
                }}
                aria-current={isActive ? 'location' : undefined}
                aria-label={`Lompat ke bab ${ch.num}: ${ch.label}`}
                className={`group/item relative isolate h-8 w-full rounded-xl flex items-center justify-end transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] ${
                  isExpanded && !isActive ? 'hover:bg-[#E8F3FF]' : ''
                }`}
              >
                {isActive && isExpanded && (
                  <motion.span
                    layoutId="smofbar-story-active-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.16, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="nav-active-pill absolute inset-0 rounded-xl -z-10"
                  />
                )}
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

        <AnimatePresence initial={false}>
          {showBackToTop && (
            <motion.div
              key="story-rail-back-to-top"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <div aria-hidden="true" className="mx-1 my-1.5 h-px bg-[#DCE5F0]" />
              <button
                type="button"
                onClick={() => {
                  setActiveId(HOME_STORY_CHAPTERS[0].id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-label="Kembali ke atas"
                className="group/top relative h-8 w-full rounded-xl flex items-center justify-end text-[#334155] hover:text-[#0A58CA] hover:bg-[#E8F3FF] transition-colors duration-150"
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
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
