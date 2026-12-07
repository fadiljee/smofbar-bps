import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ClipboardCheck,
  Database,
  FileSpreadsheet,
  FolderKanban,
  Globe,
  Headset,
  Laptop,
  Map,
  MapPin,
  Server,
  ShieldCheck,
  Smile,
  Table2,
} from 'lucide-react';
import { SubpageLayout } from '../../components';
import { PtiSpreadsheetViewer } from '../../components/pti/PtiSpreadsheetViewer';
import {
  DISEMINASI_UTAMA,
  KELOLA_DDA_KCDA,
  PEKPPP_ITEMS,
  PENGELOLAAN_WEB,
  PENGOLAHAN_PETA_GRID,
  PENGOLAHAN_SURVEI,
  PTI_LINKS,
  PtiSpreadsheetId,
} from '../../data/ptiData';
import { PageNavigationProps } from '../../types';

export function PtiPage(props: PageNavigationProps) {
  const [activeSheetId, setActiveSheetId] = useState<PtiSpreadsheetId>('perangkat-it');
  const viewerRef = useRef<HTMLDivElement>(null);

  const handleOpenSpreadsheet = (sheetId: PtiSpreadsheetId) => {
    setActiveSheetId(sheetId);
    viewerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <SubpageLayout
      pageId="08"
      badgeText="BERANDA / MORE / PTI  |  LAYANAN IT, DISEMINASI, PENGOLAHAN SURVEI, PETA & TIM SIS"
      title="PTI (Pengolahan Teknologi Informasi)"
      subtitle="Tim PTI: Ridho Juniar, S.ST  |  Muhammad Raqi Tama, S.Tr.Stat  |  Layanan IT & Digitalisasi, Diseminasi & Pelayanan, Pengolahan Survei & Sensus, serta Pengolahan Peta."
      {...props}
    >
      {/* SECTION 01 / PILAR 1: Layanan IT & Digitalisasi (Grounded White Unified Panel) */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[14px] w-full overflow-hidden"
        data-node-id="1:921"
      >
        <div className="px-5 sm:px-7 py-4 border-b border-[#e2eae8] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <span className="font-fira font-bold text-[#134f5c] text-[10.5px] tracking-wider uppercase">
              PILAR 01 / LAYANAN IT &amp; DIGITALISASI
            </span>
            <h2 className="font-jakarta font-extrabold text-[20px] sm:text-[22px] text-[#0e1d21] tracking-tight">
              Layanan IT &amp; Digitalisasi
            </h2>
          </div>
          <span className="font-fira font-bold text-[11px] text-[#546a70] tabular-nums">
            2 modul utama
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#e2eae8]">
          {/* Panel Kiri: 1 Kartu dengan 2 Tombol Aksi (Database Perangkat IT & Web MANIA) */}
          <div className="p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-fira font-bold text-[10.5px] text-[#134f5c] uppercase">
                  INVENTARIS &amp; ASET IT
                </span>
                <Laptop className="size-4.5 text-[#134f5c]" aria-hidden="true" />
              </div>
              <h3 className="font-jakarta font-extrabold text-[18px] text-[#0e1d21]">
                Database Perangkat IT
              </h3>
              <p className="font-jakarta text-[13px] text-[#3d5258] leading-relaxed">
                Pendataan inventaris perangkat IT kantor serta tautan langsung menuju sistem
                manajemen aset Web MANIA.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-[#eef3f1]">
              <button
                type="button"
                onClick={() => handleOpenSpreadsheet('perangkat-it')}
                className={`group rounded-[8px] min-h-[44px] px-4 py-2.5 font-jakarta font-bold text-[12.5px] text-white flex items-center justify-between gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#134f5c] ${
                  activeSheetId === 'perangkat-it'
                    ? 'bg-[#0c343d] ring-2 ring-[#134f5c]/40'
                    : 'bg-[#134f5c] hover:bg-[#0c343d]'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <FileSpreadsheet className="size-4 text-[#facc15] shrink-0" aria-hidden="true" />
                  <span className="truncate">Lihat Spreadsheet IT</span>
                </span>
                <Table2 className="size-3.5 text-[#facc15] shrink-0" aria-hidden="true" />
              </button>
              <a
                href={PTI_LINKS.webMania}
                target="_blank"
                rel="noreferrer"
                className="group bg-[#facc15] hover:bg-[#fde047] rounded-[8px] min-h-[44px] px-4 py-2.5 font-jakarta font-extrabold text-[12.5px] text-[#0c343d] flex items-center justify-between gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0c343d]"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <Globe className="size-4 text-[#0c343d] shrink-0" aria-hidden="true" />
                  <span className="truncate">Buka Web MANIA</span>
                </span>
                <ArrowUpRight
                  className="size-3.5 text-[#0c343d] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Panel Kanan: Informasi SSO & VPN (Kumpulan Link) */}
          <div className="p-5 sm:p-6 bg-[#f7f9f8] flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-fira font-bold text-[10.5px] text-[#134f5c] uppercase">
                  KUMPULAN LINK AKSES
                </span>
                <ShieldCheck className="size-4.5 text-[#134f5c]" aria-hidden="true" />
              </div>
              <h3 className="font-jakarta font-extrabold text-[18px] text-[#0e1d21]">
                Informasi SSO &amp; VPN
              </h3>
              <p className="font-jakarta text-[13px] text-[#3d5258] leading-relaxed">
                Kumpulan tautan akses Single Sign-On (SSO), layanan VPN internal BPS, dan panduan
                koneksi jaringan.
              </p>
            </div>

            <div className="bg-white border border-[#d6e0de] rounded-[10px] overflow-hidden grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#e2eae8]">
              {[
                { label: 'Portal SSO BPS', badge: 'WEB', href: PTI_LINKS.ssoBps },
                { label: 'Akses VPN BPS', badge: 'WEB', href: PTI_LINKS.vpnBps },
                { label: 'Kumpulan Link IT', badge: 'LINK', href: PTI_LINKS.kumpulanLinkIt },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group min-h-[58px] px-3.5 py-3 hover:bg-[#134f5c] flex flex-col justify-between gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#134f5c]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-fira font-bold text-[9.5px] text-[#134f5c] group-hover:text-[#facc15] transition-colors">
                      {item.badge}
                    </span>
                    <ArrowUpRight
                      className="size-3.5 text-[#8fa4a8] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#facc15] transition-all duration-150"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-jakarta font-bold text-[12.5px] text-[#0e1d21] group-hover:text-white leading-snug transition-colors">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 02 / PILAR 2: Diseminasi & Pelayanan (Unified Hairline-Divided Container) */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[14px] w-full overflow-hidden"
        data-node-id="1:940"
      >
        <div className="px-5 sm:px-7 py-4 border-b border-[#e2eae8] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <p className="font-fira font-bold text-[#134f5c] text-[10.5px] tracking-wide uppercase">
              PILAR 02 / DISEMINASI, PST, PUBLIKASI &amp; PEKPPP
            </p>
            <h2 className="font-jakarta font-extrabold text-[#0e1d21] text-[20px]">
              Diseminasi &amp; Pelayanan
            </h2>
          </div>
          <span className="font-fira font-bold text-[11px] text-[#546a70] tabular-nums">
            12 tautan terstruktur
          </span>
        </div>

        {/* Row A: Layanan PST & Jadwal (4-Col Hairline Strip) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#e2eae8] border-b border-[#e2eae8]">
          {DISEMINASI_UTAMA.map((item, idx) => {
            const borderClasses = idx < 2 ? 'sm:border-b lg:border-b-0 sm:border-[#e2eae8]' : '';
            if (item.spreadsheetId) {
              const isSelected = activeSheetId === item.spreadsheetId;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => handleOpenSpreadsheet(item.spreadsheetId!)}
                  className={`group text-left p-5 flex flex-col justify-between gap-3 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#134f5c] ${borderClasses} ${
                    isSelected
                      ? 'bg-[#134f5c] text-white'
                      : 'bg-white hover:bg-[#f4f7f6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span
                      className={`font-fira font-bold text-[10px] transition-colors ${
                        isSelected ? 'text-[#facc15]' : 'text-[#134f5c]'
                      }`}
                    >
                      {item.badge}
                    </span>
                    <Table2
                      className={`size-4 transition-colors ${
                        isSelected ? 'text-[#facc15]' : 'text-[#546a70] group-hover:text-[#134f5c]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="space-y-1">
                    <h3
                      className={`font-jakarta font-extrabold text-[15px] transition-colors ${
                        isSelected ? 'text-white' : 'text-[#0e1d21]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`font-jakarta text-[12px] leading-relaxed line-clamp-2 transition-colors ${
                        isSelected ? 'text-[#c2d8dc]' : 'text-[#546a70]'
                      }`}
                    >
                      {item.desc}
                    </p>
                  </div>
                </button>
              );
            }

            return (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={`group p-5 bg-white hover:bg-[#f4f7f6] flex flex-col justify-between gap-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#134f5c] ${borderClasses}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-fira font-bold text-[10px] text-[#134f5c]">
                    {item.badge}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-[#8fa4a8] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#134f5c] transition-all duration-150"
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-jakarta font-extrabold text-[15px] text-[#0e1d21] group-hover:text-[#134f5c] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-jakarta text-[12px] text-[#546a70] leading-relaxed line-clamp-2">
                    {item.desc}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Row B: 3 Sub-Modul Terkelompok (Hairline-Divided Directory Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#e2eae8]">
          {/* Sub-Modul 1: Kelola DDA & KCDA */}
          <div className="flex flex-col">
            <div className="px-5 py-4 bg-[#f7f9f8] border-b border-[#e2eae8] flex items-center justify-between">
              <div>
                <span className="font-fira font-bold text-[10px] text-[#134f5c]">
                  SUB-MODUL 01 / PUBLIKASI DAERAH
                </span>
                <h3 className="font-jakarta font-extrabold text-[16px] text-[#0e1d21] mt-0.5">
                  Kelola DDA &amp; KCDA
                </h3>
              </div>
              <BookOpen className="size-4.5 text-[#134f5c] shrink-0" aria-hidden="true" />
            </div>

            <div className="flex-1 flex flex-col divide-y divide-[#eef3f1]">
              {KELOLA_DDA_KCDA.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex-1 px-5 py-3.5 hover:bg-[#f4f7f6] flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#134f5c]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-fira font-bold text-[10px] text-[#134f5c]">
                        {item.badge}
                      </span>
                      <span className="font-jakarta font-bold text-[13.5px] text-[#0e1d21] group-hover:text-[#134f5c] truncate transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <p className="font-jakarta text-[11.5px] text-[#546a70] truncate mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="size-4 text-[#8fa4a8] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#134f5c] shrink-0 transition-all duration-150"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Sub-Modul 2: Pengelolaan Web & Publikasi */}
          <div className="flex flex-col">
            <div className="px-5 py-4 bg-[#f7f9f8] border-b border-[#e2eae8] flex items-center justify-between">
              <div>
                <span className="font-fira font-bold text-[10px] text-[#134f5c]">
                  SUB-MODUL 02 / PORTAL RESMI
                </span>
                <h3 className="font-jakarta font-extrabold text-[16px] text-[#0e1d21] mt-0.5">
                  Pengelolaan Web &amp; Publikasi
                </h3>
              </div>
              <Server className="size-4.5 text-[#134f5c] shrink-0" aria-hidden="true" />
            </div>

            <div className="flex-1 flex flex-col divide-y divide-[#eef3f1]">
              {PENGELOLAAN_WEB.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex-1 px-5 py-3.5 hover:bg-[#f4f7f6] flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#134f5c]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-fira font-bold text-[10px] text-[#134f5c]">
                        {item.badge}
                      </span>
                      <span className="font-jakarta font-bold text-[13.5px] text-[#0e1d21] group-hover:text-[#134f5c] truncate transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <p className="font-jakarta text-[11.5px] text-[#546a70] truncate mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="size-4 text-[#8fa4a8] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#134f5c] shrink-0 transition-all duration-150"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Sub-Modul 3: PEKPPP */}
          <div className="flex flex-col bg-[#e7f0e4]/65">
            <div className="px-5 py-4 border-b border-[#c5d9bf] flex items-center justify-between">
              <div>
                <span className="font-fira font-bold text-[10px] text-[#0c343d]">
                  SUB-MODUL 03 / EVALUASI PELAYANAN
                </span>
                <h3 className="font-jakarta font-extrabold text-[16px] text-[#0e1d21] mt-0.5">
                  PEKPPP
                </h3>
              </div>
              <ClipboardCheck className="size-4.5 text-[#0c343d] shrink-0" aria-hidden="true" />
            </div>

            <div className="flex-1 flex flex-col divide-y divide-[#c5d9bf]">
              {PEKPPP_ITEMS.map((item) => {
                if (item.spreadsheetId) {
                  const isSelected = activeSheetId === item.spreadsheetId;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => handleOpenSpreadsheet(item.spreadsheetId!)}
                      className={`group flex-1 text-left px-5 py-4 flex flex-col justify-between gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0c343d] ${
                        isSelected
                          ? 'bg-[#0c343d] text-white'
                          : 'hover:bg-[#dce9d8]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <span
                          className={`font-fira font-bold text-[10px] transition-colors ${
                            isSelected ? 'text-[#facc15]' : 'text-[#0c343d]'
                          }`}
                        >
                          {item.badge}
                        </span>
                        <Table2
                          className={`size-4 shrink-0 transition-colors ${
                            isSelected ? 'text-[#facc15]' : 'text-[#354b45]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <p
                          className={`font-jakarta font-extrabold text-[14px] transition-colors ${
                            isSelected ? 'text-white' : 'text-[#0e1d21]'
                          }`}
                        >
                          {item.title}
                        </p>
                        <p
                          className={`font-jakarta text-[12px] mt-1 leading-relaxed transition-colors ${
                            isSelected ? 'text-[#c2d8dc]' : 'text-[#354b45]'
                          }`}
                        >
                          {item.desc}
                        </p>
                      </div>
                    </button>
                  );
                }

                return (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex-1 px-5 py-4 hover:bg-[#dce9d8] flex flex-col justify-between gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0c343d]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-fira font-bold text-[10px] text-[#0c343d]">
                        {item.badge}
                      </span>
                      <ArrowUpRight
                        className="size-4 text-[#354b45] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#0c343d] shrink-0 transition-all duration-150"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="font-jakarta font-extrabold text-[14px] text-[#0e1d21]">
                        {item.title}
                      </p>
                      <p className="font-jakarta text-[12px] text-[#354b45] mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 03 / PILAR 3 & PILAR 4: Pengolahan Survei & Sensus + Pengolahan Peta */}
      <div
        className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full items-stretch"
        data-node-id="1:963"
      >
        {/* Kolom Kiri: Pilar 3 - Pengolahan Survei & Sensus (4 Tautan) */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-[#e2eae8] flex items-center justify-between gap-3">
            <div>
              <span className="font-fira font-bold text-[#134f5c] text-[10.5px] uppercase">
                PILAR 03 / PENGOLAHAN DATA
              </span>
              <h2 className="font-jakarta font-extrabold text-[#0e1d21] text-[20px] mt-0.5">
                Pengolahan Survei &amp; Sensus
              </h2>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="font-fira font-bold text-[10.5px] text-[#546a70] tabular-nums">
                4 tautan
              </span>
              <Database className="size-4.5 text-[#134f5c]" aria-hidden="true" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#eef3f1] flex-1">
            {PENGOLAHAN_SURVEI.map((item, idx) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={`group p-5 hover:bg-[#f4f7f6] flex flex-col justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#134f5c] ${
                  idx < 2 ? 'sm:border-b sm:border-[#eef3f1]' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-fira font-bold text-[10px] text-[#134f5c]">
                    {item.badge}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-[#8fa4a8] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#134f5c] transition-all duration-150"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="font-jakarta font-bold text-[14.5px] text-[#0e1d21] group-hover:text-[#134f5c] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-jakarta text-[12px] text-[#546a70] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Kolom Kanan: Pilar 4 - Pengolahan Peta (5 Tautan) */}
        <div className="bg-[#e7f0e4]/80 border border-[#c5d9bf] rounded-[14px] overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-[#c5d9bf] flex items-center justify-between gap-3">
            <div>
              <span className="font-fira font-bold text-[#0c343d] text-[10.5px] uppercase">
                PILAR 04 / WILKERSTAT &amp; GEOSPASIAL
              </span>
              <h2 className="font-jakarta font-extrabold text-[#0e1d21] text-[20px] mt-0.5">
                Pengolahan Peta
              </h2>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="font-fira font-bold text-[10.5px] text-[#354b45] tabular-nums">
                5 tautan
              </span>
              <Map className="size-4.5 text-[#0c343d]" aria-hidden="true" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#c5d9bf] flex-1">
            {PENGOLAHAN_PETA_GRID.map((item, idx) => {
              const borderClass = idx < 2 ? 'sm:border-b sm:border-[#c5d9bf]' : '';
              if (item.spreadsheetId) {
                const isSelected = activeSheetId === item.spreadsheetId;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => handleOpenSpreadsheet(item.spreadsheetId!)}
                    className={`group text-left p-5 flex flex-col justify-between gap-2.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0c343d] ${borderClass} ${
                      isSelected ? 'bg-[#0c343d] text-white' : 'hover:bg-[#dce9d8]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span
                        className={`font-fira font-bold text-[10px] transition-colors ${
                          isSelected ? 'text-[#facc15]' : 'text-[#0c343d]'
                        }`}
                      >
                        {item.badge}
                      </span>
                      <Table2
                        className={`size-4 transition-colors ${
                          isSelected ? 'text-[#facc15]' : 'text-[#354b45]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3
                        className={`font-jakarta font-bold text-[14.5px] transition-colors ${
                          isSelected ? 'text-white' : 'text-[#0e1d21]'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`font-jakarta text-[12px] mt-1 leading-relaxed transition-colors ${
                          isSelected ? 'text-[#c2d8dc]' : 'text-[#354b45]'
                        }`}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </button>
                );
              }

              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`group p-5 hover:bg-[#dce9d8] flex flex-col justify-between gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0c343d] ${borderClass}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-fira font-bold text-[10px] text-[#0c343d]">
                      {item.badge}
                    </span>
                    {item.title === 'Cek Lokasi' ? (
                      <MapPin className="size-4 text-[#134f5c]" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight
                        className="size-4 text-[#354b45] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#0c343d] transition-all duration-150"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div>
                    <h3 className="font-jakarta font-bold text-[14.5px] text-[#0e1d21]">
                      {item.title}
                    </h3>
                    <p className="font-jakarta text-[12px] text-[#354b45] mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>

          {/* 5th Item: Pengolahan Peta (Link Site) Full-Width Bottom Bar */}
          <a
            href="https://sites.google.com/"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#0c343d] hover:bg-[#134f5c] border-t border-[#245866] px-5 py-3.5 flex items-center justify-between gap-3 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#facc15]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="size-8 rounded-[8px] bg-[#134f5c] border border-[#2d6d7c] flex items-center justify-center text-[#facc15] shrink-0">
                <FolderKanban className="size-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-jakarta font-extrabold text-[14px] text-white">
                    Pengolahan Peta
                  </span>
                  <span className="font-fira font-bold text-[9.5px] bg-[#facc15] text-[#0c343d] px-2 py-0.5 rounded-[5px]">
                    LINK SITE
                  </span>
                </div>
                <p className="font-jakarta text-[11.5px] text-[#c2d8dc] truncate">
                  Portal Google Site panduan, alat bantu &amp; dokumentasi pengolahan peta wilkerstat
                </p>
              </div>
            </div>
            <ArrowRight
              className="size-4 text-[#facc15] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* SECTION 04 / LIVE SPREADSHEET TERSEMAT (Tampil Langsung di Halaman) */}
      <div ref={viewerRef} className="scroll-mt-[88px] w-full">
        <PtiSpreadsheetViewer
          activeSheetId={activeSheetId}
          onSelectSheet={setActiveSheetId}
        />
      </div>

      {/* SECTION 05 / BANNER PENUTUP BAGIAN BAWAH: Callout Tim SIS */}
      <div
        className="bg-[#0c343d] border border-[#245866] rounded-[14px] w-full p-6 sm:px-[28px] sm:py-[24px] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        data-node-id="1:990-sis"
      >
        <div className="flex items-start gap-4">
          <div className="size-11 rounded-[10px] bg-[#134f5c] border border-[#2d6d7c] flex items-center justify-center shrink-0 mt-0.5">
            <Headset className="size-5 text-[#facc15]" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <span className="font-fira font-bold text-[10.5px] text-[#facc15] tracking-wider uppercase">
              HELPDESK &amp; DUKUNGAN TEKNIS INTERNAL
            </span>
            <h2 className="font-jakarta font-extrabold text-[21px] sm:text-[23px] text-white tracking-tight flex flex-wrap items-center gap-2">
              <span>Ada permasalahan IT?</span>
              <span className="text-[#facc15] inline-flex items-center gap-1.5">
                <span>Datangi Tim SIS</span>
                <Smile className="size-5 text-[#facc15] inline-block" aria-hidden="true" />
              </span>
            </h2>
            <p className="font-jakarta text-[13.5px] text-[#c2d8dc] max-w-2xl leading-relaxed">
              Mengalami kendala jaringan, akses SSO/VPN, perangkat kerja, atau aplikasi pengolahan?
              Segera koordinasikan langsung bersama Tim SIS di Ruang PTI / IPDS BPS Kabupaten
              Bangka Barat.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <div className="bg-[#09252c] border border-[#245866] rounded-[8px] px-4 py-2.5 text-left">
            <p className="font-fira font-bold text-[10px] text-[#facc15]">KONTAK INTERNAL</p>
            <p className="font-jakarta font-semibold text-[12.5px] text-white">
              Tim SIS • Ruang IPDS / PTI
            </p>
          </div>
          <a
            href={PTI_LINKS.timSisHelpdesk}
            target="_blank"
            rel="noreferrer"
            className="group bg-[#facc15] hover:bg-[#fde047] text-[#0c343d] min-h-[46px] px-5 py-2.5 rounded-[8px] font-jakarta font-extrabold text-[13.5px] flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c343d] focus-visible:ring-[#facc15]"
          >
            <span>Hubungi / Layanan Tim SIS</span>
            <ArrowUpRight
              className="size-4 text-[#0c343d] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </SubpageLayout>
  );
}
