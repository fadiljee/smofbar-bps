import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { SubpageLayout } from '../../components';
import { PageNavigationProps } from '../../types';

const ZI_FOLDER_URL =
  'https://drive.google.com/drive/folders/10j-n3SV1V_cNlClmJ5JvSbvOCY8z5o0I?usp=sharing';

const ZI_PILARS = [
  { code: 'PILAR 1', title: 'Manajemen Perubahan' },
  { code: 'PILAR 2', title: 'Penataan Tata Laksana' },
  { code: 'PILAR 3', title: 'Penataan Sistem Manajemen SDM' },
  { code: 'PILAR 4', title: 'Penguatan Akuntabilitas' },
  { code: 'PILAR 5', title: 'Penguatan Pengawasan' },
  { code: 'PILAR 6', title: 'Peningkatan Kualitas Pelayanan Publik' },
];

export function ReformasiBirokrasiPage(props: PageNavigationProps) {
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
          {ZI_PILARS.map((pilar) => (
            <a
              key={pilar.code}
              href={ZI_FOLDER_URL}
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
          {(['2022', '2023'] as const).map((year) => (
            <a
              key={year}
              href="http://s.bps.go.id/wbk-wbbm-1903"
              target="_blank"
              rel="noreferrer"
              className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[18px] py-[13px] flex items-center justify-center gap-2 font-jakarta font-bold text-[13px] text-white"
            >
              <span>Dokumen Pembangunan Zona Integritas {year}</span>
              <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>
          ))}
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
