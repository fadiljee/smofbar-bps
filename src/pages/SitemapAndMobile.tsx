import React from 'react';
import { ArrowRight, ChevronLeft } from 'lucide-react';
import { ORDERED_PAGE_IDS, PAGES_META } from '../data/portalData';
import { PageId } from '../types/smofbar';
import {
  BpsLogoBadge,
  HeroVisualArtwork,
  MatrixCardArtwork,
  PotretSlideVisual,
  SocialIconBadge,
  StrukturTimKerjaDiagram,
} from '../components/VisualAssets';

interface SitemapAndMobileProps {
  onNavigate: (page: PageId) => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export function PetaSitus00({ onNavigate }: SitemapAndMobileProps) {
  const flowCards = [
    {
      code: 'ALUR 01 / BERANDA UTAMA',
      desc: 'Hero, Matriks, Struktur & 8-Slide Potret',
      target: '01' as PageId,
    },
    {
      code: 'ALUR 02 / NAVBAR PRIMER (02-05)',
      desc: 'Umum, SDM, Sosial & Produksi',
      target: '02' as PageId,
    },
    {
      code: 'ALUR 03 / MORE TEKNIS (06-10)',
      desc: 'Distribusi, Nerwilis, PTI, Mitra & EPSS',
      target: '06' as PageId,
    },
    {
      code: 'ALUR 04 / RB & EVALUASI (11-12)',
      desc: 'Zona Integritas & Analisis Angket Evaluasi',
      target: '11' as PageId,
    },
  ];

  return (
    <div
      className="bg-[#09252c] min-h-screen w-full text-white flex flex-col justify-between"
      data-node-id="1:1461"
      data-name="00 / Panduan Alur Presentasi & Peta Situs (12 Halaman)"
    >
      <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-8 lg:px-[56px] py-[32px] flex flex-col gap-[24px]">
        {/* Presentation Header */}
        <header
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 w-full"
          data-node-id="1:1462"
        >
          <div className="flex items-center gap-[16px]">
            <BpsLogoBadge className="h-[48px] w-[96px]" />
            <div>
              <p className="font-fira font-bold text-[11px] text-[#facc15]">
                PANDUAN ALUR PRESENTASI INTERAKTIF &nbsp;|&nbsp; 12 HALAMAN PORTAL + 21 ASET
              </p>
              <h1 className="font-jakarta font-extrabold text-[24px] sm:text-[28px] text-[#f8faf9]">
                SMOFBAR Peta Situs &amp; Alur Presentasi
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-[10px]">
            <button
              onClick={() => onNavigate('01')}
              className="group bg-[#facc15] hover:bg-[#fde047] min-h-[44px] rounded-[8px] px-[20px] py-[12px] font-jakarta font-extrabold text-[#0c343d] text-[13px] cursor-pointer flex items-center gap-2 transition-colors"
              data-node-id="1:1469"
            >
              <span>Mulai Presentasi: 01 Beranda</span>
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
            <button
              onClick={() => onNavigate('M1')}
              className="group bg-[#134f5c] hover:bg-[#195f6f] border border-[#2b6b79] min-h-[44px] rounded-[8px] px-[19px] py-[12px] font-jakarta font-semibold text-[#f8faf9] text-[13px] cursor-pointer flex items-center gap-2 transition-colors"
              data-node-id="1:1471"
            >
              <span>Alur Mobile (390px)</span>
              <ArrowRight className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
          </div>
        </header>

        {/* Strip / 5 Alur Presentasi Terstruktur */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[12px] w-full"
          data-node-id="1:1473"
        >
          {flowCards.map((fc) => (
            <button
              key={fc.code}
              onClick={() => onNavigate(fc.target)}
              className="group bg-[#0c343d] hover:bg-[#103e4a] border border-[#245866] rounded-[10px] px-[15px] py-[13px] flex flex-col gap-[4px] items-start text-left cursor-pointer transition-colors"
            >
              <span className="font-fira font-bold text-[#facc15] text-[10px]">{fc.code}</span>
              <span className="font-jakarta font-bold text-[#f8faf9] text-[13px] flex items-center justify-between w-full gap-1.5">
                <span>{fc.desc}</span>
                <ArrowRight className="size-3.5 text-[#facc15] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </button>
          ))}
        </div>

        {/* Interactive 12-Page Sitemap Matrix */}
        <div
          className="bg-[#0c343d] border border-[#245866] rounded-[16px] p-[25px] flex flex-col gap-[18px] w-full"
          data-node-id="1:1486"
        >
          <p className="font-fira font-bold text-[#facc15] text-[11px]">
            PETA SITUS INTERAKTIF (12 HALAMAN LENGKAP PORTAL SMOFBAR) — KLIK KARTU UNTUK
            MEMBUKA HALAMAN
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[12px] w-full">
            {ORDERED_PAGE_IDS.map((id) => {
              const meta = PAGES_META[id];
              return (
                <button
                  key={id}
                  onClick={() => onNavigate(id)}
                  className="bg-[#103e4a] hover:bg-[#134f5c] hover:border-[#facc15]/60 border border-[#245866] rounded-[10px] p-[15px] flex flex-col gap-[4px] items-start text-left cursor-pointer transition-all"
                >
                  <span className="font-fira font-bold text-[#facc15] text-[10px]">
                    {meta.code} / {meta.fileName}
                  </span>
                  <span className="font-jakarta font-bold text-[#f8faf9] text-[15px]">
                    {meta.title}
                  </span>
                  <span className="font-jakarta font-normal text-[#c2d8dc] text-[12px] leading-snug">
                    {meta.summary}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile & Legal Shortcuts Strip */}
          <div className="border-t border-[#245866] pt-[16px] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-fira text-[11px] text-[#9ec0c7]">RESPONSIF MOBILE 390PX:</span>
              <button
                onClick={() => onNavigate('M1')}
                className="group bg-[#092830] hover:bg-[#134f5c] border border-[#2b6b79] rounded-[6px] px-3 py-1.5 font-fira text-[11px] text-[#facc15] cursor-pointer flex items-center gap-1.5"
              >
                <span>M1 / Mobile Beranda (390px)</span>
                <ArrowRight className="size-3 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
              <button
                onClick={() => onNavigate('M2')}
                className="group bg-[#092830] hover:bg-[#134f5c] border border-[#2b6b79] rounded-[6px] px-3 py-1.5 font-fira text-[11px] text-[#f8faf9] cursor-pointer flex items-center gap-1.5"
              >
                <span>M2 / Mobile Subbagian Umum (390px)</span>
                <ArrowRight className="size-3 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[12px] font-jakarta text-[#c2d8dc]">
              <button
                onClick={() => onNavigate('privacy')}
                className="hover:text-[#facc15] cursor-pointer"
              >
                Kebijakan Privasi
              </button>
              <span>•</span>
              <button
                onClick={() => onNavigate('terms')}
                className="hover:text-[#facc15] cursor-pointer"
              >
                Syarat &amp; Ketentuan
              </button>
              <span>•</span>
              <button
                onClick={() => onNavigate('data-deletion')}
                className="hover:text-[#facc15] cursor-pointer"
              >
                Hapus Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MobileBerandaM1({
  onNavigate,
  onOpenSearch,
  onOpenMobileMenu,
}: SitemapAndMobileProps) {
  return (
    <div className="min-h-screen bg-[#09252c] py-8 px-4 flex flex-col items-center">
      <div className="mb-4 flex items-center gap-3">
        <span className="font-fira text-[11px] text-[#facc15] font-bold">
          ALUR 05  |  RESPONSIF MOBILE (390px): M1 BERANDA
        </span>
        <button
          onClick={() => onNavigate('00')}
          className="bg-[#134f5c] text-white font-fira text-[11px] px-3 py-1 rounded cursor-pointer"
        >
          Kembali ke Peta Situs (00)
        </button>
      </div>

      {/* 390px Frame Container */}
      <div
        className="w-[390px] bg-[#f7f9f8] rounded-[20px] overflow-hidden shadow-2xl border-4 border-[#245866] flex flex-col"
        data-node-id="1:1556"
        data-name="M1 / Mobile Beranda (390px)"
      >
        {/* Mobile Header */}
        <div className="bg-[#0c343d] h-[56px] px-[16px] flex items-center justify-between">
          <BpsLogoBadge className="h-[34px] w-[68px]" />
          <div className="flex items-center gap-[8px]">
            <button
              onClick={onOpenSearch}
              className="bg-[#092830] border border-[#245866] h-[28px] px-[10px] rounded-[6px] font-fira font-bold text-[10px] text-[#facc15] cursor-pointer"
            >
              CARI
            </button>
            <button
              onClick={onOpenMobileMenu}
              className="bg-[#134f5c] border border-[#2b6b79] h-[28px] px-[12px] rounded-[6px] font-fira font-bold text-[10px] text-white cursor-pointer"
            >
              MENU =
            </button>
          </div>
        </div>

        {/* Mobile Hero Cover */}
        <div className="bg-[#0c343d] px-[16px] py-[20px] flex flex-col gap-[14px]">
          <div className="h-[190px] w-full rounded-[12px] relative overflow-hidden border border-[#245866]">
            <HeroVisualArtwork slide={1} />
          </div>
          <h1 className="font-jakarta font-extrabold text-[24px] leading-tight text-white">
            Satu Kendali Kerja &amp; Data Statistik Bangka Barat.
          </h1>
          <p className="font-jakarta text-[13px] text-[#c2d8dc]">
            Portal SMOFBAR BPS Kabupaten Bangka Barat (12 halaman layanan &amp; direktori fungsi).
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
            {[
              { label: '2024 - Matriks Kegiatan', v: 1 as const, target: '01' as PageId },
              { label: 'Beban Kerja & Honor', v: 2 as const, target: '01' as PageId },
              { label: 'List to Do SMOFBAR', v: 3 as const, target: '01' as PageId },
              { label: 'Evaluasi & Analisis', v: 4 as const, target: '12' as PageId },
            ].map((card) => (
              <div
                key={card.label}
                onClick={() => onNavigate(card.target)}
                className="bg-white border border-[#d6e0de] rounded-[10px] p-[11px] flex flex-col gap-[8px] cursor-pointer"
              >
                <div className="h-[90px] w-full rounded-[8px] overflow-hidden">
                  <MatrixCardArtwork variant={card.v} />
                </div>
                <span className="font-jakarta font-bold text-[12px] text-[#0e1d21] truncate">
                  {card.label}
                </span>
              </div>
            ))}
          </div>

          <p className="font-fira font-bold text-[10px] text-[#134f5c]">
            STRUKTUR TIM KERJA TA 2024 (SAGE)
          </p>
          <div
            onClick={() => onNavigate('01')}
            className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[12px] p-3 cursor-pointer"
          >
            <p className="font-jakarta font-bold text-[13px] text-[#0c343d]">
              Bagan Struktur Tim Kerja TA 2024
            </p>
            <p className="font-jakarta text-[11px] text-[#354b45] mt-1">
              6 Fungsi Utama &amp; Tim Lintas Sektor BPS Kab. Bangka Barat
            </p>
          </div>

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
            onClick={() => onNavigate('00')}
            className="bg-[#134f5c] rounded-[8px] py-[8px] font-jakarta font-bold text-[12px] text-white cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span>Kembali ke Peta Situs Desktop (00)</span>
            <ArrowRight className="size-3.5 text-[#facc15]" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function MobileSubbagianUmumM2({
  onNavigate,
  onOpenSearch,
  onOpenMobileMenu,
}: SitemapAndMobileProps) {
  return (
    <div className="min-h-screen bg-[#09252c] py-8 px-4 flex flex-col items-center">
      <div className="mb-4 flex items-center gap-3">
        <span className="font-fira text-[11px] text-[#facc15] font-bold">
          ALUR 05  |  RESPONSIF MOBILE (390px): M2 SUBBAGIAN UMUM
        </span>
        <button
          onClick={() => onNavigate('M1')}
          className="bg-[#134f5c] text-white font-fira text-[11px] px-3 py-1 rounded cursor-pointer flex items-center gap-1"
        >
          <ChevronLeft className="size-3.5 text-[#facc15]" />
          <span>Kembali ke M1</span>
        </button>
      </div>

      {/* 390px Frame Container */}
      <div
        className="w-[390px] bg-[#f7f9f8] rounded-[20px] overflow-hidden shadow-2xl border-4 border-[#245866] flex flex-col"
        data-node-id="1:1603"
        data-name="M2 / Mobile Subbagian Umum (390px)"
      >
        {/* Mobile Header */}
        <div className="bg-[#0c343d] h-[56px] px-[16px] flex items-center justify-between">
          <BpsLogoBadge className="h-[34px] w-[68px]" />
          <div className="flex items-center gap-[8px]">
            <button
              onClick={onOpenSearch}
              className="bg-[#092830] border border-[#245866] h-[28px] px-[10px] rounded-[6px] font-fira font-bold text-[10px] text-[#facc15] cursor-pointer"
            >
              CARI
            </button>
            <button
              onClick={onOpenMobileMenu}
              className="bg-[#134f5c] border border-[#2b6b79] h-[28px] px-[12px] rounded-[6px] font-fira font-bold text-[10px] text-white cursor-pointer"
            >
              MENU =
            </button>
          </div>
        </div>

        {/* Mobile Subpage Hero */}
        <div className="bg-[#0c343d] px-[16px] py-[20px] flex flex-col gap-[8px]">
          <p className="font-fira font-bold text-[10px] text-[#facc15]">
            MOBILE / SUBBAGIAN UMUM (51 TAUTAN)
          </p>
          <h1 className="font-jakarta font-extrabold text-[26px] text-white">Subbagian Umum</h1>
          <p className="font-jakarta text-[12px] text-[#c2d8dc]">
            Tim: Ardian Arriyanto, Naufal Asykarulloh, Amri Rezaldi, Dinta Lutfiani
          </p>
        </div>

        {/* Mobile Body Umum */}
        <div className="p-[16px] flex flex-col gap-[14px]">
          <div className="bg-white border border-[#d6e0de] rounded-[12px] p-[16px] flex flex-col gap-[10px]">
            <p className="font-fira font-bold text-[10px] text-[#134f5c]">
              SURAT MENYURAT &amp; SK KPA
            </p>
            <a
              href="http://srikandi.arsip.go.id"
              target="_blank"
              rel="noreferrer"
              className="bg-[#134f5c] rounded-[8px] py-[10px] text-center font-jakarta font-bold text-[12px] text-white flex items-center justify-center gap-1.5"
            >
              <span>AKSES SRIKANDI</span>
              <ArrowRight className="size-3.5 text-[#facc15]" />
            </a>
            <button
              onClick={() => onNavigate('02')}
              className="bg-[#0c343d] border border-[#facc15]/60 rounded-[8px] py-[10px] text-center font-jakarta font-bold text-[12px] text-[#facc15] cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>SIMORAT 2025 &amp; Nomor Surat</span>
              <ArrowRight className="size-3.5" />
            </button>
            <button
              onClick={() => onNavigate('02')}
              className="bg-[#eef3f1] border border-[#d6e0de] rounded-[8px] py-[10px] text-center font-jakarta font-semibold text-[12px] text-[#0e1d21] cursor-pointer"
            >
              Format, Nomor &amp; Softfile SK KPA 2024
            </button>
          </div>

          <div
            onClick={() => onNavigate('02')}
            className="bg-white border border-[#d6e0de] rounded-[12px] p-[16px] flex flex-col gap-[8px] cursor-pointer"
          >
            <p className="font-fira font-bold text-[10px] text-[#134f5c]">
              ANGGARAN, FRA, E-MONEV &amp; AKUNTANSI (28 TAUTAN)
            </p>
            <p className="font-jakarta text-[12px] text-[#3d5258]">
              Monitoring RPD, LDS 2024, POK, FRA 2022-2025, E-Monev, ATK, SEKAR, BOS, SAKTI, SPAN
              &amp; 14 Aplikasi Kemenkeu.
            </p>
          </div>

          <div
            onClick={() => onNavigate('02')}
            className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[12px] p-[16px] flex flex-col gap-[8px] cursor-pointer"
          >
            <p className="font-fira font-bold text-[10px] text-[#134f5c]">
              KELENGKAPAN APEL &amp; SPJ 2022-2023
            </p>
            <p className="font-jakarta text-[12px] text-[#3d5258]">
              Susunan Acara, Pancasila, UUD '45, Core Value ASN, Korpri, Visi Misi BPS &amp; Doa.
            </p>
          </div>
        </div>

        {/* Mobile Footer */}
        <div className="bg-[#141c1e] p-[16px] flex flex-col gap-[10px]">
          <button
            onClick={() => onNavigate('M1')}
            className="bg-[#134f5c] rounded-[8px] py-[9px] font-jakarta font-bold text-[12px] text-white cursor-pointer flex items-center justify-center gap-1.5"
          >
            <ChevronLeft className="size-3.5 text-[#facc15]" />
            <span>Kembali ke Mobile Beranda (M1)</span>
          </button>
          <p className="font-jakarta text-[12px] text-[#c2d8dc]">
            copyright @ BPS Kabupaten Bangka Barat
          </p>
        </div>
      </div>
    </div>
  );
}
