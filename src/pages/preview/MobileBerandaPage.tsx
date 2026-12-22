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
  { label: 'Evaluasi & Analisis', v: 4, target: '14' },
];

export function MobileBerandaPage({
  onNavigate,
  onOpenSearch,
  onOpenMobileMenu,
}: PageNavigationProps) {
  return (
    <MobilePreviewShell
      topLabel="ALUR 05 | RESPONSIF MOBILE (390px): M1 BERANDA"
      topAction={
        <button
          onClick={() => onNavigate('00')}
          className="btn-brand min-h-8 h-8 font-fira text-[11px] px-3 py-1 rounded-lg cursor-pointer"
        >
          Kembali ke Peta Situs (00)
        </button>
      }
      nodeId="1:1556"
      nodeName="M1 / Mobile Beranda (390px)"
      onOpenSearch={onOpenSearch}
      onOpenMobileMenu={onOpenMobileMenu}
    >
      {/* Mobile Hero Cover */}
      <div className="bg-[#0B1D3A] px-[16px] py-[20px] flex flex-col gap-[14px]">
        <div className="h-[190px] w-full rounded-[12px] relative overflow-hidden border border-[#1E3A5F]">
          <HeroVisualArtwork slide={1} />
        </div>
        <h1 className="font-jakarta font-semibold text-[24px] leading-tight text-white">
          Satu Kendali Kerja &amp; Data Statistik Bangka Barat.
        </h1>
        <p className="font-jakarta text-[13px] text-[#CBDDF5]">
          Portal SMOFBAR BPS Kabupaten Bangka Barat (14 halaman layanan &amp; direktori fungsi).
        </p>
      </div>

      {/* Mobile Body Sections */}
      <div className="p-[16px] flex flex-col gap-[16px]">
        <p className="font-fira font-bold text-[10px] text-[#0A58CA]">
          GALERI KANTOR &amp; DIREKTORI UNIT KERJA
        </p>
        <div className="h-[170px] w-full rounded-[12px] relative overflow-hidden border border-[#CBDDF5]">
          <HeroVisualArtwork slide={2} />
        </div>

        <button
          onClick={() => onNavigate('M2')}
          className="group bg-[#0B1D3A] rounded-[12px] p-[16px] flex flex-col gap-[4px] items-start text-left cursor-pointer"
        >
          <span className="font-fira font-bold text-[10px] text-[#facc15]">
            02 / 51 TAUTAN AKTIF
          </span>
          <span className="font-jakarta font-bold text-[15px] text-white flex items-center justify-between w-full">
            <span>Subbagian Umum &amp; Akuntansi</span>
            <ArrowRight className="size-4 text-[#facc15]" />
          </span>
        </button>

        <p className="font-fira font-bold text-[10px] text-[#0A58CA]">
          4 KARTU MATRIKS &amp; EVALUASI (WEBP)
        </p>
        <div className="grid grid-cols-2 gap-[10px]">
          {MOBILE_MATRIX_CARDS.map((card) => (
            <div
              key={card.label}
              onClick={() => onNavigate(card.target)}
              className="bg-white border border-[#CBDDF5] rounded-[10px] p-[11px] flex flex-col gap-[8px] cursor-pointer"
            >
              <div className="h-[90px] w-full rounded-[8px] overflow-hidden">
                <MatrixCardArtwork variant={card.v} />
              </div>
              <span className="font-jakarta font-bold text-[12px] text-[#0B1D3A] truncate">
                {card.label}
              </span>
            </div>
          ))}
        </div>

        <p className="font-fira font-bold text-[10px] text-[#0A58CA]">
          STRUKTUR TIM KERJA TA 2024 (BIRU SKY)
        </p>
        <div
          onClick={() => onNavigate('01')}
          className="bg-[#E8F3FF] border border-[#93C5FD] rounded-[12px] p-3 cursor-pointer"
        >
          <p className="font-jakarta font-bold text-[13px] text-[#0B1D3A]">
            Bagan Struktur Tim Kerja TA 2024
          </p>
          <p className="font-jakarta text-[11px] text-[#334155] mt-1">
            6 Fungsi Utama &amp; Tim Lintas Sektor BPS Kab. Bangka Barat
          </p>
        </div>

        <p className="font-fira font-bold text-[10px] text-[#0A58CA]">
          POTRET STATISTIK BANGKA BARAT (1/8)
        </p>
        <div className="h-[210px] w-full rounded-[12px] overflow-hidden">
          <PotretSlideVisual slideNumber={1} />
        </div>

        {/* Mobile Social Row */}
        <div className="bg-[#0B1220] rounded-[12px] p-3 flex items-center justify-around">
          <a
            href="https://www.instagram.com/bpskabbangkabarat/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <SocialIconBadge type="ig" />
          </a>
          <a
            href="https://www.youtube.com/channel/UCGAZVY1p74KlQbs1L1KhGtg"
            target="_blank"
            rel="noopener noreferrer"
          >
            <SocialIconBadge type="yt" />
          </a>
          <a href="https://www.facebook.com/bpsbabar/" target="_blank" rel="noopener noreferrer">
            <SocialIconBadge type="fb" />
          </a>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className="bg-[#0B1220] p-[16px] flex flex-col gap-[10px]">
        <p className="font-jakarta text-[12px] text-[#CBDDF5]">
          copyright @ BPS Kabupaten Bangka Barat
        </p>
        <button
          onClick={() => onNavigate('00')}
          className="btn-brand min-h-9 py-2 font-jakarta font-bold text-[12px] cursor-pointer gap-1.5 w-full"
        >
          <span>Kembali ke Peta Situs Desktop (00)</span>
          <ArrowRight className="size-3.5 text-white" />
        </button>
      </div>
    </MobilePreviewShell>
  );
}
