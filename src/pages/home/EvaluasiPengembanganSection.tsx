import React from 'react';
import { ArrowRightIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline';
import { PageId } from '../../types';

interface EvaluasiPengembanganSectionProps {
  onNavigate: (page: PageId) => void;
}

export function EvaluasiPengembanganSection({ onNavigate }: EvaluasiPengembanganSectionProps) {
  return (
    <section
      id="section-evaluasi"
      className="py-16 sm:py-24 w-full"
      data-name="Section 05B / Evaluasi & Pengembangan SMOFBAR"
    >
      <div className="container-smofbar">
        {/* Single Dark Banner per Page (§6.12) */}
        <div className="rounded-[40px] bg-[#1C1C1C] p-8 sm:p-10 lg:p-12 text-white shadow-[0_12px_32px_-8px_rgba(20,20,20,0.16)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[12px] font-semibold uppercase tracking-wide text-[#86CDB9]">
                Evaluasi &amp; Pengembangan Portal
              </p>
              <h2 className="font-display font-bold text-[28px] sm:text-[36px] leading-[1.12] text-white">
                Bantu sempurnakan layanan SMOFBAR bersama.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#BDBDBD] max-w-xl">
                Kirim masukan melalui angket 5 dimensi layanan, pantau hasil analisis kepuasan,
                atau cek daftar rencana pengembangan fitur per fungsi.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="http://s.bps.go.id/evalsmofbar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand h-11 px-6"
                >
                  <span>Isi Form Evaluasi</span>
                  <ArrowRightIcon aria-hidden="true" className="size-4" />
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('14')}
                  className="btn bg-white/10 text-white hover:bg-white/15 h-11 px-5"
                >
                  Lihat Analisis Evaluasi (14)
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3 rounded-[28px] bg-[#262626] p-6 ring-1 ring-white/10">
              <p className="text-[12px] font-semibold uppercase tracking-wide text-[#86CDB9]">
                Backlog &amp; Pemutakhiran
              </p>
              <h3 className="text-[19px] font-semibold text-white leading-snug">
                List to Do Pengembangan SMOFBAR
              </h3>
              <p className="text-[13.5px] leading-relaxed text-[#BDBDBD]">
                Daftar rencana pengembangan fitur dan pemutakhiran konten menurut masing-masing tim kerja.
              </p>
              <a
                href="https://docs.google.com/spreadsheets/d/1hALuyYQs06pWE80R7jXIAeBVkASHglxm7zgQgbNJH-M/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-10 items-center justify-between rounded-xl bg-white/10 hover:bg-[#4DB6AC] px-4 py-2 text-[13px] font-semibold text-white transition-colors"
              >
                <span>Buka List to Do SMOFBAR</span>
                <ArrowUpRightIcon className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
