import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRightIcon as ArrowRight,
  ArrowUpRightIcon as ArrowUpRight,
  BookOpenIcon as BookOpen,
  ChatBubbleLeftRightIcon as Headset,
  CircleStackIcon as Database,
  ClipboardDocumentCheckIcon as ClipboardCheck,
  ComputerDesktopIcon as Laptop,
  DocumentChartBarIcon as FileSpreadsheet,
  GlobeAltIcon as Globe,
  MapIcon as Map,
  MapPinIcon as MapPin,
  ServerStackIcon as Server,
  ShieldCheckIcon as ShieldCheck,
  TableCellsIcon as Table2,
  ViewColumnsIcon as FolderKanban,
} from '@heroicons/react/24/outline';
import { ApiLinkButton, SubpageLayout } from '../../components';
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
import { useApiQuery } from '../../hooks';
import { resolvePageCards } from '../../lib/pageCards';
import { ApiPageDetail, PageNavigationProps } from '../../types';

export function PtiPage(props: PageNavigationProps) {
  const pageRes = useApiQuery<ApiPageDetail>('/api/pages/pti');
  const [activeSheetId, setActiveSheetId] = useState<PtiSpreadsheetId>('perangkat-it');
  const viewerRef = useRef<HTMLDivElement>(null);

  const linksBySection = pageRes.data?.links ?? {};
  const pageLoaded = pageRes.data !== null && !pageRes.error;
  const pengolahanPetaLinks = linksBySection.pengolahan_peta ?? [];
  const pengolahanPetaLink = pengolahanPetaLinks[0];
  const pengolahanPetaExtras = pengolahanPetaLinks.slice(1);
  const perangkatItLink = linksBySection.layanan_it?.[0] ?? linksBySection.perangkat_it?.[0];

  const dynamicCards = useMemo(
    () =>
      resolvePageCards(pageRes.data, {
        excludeSections: ['pengolahan_peta'],
      }),
    [pageRes.data]
  );

  const handleOpenSpreadsheet = (sheetId: PtiSpreadsheetId) => {
    setActiveSheetId(sheetId);
    viewerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <SubpageLayout
      pageId="08"
      badgeText="BERANDA / MORE / PTI | LAYANAN IT, DISEMINASI, PENGOLAHAN SURVEI, PETA & TIM SIS"
      title={pageRes.data?.page.title || 'PTI (Pengolahan Teknologi Informasi)'}
      subtitle={
        pageRes.data?.page.subtitle ||
        'Tim PTI: Ridho Juniar, S.ST | Muhammad Raqi Tama, S.Tr.Stat | Layanan IT & Digitalisasi, Diseminasi & Pelayanan, Pengolahan Survei & Sensus, serta Pengolahan Peta.'
      }
      {...props}
    >
      {/* SECTION 01 / PILAR 1: Layanan IT & Digitalisasi (Grounded White Unified Panel) */}
      <div
        className="bg-white border border-[#E6E6E6] rounded-[28px] shadow-sm ring-1 ring-black/5 w-full overflow-hidden"
        data-node-id="1:921"
      >
        <div className="px-5 sm:px-7 py-4 border-b border-[#E6E6E6] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <span className="font-fira font-bold text-[#0A6E61] text-[10.5px] ">
              PILAR 01 / LAYANAN IT &amp; DIGITALISASI
            </span>
            <h2 className="font-jakarta font-semibold text-[20px] sm:text-[22px] text-[#1C1C1C] tracking-tight">
              Layanan IT &amp; Digitalisasi
            </h2>
          </div>
          <span className="font-fira font-bold text-[11px] text-[#3D3D3D] tabular-nums">
            2 modul utama
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#E6E6E6]">
          {/* Panel Kiri: 1 Kartu dengan 2 Tombol Aksi (Database Perangkat IT & Web MANIA) */}
          <div className="p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-fira font-bold text-[10.5px] text-[#0A6E61] uppercase">
                  INVENTARIS &amp; ASET IT
                </span>
                <Laptop className="size-4.5 text-[#0A6E61]" aria-hidden="true" />
              </div>
              <h3 className="font-jakarta font-semibold text-[18px] text-[#1C1C1C]">
                Database Perangkat IT
              </h3>
              <p className="font-jakarta text-[13px] text-[#3D3D3D] leading-relaxed">
                Pendataan inventaris perangkat IT kantor serta tautan langsung menuju sistem
                manajemen aset Web MANIA.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-[#F0F0F0]">
              {perangkatItLink?.url &&
              perangkatItLink.url !== 'https://docs.google.com/spreadsheets/' ? (
                <a
                  href={perangkatItLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl min-h-[44px] px-4 py-2.5 font-jakarta font-bold text-[12.5px] text-white bg-[#0A6E61] hover:bg-[#1C1C1C] flex items-center justify-between gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F9D8A]"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <FileSpreadsheet className="size-4 text-[#4DB6AC] shrink-0" aria-hidden="true" />
                    <span className="truncate">{perangkatItLink.title || 'Lihat Spreadsheet IT'}</span>
                  </span>
                  <ArrowUpRight className="size-3.5 text-[#4DB6AC] shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleOpenSpreadsheet('perangkat-it')}
                  className={`group rounded-xl min-h-[44px] px-4 py-2.5 font-jakarta font-bold text-[12.5px] text-white flex items-center justify-between gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F9D8A] ${
                    activeSheetId === 'perangkat-it'
                      ? 'bg-[#1C1C1C] ring-2 ring-[#0F9D8A]/40'
                      : 'bg-[#0A6E61] hover:bg-[#1C1C1C]'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <FileSpreadsheet className="size-4 text-[#4DB6AC] shrink-0" aria-hidden="true" />
                    <span className="truncate">Lihat Spreadsheet IT</span>
                  </span>
                  <Table2 className="size-3.5 text-[#4DB6AC] shrink-0" aria-hidden="true" />
                </button>
              )}
              <a
                href={PTI_LINKS.webMania}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#4DB6AC] hover:bg-[#86CDB9] rounded-xl min-h-[44px] px-4 py-2.5 font-jakarta font-semibold text-[12.5px] text-[#1C1C1C] flex items-center justify-between gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1C1C1C]"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <Globe className="size-4 text-[#1C1C1C] shrink-0" aria-hidden="true" />
                  <span className="truncate">Buka Web MANIA</span>
                </span>
                <ArrowUpRight
                  className="size-3.5 text-[#1C1C1C] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Panel Kanan: Informasi SSO & VPN (Kumpulan Link) */}
          <div className="p-5 sm:p-6 bg-[#F5F5F5] flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-fira font-bold text-[10.5px] text-[#0A6E61] uppercase">
                  KUMPULAN LINK AKSES
                </span>
                <ShieldCheck className="size-4.5 text-[#0A6E61]" aria-hidden="true" />
              </div>
              <h3 className="font-jakarta font-semibold text-[18px] text-[#1C1C1C]">
                Informasi SSO &amp; VPN
              </h3>
              <p className="font-jakarta text-[13px] text-[#3D3D3D] leading-relaxed">
                Kumpulan tautan akses Single Sign-On (SSO), layanan VPN internal BPS, dan panduan
                koneksi jaringan.
              </p>
            </div>

            <div className="bg-white border border-[#E6E6E6] rounded-[20px] overflow-hidden grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E6E6E6]">
              {[
                { label: 'Portal SSO BPS', badge: 'WEB', href: PTI_LINKS.ssoBps },
                { label: 'Akses VPN BPS', badge: 'WEB', href: PTI_LINKS.vpnBps },
                { label: 'Kumpulan Link IT', badge: 'LINK', href: PTI_LINKS.kumpulanLinkIt },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-h-[58px] px-3.5 py-3 hover:bg-[#0A6E61] flex flex-col justify-between gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F9D8A]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-fira font-bold text-[9.5px] text-[#0A6E61] group-hover:text-[#4DB6AC] transition-colors">
                      {item.badge}
                    </span>
                    <ArrowUpRight
                      className="size-3.5 text-[#6B6B6B] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#4DB6AC] transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-jakarta font-bold text-[12.5px] text-[#1C1C1C] group-hover:text-white leading-snug transition-colors">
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
        className="bg-white border border-[#E6E6E6] rounded-[28px] shadow-sm ring-1 ring-black/5 w-full overflow-hidden"
        data-node-id="1:940"
      >
        <div className="px-5 sm:px-7 py-4 border-b border-[#E6E6E6] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <p className="font-fira font-bold text-[#0A6E61] text-[10.5px] ">
              PILAR 02 / DISEMINASI, PST, PUBLIKASI &amp; PEKPPP
            </p>
            <h2 className="font-jakarta font-semibold text-[#1C1C1C] text-[20px]">
              Diseminasi &amp; Pelayanan
            </h2>
          </div>
          <span className="font-fira font-bold text-[11px] text-[#3D3D3D] tabular-nums">
            12 tautan terstruktur
          </span>
        </div>

        {/* Row A: Layanan PST & Jadwal (4-Col Hairline Strip) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E6E6E6] border-b border-[#E6E6E6]">
          {DISEMINASI_UTAMA.map((item, idx) => {
            const borderClasses = idx < 2 ? 'sm:border-b lg:border-b-0 sm:border-[#E6E6E6]' : '';
            if (item.spreadsheetId) {
              const isSelected = activeSheetId === item.spreadsheetId;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => handleOpenSpreadsheet(item.spreadsheetId!)}
                  className={`group text-left p-5 flex flex-col justify-between gap-3 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F9D8A] ${borderClasses} ${
                    isSelected
                      ? 'bg-[#0A6E61] text-white'
                      : 'bg-white hover:bg-[#F5F5F5]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span
                      className={`font-fira font-bold text-[10px] transition-colors ${
                        isSelected ? 'text-[#4DB6AC]' : 'text-[#0A6E61]'
                      }`}
                    >
                      {item.badge}
                    </span>
                    <Table2
                      className={`size-4 transition-colors ${
                        isSelected ? 'text-[#4DB6AC]' : 'text-[#3D3D3D] group-hover:text-[#0A6E61]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="space-y-1">
                    <h3
                      className={`font-jakarta font-semibold text-[15px] transition-colors ${
                        isSelected ? 'text-white' : 'text-[#1C1C1C]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`font-jakarta text-[12px] leading-relaxed line-clamp-2 transition-colors ${
                        isSelected ? 'text-[#DDF1EC]' : 'text-[#3D3D3D]'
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
                rel="noopener noreferrer"
                className={`group p-5 bg-white hover:bg-[#F5F5F5] flex flex-col justify-between gap-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F9D8A] ${borderClasses}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-fira font-bold text-[10px] text-[#0A6E61]">
                    {item.badge}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-[#6B6B6B] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#0A6E61] transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150"
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-jakarta font-semibold text-[15px] text-[#1C1C1C] group-hover:text-[#0A6E61] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-jakarta text-[12px] text-[#3D3D3D] leading-relaxed line-clamp-2">
                    {item.desc}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Row B: 3 Sub-Modul Terkelompok (Hairline-Divided Directory Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#E6E6E6]">
          {/* Sub-Modul 1: Kelola DDA & KCDA */}
          <div className="flex flex-col">
            <div className="px-5 py-4 bg-[#F5F5F5] border-b border-[#E6E6E6] flex items-center justify-between">
              <div>
                <span className="font-fira font-bold text-[10px] text-[#0A6E61]">
                  SUB-MODUL 01 / PUBLIKASI DAERAH
                </span>
                <h3 className="font-jakarta font-semibold text-[16px] text-[#1C1C1C] mt-0.5">
                  Kelola DDA &amp; KCDA
                </h3>
              </div>
              <BookOpen className="size-4.5 text-[#0A6E61] shrink-0" aria-hidden="true" />
            </div>

            <div className="flex-1 flex flex-col divide-y divide-[#F0F0F0]">
              {KELOLA_DDA_KCDA.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex-1 px-5 py-3.5 hover:bg-[#F5F5F5] flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F9D8A]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-fira font-bold text-[10px] text-[#0A6E61]">
                        {item.badge}
                      </span>
                      <span className="font-jakarta font-bold text-[13.5px] text-[#1C1C1C] group-hover:text-[#0A6E61] truncate transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <p className="font-jakarta text-[11.5px] text-[#3D3D3D] truncate mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="size-4 text-[#6B6B6B] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#0A6E61] shrink-0 transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Sub-Modul 2: Pengelolaan Web & Publikasi */}
          <div className="flex flex-col">
            <div className="px-5 py-4 bg-[#F5F5F5] border-b border-[#E6E6E6] flex items-center justify-between">
              <div>
                <span className="font-fira font-bold text-[10px] text-[#0A6E61]">
                  SUB-MODUL 02 / PORTAL RESMI
                </span>
                <h3 className="font-jakarta font-semibold text-[16px] text-[#1C1C1C] mt-0.5">
                  Pengelolaan Web &amp; Publikasi
                </h3>
              </div>
              <Server className="size-4.5 text-[#0A6E61] shrink-0" aria-hidden="true" />
            </div>

            <div className="flex-1 flex flex-col divide-y divide-[#F0F0F0]">
              {PENGELOLAAN_WEB.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex-1 px-5 py-3.5 hover:bg-[#F5F5F5] flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F9D8A]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-fira font-bold text-[10px] text-[#0A6E61]">
                        {item.badge}
                      </span>
                      <span className="font-jakarta font-bold text-[13.5px] text-[#1C1C1C] group-hover:text-[#0A6E61] truncate transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <p className="font-jakarta text-[11.5px] text-[#3D3D3D] truncate mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="size-4 text-[#6B6B6B] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#0A6E61] shrink-0 transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Sub-Modul 3: PEKPPP */}
          <div className="flex flex-col bg-[#DDF1EC]/65">
            <div className="px-5 py-4 border-b border-[#4DB6AC] flex items-center justify-between">
              <div>
                <span className="font-fira font-bold text-[10px] text-[#1C1C1C]">
                  SUB-MODUL 03 / EVALUASI PELAYANAN
                </span>
                <h3 className="font-jakarta font-semibold text-[16px] text-[#1C1C1C] mt-0.5">
                  PEKPPP
                </h3>
              </div>
              <ClipboardCheck className="size-4.5 text-[#1C1C1C] shrink-0" aria-hidden="true" />
            </div>

            <div className="flex-1 flex flex-col divide-y divide-[#4DB6AC]">
              {PEKPPP_ITEMS.map((item) => {
                if (item.spreadsheetId) {
                  const isSelected = activeSheetId === item.spreadsheetId;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => handleOpenSpreadsheet(item.spreadsheetId!)}
                      className={`group flex-1 text-left px-5 py-4 flex flex-col justify-between gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1C1C1C] ${
                        isSelected
                          ? 'bg-[#1C1C1C] text-white'
                          : 'hover:bg-[#DDF1EC]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <span
                          className={`font-fira font-bold text-[10px] transition-colors ${
                            isSelected ? 'text-[#4DB6AC]' : 'text-[#1C1C1C]'
                          }`}
                        >
                          {item.badge}
                        </span>
                        <Table2
                          className={`size-4 shrink-0 transition-colors ${
                            isSelected ? 'text-[#4DB6AC]' : 'text-[#3D3D3D]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <p
                          className={`font-jakarta font-semibold text-[14px] transition-colors ${
                            isSelected ? 'text-white' : 'text-[#1C1C1C]'
                          }`}
                        >
                          {item.title}
                        </p>
                        <p
                          className={`font-jakarta text-[12px] mt-1 leading-relaxed transition-colors ${
                            isSelected ? 'text-[#DDF1EC]' : 'text-[#3D3D3D]'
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
                    rel="noopener noreferrer"
                    className="group flex-1 px-5 py-4 hover:bg-[#DDF1EC] flex flex-col justify-between gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1C1C1C]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-fira font-bold text-[10px] text-[#1C1C1C]">
                        {item.badge}
                      </span>
                      <ArrowUpRight
                        className="size-4 text-[#3D3D3D] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#1C1C1C] shrink-0 transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="font-jakarta font-semibold text-[14px] text-[#1C1C1C]">
                        {item.title}
                      </p>
                      <p className="font-jakarta text-[12px] text-[#3D3D3D] mt-1 leading-relaxed">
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
        <div className="bg-white border border-[#E6E6E6] rounded-[28px] shadow-sm ring-1 ring-black/5 overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-[#E6E6E6] flex items-center justify-between gap-3">
            <div>
              <span className="font-fira font-bold text-[#0A6E61] text-[10.5px] uppercase">
                PILAR 03 / PENGOLAHAN DATA
              </span>
              <h2 className="font-jakarta font-semibold text-[#1C1C1C] text-[20px] mt-0.5">
                Pengolahan Survei &amp; Sensus
              </h2>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="font-fira font-bold text-[10.5px] text-[#3D3D3D] tabular-nums">
                4 tautan
              </span>
              <Database className="size-4.5 text-[#0A6E61]" aria-hidden="true" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#F0F0F0] flex-1">
            {PENGOLAHAN_SURVEI.map((item, idx) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group p-5 hover:bg-[#F5F5F5] flex flex-col justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F9D8A] ${
                  idx < 2 ? 'sm:border-b sm:border-[#F0F0F0]' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-fira font-bold text-[10px] text-[#0A6E61]">
                    {item.badge}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-[#6B6B6B] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#0A6E61] transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="font-jakarta font-bold text-[14.5px] text-[#1C1C1C] group-hover:text-[#0A6E61] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-jakarta text-[12px] text-[#3D3D3D] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Kolom Kanan: Pilar 4 - Pengolahan Peta (5 Tautan) */}
        <div className="bg-[#DDF1EC]/80 border border-[#4DB6AC] rounded-[28px] shadow-sm ring-1 ring-black/5 overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-[#4DB6AC] flex items-center justify-between gap-3">
            <div>
              <span className="font-fira font-bold text-[#1C1C1C] text-[10.5px] uppercase">
                PILAR 04 / WILKERSTAT &amp; GEOSPASIAL
              </span>
              <h2 className="font-jakarta font-semibold text-[#1C1C1C] text-[20px] mt-0.5">
                Pengolahan Peta
              </h2>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="font-fira font-bold text-[10.5px] text-[#3D3D3D] tabular-nums">
                5 tautan
              </span>
              <Map className="size-4.5 text-[#1C1C1C]" aria-hidden="true" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#4DB6AC] flex-1">
            {PENGOLAHAN_PETA_GRID.map((item, idx) => {
              const borderClass = idx < 2 ? 'sm:border-b sm:border-[#4DB6AC]' : '';
              if (item.spreadsheetId) {
                const isSelected = activeSheetId === item.spreadsheetId;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => handleOpenSpreadsheet(item.spreadsheetId!)}
                    className={`group text-left p-5 flex flex-col justify-between gap-2.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1C1C1C] ${borderClass} ${
                      isSelected ? 'bg-[#1C1C1C] text-white' : 'hover:bg-[#DDF1EC]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span
                        className={`font-fira font-bold text-[10px] transition-colors ${
                          isSelected ? 'text-[#4DB6AC]' : 'text-[#1C1C1C]'
                        }`}
                      >
                        {item.badge}
                      </span>
                      <Table2
                        className={`size-4 transition-colors ${
                          isSelected ? 'text-[#4DB6AC]' : 'text-[#3D3D3D]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3
                        className={`font-jakarta font-bold text-[14.5px] transition-colors ${
                          isSelected ? 'text-white' : 'text-[#1C1C1C]'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`font-jakarta text-[12px] mt-1 leading-relaxed transition-colors ${
                          isSelected ? 'text-[#DDF1EC]' : 'text-[#3D3D3D]'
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
                  rel="noopener noreferrer"
                  className={`group p-5 hover:bg-[#DDF1EC] flex flex-col justify-between gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1C1C1C] ${borderClass}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-fira font-bold text-[10px] text-[#1C1C1C]">
                      {item.badge}
                    </span>
                    {item.title === 'Cek Lokasi' ? (
                      <MapPin className="size-4 text-[#0A6E61]" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight
                        className="size-4 text-[#3D3D3D] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#1C1C1C] transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div>
                    <h3 className="font-jakarta font-bold text-[14.5px] text-[#1C1C1C]">
                      {item.title}
                    </h3>
                    <p className="font-jakarta text-[12px] text-[#3D3D3D] mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>

          {/* 5th Item: Pengolahan Peta (Link Site) Full-Width Bottom Bar */}
          {(pengolahanPetaLink || !pageLoaded) && (
            <a
              href={pengolahanPetaLink?.url || 'https://bangkabaratkab.bps.go.id/'}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#1C1C1C] hover:bg-[#0A6E61] border-t border-[#3D3D3D] px-5 py-3.5 flex items-center justify-between gap-3 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4DB6AC]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="size-8 rounded-xl bg-[#0A6E61] border border-[#3D3D3D] flex items-center justify-center text-[#4DB6AC] shrink-0">
                  <FolderKanban className="size-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-jakarta font-semibold text-[14px] text-white">
                      {pengolahanPetaLink?.title || 'Pengolahan Peta'}
                    </span>
                    <span className="font-fira font-bold text-[9.5px] bg-[#4DB6AC] text-[#1C1C1C] px-2 py-0.5 rounded-[5px]">
                      {pengolahanPetaLink?.badge || 'LINK SITE'}
                    </span>
                  </div>
                  <p className="font-jakarta text-[11.5px] text-[#DDF1EC] truncate">
                    {pengolahanPetaLink?.description ||
                      'Portal Google Site panduan, alat bantu & dokumentasi pengolahan peta wilkerstat'}
                  </p>
                </div>
              </div>
              <ArrowRight
                className="size-4 text-[#4DB6AC] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          )}
          {pengolahanPetaExtras.length > 0 && (
            <div className="bg-[#F5F5F5] border-t border-[#E6E6E6] px-5 py-3 flex flex-wrap gap-2">
              {pengolahanPetaExtras.map((link) => (
                <ApiLinkButton key={link.id} link={link} variant="sunken" />
              ))}
            </div>
          )}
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
        className="bg-[#1C1C1C] border border-[#3D3D3D] rounded-[28px] shadow-sm ring-1 ring-black/5 w-full p-6 sm:px-[28px] sm:py-[24px] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        data-node-id="1:990-sis"
      >
        <div className="flex items-start gap-4">
          <div className="size-11 rounded-[20px] bg-[#0A6E61] border border-[#3D3D3D] flex items-center justify-center shrink-0 mt-0.5">
            <Headset className="size-5 text-[#4DB6AC]" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <span className="font-fira font-bold text-[10.5px] text-[#4DB6AC] ">
              HELPDESK &amp; DUKUNGAN TEKNIS INTERNAL
            </span>
            <h2 className="font-jakarta font-semibold text-[21px] sm:text-[23px] text-white tracking-tight flex flex-wrap items-center gap-2">
              <span>Ada permasalahan IT?</span>
              <span className="text-[#4DB6AC] inline-flex items-center gap-1.5">
                <span>Datangi Tim SIS</span>
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  className="size-7 inline-block shrink-0 drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="tim-sis-wink-grad" cx="35%" cy="28%" r="72%">
                      <stop offset="0%" stopColor="#B8EDE2" />
                      <stop offset="55%" stopColor="#4DB6AC" />
                      <stop offset="100%" stopColor="#0F9D8A" />
                    </radialGradient>
                  </defs>
                  <circle
                    cx="16"
                    cy="16"
                    r="14"
                    fill="url(#tim-sis-wink-grad)"
                    stroke="#0A6E61"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M8.5 7.6a10.5 10.5 0 0 1 15 0"
                    stroke="#FFFFFF"
                    strokeOpacity="0.45"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8.6 11.7c.7-1.6 2.1-2.5 3.8-2.6"
                    stroke="#1C1C1C"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <circle cx="11.5" cy="15.2" r="2.1" fill="#1C1C1C" />
                  <circle cx="10.9" cy="14.5" r="0.55" fill="#FFFFFF" />
                  <path
                    d="M19.1 11.6c1.4-.6 3-.3 4 .7"
                    stroke="#1C1C1C"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M18.5 15.6c1.2-1.1 2.9-1.1 4.1 0"
                    stroke="#1C1C1C"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M11.6 20.2c1.5.7 7.3.7 8.8 0-.4 2.7-2.2 4.3-4.4 4.3s-4-1.6-4.4-4.3Z"
                    fill="#F2826B"
                    stroke="#1C1C1C"
                    strokeWidth="1.65"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="font-jakarta text-[13.5px] text-[#DDF1EC] max-w-2xl leading-relaxed">
              Mengalami kendala jaringan, akses SSO/VPN, perangkat kerja, atau aplikasi pengolahan?
              Segera koordinasikan langsung bersama Tim SIS di Ruang PTI / IPDS BPS Kabupaten
              Bangka Barat.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <div className="bg-[#262626] border border-[#3D3D3D] rounded-xl px-4 py-2.5 text-left">
            <p className="font-fira font-bold text-[10px] text-[#4DB6AC]">KONTAK INTERNAL</p>
            <p className="font-jakarta font-semibold text-[12.5px] text-white">
              Tim SIS • Ruang IPDS / PTI
            </p>
          </div>
          <a
            href={PTI_LINKS.timSisHelpdesk}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#4DB6AC] hover:bg-[#86CDB9] text-[#1C1C1C] min-h-[46px] px-5 py-2.5 rounded-xl font-jakarta font-semibold text-[13.5px] flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1C1C] focus-visible:ring-[#4DB6AC]"
          >
            <span>Hubungi / Layanan Tim SIS</span>
            <ArrowUpRight
              className="size-4 text-[#1C1C1C] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Tautan & Card Dinamis dari Database (CRUD Ketua Tim PTI) */}
      {dynamicCards.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {dynamicCards.map((card) => (
            <article
              key={card.section}
              className={`card flex flex-col gap-4 h-full min-w-0 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] transition-shadow ${
                dynamicCards.length === 1 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="label-kartu">{card.section.replace(/_/g, ' ')}</p>
                <span className="chip tabular-nums shrink-0">{card.links.length} tautan</span>
              </div>
              <div className="space-y-1">
                <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C] leading-snug">
                  {card.title}
                </h2>
                {card.description && (
                  <p className="text-[13px] text-[#6B6B6B]">{card.description}</p>
                )}
              </div>
              <div className="mt-auto pt-2 flex flex-wrap gap-2.5">
                {card.links.length > 0 ? (
                  card.links.map((link) => (
                    <ApiLinkButton key={link.id} link={link} variant="sunken" />
                  ))
                ) : (
                  <p className="text-[13px] text-[#6B6B6B]">Belum ada tautan pada kartu ini.</p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </SubpageLayout>
  );
}
