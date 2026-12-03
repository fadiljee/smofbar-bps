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

export function Pti08(props: PageProps) {
  return (
    <SubpageLayout
      pageId="08"
      badgeText="BERANDA / MORE / PTI  |  29 TAUTAN PROYEK, WEBSITE BPS, DDA & LAYANAN IT"
      title="PTI (Pengolahan Teknologi Informasi)"
      subtitle="Tim PTI: Ridho Juniar, S.ST  |  Muhammad Raqi Tama, S.Tr.Stat  |  Layanan IT, Publikasi BBDA, DDA & Portal Website BPS."
      {...props}
    >
      {/* Card / Proyek PTI Tahun 2024 (8 Tombol) */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[14px]"
        data-node-id="1:921"
      >
        <p className="font-fira font-bold text-[#134f5c] text-[11px]">
          PROYEK PTI TAHUN 2024 (8 TAUTAN UTAMA)
        </p>
        <div className="flex flex-wrap gap-y-[10px] gap-x-[8px] items-start">
          {[
            { label: 'BBDA 2024', gold: false, bold: true },
            { label: 'SKD (Form Feedback untuk OPD yang meminta Data)', gold: false },
            { label: 'Penggunaan Mitra BPS Babar 2024', gold: false },
            { label: 'Penilaian Mitra BPS Babar 2024', gold: false },
            { label: 'Jadwal Publikasi', gold: false },
            { label: 'Monitoring Susenas', gold: false },
            { label: 'Kepka Mitra BPS 2024', gold: false },
            { label: 'Monitoring DDA Kabupaten Bangka Barat', gold: true },
          ].map((btn) => (
            <button
              key={btn.label}
              className={
                btn.gold
                  ? 'bg-[#0c343d] border border-[rgba(250,204,21,0.6)] rounded-[8px] px-[15px] py-[11px] font-jakarta font-bold text-[#facc15] text-[12px] cursor-pointer'
                  : `bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[14px] py-[10px] font-jakarta ${
                      btn.bold ? 'font-bold' : 'font-semibold'
                    } text-white text-[12px] cursor-pointer`
              }
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Card / Website BPS (10 Portal) */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[14px]"
        data-node-id="1:940"
      >
        <p className="font-fira font-bold text-[#134f5c] text-[11px]">
          WEBSITE BPS (10 PORTAL &amp; APLIKASI PUSAT / PROVINSI)
        </p>
        <div className="flex flex-wrap gap-y-[10px] gap-x-[8px] items-start">
          {[
            'Portal Publikasi',
            'SIG BPS',
            'Data spasial sistem',
            'Romantik',
            'Community BPS',
            'Back Office Selindo',
            'Fasih SM',
            'Simdasi',
            'Entri Pengolahan',
            'IPD Babel',
          ].map((web) => (
            <button
              key={web}
              className="bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[14px] py-[9px] font-jakarta font-semibold text-white text-[12px] cursor-pointer transition-colors"
            >
              {web}
            </button>
          ))}
        </div>
      </div>

      {/* 2-Col Data DDA & Layanan IPDS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full" data-node-id="1:963">
        {/* Card / Data DDA 2020-2024 & Progress IPDS */}
        <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[14px] p-[25px] flex flex-col gap-[12px]">
          <p className="font-fira font-bold text-[#134f5c] text-[11px]">
            DATA DDA (2020-2024) &amp; PROGRESS BBDA / TAREL IPDS / INOVASI BABAR
          </p>
          <div className="flex flex-wrap gap-y-[10px] gap-x-[8px] items-start">
            {['DDA 2020', 'DDA 2021', 'DDA 2023'].map((dda) => (
              <button
                key={dda}
                className="bg-white hover:bg-[#f7f9f8] border border-[#c5d9bf] rounded-[8px] px-[15px] py-[9px] font-jakarta font-bold text-[#0e1d21] text-[12px] cursor-pointer"
              >
                {dda}
              </button>
            ))}
            <button className="bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[14px] py-[8px] font-jakarta font-bold text-white text-[12px] cursor-pointer">
              DDA 2024
            </button>
            <button className="bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[14px] py-[8px] font-jakarta font-semibold text-white text-[12px] cursor-pointer">
              Entri BBDA 2021
            </button>
            <button className="bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[14px] py-[8px] font-jakarta font-semibold text-white text-[12px] cursor-pointer">
              Tarel_IPDS
            </button>
            <a
              href="https://git.bps.go.id/coding4babar"
              target="_blank"
              rel="noreferrer"
              className="bg-[#0c343d] hover:bg-[#103e4a] rounded-[8px] px-[14px] py-[8px] font-jakarta font-bold text-[#facc15] text-[12px]"
            >
              Yuk Ngoding (git.bps.go.id/coding4babar)
            </a>
          </div>
        </div>

        {/* Card / Halo IPDS, Digitalisasi, KDA & R Podes Mantap */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[12px]">
          <p className="font-fira font-bold text-[#134f5c] text-[11px]">
            KINERJA IPDS, LAYANAN IT, DIGITALISASI &amp; TABULASI PODES
          </p>
          <p className="font-jakarta text-[#3d5258] text-[13px]">
            Halo IPDS (Layanan IT untuk semua Pegawai BPS Kab. Bangka Barat) &nbsp;|&nbsp; Tabulasi
            Podes untuk KDA: R Podes Mantap
          </p>
          <div className="flex flex-wrap gap-y-[10px] gap-x-[8px] items-start">
            <button className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[14px] py-[9px] font-jakarta font-bold text-white text-[12px] cursor-pointer flex items-center gap-1.5">
              <span>Halo IPDS (Form Layanan IT)</span>
              <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
            <button className="bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[14px] py-[9px] font-jakarta font-semibold text-white text-[12px] cursor-pointer">
              Lihat progress (Susenas Maret 2021)
            </button>
            <button className="bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[14px] py-[9px] font-jakarta font-semibold text-white text-[12px] cursor-pointer">
              Lihat Progress Digitalisasi
            </button>
            <button className="bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[14px] py-[9px] font-jakarta font-semibold text-white text-[12px] cursor-pointer">
              Lihat Progress KDA (2021)
            </button>
          </div>
        </div>
      </div>
    </SubpageLayout>
  );
}
