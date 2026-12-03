import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId } from '../types/smofbar';
import { SubpageLayout } from '../components/SubpageLayout';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onOpenMore: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export function Nerwilis07(props: PageProps) {
  return (
    <SubpageLayout
      pageId="07"
      badgeText="BERANDA / MORE / NERWILIS  |  23 TAUTAN OPERASIONAL & ENTRI, 2 DASHBOARD EMBED"
      title="Neraca Wilayah dan Analisis Statistik BPS Kabupaten Bangka Barat"
      subtitle="Tim Nerwilis: Diah Novita Sari, S.Tr.Stat  |  Ryan Giggs Khikta'Awan Utomo, S.Tr.Stat.  |  Subfungsi: Neraca Produksi, Neraca Pengeluaran, Analisis Statistik Lintas Sektor."
      {...props}
    >
      {/* Row 3 Core Buttons & Quote Emha Ainun Najib */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full" data-node-id="1:817">
        {/* Card / 3 Subfungsi Utama Nerwilis */}
        <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[14px] p-[25px] flex flex-col gap-[12px]">
          <p className="font-fira font-bold text-[#134f5c] text-[11px]">
            FUNGSI NERWILIS (3 KANAL UTAMA)
          </p>
          {[
            'Neraca Produksi (Google Forms)',
            'Neraca Pengeluaran (Google Forms)',
            'Analisis Statistik Lintas Sektor',
          ].map((btn) => (
            <button
              key={btn}
              className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] w-full px-[16px] py-[10px] text-left font-jakarta font-bold text-[13px] text-white cursor-pointer flex items-center justify-between transition-colors"
            >
              <span>{btn}</span>
              <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
          ))}
        </div>

        {/* Dark Quote / Emha Ainun Najib */}
        <div className="bg-[#141c1e] rounded-[14px] px-[28px] py-[24px] flex flex-col gap-[10px] justify-center">
          <p className="font-fira font-bold text-[#facc15] text-[11px]">
            EMHA AINUN NAJIB  /  POTRET KEGIATAN NERWILIS
          </p>
          <p className="font-jakarta font-semibold italic leading-[24px] text-[#f8faf9] text-[15px]">
            "Secara filosofis, sesungguhnya tak ada 'orang besar' dan tak ada 'orang kecil' dalam
            takaran pemilikan ekonomi atau perbedaan status sosial budaya. Kecil dan besar hanya
            terjadi pada kualitas kepribadian."
          </p>
        </div>
      </div>

      {/* Card / 8 Tautan Operasional Nerwilis */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[14px]"
        data-node-id="1:829"
      >
        <p className="font-fira font-bold text-[#134f5c] text-[11px]">
          TARGET, REALISASI, PDRB, MITRA &amp; DOKUMENTASI NERWILIS (8 TAUTAN)
        </p>
        <div className="flex flex-wrap gap-y-[10px] gap-x-[8px] items-start">
          {[
            'Target dan Realisasi Pelaksanaan Survei 2023',
            '1903 Nerwilis: Target, Realisasi, dan Alokasi Sampel',
            'Fenomena PDRB',
            'Dokumentasi Kegiatan Nerwilis',
            'Pengelolaan Mitra Nerwilis',
            'Nomor Surat Nerwilis 1903',
            'Snapshot Perekonomian',
            'Hasil Rapat, Workshop, Seminar, dsb',
          ].map((btn) => (
            <button
              key={btn}
              className="bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[14px] py-[9px] font-jakarta font-semibold text-white text-[12px] cursor-pointer transition-colors"
            >
              {btn}
            </button>
          ))}
        </div>
      </div>

      {/* Card / 12 Link Entri & Upload Dokumen Nerwilis */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[14px]"
        data-node-id="1:848"
      >
        <p className="font-fira font-bold text-[#134f5c] text-[11px]">
          LINK ENTRI / UPLOAD DOKUMEN NERWILIS (12 APLIKASI &amp; FOLDER)
        </p>
        <div className="flex flex-wrap gap-y-[10px] gap-x-[8px] items-start">
          {[
            { label: 'SKSPPI', bold: true },
            { label: 'Updating Direktori LNPRT', bold: false },
            { label: 'PMTB', bold: true },
            { label: 'SKSIP', bold: true },
            { label: 'Fenomena PDRB Triwulanan', bold: false },
            { label: 'Inventarisasi Data Sekunder', bold: false },
            { label: 'Kolaborasi Nerwilis', bold: false },
            { label: 'SKPS', bold: true },
            { label: 'SKKRT dan SKLNPRT', bold: false },
            { label: 'SKTNP BARANG DAN JASA', bold: false },
            { label: 'Entri Snapshot', bold: false },
            { label: 'SMAK', bold: true },
          ].map((item) => (
            <button
              key={item.label}
              className={`bg-[#0c343d] hover:bg-[#134f5c] rounded-[8px] px-[14px] py-[9px] font-jakarta ${
                item.bold ? 'font-bold' : 'font-semibold'
              } text-white text-[12px] cursor-pointer transition-colors`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2-Col Dashboard Target Realisasi & News Update */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full" data-node-id="1:875">
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[10px]">
          <p className="font-fira font-bold text-[#134f5c] text-[11px]">
            DASHBOARD TARGET &amp; REALISASI BULANAN (CHART EMBED)
          </p>
          <div className="bg-[#eef3f1] border border-[#d6e0de] min-h-[150px] rounded-[10px] w-full px-[19px] py-[17px] flex flex-col gap-[6px] items-center justify-center text-center">
            <p className="font-jakarta font-bold text-[#0e1d21] text-[14px]">
              Grafik Live Google Sheets: Target vs Realisasi Nerwilis
            </p>
            <p className="font-fira text-[#546a70] text-[10px]">
              Potret Perekonomian Bangka Barat &nbsp;|&nbsp; gviz/chartiframe
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[10px]">
          <p className="font-fira font-bold text-[#134f5c] text-[11px]">
            NEWS UPDATE  /  "HARIAN EKONOMI NERACA"
          </p>
          <div className="bg-[#eef3f1] border border-[#d6e0de] min-h-[150px] rounded-[10px] w-full px-[19px] py-[17px] flex flex-col gap-[6px] items-center justify-center text-center">
            <p className="font-jakarta font-bold text-[#0e1d21] text-[14px]">
              Feed Embed Berita &amp; Indikator "Harian Ekonomi Neraca"
            </p>
            <p className="font-fira text-[#546a70] text-[10px]">
              Pembaruan isu makroekonomi &amp; fenomena PDRB daerah
            </p>
          </div>
        </div>
      </div>
    </SubpageLayout>
  );
}
