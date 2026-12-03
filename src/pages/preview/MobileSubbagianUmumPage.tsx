import React from 'react';
import { ArrowRight, ChevronLeft } from 'lucide-react';
import { PageNavigationProps } from '../../types';
import { MobilePreviewShell } from './MobilePreviewShell';

export function MobileSubbagianUmumPage({
  onNavigate,
  onOpenSearch,
  onOpenMobileMenu,
}: PageNavigationProps) {
  return (
    <MobilePreviewShell
      topLabel="ALUR 05  |  RESPONSIF MOBILE (390px): M2 SUBBAGIAN UMUM"
      topAction={
        <button
          onClick={() => onNavigate('M1')}
          className="bg-[#134f5c] text-white font-fira text-[11px] px-3 py-1 rounded cursor-pointer flex items-center gap-1"
        >
          <ChevronLeft className="size-3.5 text-[#facc15]" />
          <span>Kembali ke M1</span>
        </button>
      }
      nodeId="1:1603"
      nodeName="M2 / Mobile Subbagian Umum (390px)"
      onOpenSearch={onOpenSearch}
      onOpenMobileMenu={onOpenMobileMenu}
    >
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

        <button
          type="button"
          onClick={() => onNavigate('02')}
          className="bg-[#fbfcfc] border border-[#d2ddda] rounded-[12px] p-[16px] flex flex-col gap-[8px] text-left w-full"
        >
          <p className="font-fira font-bold text-[10px] text-[#235c69]">
            ANGGARAN, FRA, E-MONEV &amp; AKUNTANSI (28 TAUTAN)
          </p>
          <p className="font-jakarta text-[12px] text-[#465c62]">
            Monitoring RPD, LDS 2024, POK, FRA 2022-2025, E-Monev, ATK, SEKAR, BOS, SAKTI, SPAN
            &amp; 14 Aplikasi Kemenkeu.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('02')}
          className="bg-[#e6efe8] border border-[#c5d7ca] rounded-[12px] p-[16px] flex flex-col gap-[8px] text-left w-full"
        >
          <p className="font-fira font-bold text-[10px] text-[#235c69]">
            KELENGKAPAN APEL &amp; SPJ 2022-2023
          </p>
          <p className="font-jakarta text-[12px] text-[#465c62]">
            Susunan Acara, Pancasila, UUD &apos;45, Core Value ASN, Korpri, Visi Misi BPS &amp; Doa.
          </p>
        </button>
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
    </MobilePreviewShell>
  );
}
