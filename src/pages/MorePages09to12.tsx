import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { PageId } from '../types/smofbar';
import { SubpageLayout } from '../components/SubpageLayout';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onOpenMore: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export function LapanganMitra09(props: PageProps) {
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

export function PembinaanSektoral10(props: PageProps) {
  return (
    <SubpageLayout
      pageId="10"
      badgeText="BERANDA / MORE / PEMBINAAN SEKTORAL  |  EVALUASI PENYELENGGARAAN STATISTIK SEKTORAL (EPSS)"
      title="Pembinaan Statistik Sektoral dan EPSS"
      subtitle="Administrasi persuratan pembinaan, portal EPSS 2023, dan monitoring asistensi OPD Kabupaten Bangka Barat."
      {...props}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[20px] w-full" data-node-id="1:1077">
        {/* Card / Nomor Surat Sektoral */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] px-[25px] py-[29px] flex flex-col gap-[14px] justify-between">
          <div className="space-y-3">
            <p className="font-fira font-bold text-[#134f5c] text-[11px]">
              SEKSI 01  /  ADMINISTRASI PERSURATAN
            </p>
            <h2 className="font-jakarta font-bold text-[#0e1d21] text-[22px]">Nomor Surat</h2>
            <p className="font-jakarta font-normal text-[#3d5258] text-[14px]">
              Spreadsheet pencatatan nomor surat pembinaan statistik sektoral kepada perangkat
              daerah.
            </p>
          </div>
          <a
            href="https://docs.google.com/spreadsheets/d/1-4qzpLG_pDLbD5ktRhPQuVGIAjPpVaeNhE3RsNE85g0/edit?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] w-full px-[16px] py-[12px] flex items-center justify-center gap-2 font-jakarta font-bold text-[13px] text-white transition-colors"
          >
            <span>Buka Nomor Surat</span>
            <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Card / EPSS 2023 */}
        <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[14px] px-[25px] py-[29px] flex flex-col gap-[14px] justify-between">
          <div className="space-y-3">
            <p className="font-fira font-bold text-[#134f5c] text-[11px]">
              SEKSI 02  /  EVALUASI SEKTORAL
            </p>
            <h2 className="font-jakarta font-bold text-[#0e1d21] text-[22px]">EPSS 2023</h2>
            <p className="font-jakarta font-normal text-[#3d5258] text-[14px]">
              Portal berkas &amp; indikator Evaluasi Penyelenggaraan Statistik Sektoral Kabupaten
              Bangka Barat.
            </p>
          </div>
          <a
            href="http://s.bps.go.id/EPSSBabar2023"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] w-full px-[16px] py-[12px] flex items-center justify-center gap-2 font-jakarta font-bold text-[13px] text-white transition-colors"
          >
            <span>Buka EPSS 2023</span>
            <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Card / Monitoring Asistensi Pembinaan */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] px-[25px] py-[29px] flex flex-col gap-[14px] justify-between">
          <div className="space-y-3">
            <p className="font-fira font-bold text-[#134f5c] text-[11px]">
              SEKSI 03  /  ASISTENSI OPD DAERAH
            </p>
            <h2 className="font-jakarta font-bold text-[#0e1d21] text-[22px]">
              Monitoring Asistensi Pembinaan
            </h2>
            <p className="font-jakarta font-normal text-[#3d5258] text-[14px]">
              Pelacakan progres pendampingan metadata, Romantik, dan Satu Data Indonesia bersama
              OPD.
            </p>
          </div>
          <a
            href="https://docs.google.com/spreadsheets/d/1kwGQajsgSqiGaFn1ZeysrM-4wJeIyFX_OA63R3tbUxU/edit?usp=drive_link"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] w-full px-[16px] py-[12px] flex items-center justify-center gap-2 font-jakarta font-bold text-[13px] text-white transition-colors"
          >
            <span>Buka Monitoring Asistensi</span>
            <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </SubpageLayout>
  );
}

export function ReformasiBirokrasi11(props: PageProps) {
  return (
    <SubpageLayout
      pageId="11"
      badgeText="BERANDA / MORE / REFORMASI BIROKRASI  |  ZONA INTEGRITAS (WBK / WBBM)"
      title="Reformasi Birokrasi"
      subtitle="Video Pembangunan ZI, 6 Pilar Pembangunan Zona Integritas, dan Dokumen ZI 2022-2024 BPS Kabupaten Bangka Barat."
      {...props}
    >
      {/* Card / Video Pembangunan ZI */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[14px]"
        data-node-id="1:1131"
      >
        <p className="font-fira font-bold text-[#134f5c] text-[11px]">
          SEKSI 01  /  VIDEO PEMBANGUNAN ZI BPS KABUPATEN BANGKA BARAT
        </p>
        <a
          href="https://www.youtube.com/watch?v=he_5Xr7azIs"
          target="_blank"
          rel="noreferrer"
          className="group bg-[#141c1e] hover:bg-[#1e2a2d] min-h-[200px] rounded-[12px] w-full px-[24px] py-[20px] flex flex-col gap-[8px] items-center justify-center text-center transition-colors"
        >
          <p className="font-jakarta font-bold text-[#facc15] text-[18px] flex items-center gap-2.5">
            <span className="size-7 rounded-full bg-[#facc15] text-[#0c343d] flex items-center justify-center shrink-0">
              <Play className="size-3.5 fill-current" />
            </span>
            <span>Video Pembangunan Zona Integritas BPS Kabupaten Bangka Barat</span>
            <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </p>
          <p className="font-fira text-[#c2d8dc] text-[11px]">
            youtube.com/watch?v=he_5Xr7azIs
          </p>
        </a>
      </div>

      {/* Card / 6 Pilar Pembangunan ZI */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[16px]"
        data-node-id="1:1136"
      >
        <p className="font-fira font-bold text-[#134f5c] text-[11px]">
          SEKSI 02-03  /  PILAR PEMBANGUNAN ZONA INTEGRITAS (6 FOLDER GOOGLE DRIVE)
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[14px] w-full">
          {[
            {
              code: 'PILAR 1',
              title: 'Manajemen Perubahan',
              href: 'https://drive.google.com/drive/folders/10j-n3SV1V_cNlClmJ5JvSbvOCY8z5o0I?usp=sharing',
            },
            {
              code: 'PILAR 2',
              title: 'Penataan Tata Laksana',
              href: 'https://drive.google.com/drive/folders/10j-n3SV1V_cNlClmJ5JvSbvOCY8z5o0I?usp=sharing',
            },
            {
              code: 'PILAR 3',
              title: 'Penataan Sistem Manajemen SDM',
              href: 'https://drive.google.com/drive/folders/10j-n3SV1V_cNlClmJ5JvSbvOCY8z5o0I?usp=sharing',
            },
            {
              code: 'PILAR 4',
              title: 'Penguatan Akuntabilitas',
              href: 'https://drive.google.com/drive/folders/10j-n3SV1V_cNlClmJ5JvSbvOCY8z5o0I?usp=sharing',
            },
            {
              code: 'PILAR 5',
              title: 'Penguatan Pengawasan',
              href: 'https://drive.google.com/drive/folders/10j-n3SV1V_cNlClmJ5JvSbvOCY8z5o0I?usp=sharing',
            },
            {
              code: 'PILAR 6',
              title: 'Peningkatan Kualitas Pelayanan Publik',
              href: 'https://drive.google.com/drive/folders/10j-n3SV1V_cNlClmJ5JvSbvOCY8z5o0I?usp=sharing',
            },
          ].map((pilar) => (
            <a
              key={pilar.code}
              href={pilar.href}
              target="_blank"
              rel="noreferrer"
              className="group bg-[#f7f9f8] hover:border-[#134f5c] border border-[#d6e0de] rounded-[10px] p-[19px] flex flex-col gap-[6px] items-start transition-colors"
            >
              <span className="font-fira font-bold text-[#134f5c] text-[11px]">{pilar.code}</span>
              <span className="font-jakarta font-bold text-[#0e1d21] text-[16px] flex items-center justify-between w-full gap-2">
                <span>{pilar.title}</span>
                <ArrowRight className="size-4 text-[#134f5c] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Section Sage / Dokumen Pembangunan ZI 2022-2024 */}
      <div
        className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[14px]"
        data-node-id="1:1158"
      >
        <p className="font-fira font-bold text-[#134f5c] text-[11px]">
          SEKSI 04  /  ARSIP DOKUMEN PEMBANGUNAN ZONA INTEGRITAS (2022-2024)
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[12px] w-full">
          <a
            href="http://s.bps.go.id/wbk-wbbm-1903"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[18px] py-[13px] flex items-center justify-center gap-2 font-jakarta font-bold text-[13px] text-white"
          >
            <span>Dokumen Pembangunan Zona Integritas 2022</span>
            <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
          <a
            href="http://s.bps.go.id/wbk-wbbm-1903"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[18px] py-[13px] flex items-center justify-center gap-2 font-jakarta font-bold text-[13px] text-white"
          >
            <span>Dokumen Pembangunan Zona Integritas 2023</span>
            <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
          <a
            href="http://s.bps.go.id/wbk-wbbm-1903"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#0c343d] hover:bg-[#103e4a] border border-[rgba(250,204,21,0.6)] rounded-[8px] px-[19px] py-[14px] flex items-center justify-center gap-2 font-jakarta font-bold text-[#facc15] text-[13px]"
          >
            <span>Dokumen Pembangunan Zona Integritas 2024</span>
            <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </SubpageLayout>
  );
}
