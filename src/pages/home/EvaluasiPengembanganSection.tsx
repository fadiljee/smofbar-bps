import React from 'react';
import { ArrowUpRight as ArrowUpRightIcon } from 'lucide-react';
import { PageId } from '../../types';

interface EvaluasiPengembanganSectionProps {
  onNavigate: (page: PageId) => void;
}

const EVALUASI_DIMENSIONS = ['Akses', 'Tampilan', 'Kemudahan', 'Editing', 'Fitur'];

export function EvaluasiPengembanganSection({ onNavigate }: EvaluasiPengembanganSectionProps) {
  return (
    <section id="section-evaluasi" className="py-12 sm:py-16 w-full">
      <div className="container-smofbar">
        <div className="rounded-[24px] bg-[#0B2447] p-5 sm:p-8 lg:p-10 text-white border border-white/10 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <p className="text-[12px] font-semibold text-[#7DD3FC]">
                Evaluasi &amp; pengembangan portal
              </p>
              <h2 className="font-display font-semibold text-[26px] sm:text-[32px] leading-[1.15] text-white">
                Bantu sempurnakan layanan SMOFBAR bersama
              </h2>
              <p className="text-[15px] leading-relaxed text-[#E2E8F0] max-w-xl">
                Kirim masukan melalui angket 5 dimensi layanan, pantau hasil analisis kepuasan,
                atau cek daftar rencana pengembangan fitur per fungsi.
              </p>

              <ul
                aria-label="Lima dimensi evaluasi layanan SMOFBAR"
                className="flex flex-wrap gap-2 pt-1"
              >
                {EVALUASI_DIMENSIONS.map((dim, idx) => (
                  <li
                    key={dim}
                    className="rounded-lg bg-white/12 px-3 py-1 text-[12px] font-medium text-[#E0F2FE] border border-white/20 tabular-nums"
                  >
                    {idx + 1}. {dim}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('14')}
                  className="btn-brand min-h-11 px-5 rounded-xl"
                >
                  Isi Form Evaluasi
                </button>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col gap-3 rounded-[16px] bg-white/10 p-5 border border-white/16">
              <p className="text-[12px] font-semibold text-[#7DD3FC]">
                Backlog &amp; pemutakhiran
              </p>
              <h3 className="text-[18px] font-semibold text-white leading-snug">
                List to Do Pengembangan SMOFBAR
              </h3>
              <p className="text-[13.5px] leading-relaxed text-[#E2E8F0]">
                Daftar rencana pengembangan fitur dan pemutakhiran konten menurut masing-masing tim kerja.
              </p>
              <a
                href="https://docs.google.com/spreadsheets/d/1hALuyYQs06pWE80R7jXIAeBVkASHglxm7zgQgbNJH-M/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-white mt-2 min-h-11 justify-between px-4 text-[13px] w-full rounded-xl"
              >
                <span>Buka List to Do SMOFBAR</span>
                <ArrowUpRightIcon className="size-4 shrink-0 text-[#0A58CA]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
