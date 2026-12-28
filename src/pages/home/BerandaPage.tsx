import React, { useCallback, useState } from 'react';
import { PageNavigationProps } from '../../types';
import { BentoDirectorySection } from './BentoDirectorySection';
import { EvaluasiPengembanganSection } from './EvaluasiPengembanganSection';
import { HeroSection } from './HeroSection';
import { HomeFooterSection } from './HomeFooterSection';
import { HomeScrollTarget, HomeStoryRail } from './HomeStoryRail';
import { MatrixEvaluasiSection } from './MatrixEvaluasiSection';
import { PotretStatistikSection } from './PotretStatistikSection';
import { StrukturTimSection } from './StrukturTimSection';

const HEADER_SCROLL_OFFSET = 92;

export function BerandaPage({ onNavigate }: PageNavigationProps) {
  const [scrollTarget, setScrollTarget] = useState<HomeScrollTarget | null>(null);

  const scrollToSection = useCallback((id: string) => {
    const maxScrollY = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );

    let targetY = 0;
    if (id !== 'section-hero') {
      const el = document.getElementById(id);
      if (!el) return;
      targetY = Math.max(
        0,
        Math.min(
          Math.round(el.getBoundingClientRect().top + window.scrollY - HEADER_SCROLL_OFFSET),
          maxScrollY
        )
      );
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setScrollTarget((prev) => ({ id, targetY, seq: (prev?.seq ?? 0) + 1 }));
    window.scrollTo({ top: targetY, behavior: prefersReduced ? 'auto' : 'smooth' });
  }, []);

  return (
    <div
      className="flex flex-col items-start relative w-full text-[#3D3D3D]"
    >
      <HomeStoryRail onScrollToSection={scrollToSection} scrollTarget={scrollTarget} />
      <main id="main-content" className="w-full flex flex-col">
        <HeroSection onScrollToSection={scrollToSection} />
        <BentoDirectorySection onNavigate={onNavigate} />
        <MatrixEvaluasiSection />
        <StrukturTimSection />
        <PotretStatistikSection />
        <EvaluasiPengembanganSection onNavigate={onNavigate} />
      </main>
      <HomeFooterSection
        onNavigate={onNavigate}
        onScrollToTop={() => scrollToSection('section-hero')}
      />
    </div>
  );
}
