import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight as ArrowRightIcon, ArrowUpRight as ArrowUpRightIcon } from 'lucide-react';
import { PageId } from '../../types';

interface EvaluasiPengembanganSectionProps {
  onNavigate: (page: PageId) => void;
}

const EVALUASI_DIMENSIONS = ['Akses', 'Tampilan', 'Kemudahan', 'Editing', 'Fitur'];

export function EvaluasiPengembanganSection({ onNavigate }: EvaluasiPengembanganSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="section-evaluasi"
      className="py-16 sm:py-24 w-full"
      data-name="Section 05B / Evaluasi & Pengembangan SMOFBAR"
    >
      <div className="container-smofbar">
        {/* Single Dark Banner per Page (§6.12) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReduced ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[40px] bg-gradient-to-br from-[#0B2447] via-[#0E3161] to-[#0A1A36] p-8 sm:p-10 lg:p-12 text-white shadow-[0_20px_48px_-14px_rgba(11,36,71,0.38)] ring-1 ring-white/14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[12px] font-semibold text-[#7DD3FC]">
                Evaluasi &amp; Pengembangan Portal
              </p>
              <h2 className="font-display font-bold text-[28px] sm:text-[36px] leading-[1.12] text-white">
                Bantu sempurnakan layanan SMOFBAR bersama.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#BDBDBD] max-w-xl">
                Kirim masukan melalui angket 5 dimensi layanan, pantau hasil analisis kepuasan,
                atau cek daftar rencana pengembangan fitur per fungsi.
              </p>

              <ul
                aria-label="Lima dimensi evaluasi layanan SMOFBAR"
                className="flex flex-wrap gap-2 pt-1"
              >
                {EVALUASI_DIMENSIONS.map((dim, idx) => (
                  <motion.li
                    key={dim}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.25,
                      delay: prefersReduced ? 0 : 0.08 + idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-[#E0F2FE] ring-1 ring-white/18 backdrop-blur-sm tabular-nums"
                  >
                    {idx + 1}. {dim}
                  </motion.li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('14')}
                  className="btn-brand h-11 px-6"
                >
                  <span>Isi Form Evaluasi</span>
                  <ArrowRightIcon aria-hidden="true" className="size-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3 rounded-[28px] bg-white/[0.07] backdrop-blur-xl p-6 ring-1 ring-white/16">
              <p className="text-[12px] font-semibold text-[#7DD3FC]">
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
                className="btn-brand mt-2 min-h-10 justify-between px-4 py-2 text-[13px] w-full"
              >
                <span>Buka List to Do SMOFBAR</span>
                <ArrowUpRightIcon className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
