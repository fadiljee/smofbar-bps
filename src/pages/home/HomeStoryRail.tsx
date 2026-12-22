import React, { useEffect, useRef, useState } from 'react';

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
  const progressBarRef = useRef<HTMLDivElement>(null);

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

      {/* Rail navigasi bab mengambang khusus desktop lebar */}
      <nav
        aria-label="Navigasi bab beranda"
        className="hidden xl:flex fixed right-3 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-1.5"
      >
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
              className={`group relative min-h-9 min-w-9 px-2 rounded-full inline-flex items-center justify-center text-[11px] font-semibold tabular-nums backdrop-blur-xl transition-[background-color,color,transform,box-shadow] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] dark:focus-visible:ring-[#60A5FA] ${
                isActive
                  ? 'bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18] shadow-[0_6px_16px_-4px_rgba(11,99,206,0.45)] ring-1 ring-white/28 dark:ring-[#7DD3FC]/45'
                  : 'bg-white/82 text-[#334155] hover:bg-[#E8F3FF] hover:text-[#0A58CA] dark:bg-[#0D1628]/88 dark:text-[#C5D4E8] dark:hover:bg-[#132945] dark:hover:text-[#7DD3FC] ring-1 ring-black/8 dark:ring-white/12'
              }`}
            >
              <span>{ch.num}</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-lg bg-[#0F172A] text-white dark:bg-[#F0F6FC] dark:text-[#080D18] px-2.5 py-1 text-[11.5px] font-medium shadow-md opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-[opacity,transform] duration-150"
              >
                {ch.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
