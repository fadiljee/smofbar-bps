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
  const [showBackToTop, setShowBackToTop] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isExpanded = isHovered || isFocused;

  // Fallback scroll listener hanya untuk browser tanpa CSS scroll-timeline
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

  // Lacak bab aktif di viewport dengan IntersectionObserver
  useEffect(() => {
    const elements = HOME_STORY_CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Tampilkan tombol kembali ke atas di dalam kapsul setelah melewati hero
  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Indikator progres baca tipis di tepi atas layar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 inset-x-0 z-40 h-[2.5px] bg-transparent overflow-hidden"
      >
        <div
          ref={progressBarRef}
          className="smofbar-scroll-progress-bar h-full w-full origin-left bg-gradient-to-r from-[#0A58CA] via-[#0D6EFD] to-[#38BDF8] dark:from-[#0D6EFD] dark:via-[#60A5FA] dark:to-[#7DD3FC]"
        />
      </div>

      {/* Kapsul kaca navigasi bab mengambang khusus desktop lebar */}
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
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setIsHovered(false);
            setIsFocused(false);
            (document.activeElement as HTMLElement | null)?.blur?.();
          }
        }}
        className={`story-rail-capsule hidden xl:flex fixed right-3.5 top-1/2 -translate-y-1/2 z-30 flex-col rounded-[20px] p-1.5 overflow-hidden transition-[width] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isExpanded ? 'w-[200px]' : 'w-[34px]'
        }`}
      >
        <div className="flex flex-col gap-0.5">
          {HOME_STORY_CHAPTERS.map((ch) => {
            const isActive = activeId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setActiveId(ch.id);
                  onScrollToSection(ch.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                aria-label={`Lompat ke bab ${ch.num}: ${ch.label}`}
                title={`${ch.num} · ${ch.label}`}
                className={`group/item relative isolate h-8 w-full rounded-full flex items-center justify-end cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] dark:focus-visible:ring-[#60A5FA] ${
                  isExpanded && !isActive
                    ? 'hover:bg-[#E8F3FF]/75 dark:hover:bg-[#132945]/75'
                    : ''
                }`}
              >
                {isActive && isExpanded && (
                  <motion.span
                    layoutId="smofbar-story-active-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="nav-active-pill absolute inset-0 rounded-full -z-10"
                  />
                )}
                <span
                  className={`relative z-10 flex items-center gap-2 overflow-hidden whitespace-nowrap transition-[max-width,opacity,padding] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isExpanded
                      ? 'flex-1 max-w-[166px] pl-2.5 pr-1 opacity-100'
                      : 'max-w-0 pl-0 pr-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <span
                    className={`text-[10.5px] font-mono font-semibold tabular-nums ${
                      isActive
                        ? 'text-[#0A58CA]/85 dark:text-[#7DD3FC]/85'
                        : 'text-[#526075] dark:text-[#8EA3C0]'
                    }`}
                  >
                    {ch.num}
                  </span>
                  <span
                    className={`text-[12px] tracking-[-0.01em] truncate ${
                      isActive
                        ? 'font-semibold text-[#0A58CA] dark:text-[#7DD3FC]'
                        : 'font-medium text-[#334155] group-hover/item:text-[#0F172A] dark:text-[#C5D4E8] dark:group-hover/item:text-[#F0F6FC]'
                    }`}
                  >
                    {ch.label}
                  </span>
                </span>
                <span className="relative z-10 w-[22px] h-full shrink-0 flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className={`rounded-full transition-[width,height,background-color,box-shadow,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isActive
                        ? isExpanded
                          ? 'w-[5px] h-[14px] bg-gradient-to-b from-[#38BDF8] via-[#0D6EFD] to-[#084FB0] dark:from-[#BAE6FD] dark:via-[#60A5FA] dark:to-[#2563EB] shadow-[0_0_8px_rgba(13,110,253,0.45)] dark:shadow-[0_0_10px_rgba(96,165,250,0.55)]'
                          : 'w-[5px] h-[20px] bg-gradient-to-b from-[#38BDF8] via-[#0D6EFD] to-[#084FB0] dark:from-[#BAE6FD] dark:via-[#60A5FA] dark:to-[#2563EB] shadow-[0_0_10px_rgba(13,110,253,0.52)] dark:shadow-[0_0_12px_rgba(96,165,250,0.6)]'
                        : 'w-[4px] h-[7px] bg-[#94A3B8]/80 dark:bg-[#64748B]/80 group-hover/item:w-[5px] group-hover/item:h-[11px] group-hover/item:bg-[#0D6EFD]/80 dark:group-hover/item:bg-[#7DD3FC]/85'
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
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
              }
              className="overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="mx-1 my-1.5 h-px bg-[#0F172A]/10 dark:bg-white/12"
              />
              <button
                type="button"
                onClick={() => {
                  setActiveId(HOME_STORY_CHAPTERS[0].id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-label="Kembali ke atas"
                title="Kembali ke atas"
                className="group/top relative h-8 w-full rounded-full flex items-center justify-end text-[#334155] hover:text-[#0A58CA] hover:bg-[#E8F3FF]/75 dark:text-[#C5D4E8] dark:hover:text-[#7DD3FC] dark:hover:bg-[#132945]/80 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] dark:focus-visible:ring-[#60A5FA]"
              >
                <span
                  className={`flex items-center overflow-hidden whitespace-nowrap text-[11.5px] font-medium transition-[max-width,opacity,padding] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isExpanded
                      ? 'flex-1 max-w-[166px] pl-2.5 pr-1 opacity-100'
                      : 'max-w-0 pl-0 pr-0 opacity-0 pointer-events-none'
                  }`}
                >
                  Kembali ke atas
                </span>
                <span className="w-[22px] h-full shrink-0 flex items-center justify-center">
                  <ArrowUp
                    aria-hidden="true"
                    className="size-3.5 stroke-[2.3] transition-transform duration-150 group-hover/top:-translate-y-0.5 motion-reduce:transition-none"
                  />
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
