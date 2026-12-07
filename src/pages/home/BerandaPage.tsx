import React from 'react';
import { Navbar } from '../../components';
import { PageNavigationProps } from '../../types';
import { BentoDirectorySection } from './BentoDirectorySection';
import { EvaluasiPengembanganSection } from './EvaluasiPengembanganSection';
import { HeroSection } from './HeroSection';
import { HomeFooterSection } from './HomeFooterSection';
import { MatrixEvaluasiSection } from './MatrixEvaluasiSection';
import { PotretStatistikSection } from './PotretStatistikSection';
import { StrukturTimSection } from './StrukturTimSection';

export function BerandaPage({
  isMoreOpen = false,
  onNavigate,
  onOpenMore,
  onOpenSearch,
  onOpenMobileMenu,
}: PageNavigationProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="bg-[#f6f5f2] flex flex-col items-start relative w-full min-h-screen text-[#111210]"
      data-node-id="1:2"
      data-name="01 / Beranda - SMOFBAR"
    >
      <Navbar
        currentPage="01"
        isMoreOpen={isMoreOpen}
        onNavigate={onNavigate}
        onOpenMore={onOpenMore}
        onOpenSearch={onOpenSearch}
        onOpenMobileMenu={onOpenMobileMenu}
      />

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
