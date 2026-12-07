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
      className="bg-[#f6f5f2]"
      skeletonVariant="matrix"
      skeletonHeight={320}
      loadDelayMs={280}
    >
      <section
        className="bg-[#f6f5f2] relative shrink-0 w-full"
        data-name="Section 05B / Evaluasi & Pengembangan SMOFBAR"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[72px] pb-[72px]">
          {/* Signature Artify Obsidian Community/Evaluation Banner */}
          <div className="bg-[#111210] rounded-[28px] p-7 sm:p-10 lg:p-12 relative overflow-hidden border border-[#242622]">
            {/* Subtle Lime Editorial Orbital Accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 260"
              className="pointer-events-none hidden md:block absolute right-0 top-0 h-full w-[420px] opacity-90"
            >
              <defs>
                <radialGradient id="artifyLimeGlow" cx="65%" cy="55%" r="55%">
                  <stop offset="0%" stopColor="#c8f135" stopOpacity="0.45" />
                  <stop offset="55%" stopColor="#c8f135" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#111210" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="420" height="260" fill="url(#artifyLimeGlow)" />
              <ellipse
                cx="275"
                cy="145"
                rx="150"
                ry="62"
                transform="rotate(-14 275 145)"
                fill="none"
                stroke="#c8f135"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
              <circle cx="275" cy="145" r="46" fill="#c8f135" fillOpacity="0.18" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-4">
                <p className="font-fira font-medium text-[11px] text-[#a8aaa2] tracking-[0.08em]">
                  EVALUASI &amp; PENGEMBANGAN PORTAL
                </p>
                <h2 className="font-display font-medium text-[28px] sm:text-[38px] leading-[1.1] text-white">
                  Bantu sempurnakan{' '}
                  <span className="text-[#c8f135]">layanan SMOFBAR</span> bersama.
                </h2>
                <p className="font-jakarta text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#c9cac4] max-w-xl">
                  Kirim masukan melalui angket 5 dimensi layanan, pantau hasil analisis kepuasan,
                  atau cek daftar rencana pengembangan fitur per fungsi.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="http://s.bps.go.id/evalsmofbar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white hover:bg-[#c8f135] min-h-[46px] rounded-full pl-5 pr-2 py-1.5 inline-flex items-center gap-3 font-jakarta font-semibold text-[#111210] text-[13.5px] transition-colors"
                  >
                    <span>Isi Form Evaluasi</span>
                    <span className="size-8 rounded-full border border-[#e4e3de] bg-[#f6f5f2] text-[#111210] flex items-center justify-center">
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onNavigate('14')}
                    className="bg-[#1c1d1a] hover:bg-[#282a25] border border-[#32342f] min-h-[46px] rounded-full px-5 py-2 font-jakarta font-medium text-[13.5px] text-white cursor-pointer transition-colors"
                  >
                    Lihat Analisis Evaluasi (14)
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3 bg-[#191a17]/90 border border-[#2c2e29] rounded-[20px] p-5">
                <p className="font-fira font-medium text-[10.5px] text-[#c8f135]">
                  BACKLOG &amp; PEMUTAKHIRAN
                </p>
                <h3 className="font-display font-medium text-[19px] text-white leading-snug">
                  List to Do Pengembangan SMOFBAR
                </h3>
                <p className="font-jakarta text-[13px] leading-relaxed text-[#a8aaa2]">
                  Daftar rencana pengembangan fitur dan pemutakhiran konten menurut masing-masing
                  tim kerja.
                </p>
                <a
                  href="https://docs.google.com/spreadsheets/d/1hALuyYQs06pWE80R7jXIAeBVkASHglxm7zgQgbNJH-M/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-1 bg-[#242622] hover:bg-[#c8f135] text-white hover:text-[#111210] min-h-[44px] rounded-full px-4 py-2 flex items-center justify-between font-jakarta font-medium text-[13px] transition-colors"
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
