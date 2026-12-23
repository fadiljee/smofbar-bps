import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  MessagesSquare as Headset,
  Database,
  ClipboardCheck,
  Monitor as Laptop,
  FileBarChart2 as FileSpreadsheet,
  Globe,
  Map,
  MapPin,
  Server,
  ShieldCheck,
  Table2,
  Columns3 as FolderKanban,
} from 'lucide-react';
import { ApiLinkButton, DynamicTeamCardGrid, SubpageLayout } from '../../components';
import { PtiSpreadsheetViewer } from '../../components/pti/PtiSpreadsheetViewer';
import { LiquidGlassIcon } from '../../components/ui/liquid-glass-icon';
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
import { isValidActionHref, safeHref } from '../../lib/utils';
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

  const perangkatItHref =
    perangkatItLink?.url && perangkatItLink.url !== 'https://docs.google.com/spreadsheets/'
      ? safeHref(perangkatItLink.url)
      : '#';

  const pengolahanPetaHref = safeHref(
    pengolahanPetaLink?.url || 'https://bangkabaratkab.bps.go.id/'
  );

  return (
    <SubpageLayout
      pageId="08"
      badgeText="PTI · Layanan IT, Diseminasi, Survei & Peta"
      title={pageRes.data?.page.title || 'PTI (Pengolahan Teknologi Informasi)'}
      subtitle={
        pageRes.data?.page.subtitle ||
        'Tim PTI: Ridho Juniar, S.ST | Muhammad Raqi Tama, S.Tr.Stat | Layanan IT & Digitalisasi, Diseminasi & Pelayanan, Pengolahan Survei & Sensus, serta Pengolahan Peta.'
      }
      {...props}
    >
      <div className="bg-white border border-[#DCE5F0] rounded-[28px] shadow-sm ring-1 ring-black/5 w-full overflow-hidden">
        <div className="px-5 sm:px-7 py-4 border-b border-[#DCE5F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <span className="font-fira font-semibold text-[#0A58CA] text-[12px]">
              Pilar 01 / Layanan IT &amp; Digitalisasi
            </span>
            <h2 className="font-jakarta font-semibold text-[20px] sm:text-[22px] text-[#0F172A] tracking-tight">
              Layanan IT &amp; Digitalisasi
            </h2>
          </div>
          <span className="font-fira font-semibold text-[12px] text-[#334155] tabular-nums">
            2 modul utama
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#DCE5F0]">
          <div className="p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-fira font-semibold text-[12px] text-[#0A58CA]">
                  Inventaris &amp; aset IT
                </span>
                <Laptop className="size-4.5 text-[#0A58CA]" aria-hidden="true" />
              </div>
              <h3 className="font-jakarta font-semibold text-[18px] text-[#0F172A]">
                Database Perangkat IT
              </h3>
              <p className="font-jakarta text-[13px] text-[#334155] leading-relaxed">
                Pendataan inventaris perangkat IT kantor serta tautan langsung menuju sistem
                manajemen aset Web MANIA.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-[#E2E8F0]">
              {isValidActionHref(perangkatItHref) ? (
                <a
                  href={perangkatItHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group btn-brand min-h-[44px] px-4 py-2.5 font-jakarta font-bold text-[12.5px] justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B63CE]"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <FileSpreadsheet className="size-4 text-[#BAE6FD] shrink-0" aria-hidden="true" />
                    <span className="truncate">{perangkatItLink?.title || 'Lihat Spreadsheet IT'}</span>
                  </span>
                  <ArrowUpRight className="size-3.5 text-[#BAE6FD] shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleOpenSpreadsheet('perangkat-it')}
                  className={`group min-h-[44px] px-4 py-2.5 font-jakarta font-bold text-[12.5px] justify-between gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B63CE] ${
                    activeSheetId === 'perangkat-it'
                      ? 'btn-dark ring-2 ring-[#0B63CE]/40'
                      : 'btn-brand'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <FileSpreadsheet className="size-4 text-[#BAE6FD] shrink-0" aria-hidden="true" />
                    <span className="truncate">Lihat Spreadsheet IT</span>
                  </span>
                  <Table2 className="size-3.5 text-[#BAE6FD] shrink-0" aria-hidden="true" />
                </button>
              )}
              <a
                href={safeHref(PTI_LINKS.webMania)}
                target="_blank"
                rel="noopener noreferrer"
                className="group btn-mint min-h-[44px] px-4 py-2.5 font-jakarta font-semibold text-[12.5px] justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B63CE]"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <Globe className="size-4 text-[#0A58CA] shrink-0" aria-hidden="true" />
                  <span className="truncate">Buka Web MANIA</span>
                </span>
                <ArrowUpRight
                  className="size-3.5 text-[#0A58CA] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="p-5 sm:p-6 bg-[#F4F7FB] flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-fira font-semibold text-[12px] text-[#0A58CA]">
                  Kumpulan link akses
                </span>
                <ShieldCheck className="size-4.5 text-[#0A58CA]" aria-hidden="true" />
              </div>
              <h3 className="font-jakarta font-semibold text-[18px] text-[#0F172A]">
                Informasi SSO &amp; VPN
              </h3>
              <p className="font-jakarta text-[13px] text-[#334155] leading-relaxed">
                Kumpulan tautan akses Single Sign-On (SSO), layanan VPN internal BPS, dan panduan
                koneksi jaringan.
              </p>
            </div>

            <div className="bg-white border border-[#DCE5F0] rounded-[20px] overflow-hidden grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#DCE5F0]">
              {[
                { label: 'Portal SSO BPS', badge: 'Web', href: PTI_LINKS.ssoBps },
                { label: 'Akses VPN BPS', badge: 'Web', href: PTI_LINKS.vpnBps },
                { label: 'Kumpulan Link IT', badge: 'Link', href: PTI_LINKS.kumpulanLinkIt },
              ].map((item) => (
                <a
                  key={item.label}
                  href={safeHref(item.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-h-[58px] px-3.5 py-3 hover:bg-[#0B63CE] flex flex-col justify-between gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B63CE]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-fira font-semibold text-[12px] text-[#0A58CA] group-hover:text-[#BAE6FD] transition-colors">
                      {item.badge}
                    </span>
                    <ArrowUpRight
                      className="size-3.5 text-[#526075] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#BAE6FD] transition-opacity duration-150"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-jakarta font-bold text-[12.5px] text-[#0F172A] group-hover:text-white leading-snug transition-colors">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#DCE5F0] rounded-[28px] shadow-sm ring-1 ring-black/5 w-full overflow-hidden">
        <div className="px-5 sm:px-7 py-4 border-b border-[#DCE5F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <p className="font-fira font-semibold text-[#0A58CA] text-[12px]">
              Pilar 02 / Diseminasi, PST, Publikasi &amp; PEKPPP
            </p>
            <h2 className="font-jakarta font-semibold text-[#0F172A] text-[20px]">
              Diseminasi &amp; Pelayanan
            </h2>
          </div>
          <span className="font-fira font-semibold text-[12px] text-[#334155] tabular-nums">
            12 tautan terstruktur
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DCE5F0] border-b border-[#DCE5F0]">
          {DISEMINASI_UTAMA.map((item, idx) => {
            const borderClasses = idx < 2 ? 'sm:border-b lg:border-b-0 sm:border-[#DCE5F0]' : '';
            if (item.spreadsheetId) {
              const isSelected = activeSheetId === item.spreadsheetId;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => handleOpenSpreadsheet(item.spreadsheetId!)}
                  className={`group text-left p-5 flex flex-col justify-between gap-3 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B63CE] ${borderClasses} ${
                    isSelected
                      ? 'bg-[#0B63CE] text-white'
                      : 'bg-white hover:bg-[#F4F7FB]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span
                      className={`font-fira font-semibold text-[12px] transition-colors ${
                        isSelected ? 'text-[#BAE6FD]' : 'text-[#0A58CA]'
                      }`}
                    >
                      {item.badge}
                    </span>
                    <Table2
                      className={`size-4 transition-colors ${
                        isSelected ? 'text-[#BAE6FD]' : 'text-[#334155] group-hover:text-[#0A58CA]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="space-y-1">
                    <h3
                      className={`font-jakarta font-semibold text-[15px] transition-colors ${
                        isSelected ? 'text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`font-jakarta text-[12px] leading-relaxed line-clamp-2 transition-colors ${
                        isSelected ? 'text-[#E8F3FF]' : 'text-[#334155]'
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
                href={safeHref(item.href)}
                target="_blank"
                rel="noopener noreferrer"
                className={`group p-5 bg-white hover:bg-[#F4F7FB] flex flex-col justify-between gap-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B63CE] ${borderClasses}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-fira font-semibold text-[12px] text-[#0A58CA]">
                    {item.badge}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-[#526075] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#0A58CA] transition-opacity duration-150"
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-jakarta font-semibold text-[15px] text-[#0F172A] group-hover:text-[#0A58CA] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-jakarta text-[12px] text-[#334155] leading-relaxed line-clamp-2">
                    {item.desc}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#DCE5F0]">
          <div className="flex flex-col">
            <div className="px-5 py-4 bg-[#F4F7FB] border-b border-[#DCE5F0] flex items-center justify-between">
              <div>
                <span className="font-fira font-semibold text-[12px] text-[#0A58CA]">
                  Sub-modul 01 / Publikasi Daerah
                </span>
                <h3 className="font-jakarta font-semibold text-[16px] text-[#0F172A] mt-0.5">
                  Kelola DDA &amp; KCDA
                </h3>
              </div>
              <BookOpen className="size-4.5 text-[#0A58CA] shrink-0" aria-hidden="true" />
            </div>

            <div className="flex-1 flex flex-col divide-y divide-[#E2E8F0]">
              {KELOLA_DDA_KCDA.map((item) => (
                <a
                  key={item.title}
                  href={safeHref(item.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex-1 px-5 py-3.5 hover:bg-[#F4F7FB] flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B63CE]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-fira font-semibold text-[12px] text-[#0A58CA]">
                        {item.badge}
                      </span>
                      <span className="font-jakarta font-bold text-[13.5px] text-[#0F172A] group-hover:text-[#0A58CA] truncate transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <p className="font-jakarta text-[12px] text-[#334155] truncate mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="size-4 text-[#526075] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#0A58CA] shrink-0 transition-opacity duration-150"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <div className="px-5 py-4 bg-[#F4F7FB] border-b border-[#DCE5F0] flex items-center justify-between">
              <div>
                <span className="font-fira font-semibold text-[12px] text-[#0A58CA]">
                  Sub-modul 02 / Portal Resmi
                </span>
                <h3 className="font-jakarta font-semibold text-[16px] text-[#0F172A] mt-0.5">
                  Pengelolaan Web &amp; Publikasi
                </h3>
              </div>
              <Server className="size-4.5 text-[#0A58CA] shrink-0" aria-hidden="true" />
            </div>

            <div className="flex-1 flex flex-col divide-y divide-[#E2E8F0]">
              {PENGELOLAAN_WEB.map((item) => (
                <a
                  key={item.title}
                  href={safeHref(item.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex-1 px-5 py-3.5 hover:bg-[#F4F7FB] flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B63CE]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-fira font-semibold text-[12px] text-[#0A58CA]">
                        {item.badge}
                      </span>
                      <span className="font-jakarta font-bold text-[13.5px] text-[#0F172A] group-hover:text-[#0A58CA] truncate transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <p className="font-jakarta text-[12px] text-[#334155] truncate mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="size-4 text-[#526075] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#0A58CA] shrink-0 transition-opacity duration-150"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col bg-[#E8F3FF]/65">
            <div className="px-5 py-4 border-b border-[#2294F2]/45 flex items-center justify-between">
              <div>
                <span className="font-fira font-semibold text-[12px] text-[#0F172A]">
                  Sub-modul 03 / Evaluasi Pelayanan
                </span>
                <h3 className="font-jakarta font-semibold text-[16px] text-[#0F172A] mt-0.5">
                  PEKPPP
                </h3>
              </div>
              <ClipboardCheck className="size-4.5 text-[#0F172A] shrink-0" aria-hidden="true" />
            </div>

            <div className="flex-1 flex flex-col divide-y divide-[#2294F2]/35">
              {PEKPPP_ITEMS.map((item) => {
                if (item.spreadsheetId) {
                  const isSelected = activeSheetId === item.spreadsheetId;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => handleOpenSpreadsheet(item.spreadsheetId!)}
                      className={`group flex-1 text-left px-5 py-4 flex flex-col justify-between gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F172A] ${
                        isSelected ? 'bg-[#0F1E36] text-white' : 'hover:bg-[#E8F3FF]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <span
                          className={`font-fira font-semibold text-[12px] transition-colors ${
                            isSelected ? 'text-[#7DD3FC]' : 'text-[#0F172A]'
                          }`}
                        >
                          {item.badge}
                        </span>
                        <Table2
                          className={`size-4 shrink-0 transition-colors ${
                            isSelected ? 'text-[#7DD3FC]' : 'text-[#334155]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <p
                          className={`font-jakarta font-semibold text-[14px] transition-colors ${
                            isSelected ? 'text-white' : 'text-[#0F172A]'
                          }`}
                        >
                          {item.title}
                        </p>
                        <p
                          className={`font-jakarta text-[12px] mt-1 leading-relaxed transition-colors ${
                            isSelected ? 'text-[#E8F3FF]' : 'text-[#334155]'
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
                    href={safeHref(item.href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex-1 px-5 py-4 hover:bg-[#E8F3FF] flex flex-col justify-between gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F172A]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-fira font-semibold text-[12px] text-[#0F172A]">
                        {item.badge}
                      </span>
                      <ArrowUpRight
                        className="size-4 text-[#334155] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#0F172A] shrink-0 transition-opacity duration-150"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="font-jakarta font-semibold text-[14px] text-[#0F172A]">
                        {item.title}
                      </p>
                      <p className="font-jakarta text-[12px] text-[#334155] mt-1 leading-relaxed">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full items-stretch">
        <div className="bg-white border border-[#DCE5F0] rounded-[28px] shadow-sm ring-1 ring-black/5 overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-[#DCE5F0] flex items-center justify-between gap-3">
            <div>
              <span className="font-fira font-semibold text-[#0A58CA] text-[12px]">
                Pilar 03 / Pengolahan data
              </span>
              <h2 className="font-jakarta font-semibold text-[#0F172A] text-[20px] mt-0.5">
                Pengolahan Survei &amp; Sensus
              </h2>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="font-fira font-semibold text-[12px] text-[#334155] tabular-nums">
                4 tautan
              </span>
              <Database className="size-4.5 text-[#0A58CA]" aria-hidden="true" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0] flex-1">
            {PENGOLAHAN_SURVEI.map((item, idx) => (
              <a
                key={item.title}
                href={safeHref(item.href)}
                target="_blank"
                rel="noopener noreferrer"
                className={`group p-5 hover:bg-[#F4F7FB] flex flex-col justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B63CE] ${
                  idx < 2 ? 'sm:border-b sm:border-[#E2E8F0]' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-fira font-semibold text-[12px] text-[#0A58CA]">
                    {item.badge}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-[#526075] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#0A58CA] transition-opacity duration-150"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="font-jakarta font-bold text-[14.5px] text-[#0F172A] group-hover:text-[#0A58CA] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-jakarta text-[12px] text-[#334155] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="bg-[#E8F3FF]/80 border border-[#2294F2]/45 rounded-[28px] shadow-sm ring-1 ring-black/5 overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-[#2294F2]/45 flex items-center justify-between gap-3">
            <div>
              <span className="font-fira font-semibold text-[#0F172A] text-[12px]">
                Pilar 04 / Wilkerstat &amp; geospasial
              </span>
              <h2 className="font-jakarta font-semibold text-[#0F172A] text-[20px] mt-0.5">
                Pengolahan Peta
              </h2>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="font-fira font-semibold text-[12px] text-[#334155] tabular-nums">
                5 tautan
              </span>
              <Map className="size-4.5 text-[#0F172A]" aria-hidden="true" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#2294F2]/35 flex-1">
            {PENGOLAHAN_PETA_GRID.map((item, idx) => {
              const borderClass = idx < 2 ? 'sm:border-b sm:border-[#2294F2]/35' : '';
              if (item.spreadsheetId) {
                const isSelected = activeSheetId === item.spreadsheetId;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => handleOpenSpreadsheet(item.spreadsheetId!)}
                    className={`group text-left p-5 flex flex-col justify-between gap-2.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F172A] ${borderClass} ${
                      isSelected ? 'bg-[#0F1E36] text-white' : 'hover:bg-[#E8F3FF]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span
                        className={`font-fira font-semibold text-[12px] transition-colors ${
                          isSelected ? 'text-[#7DD3FC]' : 'text-[#0F172A]'
                        }`}
                      >
                        {item.badge}
                      </span>
                      <Table2
                        className={`size-4 transition-colors ${
                          isSelected ? 'text-[#7DD3FC]' : 'text-[#334155]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3
                        className={`font-jakarta font-bold text-[14.5px] transition-colors ${
                          isSelected ? 'text-white' : 'text-[#0F172A]'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`font-jakarta text-[12px] mt-1 leading-relaxed transition-colors ${
                          isSelected ? 'text-[#E8F3FF]' : 'text-[#334155]'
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
                  href={safeHref(item.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group p-5 hover:bg-[#E8F3FF] flex flex-col justify-between gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F172A] ${borderClass}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-fira font-semibold text-[12px] text-[#0F172A]">
                      {item.badge}
                    </span>
                    {item.title === 'Cek Lokasi' ? (
                      <MapPin className="size-4 text-[#0A58CA]" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight
                        className="size-4 text-[#334155] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#0F172A] transition-opacity duration-150"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div>
                    <h3 className="font-jakarta font-bold text-[14.5px] text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="font-jakarta text-[12px] text-[#334155] mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>

          {(pengolahanPetaLink || !pageLoaded) && isValidActionHref(pengolahanPetaHref) && (
            <a
              href={pengolahanPetaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#0F1E36] hover:bg-[#0B63CE] border-t border-white/15 px-5 py-3.5 flex items-center justify-between gap-3 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7DD3FC]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <LiquidGlassIcon tone="brand" size="sm">
                  <FolderKanban className="size-4" aria-hidden="true" />
                </LiquidGlassIcon>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-jakarta font-semibold text-[14px] text-white">
                      {pengolahanPetaLink?.title || 'Pengolahan Peta'}
                    </span>
                    <span className="font-fira font-bold text-[12px] bg-[#7DD3FC] text-[#0F172A] px-2 py-0.5 rounded-[5px]">
                      {pengolahanPetaLink?.badge || 'Site'}
                    </span>
                  </div>
                  <p className="font-jakarta text-[12px] text-[#E2E8F0] truncate">
                    {pengolahanPetaLink?.description ||
                      'Portal Google Site panduan, alat bantu dan dokumentasi pengolahan peta wilkerstat'}
                  </p>
                </div>
              </div>
              <ArrowRight
                className="size-4 text-[#7DD3FC] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          )}
          {pengolahanPetaExtras.length > 0 && (
            <div className="bg-[#F4F7FB] border-t border-[#DCE5F0] px-5 py-3 flex flex-wrap gap-2">
              {pengolahanPetaExtras.map((link) => (
                <ApiLinkButton key={link.id} link={link} variant="sunken" />
              ))}
            </div>
          )}
        </div>
      </div>

      <div ref={viewerRef} className="scroll-mt-[88px] w-full">
        <PtiSpreadsheetViewer
          activeSheetId={activeSheetId}
          onSelectSheet={setActiveSheetId}
        />
      </div>

      <div className="bg-[#0F1E36] border border-white/10 rounded-[28px] shadow-sm ring-1 ring-black/5 w-full p-6 sm:px-[28px] sm:py-[24px] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="size-11 rounded-[20px] bg-[#0B63CE] border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
            <Headset className="size-5 text-[#BAE6FD]" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <span className="font-fira font-semibold text-[12px] text-[#7DD3FC]">
              Helpdesk &amp; dukungan teknis internal
            </span>
            <h2 className="font-jakarta font-semibold text-[21px] sm:text-[23px] text-white tracking-tight">
              Ada permasalahan IT? <span className="text-[#7DD3FC]">Datangi Tim SIS</span>
            </h2>
            <p className="font-jakarta text-[13.5px] text-[#E2E8F0] max-w-2xl leading-relaxed">
              Mengalami kendala jaringan, akses SSO/VPN, perangkat kerja, atau aplikasi pengolahan?
              Segera koordinasikan langsung bersama Tim SIS di Ruang PTI / IPDS BPS Kabupaten
              Bangka Barat.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <div className="bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-left">
            <p className="font-fira font-semibold text-[12px] text-[#BAE6FD]">Kontak internal</p>
            <p className="font-jakarta font-semibold text-[12.5px] text-white">
              Tim SIS • Ruang IPDS / PTI
            </p>
          </div>
          <a
            href={safeHref(PTI_LINKS.timSisHelpdesk)}
            target="_blank"
            rel="noopener noreferrer"
            className="group btn-brand min-h-[46px] px-5 py-2.5 font-jakarta font-semibold text-[13.5px] gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1E36] focus-visible:ring-[#7DD3FC]"
          >
            <span>Hubungi / Layanan Tim SIS</span>
            <ArrowUpRight
              className="size-4 text-[#BAE6FD] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {dynamicCards.length > 0 && <DynamicTeamCardGrid cards={dynamicCards} />}
    </SubpageLayout>
  );
}
