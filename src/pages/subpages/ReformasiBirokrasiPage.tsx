import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Globe,
  PlayCircle,
  Presentation,
  ShieldCheck,
} from 'lucide-react';
import { SubpageLayout } from '../../components';
import {
  PRESIZI_RESOURCES,
  ZIAPP_RESOURCES,
  ZI_ARCHIVE_2026_LINKS,
  ZI_CORE_DOCUMENTS,
  ZI_MONITORING_PERIODE,
  ZI_MONITORING_PORTAL_URL,
  ZI_PILARS_2026,
  ZI_PILARS_2027,
  ZiPlatformResource,
} from '../../data/reformasiBirokrasiData';
import { PageNavigationProps } from '../../types';

function PlatformResourceIcon({ type }: { type: ZiPlatformResource['type'] }) {
  switch (type) {
    case 'portal':
      return <Globe className="size-4 shrink-0" />;
    case 'doc':
      return <FileText className="size-4 shrink-0" />;
    case 'slides':
      return <Presentation className="size-4 shrink-0" />;
    case 'folder':
      return <FolderOpen className="size-4 shrink-0" />;
    case 'video':
      return <PlayCircle className="size-4 shrink-0" />;
    case 'sheet':
      return <FileSpreadsheet className="size-4 shrink-0" />;
  }
}

export function ReformasiBirokrasiPage(props: PageNavigationProps) {
  const [selectedYear, setSelectedYear] = useState<'2027' | '2026'>('2027');
  const activePilars = selectedYear === '2027' ? ZI_PILARS_2027 : ZI_PILARS_2026;

  return (
    <SubpageLayout
      pageId="11"
      badgeText="BERANDA / MORE / REFORMASI BIROKRASI  |  MONITORING ZI 2027, BUKTI DUKUNG 6 PILAR, PRESIZI & ZIAPP"
      title="Reformasi Birokrasi & Monitoring ZI"
      subtitle="Monitoring Reformasi Birokrasi dan Pembangunan Zona Integritas 2027 BPS Kabupaten Bangka Barat: LKE, Bukti Dukung Pemenuhan & Reform, PresiZi, dan ZIAPP."
      headerRight={
        <a
          href={ZI_MONITORING_PORTAL_URL}
          target="_blank"
          rel="noreferrer"
          className="group bg-[#e5c158] hover:bg-[#ecd075] text-[#1a454f] font-jakarta font-extrabold text-[12.5px] px-4 py-2.5 min-h-[44px] sm:min-h-0 rounded-[8px] flex items-center gap-2 transition-colors"
        >
          <span>Portal Monitoring ZI</span>
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      }
      {...props}
    >
      {/* Section 01: Monitoring Internal ZI 2027 & Dokumen Utama */}
      <div className="bg-white border border-[#d6e0de] rounded-[14px] w-full p-[26px] flex flex-col gap-[18px]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <p className="font-fira font-bold text-[#134f5c] text-[11px]">
              SEKSI 01  /  MONITORING INTERNAL ZI 2027 BANGKA BARAT
            </p>
            <h2 className="font-jakarta font-extrabold text-[#0e1d21] text-[22px] mt-0.5">
              Dokumen Persiapan, LKE &amp; Pedoman Bukti Dukung
            </h2>
          </div>
          <div className="bg-[#1a454f] border border-[#346571] rounded-[10px] px-4 py-2.5 flex items-center gap-2.5 shrink-0">
            <CalendarClock aria-hidden="true" className="size-4 text-[#e5c158]" />
            <div>
              <p className="font-fira text-[9.5px] text-[#bed4d9] uppercase">Periode Pemeriksaan</p>
              <p className="font-jakarta font-bold text-[12.5px] text-[#e5c158]">
                {ZI_MONITORING_PERIODE}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[14px]">
          {ZI_CORE_DOCUMENTS.map((doc) => (
            <a
              key={doc.code}
              href={doc.href}
              target="_blank"
              rel="noreferrer"
              className={`group rounded-[12px] p-[18px] border flex flex-col justify-between gap-3 transition-all ${
                doc.highlight
                  ? 'bg-[#1a454f] hover:bg-[#1e4f5b] border-[#346571] text-[#f3f7f6]'
                  : 'bg-[#f4f7f6] hover:bg-[#eaf0ee] border-[#d2ddda] hover:border-[#235c69] text-[#1e2f34]'
              }`}
            >
              <div className="space-y-2">
                <span
                  className={`font-fira font-bold text-[10px] ${
                    doc.highlight ? 'text-[#facc15]' : 'text-[#134f5c]'
                  }`}
                >
                  {doc.code}
                </span>
                <h3 className="font-jakarta font-bold text-[15px] leading-snug">{doc.title}</h3>
                <p
                  className={`font-jakarta text-[12px] leading-relaxed ${
                    doc.highlight ? 'text-[#c2d8dc]' : 'text-[#3d5258]'
                  }`}
                >
                  {doc.description}
                </p>
              </div>
              <span
                className={`font-jakarta font-bold text-[12px] flex items-center gap-1.5 ${
                  doc.highlight ? 'text-[#facc15]' : 'text-[#134f5c]'
                }`}
              >
                <span>Buka Dokumen</span>
                <ArrowUpRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Bukti dukung 6 pilar: Pemenuhan dan Reform (2027 vs 2026) */}
      <div className="bg-white border border-[#d6e0de] rounded-[14px] w-full p-[26px] flex flex-col gap-[18px]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e2eae8] pb-4">
          <div>
            <p className="font-fira font-bold text-[#134f5c] text-[11px]">
              SEKSI 02  /  BUKTI DUKUNG 6 PILAR ZONA INTEGRITAS (PEMENUHAN &amp; REFORM)
            </p>
            <h2 className="font-jakarta font-extrabold text-[#0e1d21] text-[22px] mt-0.5">
              {selectedYear === '2027'
                ? 'Folder Bukti Dukung File 2027 (6 Pilar)'
                : 'Arsip Bukti Dukung Tahun 2026 (6 Pilar)'}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSelectedYear('2027')}
              className={`${
                selectedYear === '2027'
                  ? 'bg-[#0c343d] text-[#facc15] border-[#0c343d]'
                  : 'bg-[#f7f9f8] text-[#0e1d21] border-[#d6e0de] hover:bg-[#eef3f1]'
              } border rounded-[8px] px-4 py-2 font-jakarta font-bold text-[13px] cursor-pointer transition-colors`}
            >
              File 2027 (Aktif)
            </button>
            <button
              onClick={() => setSelectedYear('2026')}
              className={`${
                selectedYear === '2026'
                  ? 'bg-[#0c343d] text-[#facc15] border-[#0c343d]'
                  : 'bg-[#f7f9f8] text-[#0e1d21] border-[#d6e0de] hover:bg-[#eef3f1]'
              } border rounded-[8px] px-4 py-2 font-jakarta font-bold text-[13px] cursor-pointer transition-colors`}
            >
              Arsip 2026
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[14px]">
          {activePilars.map((pilar) => (
            <div
              key={`${selectedYear}-${pilar.code}`}
              className="bg-[#f7f9f8] border border-[#d6e0de] rounded-[12px] p-[18px] flex flex-col justify-between gap-4"
            >
              <div className="space-y-1">
                <span className="font-fira font-bold text-[#134f5c] text-[10.5px]">
                  {pilar.code} • TA {selectedYear}
                </span>
                <h3 className="font-jakarta font-bold text-[#0e1d21] text-[15.5px] leading-snug">
                  {pilar.title}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={pilar.pemenuhanUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-[#134f5c] hover:bg-[#0c343d] text-white rounded-[8px] px-3 py-2 font-jakarta font-bold text-[12px] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Pemenuhan</span>
                  <ArrowUpRight className="size-3.5 text-[#facc15]" />
                </a>
                <a
                  href={pilar.reformUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-white hover:bg-[#e7f0e4] border border-[#8fa4a8] hover:border-[#134f5c] text-[#0c343d] rounded-[8px] px-3 py-2 font-jakarta font-bold text-[12px] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Reform</span>
                  <ArrowUpRight className="size-3.5 text-[#134f5c]" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 03: Platform & Panduan (PRESIZI & ZIAPP) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full">
        {/* PRESIZI */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[24px] flex flex-col gap-[14px]">
          <div className="flex items-center justify-between border-b border-[#e2eae8] pb-3">
            <div>
              <p className="font-fira font-bold text-[#134f5c] text-[10.5px]">
                SEKSI 03A  /  APLIKASI &amp; PEDOMAN EVALUASI
              </p>
              <h2 className="font-jakarta font-extrabold text-[#0e1d21] text-[20px]">PRESIZI</h2>
            </div>
            <ShieldCheck className="size-6 text-[#134f5c]" />
          </div>

          <div className="flex flex-col gap-2">
            {PRESIZI_RESOURCES.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={`group rounded-[9px] px-4 py-3 border flex items-center justify-between gap-2 font-jakarta font-bold text-[13px] transition-colors ${
                  item.primary
                    ? 'bg-[#0c343d] hover:bg-[#134f5c] border-[#0c343d] text-[#facc15]'
                    : 'bg-[#f7f9f8] hover:bg-[#eef3f1] border-[#d6e0de] hover:border-[#134f5c] text-[#0e1d21]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <PlatformResourceIcon type={item.type} />
                  <span>{item.label}</span>
                </span>
                <ArrowRight className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>

        {/* ZIAPP */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[24px] flex flex-col gap-[14px]">
          <div className="flex items-center justify-between border-b border-[#e2eae8] pb-3">
            <div>
              <p className="font-fira font-bold text-[#134f5c] text-[10.5px]">
                SEKSI 03B  /  APLIKASI PENILAIAN MANDIRI ZI
              </p>
              <h2 className="font-jakarta font-extrabold text-[#0e1d21] text-[20px]">ZIAPP</h2>
            </div>
            <ShieldCheck className="size-6 text-[#134f5c]" />
          </div>

          <div className="flex flex-col gap-2">
            {ZIAPP_RESOURCES.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={`group rounded-[9px] px-4 py-3 border flex items-center justify-between gap-2 font-jakarta font-bold text-[13px] transition-colors ${
                  item.primary
                    ? 'bg-[#134f5c] hover:bg-[#0c343d] border-[#134f5c] text-white'
                    : 'bg-[#f7f9f8] hover:bg-[#eef3f1] border-[#d6e0de] hover:border-[#134f5c] text-[#0e1d21]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <PlatformResourceIcon type={item.type} />
                  <span>{item.label}</span>
                </span>
                <ArrowRight className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Section 04: Arsip & Koordinasi Provinsi 2026 */}
      <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[14px] w-full px-[26px] py-[24px] flex flex-col gap-[14px]">
        <p className="font-fira font-bold text-[#134f5c] text-[11px]">
          SEKSI 04  /  ARSIP 2026 &amp; KOORDINASI PROVINSI KEPULAUAN BANGKA BELITUNG
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[12px] w-full">
          {ZI_ARCHIVE_2026_LINKS.map((item) => (
            <a
              key={item.code}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group bg-white hover:bg-[#0c343d] border border-[#c5d9bf] hover:border-[#0c343d] rounded-[10px] p-[18px] flex flex-col justify-between gap-3 transition-colors"
            >
              <div className="space-y-1">
                <span className="font-fira font-bold text-[10px] text-[#134f5c] group-hover:text-[#facc15]">
                  {item.code}
                </span>
                <h3 className="font-jakarta font-bold text-[15px] text-[#0e1d21] group-hover:text-white">
                  {item.title}
                </h3>
                <p className="font-jakarta text-[12px] text-[#3d5258] group-hover:text-[#c2d8dc]">
                  {item.description}
                </p>
              </div>
              <span className="font-jakarta font-bold text-[12px] text-[#134f5c] group-hover:text-[#facc15] flex items-center gap-1.5">
                <span>Buka Tautan</span>
                <ArrowUpRight className="size-3.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </SubpageLayout>
  );
}
