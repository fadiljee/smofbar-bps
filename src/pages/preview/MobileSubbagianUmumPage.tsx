import React from 'react';
import {
  ArrowRight,
  ChevronLeft,
} from 'lucide-react';
import { PageNavigationProps } from '../../types';
import { MobilePreviewShell } from './MobilePreviewShell';

export function MobileSubbagianUmumPage({
  onNavigate,
  onOpenSearch,
  onOpenMobileMenu,
}: PageNavigationProps) {
  return (
    <MobilePreviewShell
      topLabel="ALUR 05 | RESPONSIF MOBILE (390px): M2 SUBBAGIAN UMUM"
      topAction={
        <button
          onClick={() => onNavigate('M1')}
          className="btn-brand min-h-8 h-8 font-fira text-[11px] px-3 py-1 rounded-lg cursor-pointer gap-1"
        >
          <ChevronLeft className="size-3.5 text-white" />
          <span>Kembali ke M1</span>
        </button>
      }
      nodeId="1:1603"
      nodeName="M2 / Mobile Subbagian Umum (390px)"
      onOpenSearch={onOpenSearch}
      onOpenMobileMenu={onOpenMobileMenu}
    >
      {/* Mobile Subpage Hero */}
      <div className="bg-[#0B1D3A] px-[16px] py-[20px] flex flex-col gap-[8px]">
        <p className="font-fira font-bold text-[10px] text-[#facc15]">
          MOBILE / SUBBAGIAN UMUM (51 TAUTAN)
        </p>
        <h1 className="font-jakarta font-semibold text-[26px] text-white">Subbagian Umum</h1>
        <p className="font-jakarta text-[12px] text-[#CBDDF5]">
          Tim: Ardian Arriyanto, Naufal Asykarulloh, Amri Rezaldi, Dinta Lutfiani
        </p>
      </div>

      {/* Mobile Body Umum */}
      <div className="p-[16px] flex flex-col gap-[14px]">
        <div className="bg-white border border-[#CBDDF5] rounded-[12px] p-[16px] flex flex-col gap-[10px]">
          <p className="font-fira font-bold text-[10px] text-[#0A58CA]">
            SURAT MENYURAT &amp; SK KPA
          </p>
          <a
            href="http://srikandi.arsip.go.id"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand min-h-10 py-2.5 font-jakarta font-bold text-[12px] gap-1.5 w-full"
          >
            <span>AKSES SRIKANDI</span>
            <ArrowRight className="size-3.5 text-white" />
          </a>
          <button
            onClick={() => onNavigate('02')}
            className="btn-dark min-h-10 py-2.5 font-jakarta font-bold text-[12px] cursor-pointer gap-1.5 w-full"
          >
            <span>SIMORAT 2025 &amp; Nomor Surat</span>
            <ArrowRight className="size-3.5" />
          </button>
          <button
            onClick={() => onNavigate('02')}
            className="btn-white min-h-10 py-2.5 font-jakarta font-semibold text-[12px] cursor-pointer w-full"
          >
            Format, Nomor &amp; Softfile SK KPA 2024
          </button>
        </div>

        <div
          onClick={() => onNavigate('02')}
          className="bg-white border border-[#CBDDF5] rounded-[12px] p-[16px] flex flex-col gap-[8px] cursor-pointer"
        >
          <p className="font-fira font-bold text-[10px] text-[#0A58CA]">
            ANGGARAN, FRA, E-MONEV &amp; AKUNTANSI (28 TAUTAN)
          </p>
          <p className="font-jakarta text-[12px] text-[#334155]">
            Monitoring RPD, LDS 2024, POK, FRA 2022-2025, E-Monev, ATK, SEKAR, BOS, SAKTI, SPAN
            &amp; 14 Aplikasi Kemenkeu.
          </p>
        </div>

        <div
          onClick={() => onNavigate('02')}
          className="bg-[#E8F3FF] border border-[#93C5FD] rounded-[12px] p-[16px] flex flex-col gap-[8px] cursor-pointer"
        >
          <p className="font-fira font-bold text-[10px] text-[#0A58CA]">
            KELENGKAPAN APEL &amp; SPJ 2022-2023
          </p>
          <p className="font-jakarta text-[12px] text-[#334155]">
            Susunan Acara, Pancasila, UUD &apos;45, Core Value ASN, Korpri, Visi Misi BPS &amp; Doa.
          </p>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className="bg-[#0B1220] p-[16px] flex flex-col gap-[10px]">
        <button
          onClick={() => onNavigate('M1')}
          className="btn-brand min-h-9 py-2 font-jakarta font-bold text-[12px] cursor-pointer gap-1.5 w-full"
        >
          <ChevronLeft className="size-3.5 text-white" />
          <span>Kembali ke Mobile Beranda (M1)</span>
        </button>
        <p className="font-jakarta text-[12px] text-[#CBDDF5]">
          copyright @ BPS Kabupaten Bangka Barat
        </p>
      </div>
    </MobilePreviewShell>
  );
}
