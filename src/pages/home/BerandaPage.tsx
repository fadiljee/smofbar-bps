import React from 'react';
import { PageNavigationProps } from '../../types';
import { BentoDirectorySection } from './BentoDirectorySection';
import { EvaluasiPengembanganSection } from './EvaluasiPengembanganSection';
import { HeroSection } from './HeroSection';
import { HomeFooterSection } from './HomeFooterSection';
import { MatrixEvaluasiSection } from './MatrixEvaluasiSection';
import { PotretStatistikSection } from './PotretStatistikSection';
import { StrukturTimSection } from './StrukturTimSection';

export function BerandaPage({ onNavigate }: PageNavigationProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="bg-[#f5f6ef] flex flex-col items-start relative w-full min-h-[calc(100vh-72px)] text-[#2f4550]"
      data-node-id="1:2"
      data-name="01 / Beranda - SMOFBAR"
    >
      <main id="main-content" className="w-full flex flex-col">
        <HeroSection onScrollToSection={scrollToSection} />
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
