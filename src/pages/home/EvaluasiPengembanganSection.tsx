import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { LazyRevealSection, MatrixCardArtwork } from '../../components';
import { PageId } from '../../types';

interface EvaluasiPengembanganSectionProps {
  onNavigate: (page: PageId) => void;
}

export function EvaluasiPengembanganSection({ onNavigate }: EvaluasiPengembanganSectionProps) {
  return (
    <LazyRevealSection
      id="section-evaluasi"
      className="bg-white border-t border-[#d6e0de]"
      skeletonVariant="matrix"
      skeletonHeight={320}
      loadDelayMs={300}
    >
      <section
        className="bg-white relative shrink-0 w-full"
        data-name="Section 05B / Evaluasi & Pengembangan SMOFBAR"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[64px]">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-[24px]">
            <div className="flex flex-col gap-[6px]">
              <p className="font-fira font-medium text-[11.5px] text-[#134f5c] tracking-[1px]">
                EVALUASI &amp; PENGEMBANGAN PORTAL / SMOFBAR
              </p>
              <h2 className="font-jakarta font-extrabold text-[28px] sm:text-[34px] text-[#0e1d21] tracking-[-0.8px]">
                Evaluasi, Analisis &amp; Pengembangan SMOFBAR
              </h2>
            </div>

            {/* Unified Hairline-Divided 12-Col Container */}
            <div className="bg-[#f7f9f8] border border-[#d6e0de] rounded-[14px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#d6e0de]">
              {/* Left (7 cols): Evaluasi & Analisis Kepuasan Penggunaan SMOFBAR */}
              <div className="lg:col-span-7 p-[24px] flex flex-col justify-between gap-5">
                <div className="flex gap-[16px] items-start">
                  <div className="border border-[#d6e0de] h-[84px] w-[112px] rounded-[8px] shrink-0 overflow-hidden hidden sm:block">
                    <MatrixCardArtwork variant={4} />
                  </div>
                  <div className="flex flex-col gap-[6px]">
                    <p className="font-fira font-medium text-[11px] text-[#134f5c]">
                      ANGKET 5 DIMENSI LAYANAN
                    </p>
                    <h3 className="font-jakarta font-bold text-[19px] text-[#0e1d21] leading-snug">
                      Evaluasi &amp; Analisis Kepuasan Penggunaan SMOFBAR
                    </h3>
                    <p className="font-jakarta font-normal leading-[21px] text-[13.5px] text-[#3d5258]">
                      Kirim masukan pengembangan portal atau tinjau hasil angket evaluasi 5 dimensi
                      layanan.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-[10px] items-center">
                  <button
                    type="button"
                    onClick={() => onNavigate('13')}
                    className="bg-white hover:bg-[#eef3f1] border border-[#8fa4a8] min-h-[44px] rounded-[8px] px-[18px] py-[10px] font-jakarta font-bold text-[13px] text-[#0e1d21] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134f5c]"
                  >
                    Lihat Analisis Evaluasi (13)
                  </button>
                  <a
                    href="http://s.bps.go.id/evalsmofbar"
                    target="_blank"
                    rel="noreferrer"
                    className="group bg-[#134f5c] hover:bg-[#0c343d] min-h-[44px] rounded-[8px] px-[18px] py-[10px] inline-flex items-center gap-2 font-jakarta font-bold text-[#f8faf9] text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#134f5c]"
                  >
                    <span>Isi Form Evaluasi</span>
                    <ArrowRight
                      className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* Right (5 cols): List to Do Pengembangan SMOFBAR */}
              <div className="lg:col-span-5 p-[24px] flex flex-col justify-between gap-5">
                <div className="flex gap-[16px] items-start">
                  <div className="border border-[#d6e0de] h-[84px] w-[112px] rounded-[8px] shrink-0 overflow-hidden hidden sm:block">
                    <MatrixCardArtwork variant={3} />
                  </div>
                  <div className="flex flex-col gap-[6px]">
                    <p className="font-fira font-medium text-[11px] text-[#134f5c]">
                      BACKLOG &amp; PEMUTAKHIRAN
                    </p>
                    <h3 className="font-jakarta font-bold text-[19px] text-[#0e1d21] leading-snug">
                      List to Do Pengembangan SMOFBAR
                    </h3>
                    <p className="font-jakarta font-normal leading-[21px] text-[13.5px] text-[#3d5258]">
                      Daftar rencana pengembangan fitur dan pemutakhiran konten menurut fungsi.
                    </p>
                  </div>
                </div>

                <a
                  href="https://docs.google.com/spreadsheets/d/1hALuyYQs06pWE80R7jXIAeBVkASHglxm7zgQgbNJH-M/edit?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-white hover:bg-[#eef3f1] border border-[#8fa4a8] min-h-[44px] rounded-[8px] w-full px-[16px] py-[10px] flex items-center justify-between font-jakarta font-bold text-[13px] text-[#134f5c] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134f5c]"
                >
                  <span>Buka List to Do SMOFBAR</span>
                  <ArrowUpRight
                    className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </LazyRevealSection>
  );
}
