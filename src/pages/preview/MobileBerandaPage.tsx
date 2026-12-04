import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  HeroVisualArtwork,
  MatrixCardArtwork,
  PotretSlideVisual,
  SocialIconBadge,
} from '../../components';
import { PageId, PageNavigationProps } from '../../types';
import { MobilePreviewShell } from './MobilePreviewShell';

const MOBILE_MATRIX_CARDS: { label: string; v: 1 | 2 | 3 | 4; target: PageId }[] = [
  { label: '2024 - Matriks Kegiatan', v: 1, target: '01' },
  { label: 'Beban Kerja & Honor', v: 2, target: '01' },
  { label: 'List to Do SMOFBAR', v: 3, target: '01' },
  { label: 'Evaluasi & Analisis', v: 4, target: '13' },
];

export function MobileBerandaPage({
  onNavigate,
  onOpenSearch,
  onOpenMobileMenu,
}: PageNavigationProps) {
  return (
    <MobilePreviewShell
      topLabel="ALUR 05  |  RESPONSIF MOBILE (390px): M1 BERANDA"
      topAction={
        <button
          type="button"
          onClick={() => onNavigate('01')}
          className="bg-[#235c69] text-[#f8faf9] font-fira text-[11px] px-3 py-1 rounded"
        >
          Kembali ke Beranda (01)
        </button>
      }
      nodeId="1:1556"
      nodeName="M1 / Mobile Beranda (390px)"
      onOpenSearch={onOpenSearch}
      onOpenMobileMenu={onOpenMobileMenu}
    >
      {/* Mobile Hero Cover */}
      <div className="bg-[#0c343d] px-[16px] py-[20px] flex flex-col gap-[14px]">
        <div className="h-[190px] w-full rounded-[12px] relative overflow-hidden border border-[#245866]">
          <HeroVisualArtwork slide={1} />
        </div>
        <h1 className="font-jakarta font-extrabold text-[24px] leading-tight text-white">
          Satu Kendali Kerja &amp; Data Statistik Bangka Barat.
        </h1>
        <p className="font-jakarta text-[13px] text-[#c2d8dc]">
          Portal SMOFBAR BPS Kabupaten Bangka Barat (13 halaman layanan &amp; direktori fungsi).
        </p>
      </div>

      {/* Mobile Body Sections */}
      <div className="p-[16px] flex flex-col gap-[16px]">
        <p className="font-fira font-bold text-[10px] text-[#134f5c]">
          GALERI KANTOR &amp; DIREKTORI UNIT KERJA
        </p>
        <div className="h-[170px] w-full rounded-[12px] relative overflow-hidden border border-[#d6e0de]">
          <HeroVisualArtwork slide={2} />
        </div>

        <button
          onClick={() => onNavigate('M2')}
          className="group bg-[#0c343d] rounded-[12px] p-[16px] flex flex-col gap-[4px] items-start text-left cursor-pointer"
        >
          <span className="font-fira font-bold text-[10px] text-[#facc15]">
            02 / 51 TAUTAN AKTIF
          </span>
          <span className="font-jakarta font-bold text-[15px] text-white flex items-center justify-between w-full">
            <span>Subbagian Umum &amp; Akuntansi</span>
            <ArrowRight className="size-4 text-[#facc15]" />
          </span>
        </button>

        <p className="font-fira font-bold text-[10px] text-[#134f5c]">
          4 KARTU MATRIKS &amp; EVALUASI (WEBP)
        </p>
        <div className="grid grid-cols-2 gap-[10px]">
          {MOBILE_MATRIX_CARDS.map((card) => (
            <button
              type="button"
              key={card.label}
              onClick={() => onNavigate(card.target)}
              className="bg-[#fbfcfc] border border-[#d2ddda] rounded-[10px] p-[11px] flex flex-col gap-[8px] text-left"
            >
              <div className="h-[90px] w-full rounded-[8px] overflow-hidden">
                <MatrixCardArtwork variant={card.v} />
              </div>
              <span className="font-jakarta font-bold text-[12px] text-[#1e2f34] truncate w-full">
                {card.label}
              </span>
            </button>
          ))}
        </div>

        <p className="font-fira font-bold text-[10px] text-[#235c69]">
          STRUKTUR TIM KERJA TA 2024 (SAGE)
        </p>
        <button
          type="button"
          onClick={() => onNavigate('01')}
          className="bg-[#e6efe8] border border-[#c5d7ca] rounded-[12px] p-3 text-left w-full"
        >
          <p className="font-jakarta font-bold text-[13px] text-[#1a454f]">
            Bagan Struktur Tim Kerja TA 2024
          </p>
          <p className="font-jakarta text-[11px] text-[#3d524c] mt-1">
            6 Fungsi Utama &amp; Tim Lintas Sektor BPS Kab. Bangka Barat
          </p>
        </button>

        <p className="font-fira font-bold text-[10px] text-[#134f5c]">
          POTRET STATISTIK BANGKA BARAT (1/8)
        </p>
        <div className="h-[210px] w-full rounded-[12px] overflow-hidden">
          <PotretSlideVisual slideNumber={1} />
        </div>

        {/* Mobile Social Row */}
        <div className="bg-[#141c1e] rounded-[12px] p-3 flex items-center justify-around">
          <a
            href="https://www.instagram.com/bpskabbangkabarat/"
            target="_blank"
            rel="noreferrer"
          >
            <SocialIconBadge type="ig" />
          </a>
          <a
            href="https://www.youtube.com/channel/UCGAZVY1p74KlQbs1L1KhGtg"
            target="_blank"
            rel="noreferrer"
          >
            <SocialIconBadge type="yt" />
          </a>
          <a href="https://www.facebook.com/bpsbabar/" target="_blank" rel="noreferrer">
            <SocialIconBadge type="fb" />
          </a>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className="bg-[#141c1e] p-[16px] flex flex-col gap-[10px]">
        <p className="font-jakarta text-[12px] text-[#c2d8dc]">
          copyright @ BPS Kabupaten Bangka Barat
        </p>
        <button
          type="button"
          onClick={() => onNavigate('01')}
          className="bg-[#235c69] rounded-[8px] py-[8px] font-jakarta font-bold text-[12px] text-[#f8faf9] flex items-center justify-center gap-1.5"
        >
          <span>Kembali ke Beranda Desktop (01)</span>
          <ArrowRight aria-hidden="true" className="size-3.5 text-[#e5c158]" />
        </button>
      </div>
    </MobilePreviewShell>
  );
}
