import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SubpageLayout } from '../../components';
import { HarianEkonomiNeracaSection } from '../../components/nerwilis/HarianEkonomiNeracaSection';
import { PageNavigationProps } from '../../types';

const NERWILIS_CHANNELS = [
  'Neraca Produksi (Google Forms)',
  'Neraca Pengeluaran (Google Forms)',
  'Analisis Statistik Lintas Sektor',
];

const NERWILIS_OPERATIONAL_LINKS = [
  'Target dan Realisasi Pelaksanaan Survei 2023',
  '1903 Nerwilis: Target, Realisasi, dan Alokasi Sampel',
  'Fenomena PDRB',
  'Dokumentasi Kegiatan Nerwilis',
  'Pengelolaan Mitra Nerwilis',
  'Nomor Surat Nerwilis 1903',
  'Snapshot Perekonomian',
  'Hasil Rapat, Workshop, Seminar, dsb',
];

export function NerwilisPage(props: PageNavigationProps) {
  return (
    <SubpageLayout
      pageId="07"
      badgeText="BERANDA / MORE / NERWILIS  |  3 KANAL UTAMA, 8 TAUTAN OPERASIONAL & 2 DASHBOARD EMBED"
      title="Neraca Wilayah dan Analisis Statistik BPS Kabupaten Bangka Barat"
      subtitle="Tim Nerwilis: Diah Novita Sari, S.Tr.Stat  |  Ryan Giggs Khikta'Awan Utomo, S.Tr.Stat.  |  Subfungsi: Neraca Produksi, Neraca Pengeluaran, Analisis Statistik Lintas Sektor."
      {...props}
    >
      {/* Fungsi Nerwilis (3 Kanal Utama) */}
      <div
        className="bg-[#e6efe8] border border-[#c5d7ca] rounded-[14px] w-full p-[25px] flex flex-col gap-[14px]"
        data-node-id="1:817"
      >
        <p className="font-fira font-bold text-[#235c69] text-[11px]">
          FUNGSI NERWILIS (3 KANAL UTAMA)
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[12px] w-full">
          {NERWILIS_CHANNELS.map((btn) => (
            <button
              type="button"
              key={btn}
              className="group bg-[#235c69] hover:bg-[#2b6d7c] rounded-[8px] w-full px-[16px] py-[12px] min-h-[44px] text-left font-jakarta font-bold text-[13px] text-[#f8faf9] flex items-center justify-between gap-2 transition-colors"
            >
              <span>{btn}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 text-[#e5c158] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </button>
          ))}
        </div>
      </div>

      {/* 8 Tautan Operasional Nerwilis */}
      <div
        className="bg-[#fbfcfc] border border-[#d2ddda] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[14px]"
        data-node-id="1:829"
      >
        <p className="font-fira font-bold text-[#235c69] text-[11px]">
          TARGET, REALISASI, PDRB, MITRA &amp; DOKUMENTASI NERWILIS (8 TAUTAN)
        </p>
        <div className="flex flex-wrap gap-y-[10px] gap-x-[8px] items-start">
          {NERWILIS_OPERATIONAL_LINKS.map((btn) => (
            <button
              type="button"
              key={btn}
              className="bg-[#235c69] hover:bg-[#2b6d7c] rounded-[8px] px-[14px] py-[10px] min-h-[44px] sm:min-h-0 font-jakarta font-semibold text-[#f8faf9] text-[12px] transition-colors"
            >
              {btn}
            </button>
          ))}
        </div>
      </div>

      {/* Dashboard Target & Realisasi Bulanan */}
      <div
        className="bg-[#fbfcfc] border border-[#d2ddda] rounded-[14px] w-full p-[25px] flex flex-col gap-[10px]"
        data-node-id="1:875"
      >
        <p className="font-fira font-bold text-[#235c69] text-[11px]">
          DASHBOARD TARGET &amp; REALISASI BULANAN (CHART EMBED)
        </p>
        <div className="bg-[#eaf0ee] border border-[#d2ddda] min-h-[150px] rounded-[10px] w-full px-[19px] py-[17px] flex flex-col gap-[6px] items-center justify-center text-center">
          <p className="font-jakarta font-bold text-[#1e2f34] text-[14px]">
            Grafik Google Sheets: Target vs Realisasi Nerwilis
          </p>
          <p className="font-fira text-[#566c72] text-[10px]">
            Potret Perekonomian Bangka Barat &nbsp;|&nbsp; gviz/chartiframe
          </p>
        </div>
      </div>

      {/* News Update: Harian Ekonomi Neraca */}
      <HarianEkonomiNeracaSection />
    </SubpageLayout>
  );
}
