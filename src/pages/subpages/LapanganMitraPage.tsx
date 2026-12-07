import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SubpageLayout } from '../../components';
import { PageNavigationProps } from '../../types';

export function LapanganMitraPage(props: PageNavigationProps) {
  return (
    <SubpageLayout
      pageId="09"
      badgeText="BERANDA / MORE / MANAJEMEN LAPANGAN DAN MITRA  |  MITBAR 2026 & KEPKA MITRA"
      title="Manajemen Lapangan dan Mitra"
      subtitle="Monitoring MITBAR 2026, Database Mitra KEPKA 2026, dan Penilaian Kinerja Mitra Statistik Kabupaten Bangka Barat."
      {...props}
    >
      {/* Banner Dark / MITBAR 2026 */}
      <div
        className="bg-[#141c1e] rounded-[14px] w-full px-[28px] py-[22px] flex flex-col gap-[6px]"
        data-node-id="1:1028"
      >
        <p className="font-fira font-bold text-[#facc15] text-[11px]">
          SEKSI 01  /  PORTAL MONITORING MITRA BANGKA BARAT
        </p>
        <h2 className="font-jakarta font-extrabold text-[24px] text-white">MITBAR 2026</h2>
      </div>

      {/* Card / Embed Spreadsheet MITBAR 2026 */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[14px] w-full px-[29px] py-[25px]"
        data-node-id="1:1031"
      >
        <a
          href="https://docs.google.com/spreadsheets/d/1AEcHZSUFOOfeG_SlU8hdLgjarFKoYbY0RSDKZWn0D0k/htmlembed?gid=2074527879"
          target="_blank"
          rel="noreferrer"
          className="bg-[#eef3f1] hover:bg-[#e2ece8] border border-[#d6e0de] min-h-[240px] rounded-[10px] w-full px-[25px] py-[21px] flex flex-col gap-[8px] items-center justify-center text-center transition-colors"
        >
          <p className="font-jakarta font-bold text-[#0e1d21] text-[16px]">
            Spreadsheet Embed: Rekap &amp; Alokasi Mitra Lapangan MITBAR 2026
          </p>
          <p className="font-fira text-[#546a70] text-[11px] break-all">
            docs.google.com/spreadsheets/d/1AEcHZSUFOOfeG_SlU8hdLgjarFKoYbY0RSDKZWn0D0k/htmlembed?gid=2074527879
          </p>
        </a>
      </div>

      {/* Section Sage / Database KEPKA 2026 & Penilaian Mitra */}
      <div
        className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[16px]"
        data-node-id="1:1035"
      >
        <p className="font-fira font-bold text-[#134f5c] text-[11px]">
          SEKSI 03 (SECTION SAGE)  /  TAUTAN DATABASE &amp; EVALUASI MITRA
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px] w-full">
          <a
            href="https://docs.google.com/spreadsheets/d/15t9MCYsaYiFdshz1qSRFgyuGXAGAf93mN3Hoqe5NHoE/edit?gid=0#gid=0"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[20px] py-[14px] flex items-center justify-center gap-2 font-jakarta font-bold text-[14px] text-white transition-colors"
          >
            <span>Database Mitra KEPKA 2026</span>
            <ArrowRight className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
          <a
            href="https://docs.google.com/spreadsheets/d/1D72OdyrJknI2kpoC1MMsMoHDHV5LG_prE4Mc3wnAbrM/edit?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[20px] py-[14px] flex items-center justify-center gap-2 font-jakarta font-bold text-[14px] text-white transition-colors"
          >
            <span>Penilaian Kinerja Mitra</span>
            <ArrowRight className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </SubpageLayout>
  );
}
