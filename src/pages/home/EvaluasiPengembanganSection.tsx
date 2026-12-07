import React from 'react';
import {
  ArrowRightIcon as ArrowRight,
  ArrowUpRightIcon as ArrowUpRight,
} from '@heroicons/react/24/outline';
import { LazyRevealSection } from '../../components';
import { PageId } from '../../types';

interface EvaluasiPengembanganSectionProps {
  onNavigate: (page: PageId) => void;
}

export function EvaluasiPengembanganSection({ onNavigate }: EvaluasiPengembanganSectionProps) {
  return (
    <LazyRevealSection
      id="section-evaluasi"
      className="bg-[#f5f6ef]"
      skeletonVariant="matrix"
      skeletonHeight={320}
      loadDelayMs={280}
    >
      <section
        className="bg-[#f5f6ef] relative shrink-0 w-full"
        data-name="Section 05B / Evaluasi & Pengembangan SMOFBAR"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[72px] pb-[72px]">
          {/* Deep Pine Editorial Banner */}
          <div className="bg-[#2f4550] rounded-[28px] p-7 sm:p-10 lg:p-12 relative overflow-hidden border border-[#39535e]">
            {/* Subtle Forest-Sage Orbital Accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 260"
              className="pointer-events-none hidden md:block absolute right-0 top-0 h-full w-[420px] opacity-90"
            >
              <defs>
                <radialGradient id="forestSageGlow" cx="65%" cy="55%" r="55%">
                  <stop offset="0%" stopColor="#7ba3a8" stopOpacity="0.48" />
                  <stop offset="55%" stopColor="#4b6b75" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#2f4550" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="420" height="260" fill="url(#forestSageGlow)" />
              <ellipse
                cx="275"
                cy="145"
                rx="150"
                ry="62"
                transform="rotate(-14 275 145)"
                fill="none"
                stroke="#aecdcb"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
              <circle cx="275" cy="145" r="46" fill="#7ba3a8" fillOpacity="0.22" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-4">
                <p className="font-fira font-medium text-[11px] text-[#aecdcb] tracking-[0.08em]">
                  EVALUASI &amp; PENGEMBANGAN PORTAL
                </p>
                <h2 className="font-display font-medium text-[28px] sm:text-[38px] leading-[1.1] text-[#dceae2]">
                  Bantu sempurnakan{' '}
                  <span className="text-[#aecdcb]">layanan SMOFBAR</span> bersama.
                </h2>
                <p className="font-jakarta text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#dceae2]/90 max-w-xl">
                  Kirim masukan melalui angket 5 dimensi layanan, pantau hasil analisis kepuasan,
                  atau cek daftar rencana pengembangan fitur per fungsi.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="http://s.bps.go.id/evalsmofbar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-[#dceae2] hover:bg-[#aecdcb] min-h-[46px] rounded-full pl-5 pr-2 py-1.5 inline-flex items-center gap-3 font-jakarta font-semibold text-[#2f4550] text-[13.5px] transition-colors"
                  >
                    <span>Isi Form Evaluasi</span>
                    <span className="size-8 rounded-full border border-[#aecdcb] bg-white text-[#2f4550] flex items-center justify-center">
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onNavigate('14')}
                    className="bg-[#39535e] hover:bg-[#4b6b75] border border-[#4b6b75] min-h-[46px] rounded-full px-5 py-2 font-jakarta font-medium text-[13.5px] text-[#dceae2] cursor-pointer transition-colors"
                  >
                    Lihat Analisis Evaluasi (14)
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3 bg-[#23353e]/80 border border-[#39535e] rounded-[20px] p-5">
                <p className="font-fira font-medium text-[10.5px] text-[#aecdcb]">
                  BACKLOG &amp; PEMUTAKHIRAN
                </p>
                <h3 className="font-display font-medium text-[19px] text-[#dceae2] leading-snug">
                  List to Do Pengembangan SMOFBAR
                </h3>
                <p className="font-jakarta text-[13px] leading-relaxed text-[#aecdcb]">
                  Daftar rencana pengembangan fitur dan pemutakhiran konten menurut masing-masing
                  tim kerja.
                </p>
                <a
                  href="https://docs.google.com/spreadsheets/d/1hALuyYQs06pWE80R7jXIAeBVkASHglxm7zgQgbNJH-M/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-1 bg-[#39535e] hover:bg-[#dceae2] text-[#dceae2] hover:text-[#2f4550] min-h-[44px] rounded-full px-4 py-2 flex items-center justify-between font-jakarta font-medium text-[13px] transition-colors"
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
