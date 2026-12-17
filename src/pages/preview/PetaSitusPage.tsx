import React from 'react';
import { ArrowRightIcon as ArrowRight } from '@heroicons/react/24/outline';
import { BpsLogoBadge } from '../../components';
import { ORDERED_PAGE_IDS, PAGES_META } from '../../data/portalData';
import { PageId, PageNavigationProps } from '../../types';

const FLOW_CARDS: { code: string; desc: string; target: PageId }[] = [
  {
    code: 'ALUR 01 / BERANDA UTAMA',
    desc: 'Hero, Matriks, Struktur & 8-Slide Potret',
    target: '01',
  },
  {
    code: 'ALUR 02 / NAVBAR PRIMER (02-05)',
    desc: 'Umum, SDM, Sosial & Produksi',
    target: '02',
  },
  {
    code: 'ALUR 03 / MORE TEKNIS (06-10)',
    desc: 'Distribusi, Nerwilis, PTI, Mitra & EPSS',
    target: '06',
  },
  {
    code: 'ALUR 04 / RB, HUMAS & EVALUASI (11-13)',
    desc: 'Zona Integritas, Humas & Analisis Evaluasi',
    target: '11',
  },
];

export function PetaSitusPage({ onNavigate }: PageNavigationProps) {
  return (
    <div
      className="bg-[#09252c] min-h-screen w-full text-white flex flex-col justify-between"
      data-node-id="1:1461"
      data-name="00 / Panduan Alur Presentasi & Peta Situs (14 Halaman)"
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
                PANDUAN ALUR PRESENTASI INTERAKTIF &nbsp;|&nbsp; 14 HALAMAN PORTAL + 21 ASET
              </p>
              <h1 className="font-jakarta font-semibold text-[24px] sm:text-[28px] text-[#f8faf9]">
                SMOFBAR Peta Situs &amp; Alur Presentasi
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-[10px]">
            <button
              onClick={() => onNavigate('01')}
              className="group bg-[#facc15] hover:bg-[#fde047] min-h-[44px] rounded-[8px] px-[20px] py-[12px] font-jakarta font-semibold text-[#0c343d] text-[13px] cursor-pointer flex items-center gap-2 transition-colors"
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
          {FLOW_CARDS.map((fc) => (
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

        {/* Interactive 13-Page Sitemap Matrix */}
        <div
          className="bg-[#0c343d] border border-[#245866] rounded-[16px] p-[25px] flex flex-col gap-[18px] w-full"
          data-node-id="1:1486"
        >
          <p className="font-fira font-bold text-[#facc15] text-[11px]">
            PETA SITUS INTERAKTIF (14 HALAMAN LENGKAP PORTAL SMOFBAR) - KLIK KARTU UNTUK
            MEMBUKA HALAMAN
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[12px] w-full">
            {ORDERED_PAGE_IDS.map((id) => {
              const meta = PAGES_META[id];
              return (
                <button
                  key={id}
                  onClick={() => onNavigate(id)}
                  className="bg-[#103e4a] hover:bg-[#134f5c] hover:border-[#facc15]/60 border border-[#245866] rounded-[10px] p-[15px] flex flex-col gap-[4px] items-start text-left cursor-pointer transition-[background-color,border-color,color,box-shadow,transform,opacity]"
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
