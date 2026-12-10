import React from 'react';
import { HarianEkonomiNeracaSection } from '../../components/nerwilis/HarianEkonomiNeracaSection';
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
      className="flex flex-col items-start relative w-full text-[#3D3D3D]"
      data-node-id="1:2"
      data-name="01 / Beranda - SMOFBAR"
    >
      <main id="main-content" className="w-full flex flex-col">
        <HeroSection onScrollToSection={scrollToSection} />
        <BentoDirectorySection onNavigate={onNavigate} />
        <MatrixEvaluasiSection />
        <StrukturTimSection />
        <PotretStatistikSection />
        <section
          id="section-berita"
          className="py-16 sm:py-24 border-b border-[#E6E6E6] w-full"
          data-name="Section 05B / Berita Ekonomi & Nerwilis"
        >
          <div className="container-smofbar">
            <HarianEkonomiNeracaSection compact onOpenNerwilis={() => onNavigate('07')} />
          </div>
        </section>
        <EvaluasiPengembanganSection onNavigate={onNavigate} />
      </main>
      <HomeFooterSection onNavigate={onNavigate} />
    </div>
  );
}
