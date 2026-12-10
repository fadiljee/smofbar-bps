import React from 'react';
import { ArrowRightIcon as ArrowRight } from '@heroicons/react/24/outline';
import { SubpageLayout } from '../../components';
import { PageNavigationProps } from '../../types';

export function LapanganMitraPage(props: PageNavigationProps) {
  return (
    <SubpageLayout
      pageId="09"
      badgeText="Manajemen Lapangan dan Mitra · MITBAR 2026 & KEPKA Mitra"
      title="Manajemen Lapangan dan Mitra"
      subtitle="Monitoring MITBAR 2026, Database Mitra KEPKA 2026, dan Penilaian Kinerja Mitra Statistik Kabupaten Bangka Barat."
      {...props}
    >
      {/* Single Dark Banner: MITBAR 2026 */}
      <div
        className="rounded-[28px] bg-[#1C1C1C] w-full px-7 py-6 flex flex-col gap-1.5 shadow-[0_12px_32px_-8px_rgba(20,20,20,0.16)]"
        data-node-id="1:1028"
      >
        <p className="text-[12px] font-semibold uppercase tracking-wide text-[#86CDB9]">
          Seksi 01 · Portal Monitoring Mitra Bangka Barat
        </p>
        <h2 className="font-display font-bold text-[24px] text-white">MITBAR 2026</h2>
      </div>

      {/* Card: Embed Spreadsheet MITBAR 2026 */}
      <article className="card w-full" data-node-id="1:1031">
        <a
          href="https://docs.google.com/spreadsheets/d/1AEcHZSUFOOfeG_SlU8hdLgjarFKoYbY0RSDKZWn0D0k/htmlembed?gid=2074527879"
          target="_blank"
          rel="noreferrer"
          className="rounded-[20px] bg-[#F5F5F5] hover:bg-[#DDF1EC]/60 ring-1 ring-black/5 min-h-[240px] w-full px-6 py-8 flex flex-col gap-2 items-center justify-center text-center transition-colors"
        >
          <span className="chip mb-1">Spreadsheet Embed</span>
          <p className="font-semibold text-[#1C1C1C] text-[17px]">
            Rekap &amp; Alokasi Mitra Lapangan MITBAR 2026
          </p>
          <p className="text-[12px] text-[#3D3D3D] break-all max-w-xl">
            docs.google.com/spreadsheets/d/1AEcHZSUFOOfeG_SlU8hdLgjarFKoYbY0RSDKZWn0D0k/htmlembed?gid=2074527879
          </p>
        </a>
      </article>

      {/* Card: Database KEPKA 2026 & Penilaian Mitra */}
      <article
        className="rounded-[28px] bg-[#DDF1EC]/65 p-6 sm:p-7 shadow-sm ring-1 ring-[#4DB6AC]/30 w-full flex flex-col gap-4"
        data-node-id="1:1035"
      >
        <p className="label-kartu text-[#1C1C1C]">
          Tautan Database &amp; Evaluasi Mitra
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          <a
            href="https://docs.google.com/spreadsheets/d/15t9MCYsaYiFdshz1qSRFgyuGXAGAf93mN3Hoqe5NHoE/edit?gid=0#gid=0"
            target="_blank"
            rel="noreferrer"
            className="btn-brand min-h-12 w-full justify-center"
          >
            <span>Database Mitra KEPKA 2026</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href="https://docs.google.com/spreadsheets/d/1D72OdyrJknI2kpoC1MMsMoHDHV5LG_prE4Mc3wnAbrM/edit?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="btn-white min-h-12 w-full justify-center"
          >
            <span>Penilaian Kinerja Mitra</span>
            <ArrowRight className="size-4 text-[#0F9D8A]" aria-hidden="true" />
          </a>
        </div>
      </article>
    </SubpageLayout>
  );
}
