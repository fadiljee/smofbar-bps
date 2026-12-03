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
      {/* SECTION 01 / PILAR 1: Layanan IT & Digitalisasi */}
      <div
        className="bg-[#0c343d] border border-[#245866] rounded-[16px] w-full p-6 sm:px-[28px] sm:py-[26px] flex flex-col gap-5 relative overflow-hidden shadow-sm"
        data-node-id="1:921"
      >
        {/* Subtle Dot-Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.9) 1px, transparent 0)',
            backgroundSize: '20px 20px',
          }}
        />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1d4d59] pb-4">
          <div className="space-y-1">
            <span className="font-fira font-bold text-[#facc15] text-[10.5px] tracking-wider uppercase">
              PILAR 01 / LAYANAN IT &amp; DIGITALISASI
            </span>
            <h2 className="font-jakarta font-extrabold text-[22px] sm:text-[24px] text-white tracking-tight">
              Layanan IT &amp; Digitalisasi
            </h2>
          </div>
          <span className="self-start sm:self-auto bg-[#134f5c] border border-[#2d6d7c] text-[#facc15] font-fira font-bold text-[10.5px] px-3 py-1 rounded-full">
            2 MODUL AKTIF
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
          {/* Card 1: 1 Kartu dengan 2 Tombol Aksi (Database Perangkat IT & Web MANIA) */}
          <div className="bg-[#113f4a]/90 border border-[#27606e] rounded-[14px] p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-fira font-bold text-[10px] text-[#facc15] bg-[#09252c]/80 border border-[#27606e] px-2.5 py-1 rounded-[6px]">
                  INVENTARIS &amp; ASET IT
                </span>
                <div className="size-8 rounded-[8px] bg-[#0c343d] border border-[#27606e] flex items-center justify-center text-[#facc15]">
                  <Laptop className="size-4" />
                </div>
              </div>
              <div>
                <h3 className="font-jakarta font-extrabold text-[18px] text-white">
                  Database Perangkat IT
                </h3>
                <p className="font-jakarta text-[13px] text-[#c2d8dc] mt-1 leading-relaxed">
                  Pendataan inventaris perangkat IT kantor serta tautan langsung menuju sistem
                  manajemen aset Web MANIA.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-[#235866]">
              <button
                type="button"
                onClick={() => handleOpenSpreadsheet('perangkat-it')}
                className={`group rounded-[10px] min-h-[44px] px-4 py-2.5 font-jakarta font-bold text-[12.5px] text-white flex items-center justify-between gap-2 transition-all duration-200 cursor-pointer border ${
                  activeSheetId === 'perangkat-it'
                    ? 'bg-[#196170] border-[#facc15]/80 ring-1 ring-[#facc15]/40'
                    : 'bg-[#134f5c] hover:bg-[#196170] border-[#2d6d7c]'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <FileSpreadsheet className="size-4 text-[#facc15] shrink-0" />
                  <span className="truncate">Lihat Spreadsheet IT</span>
                </span>
                <Table2 className="size-3.5 text-[#facc15] shrink-0" />
              </button>
              <a
                href={PTI_LINKS.webMania}
                target="_blank"
                rel="noreferrer"
                className="group bg-[#facc15] hover:bg-[#fde047] rounded-[10px] min-h-[44px] px-4 py-2.5 font-jakarta font-extrabold text-[12.5px] text-[#0c343d] flex items-center justify-between gap-2 transition-all duration-200"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <Globe className="size-4 text-[#0c343d] shrink-0" />
                  <span className="truncate">Buka Web MANIA</span>
                </span>
                <ArrowUpRight className="size-3.5 text-[#0c343d] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Card 2: Informasi SSO & VPN (Kumpulan Link) */}
          <div className="bg-[#113f4a]/90 border border-[#27606e] rounded-[14px] p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-fira font-bold text-[10px] text-[#facc15] bg-[#09252c]/80 border border-[#27606e] px-2.5 py-1 rounded-[6px]">
                  KUMPULAN LINK AKSES
                </span>
                <div className="size-8 rounded-[8px] bg-[#0c343d] border border-[#27606e] flex items-center justify-center text-[#facc15]">
                  <ShieldCheck className="size-4" />
                </div>
              </div>
              <div>
                <h3 className="font-jakarta font-extrabold text-[18px] text-white">
                  Informasi SSO &amp; VPN
                </h3>
                <p className="font-jakarta text-[13px] text-[#c2d8dc] mt-1 leading-relaxed">
                  Kumpulan tautan akses Single Sign-On (SSO), layanan VPN internal BPS, dan panduan
                  koneksi jaringan.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-3 border-t border-[#235866]">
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
                  className="group bg-[#09252c]/85 hover:bg-[#134f5c] border border-[#245866] hover:border-[#facc15]/60 rounded-[10px] px-3 py-2.5 flex flex-col justify-between gap-1.5 transition-all duration-200"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-fira font-bold text-[9.5px] text-[#facc15]">
                      {item.badge}
                    </span>
                    <ArrowUpRight className="size-3.5 text-[#c2d8dc] group-hover:text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <span className="font-jakarta font-bold text-[12px] text-white leading-snug">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 02 / PILAR 2: Diseminasi & Pelayanan */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[16px] w-full p-6 sm:px-[29px] sm:py-[26px] flex flex-col gap-5 shadow-2xs"
        data-node-id="1:940"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#eef3f1] pb-4">
          <div className="space-y-1">
            <p className="font-fira font-bold text-[#134f5c] text-[11px] tracking-wide uppercase">
              PILAR 02 / DISEMINASI, PST, PUBLIKASI &amp; PEKPPP
            </p>
            <h2 className="font-jakarta font-extrabold text-[#0e1d21] text-[20px]">
              Diseminasi &amp; Pelayanan
            </h2>
          </div>
          <span className="self-start sm:self-auto bg-[#eef3f1] border border-[#d6e0de] text-[#134f5c] font-fira font-bold text-[10.5px] px-3 py-1 rounded-full">
            12 TAUTAN TERSTRUKTUR
          </span>
        </div>

        {/* Row A: Layanan PST & Jadwal (4 Kartu Sejajar) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {DISEMINASI_UTAMA.map((item) => {
            if (item.spreadsheetId) {
              const isSelected = activeSheetId === item.spreadsheetId;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => handleOpenSpreadsheet(item.spreadsheetId!)}
                  className={`group text-left rounded-[12px] p-4 flex flex-col justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5 shadow-2xs cursor-pointer border ${
                    isSelected
                      ? 'bg-[#134f5c] border-[#134f5c] ring-2 ring-[#facc15]/50'
                      : 'bg-[#f7f9f8] hover:bg-[#134f5c] border-[#d6e0de] hover:border-[#134f5c]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span
                      className={`font-fira font-bold text-[10px] px-2.5 py-0.5 rounded border transition-colors ${
                        isSelected
                          ? 'text-[#facc15] bg-[#0c343d] border-[#245866]'
                          : 'text-[#134f5c] group-hover:text-[#facc15] bg-white group-hover:bg-[#0c343d] border-[#d6e0de] group-hover:border-[#245866]'
                      }`}
                    >
                      {item.badge}
                    </span>
                    <Table2
                      className={`size-4 transition-colors ${
                        isSelected
                          ? 'text-[#facc15]'
                          : 'text-[#546a70] group-hover:text-[#facc15]'
                      }`}
                    />
                  </div>
                  <div>
                    <h3
                      className={`font-jakarta font-extrabold text-[15px] transition-colors ${
                        isSelected ? 'text-white' : 'text-[#0e1d21] group-hover:text-white'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`font-jakarta text-[12px] mt-1 leading-relaxed line-clamp-2 transition-colors ${
                        isSelected
                          ? 'text-[#c2d8dc]'
                          : 'text-[#546a70] group-hover:text-[#c2d8dc]'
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
                className="group bg-[#f7f9f8] hover:bg-[#134f5c] border border-[#d6e0de] hover:border-[#134f5c] rounded-[12px] p-4 flex flex-col justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-fira font-bold text-[10px] text-[#134f5c] group-hover:text-[#facc15] bg-white group-hover:bg-[#0c343d] border border-[#d6e0de] group-hover:border-[#245866] px-2.5 py-0.5 rounded transition-colors">
                    {item.badge}
                  </span>
                  <ArrowUpRight className="size-4 text-[#546a70] group-hover:text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div>
                  <h3 className="font-jakarta font-extrabold text-[15px] text-[#0e1d21] group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-jakarta text-[12px] text-[#546a70] group-hover:text-[#c2d8dc] mt-1 leading-relaxed line-clamp-2 transition-colors">
                    {item.desc}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Row B: 3 Sub-Modul Terkelompok (Kelola DDA & KCDA, Pengelolaan Web & Publikasi, PEKPPP) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
          {/* Sub-Panel 1: Kelola DDA & KCDA */}
          <div className="bg-[#f7f9f8] border border-[#d6e0de] rounded-[14px] p-5 flex flex-col gap-3.5">
            <div className="flex items-center justify-between border-b border-[#e2eae8] pb-3">
              <div>
                <span className="font-fira font-bold text-[10px] text-[#134f5c]">
                  SUB-MODUL 01 / PUBLIKASI DAERAH
                </span>
                <h3 className="font-jakarta font-extrabold text-[16px] text-[#0e1d21] mt-0.5">
                  Kelola DDA &amp; KCDA
                </h3>
              </div>
              <BookOpen className="size-4.5 text-[#134f5c] shrink-0" />
            </div>

            <div className="flex-1 flex flex-col gap-2.5">
              {KELOLA_DDA_KCDA.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-white hover:bg-[#134f5c] border border-[#d6e0de] hover:border-[#134f5c] rounded-[10px] px-4 py-3 flex items-center justify-between gap-3 transition-all duration-200"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-fira font-bold text-[9.5px] text-[#134f5c] group-hover:text-[#facc15] bg-[#eef3f1] group-hover:bg-[#0c343d] px-1.5 py-0.5 rounded transition-colors">
                        {item.badge}
                      </span>
                      <span className="font-jakarta font-bold text-[13.5px] text-[#0e1d21] group-hover:text-white truncate transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <p className="font-jakarta text-[11.5px] text-[#546a70] group-hover:text-[#c2d8dc] truncate mt-1 transition-colors">
                      {item.desc}
                    </p>
                  </div>
                  <ArrowUpRight className="size-4 text-[#546a70] group-hover:text-[#facc15] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Sub-Panel 2: Pengelolaan Web & Publikasi */}
          <div className="bg-[#f7f9f8] border border-[#d6e0de] rounded-[14px] p-5 flex flex-col gap-3.5">
            <div className="flex items-center justify-between border-b border-[#e2eae8] pb-3">
              <div>
                <span className="font-fira font-bold text-[10px] text-[#134f5c]">
                  SUB-MODUL 02 / PORTAL RESMI
                </span>
                <h3 className="font-jakarta font-extrabold text-[16px] text-[#0e1d21] mt-0.5">
                  Pengelolaan Web &amp; Publikasi
                </h3>
              </div>
              <Server className="size-4.5 text-[#134f5c] shrink-0" />
            </div>

            <div className="flex-1 flex flex-col gap-2.5">
              {PENGELOLAAN_WEB.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-white hover:bg-[#134f5c] border border-[#d6e0de] hover:border-[#134f5c] rounded-[10px] px-4 py-3 flex items-center justify-between gap-3 transition-all duration-200"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-fira font-bold text-[9.5px] text-[#134f5c] group-hover:text-[#facc15] bg-[#eef3f1] group-hover:bg-[#0c343d] px-1.5 py-0.5 rounded transition-colors">
                        {item.badge}
                      </span>
                      <span className="font-jakarta font-bold text-[13.5px] text-[#0e1d21] group-hover:text-white truncate transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <p className="font-jakarta text-[11.5px] text-[#546a70] group-hover:text-[#c2d8dc] truncate mt-1 transition-colors">
                      {item.desc}
                    </p>
                  </div>
                  <ArrowUpRight className="size-4 text-[#546a70] group-hover:text-[#facc15] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Sub-Panel 3: PEKPPP (2 Full-Height Cards untuk Kepadatan Seimbang) */}
          <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[14px] p-5 flex flex-col gap-3.5">
            <div className="flex items-center justify-between border-b border-[#c5d9bf] pb-3">
              <div>
                <span className="font-fira font-bold text-[10px] text-[#0c343d]">
                  SUB-MODUL 03 / EVALUASI PELAYANAN
                </span>
                <h3 className="font-jakarta font-extrabold text-[16px] text-[#0e1d21] mt-0.5">
                  PEKPPP
                </h3>
              </div>
              <ClipboardCheck className="size-4.5 text-[#0c343d] shrink-0" />
            </div>

            <div className="flex-1 flex flex-col gap-2.5">
              {PEKPPP_ITEMS.map((item) => {
                if (item.spreadsheetId) {
                  const isSelected = activeSheetId === item.spreadsheetId;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => handleOpenSpreadsheet(item.spreadsheetId!)}
                      className={`group flex-1 text-left rounded-[10px] p-4 flex flex-col justify-between gap-2.5 transition-all duration-200 cursor-pointer border ${
                        isSelected
                          ? 'bg-[#0c343d] border-[#0c343d] ring-2 ring-[#facc15]/50'
                          : 'bg-white/95 hover:bg-[#0c343d] border-[#c5d9bf] hover:border-[#0c343d]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <span
                          className={`font-fira font-bold text-[9.5px] px-2 py-0.5 rounded transition-colors ${
                            isSelected
                              ? 'text-[#facc15] bg-[#134f5c]'
                              : 'text-[#0c343d] group-hover:text-[#facc15] bg-[#e7f0e4] group-hover:bg-[#134f5c]'
                          }`}
                        >
                          {item.badge}
                        </span>
                        <Table2
                          className={`size-4 shrink-0 transition-colors ${
                            isSelected
                              ? 'text-[#facc15]'
                              : 'text-[#354b45] group-hover:text-[#facc15]'
                          }`}
                        />
                      </div>
                      <div>
                        <p
                          className={`font-jakarta font-extrabold text-[14px] transition-colors ${
                            isSelected ? 'text-white' : 'text-[#0e1d21] group-hover:text-white'
                          }`}
                        >
                          {item.title}
                        </p>
                        <p
                          className={`font-jakarta text-[12px] mt-1 leading-relaxed transition-colors ${
                            isSelected
                              ? 'text-[#c2d8dc]'
                              : 'text-[#354b45] group-hover:text-[#c2d8dc]'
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
                    className="group flex-1 bg-white/95 hover:bg-[#0c343d] border border-[#c5d9bf] hover:border-[#0c343d] rounded-[10px] p-4 flex flex-col justify-between gap-2.5 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-fira font-bold text-[9.5px] text-[#0c343d] group-hover:text-[#facc15] bg-[#e7f0e4] group-hover:bg-[#134f5c] px-2 py-0.5 rounded transition-colors">
                        {item.badge}
                      </span>
                      <ArrowUpRight className="size-4 text-[#354b45] group-hover:text-[#facc15] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <div>
                      <p className="font-jakarta font-extrabold text-[14px] text-[#0e1d21] group-hover:text-white transition-colors">
                        {item.title}
                      </p>
                      <p className="font-jakarta text-[12px] text-[#354b45] group-hover:text-[#c2d8dc] mt-1 leading-relaxed transition-colors">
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
        <div className="bg-white border border-[#d6e0de] rounded-[16px] p-6 flex flex-col gap-4 shadow-2xs">
          <div className="flex items-center justify-between gap-3 border-b border-[#eef3f1] pb-3.5">
            <div>
              <span className="font-fira font-bold text-[#134f5c] text-[10.5px] uppercase">
                PILAR 03 / PENGOLAHAN DATA
              </span>
              <h2 className="font-jakarta font-extrabold text-[#0e1d21] text-[20px] mt-0.5">
                Pengolahan Survei &amp; Sensus
              </h2>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="bg-[#eef3f1] border border-[#d6e0de] text-[#134f5c] font-fira font-bold text-[10px] px-2.5 py-1 rounded-full">
                4 TAUTAN
              </span>
              <div className="size-9 rounded-[9px] bg-[#eef3f1] border border-[#d6e0de] text-[#134f5c] flex items-center justify-center">
                <Database className="size-4.5" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
            {PENGOLAHAN_SURVEI.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group bg-[#f7f9f8] hover:bg-[#134f5c] border border-[#d6e0de] hover:border-[#134f5c] rounded-[12px] p-4 flex flex-col justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-fira font-bold text-[10px] text-[#134f5c] group-hover:text-[#facc15] bg-white group-hover:bg-[#0c343d] border border-[#d6e0de] group-hover:border-[#245866] px-2 py-0.5 rounded transition-colors">
                    {item.badge}
                  </span>
                  <ArrowUpRight className="size-4 text-[#546a70] group-hover:text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div>
                  <h3 className="font-jakarta font-bold text-[14.5px] text-[#0e1d21] group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-jakarta text-[12px] text-[#546a70] group-hover:text-[#c2d8dc] mt-1 leading-relaxed transition-colors">
                    {item.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Kolom Kanan: Pilar 4 - Pengolahan Peta (5 Tautan) */}
        <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[16px] p-6 flex flex-col gap-4 shadow-2xs">
          <div className="flex items-center justify-between gap-3 border-b border-[#c5d9bf] pb-3.5">
            <div>
              <span className="font-fira font-bold text-[#0c343d] text-[10.5px] uppercase">
                PILAR 04 / WILKERSTAT &amp; GEOSPASIAL
              </span>
              <h2 className="font-jakarta font-extrabold text-[#0e1d21] text-[20px] mt-0.5">
                Pengolahan Peta
              </h2>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="bg-white/90 border border-[#c5d9bf] text-[#0c343d] font-fira font-bold text-[10px] px-2.5 py-1 rounded-full">
                5 TAUTAN
              </span>
              <div className="size-9 rounded-[9px] bg-white border border-[#c5d9bf] text-[#0c343d] flex items-center justify-center">
                <Map className="size-4.5" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
            {PENGOLAHAN_PETA_GRID.map((item) => {
              if (item.spreadsheetId) {
                const isSelected = activeSheetId === item.spreadsheetId;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => handleOpenSpreadsheet(item.spreadsheetId!)}
                    className={`group text-left rounded-[12px] p-4 flex flex-col justify-between gap-2.5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer border ${
                      isSelected
                        ? 'bg-[#0c343d] border-[#0c343d] ring-2 ring-[#facc15]/50'
                        : 'bg-white/95 hover:bg-[#0c343d] border-[#c5d9bf] hover:border-[#0c343d]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span
                        className={`font-fira font-bold text-[10px] px-2 py-0.5 rounded transition-colors ${
                          isSelected
                            ? 'text-[#facc15] bg-[#134f5c]'
                            : 'text-[#0c343d] group-hover:text-[#facc15] bg-[#e7f0e4] group-hover:bg-[#134f5c]'
                        }`}
                      >
                        {item.badge}
                      </span>
                      <Table2
                        className={`size-4 transition-colors ${
                          isSelected
                            ? 'text-[#facc15]'
                            : 'text-[#354b45] group-hover:text-[#facc15]'
                        }`}
                      />
                    </div>
                    <div>
                      <h3
                        className={`font-jakarta font-bold text-[14.5px] transition-colors ${
                          isSelected ? 'text-white' : 'text-[#0e1d21] group-hover:text-white'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`font-jakarta text-[12px] mt-1 leading-relaxed transition-colors ${
                          isSelected
                            ? 'text-[#c2d8dc]'
                            : 'text-[#354b45] group-hover:text-[#c2d8dc]'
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
                  className="group bg-white/95 hover:bg-[#0c343d] border border-[#c5d9bf] hover:border-[#0c343d] rounded-[12px] p-4 flex flex-col justify-between gap-2.5 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-fira font-bold text-[10px] text-[#0c343d] group-hover:text-[#facc15] bg-[#e7f0e4] group-hover:bg-[#134f5c] px-2 py-0.5 rounded transition-colors">
                      {item.badge}
                    </span>
                    {item.title === 'Cek Lokasi' ? (
                      <MapPin className="size-4 text-[#134f5c] group-hover:text-[#facc15] transition-colors" />
                    ) : (
                      <ArrowUpRight className="size-4 text-[#354b45] group-hover:text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-jakarta font-bold text-[14.5px] text-[#0e1d21] group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-jakarta text-[12px] text-[#354b45] group-hover:text-[#c2d8dc] mt-1 leading-relaxed transition-colors">
                      {item.desc}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>

          {/* 5th Item: Pengolahan Peta (Link Site) Full-Width Featured Bar */}
          <a
            href="https://sites.google.com/"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#0c343d] hover:bg-[#134f5c] border border-[#245866] rounded-[11px] px-4 py-3.5 flex items-center justify-between gap-3 text-white transition-all duration-200"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="size-8 rounded-[8px] bg-[#134f5c] border border-[#2d6d7c] flex items-center justify-center text-[#facc15] shrink-0">
                <FolderKanban className="size-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-jakarta font-extrabold text-[14px] text-white">
                    Pengolahan Peta
                  </span>
                  <span className="font-fira font-bold text-[9.5px] bg-[#facc15] text-[#0c343d] px-2 py-0.5 rounded">
                    LINK SITE
                  </span>
                </div>
                <p className="font-jakarta text-[11.5px] text-[#c2d8dc] truncate">
                  Portal Google Site panduan, alat bantu &amp; dokumentasi pengolahan peta wilkerstat
                </p>
              </div>
            </div>
            <ArrowRight className="size-4 text-[#facc15] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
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
        className="bg-gradient-to-r from-[#09252c] via-[#0c343d] to-[#134f5c] border border-[#245866] rounded-[16px] w-full p-6 sm:px-[30px] sm:py-[26px] flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden shadow-sm"
        data-node-id="1:990-sis"
      >
        <div className="flex items-start gap-4">
          <div className="size-12 rounded-[12px] bg-[#134f5c] border border-[#facc15]/40 flex items-center justify-center shrink-0 mt-0.5">
            <Headset className="size-6 text-[#facc15]" />
          </div>
          <div className="space-y-1.5">
            <span className="font-fira font-bold text-[10.5px] text-[#facc15] tracking-wider uppercase">
              HELPDESK &amp; DUKUNGAN TEKNIS INTERNAL
            </span>
            <h2 className="font-jakarta font-extrabold text-[21px] sm:text-[23px] text-white tracking-tight flex flex-wrap items-center gap-2">
              <span>Ada permasalahan IT?</span>
              <span className="text-[#facc15] inline-flex items-center gap-1.5">
                <span>Datangi Tim SIS</span>
                <Smile className="size-5 text-[#facc15] inline-block" />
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
          <div className="bg-[#09252c]/80 border border-[#245866] rounded-[10px] px-4 py-2.5 text-left">
            <p className="font-fira font-bold text-[10px] text-[#facc15]">KONTAK INTERNAL</p>
            <p className="font-jakarta font-semibold text-[12.5px] text-white">
              Tim SIS • Ruang IPDS / PTI
            </p>
          </div>
          <a
            href={PTI_LINKS.timSisHelpdesk}
            target="_blank"
            rel="noreferrer"
            className="group bg-[#facc15] hover:bg-[#fde047] text-[#0c343d] min-h-[48px] px-5 py-3 rounded-[10px] font-jakarta font-extrabold text-[13.5px] flex items-center justify-center gap-2 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>Hubungi / Layanan Tim SIS</span>
            <ArrowUpRight className="size-4 text-[#0c343d] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </SubpageLayout>
  );
}
