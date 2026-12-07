import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { LazyRevealSection } from '../../components';
import { PageId } from '../../types';

interface EvaluasiPengembanganSectionProps {
  onNavigate: (page: PageId) => void;
}

export function EvaluasiPengembanganSection({ onNavigate }: EvaluasiPengembanganSectionProps) {
  return (
    <LazyRevealSection
      id="section-evaluasi"
      className="bg-[#f4f9ef]"
      skeletonVariant="matrix"
      skeletonHeight={320}
      loadDelayMs={280}
    >
      <section
        className="bg-[#f4f9ef] relative shrink-0 w-full"
        data-name="Section 05B / Evaluasi & Pengembangan SMOFBAR"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[72px] pb-[72px]">
          {/* Deep Olive Editorial Banner */}
          <div className="bg-[#262e1e] rounded-[28px] p-7 sm:p-10 lg:p-12 relative overflow-hidden border border-[#3b4730]">
            {/* Subtle Sage Editorial Orbital Accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 260"
              className="pointer-events-none hidden md:block absolute right-0 top-0 h-full w-[420px] opacity-90"
            >
              <defs>
                <radialGradient id="sageOliveGlow" cx="65%" cy="55%" r="55%">
                  <stop offset="0%" stopColor="#98a77c" stopOpacity="0.45" />
                  <stop offset="55%" stopColor="#728156" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#262e1e" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="420" height="260" fill="url(#sageOliveGlow)" />
              <ellipse
                cx="275"
                cy="145"
                rx="150"
                ry="62"
                transform="rotate(-14 275 145)"
                fill="none"
                stroke="#cfe1b9"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
              <circle cx="275" cy="145" r="46" fill="#b6c99b" fillOpacity="0.2" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-4">
                <p className="font-fira font-medium text-[11px] text-[#b6c99b] tracking-[0.08em]">
                  EVALUASI &amp; PENGEMBANGAN PORTAL
                </p>
                <h2 className="font-display font-medium text-[28px] sm:text-[38px] leading-[1.1] text-[#e7f5dc]">
                  Bantu sempurnakan{' '}
                  <span className="text-[#cfe1b9]">layanan SMOFBAR</span> bersama.
                </h2>
                <p className="font-jakarta text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#cfe1b9] max-w-xl">
                  Kirim masukan melalui angket 5 dimensi layanan, pantau hasil analisis kepuasan,
                  atau cek daftar rencana pengembangan fitur per fungsi.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="http://s.bps.go.id/evalsmofbar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-[#e7f5dc] hover:bg-[#cfe1b9] min-h-[46px] rounded-full pl-5 pr-2 py-1.5 inline-flex items-center gap-3 font-jakarta font-semibold text-[#1f2618] text-[13.5px] transition-colors"
                  >
                    <span>Isi Form Evaluasi</span>
                    <span className="size-8 rounded-full border border-[#b6c99b] bg-white text-[#1f2618] flex items-center justify-center">
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onNavigate('14')}
                    className="bg-[#333d28] hover:bg-[#475438] border border-[#4f5d3e] min-h-[46px] rounded-full px-5 py-2 font-jakarta font-medium text-[13.5px] text-[#e7f5dc] cursor-pointer transition-colors"
                  >
                    Lihat Analisis Evaluasi (14)
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3 bg-[#1f2618]/85 border border-[#3b4730] rounded-[20px] p-5">
                <p className="font-fira font-medium text-[10.5px] text-[#cfe1b9]">
                  BACKLOG &amp; PEMUTAKHIRAN
                </p>
                <h3 className="font-display font-medium text-[19px] text-[#e7f5dc] leading-snug">
                  List to Do Pengembangan SMOFBAR
                </h3>
                <p className="font-jakarta text-[13px] leading-relaxed text-[#b6c99b]">
                  Daftar rencana pengembangan fitur dan pemutakhiran konten menurut masing-masing
                  tim kerja.
                </p>
                <a
                  href="https://docs.google.com/spreadsheets/d/1hALuyYQs06pWE80R7jXIAeBVkASHglxm7zgQgbNJH-M/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-1 bg-[#333d28] hover:bg-[#cfe1b9] text-[#e7f5dc] hover:text-[#1f2618] min-h-[44px] rounded-full px-4 py-2 flex items-center justify-between font-jakarta font-medium text-[13px] transition-colors"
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
