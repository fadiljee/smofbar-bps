import React from 'react';
import { PageNavigationProps } from '../../types';
import { BentoDirectorySection } from './BentoDirectorySection';
import { EvaluasiPengembanganSection } from './EvaluasiPengembanganSection';
import { HeroSection } from './HeroSection';
import { HomeFooterSection } from './HomeFooterSection';
import { HomeStoryRail } from './HomeStoryRail';
import { MatrixEvaluasiSection } from './MatrixEvaluasiSection';
import { PotretStatistikSection } from './PotretStatistikSection';
import { SiklusDataStorySection } from './SiklusDataStorySection';
import { StrukturTimSection } from './StrukturTimSection';

export function BerandaPage({ onNavigate }: PageNavigationProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="flex flex-col items-start relative w-full text-[#3D3D3D]"
      data-node-id="1:2"
      data-name="01 / Beranda - SMOFBAR"
    >
      <HomeStoryRail onScrollToSection={scrollToSection} />
      <main id="main-content" className="w-full flex flex-col">
        <HeroSection onScrollToSection={scrollToSection} />
        <SiklusDataStorySection onNavigate={onNavigate} />
        <BentoDirectorySection onNavigate={onNavigate} />
        <MatrixEvaluasiSection />
        <StrukturTimSection />
        <PotretStatistikSection />
        <EvaluasiPengembanganSection onNavigate={onNavigate} />
      </main>
      <HomeFooterSection onNavigate={onNavigate} />
    </div>
  );
}
