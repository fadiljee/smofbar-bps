import React from 'react';
import { ArrowUpRightIcon as ArrowUpRight } from '@heroicons/react/24/outline';
import { LazyRevealSection } from '../../components';
import { ArrowButton } from '../../components/ui/ArrowButton';
import { OrbitOrnament } from '../../components/ui/OrbitOrnament';
import { PageId } from '../../types';

interface EvaluasiPengembanganSectionProps {
  onNavigate: (page: PageId) => void;
}

export function EvaluasiPengembanganSection({ onNavigate }: EvaluasiPengembanganSectionProps) {
  return (
    <LazyRevealSection
      id="section-evaluasi"
      className="bg-[#F6F3EE]"
      skeletonVariant="matrix"
      skeletonHeight={320}
      loadDelayMs={280}
    >
      <section
        className="bg-[#F6F3EE] relative shrink-0 w-full"
        data-name="Section 05B / Evaluasi & Pengembangan SMOFBAR"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="surface-dark bg-[#141414] rounded-[var(--radius-xl)] p-7 sm:p-10 lg:p-12 relative overflow-hidden border border-[#232323]">
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute -right-12 -top-12 size-[320px] rounded-full bg-[#D4F53C]/12 blur-3xl"
            />
            <OrbitOrnament className="hidden md:block absolute -right-16 -top-20 w-[420px] h-[420px] text-[#D4F53C]/35" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-4">
                <p className="font-fira font-medium text-[11px] text-[#B9B7B0] tracking-[0.14em] uppercase">
                  EVALUASI &amp; PENGEMBANGAN PORTAL
                </p>
                <h2 className="font-display font-medium text-[30px] sm:text-[42px] leading-[1.05] text-white">
                  Bantu sempurnakan{' '}
                  <span className="text-[#D4F53C]">layanan SMOFBAR</span> bersama.
                </h2>
                <p className="font-jakarta text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#B9B7B0] max-w-xl">
                  Kirim masukan melalui angket 5 dimensi layanan, pantau hasil analisis kepuasan,
                  atau cek daftar rencana pengembangan fitur per fungsi.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <ArrowButton
                    variant="light"
                    href="http://s.bps.go.id/evalsmofbar"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Isi Form Evaluasi
                  </ArrowButton>

                  <button
                    type="button"
                    onClick={() => onNavigate('14')}
                    className="bg-[#232323] hover:bg-[#2B2B2B] border border-white/15 min-h-[48px] rounded-[var(--radius-pill)] px-5 py-2 font-jakarta font-medium text-[13.5px] text-white cursor-pointer transition-colors"
                  >
                    Lihat Analisis Evaluasi (14)
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3 bg-[#232323] border border-white/10 rounded-[var(--radius-md)] p-5">
                <p className="font-fira font-medium text-[10.5px] text-[#D4F53C] tracking-[0.1em]">
                  BACKLOG &amp; PEMUTAKHIRAN
                </p>
                <h3 className="font-display font-medium text-[19px] text-white leading-snug">
                  List to Do Pengembangan SMOFBAR
                </h3>
                <p className="font-jakarta text-[13px] leading-relaxed text-[#B9B7B0]">
                  Daftar rencana pengembangan fitur dan pemutakhiran konten menurut masing-masing
                  tim kerja.
                </p>
                <a
                  href="https://docs.google.com/spreadsheets/d/1hALuyYQs06pWE80R7jXIAeBVkASHglxm7zgQgbNJH-M/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-1 bg-[#141414] hover:bg-[#D4F53C] text-white hover:text-[#141414] border border-white/10 min-h-[44px] rounded-[var(--radius-pill)] px-4 py-2 flex items-center justify-between font-jakarta font-medium text-[13px] transition-colors"
                >
                  <span>Buka List to Do SMOFBAR</span>
                  <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </LazyRevealSection>
  );
}
