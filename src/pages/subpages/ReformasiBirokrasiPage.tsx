import React, { useState } from 'react';
import { LiquidGlassIcon } from '../../components/ui/liquid-glass-icon';
import { safeHref } from '../../lib/utils';
import {
  Archive as ArchiveBox,
  ExternalLink,
  ArrowUpRight,
  FolderOpen,
  ShieldCheck,
  Table2 as TableCells,
} from 'lucide-react';
import { ApiErrorCard, ApiLinkButton, CardGridSkeleton, DynamicTeamCardGrid, SubpageLayout } from '../../components';
import { useApiQuery } from '../../hooks';
import { getCardMeta, resolvePageCards } from '../../lib/pageCards';
import { ApiLink, ApiPageDetail, ApiZiPillar, PageNavigationProps } from '../../types';

interface ZiArchiveSlot {
  label: string;
  subtitle: string;
  kind: 'folder' | 'lk';
  matchKeywords: string[];
}

const ARSIP_2024_SLOTS: ZiArchiveSlot[] = [
  {
    label: 'Folder Tahun 2024',
    subtitle: 'Direktori arsip & bukti dukung ZI 2024',
    kind: 'folder',
    matchKeywords: ['folder tahun 2024', 'folder 2024', 'drive 2024', 'arsip 2024'],
  },
  {
    label: 'LK Monitoring 2024',
    subtitle: 'Lembar Kerja Monitoring ZI 2024',
    kind: 'lk',
    matchKeywords: ['lk monitoring 2024', 'lk 2024', 'lke 2024', 'monitoring 2024'],
  },
];

const ARSIP_2025_SLOTS: ZiArchiveSlot[] = [
  {
    label: 'Folder Tahun 2025',
    subtitle: 'Direktori arsip & bukti dukung ZI 2025',
    kind: 'folder',
    matchKeywords: ['folder tahun 2025', 'folder 2025', 'drive 2025', 'arsip 2025'],
  },
  {
    label: 'LK Monitoring 2025',
    subtitle: 'Lembar Kerja Monitoring ZI 2025',
    kind: 'lk',
    matchKeywords: ['lk monitoring 2025', 'lk 2025', 'lke 2025', 'monitoring 2025'],
  },
];

function resolveSlotMatch(pool: ApiLink[], slot: ZiArchiveSlot): ApiLink | null {
  return (
    pool.find((item) => {
      const title = item.title.toLowerCase();
      return slot.matchKeywords.some((kw) => title.includes(kw.toLowerCase()));
    }) ?? null
  );
}

function ArchiveSlotRow({ slot, matched }: { slot: ZiArchiveSlot; matched: ApiLink | null }) {
  const Icon = slot.kind === 'folder' ? FolderOpen : TableCells;
  const url = matched?.url || null;
  const subtitle = matched?.description || slot.subtitle;

  if (url) {
    return (
      <a
        href={safeHref(url)}
        target="_blank"
        rel="noopener noreferrer"
        className="group rounded-2xl bg-white px-4 py-3.5 ring-1 ring-black/6 hover:bg-[#E8F3FF]/60 hover:ring-[#0B63CE]/25 flex items-center justify-between gap-3 transition min-h-[44px]"
      >
        <div className="flex items-center gap-3 min-w-0">
          <LiquidGlassIcon tone="mint" size="sm">
            <Icon aria-hidden="true" className="size-4" />
          </LiquidGlassIcon>
          <div className="min-w-0">
            <p className="text-[14px] font-semibold text-[#1C1C1C] group-hover:text-[#0A58CA] truncate">
              {matched?.title || slot.label}
            </p>
            <p className="text-[12px] text-[#6B6B6B] line-clamp-2">{subtitle}</p>
          </div>
        </div>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 text-[#0A58CA] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </a>
    );
  }

  return (
    <div
      aria-disabled="true"
      className="rounded-2xl bg-[#F5F5F5] px-4 py-3.5 ring-1 ring-black/5 flex items-center justify-between gap-3 min-h-[44px]"
    >
      <div className="flex items-center gap-3 min-w-0">
        <LiquidGlassIcon tone="neutral" size="sm" className="opacity-75">
          <Icon aria-hidden="true" className="size-4" />
        </LiquidGlassIcon>
        <div className="min-w-0">
          <p className="text-[14px] font-semibold text-[#3D3D3D] truncate">{slot.label}</p>
          <p className="text-[12px] text-[#6B6B6B] truncate">{slot.subtitle}</p>
        </div>
      </div>
      <span className="shrink-0 rounded-full bg-[#E2E8F0] px-2.5 py-0.5 text-[12px] font-semibold text-[#334155]">
        Segera
      </span>
    </div>
  );
}

export function ReformasiBirokrasiPage(props: PageNavigationProps) {
  const currentCalendarYear = new Date().getFullYear();
  const ziYearOptions = [
    currentCalendarYear + 1,
    currentCalendarYear,
    currentCalendarYear - 1,
    currentCalendarYear - 2,
  ];
  const [selectedYear, setSelectedYear] = useState<number>(currentCalendarYear);

  const pageRes = useApiQuery<ApiPageDetail>('/api/pages/reformasi-birokrasi');
  const pillarsRes = useApiQuery<{ data: ApiZiPillar[] }>(`/api/zi/pillars?year=${selectedYear}`);

  const pageLoaded = pageRes.data !== null && !pageRes.error;
  const linksBySection = pageRes.data?.links ?? {};
  const pillars = pillarsRes.data?.data ?? [];
  const pemenuhan = pillars.filter((p) => p.type === 'pemenuhan');
  const reform = pillars.filter((p) => p.type === 'reform');

  // Pool tautan Card 1: ZI (Tahun Berjalan)
  const ziCurrentMeta = getCardMeta(pageRes.data, 'zi_tahun_berjalan', 'ZI (Tahun Berjalan)');
  const ziCurrentLinks = [
    ...(linksBySection.zi_tahun_berjalan ?? []),
    ...(linksBySection.portal ?? []),
  ];
  const ziCurrentPrimaryUrl =
    ziCurrentLinks[0]?.url || (pageLoaded ? null : 'https://pssbabar.my.canva.site/monitoringzi');

  // Pool tautan Card 2: Arsip ZI
  const arsipMeta = getCardMeta(pageRes.data, 'arsip_zi', 'Arsip ZI');
  const arsipPool = [
    ...(linksBySection.arsip_zi ?? []),
    ...(linksBySection.arsip_2025 ?? []),
    ...(linksBySection.arsip_2024 ?? []),
    ...(linksBySection.arsip_2026 ?? []),
  ];
  const matchedArsipIds = new Set<number>();
  const arsip2024Matches = ARSIP_2024_SLOTS.map((slot) => {
    const m = resolveSlotMatch(arsipPool, slot);
    if (m) matchedArsipIds.add(m.id);
    return { slot, matched: m };
  });
  const arsip2025Matches = ARSIP_2025_SLOTS.map((slot) => {
    const m = resolveSlotMatch(arsipPool, slot);
    if (m) matchedArsipIds.add(m.id);
    return { slot, matched: m };
  });
  const unmatchedArsipLinks = arsipPool.filter((l) => !matchedArsipIds.has(l.id));

  // Card tambahan/kustom yang dibuat Ketua Tim RB & ZI (termasuk presizi, ziapp, link_penting, dll.)
  const customCards = resolvePageCards(pageRes.data, {
    excludeSections: [
      'zi_tahun_berjalan',
      'portal',
      'arsip_zi',
      'arsip_2025',
      'arsip_2024',
      'arsip_2026',
    ],
  });

  return (
    <SubpageLayout
      pageId="11"
      badgeText="Reformasi Birokrasi & Monitoring Zona Integritas"
      title={pageRes.data?.page.title || 'Reformasi Birokrasi & Monitoring ZI'}
      subtitle={
        pageRes.data?.page.subtitle ||
        'Portal Monitoring Zona Integritas Tahun Berjalan dan Arsip ZI (2024 & 2025).'
      }
      {...props}
    >
      {(pageRes.loading || pillarsRes.loading) && (
        <CardGridSkeleton count={4} cols={2} pills={3} />
      )}
      {pageRes.error && <ApiErrorCard message={pageRes.error} onRetry={pageRes.refetch} />}
      {pillarsRes.error && <ApiErrorCard message={pillarsRes.error} onRetry={pillarsRes.refetch} />}

      {/* Card 1 (ZI Tahun Berjalan) & Card 2 (Arsip ZI) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* 1. ZI (Tahun Berjalan) */}
        <article className="card lg:col-span-5 flex flex-col justify-between gap-5 min-w-0">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="label-kartu flex items-center gap-1.5">
                <ShieldCheck aria-hidden="true" className="size-4 text-[#0A58CA]" />
                <span>01 · Portal Aktif</span>
              </p>
              <span className="chip shrink-0">Tahun Berjalan</span>
            </div>
            <h2 className="text-[22px] font-semibold tracking-tight text-[#1C1C1C]">
              {ziCurrentLinks[0]?.title || ziCurrentMeta.title}
            </h2>
            <p className="text-[14px] text-[#3D3D3D] leading-relaxed">
              {ziCurrentLinks[0]?.description ||
                ziCurrentMeta.description ||
                'Akses tautan utama Monitoring Zona Integritas tahun berjalan BPS Kabupaten Bangka Barat.'}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-2.5">
            {ziCurrentPrimaryUrl ? (
              <a
                href={safeHref(ziCurrentPrimaryUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand w-full sm:w-auto"
              >
                <span>Buka Portal ZI</span>
                <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            ) : (
              <p className="text-[13px] text-[#6B6B6B]">Belum ada tautan Portal ZI aktif.</p>
            )}
            {ziCurrentLinks.slice(1).map((link) => (
              <ApiLinkButton key={link.id} link={link} variant="sunken" />
            ))}
          </div>
        </article>

        {/* 2. Arsip ZI */}
        <article className="card lg:col-span-7 flex flex-col gap-5 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="label-kartu flex items-center gap-1.5">
                <ArchiveBox aria-hidden="true" className="size-4 text-[#0A58CA]" />
                <span>02 · Repositori Arsip</span>
              </p>
              <h2 className="text-[22px] font-semibold tracking-tight text-[#1C1C1C]">
                {arsipMeta.title}
              </h2>
            </div>
            <span className="chip shrink-0">TA 2024 &amp; 2025</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Tahun 2024 */}
            <div className="rounded-[20px] bg-[#F5F5F5] p-4 ring-1 ring-black/5 flex flex-col gap-2.5">
              <p className="text-[12px] font-semibold text-[#0A58CA] px-1">
                Arsip Tahun 2024
              </p>
              {arsip2024Matches.map(({ slot, matched }) => (
                <ArchiveSlotRow
                  key={slot.label}
                  slot={slot}
                  matched={matched}
                />
              ))}
            </div>

            {/* Tahun 2025 */}
            <div className="rounded-[20px] bg-[#F5F5F5] p-4 ring-1 ring-black/5 flex flex-col gap-2.5">
              <p className="text-[12px] font-semibold text-[#0A58CA] px-1">
                Arsip Tahun 2025
              </p>
              {arsip2025Matches.map(({ slot, matched }) => (
                <ArchiveSlotRow
                  key={slot.label}
                  slot={slot}
                  matched={matched}
                />
              ))}
            </div>
          </div>
          {unmatchedArsipLinks.length > 0 && (
            <div className="flex flex-wrap gap-2.5 pt-2 border-t border-[#E6E6E6]">
              {unmatchedArsipLinks.map((link) => (
                <ApiLinkButton key={link.id} link={link} variant="sunken" />
              ))}
            </div>
          )}
        </article>
      </div>

      {/* Bukti Dukung 6 Pilar Zona Integritas */}
      <article className="card flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E6E6] pb-4">
          <div>
            <p className="label-kartu flex items-center gap-1.5">
              <ShieldCheck aria-hidden="true" className="size-4 text-[#0A58CA]" />
              <span>Bukti Dukung 6 Pilar Zona Integritas (TA {selectedYear})</span>
            </p>
            <h2 className="text-[20px] font-semibold text-[#1C1C1C] mt-1">
              Komponen Pemenuhan &amp; Reform
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {ziYearOptions.map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={
                  selectedYear === yr
                    ? 'btn-brand min-h-11 sm:min-h-9 px-4 tabular-nums'
                    : 'btn-white min-h-11 sm:min-h-9 px-4 tabular-nums'
                }
              >
                TA {yr}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[
            { label: 'Pemenuhan', items: pemenuhan, bg: 'bg-[#F5F5F5]' },
            { label: 'Reform', items: reform, bg: 'bg-[#E8F3FF]/50' },
          ].map((group) => (
            <div key={group.label} className="flex flex-col gap-3">
              <p className="label-kartu text-[#1C1C1C]">
                Komponen {group.label} ({group.items.length} pilar)
              </p>
              {group.items.map((pilar) => (
                <div
                  key={pilar.id}
                  className={`${group.bg} rounded-[20px] p-4 sm:p-5 ring-1 ring-black/5 flex flex-col gap-3`}
                >
                  <h3 className="font-semibold text-[15px] text-[#1C1C1C]">{pilar.name}</h3>
                  {pilar.evidences.length === 0 ? (
                    <p className="text-[13px] text-[#3D3D3D]">
                      Belum ada bukti dukung TA {selectedYear}.
                    </p>
                  ) : (
                    <div className="flex flex-col gap-2">
                      {pilar.evidences.map((ev) => {
                        const evHref = safeHref(ev.url || '');
                        const hasEvLink = evHref !== '#';
                        const body = (
                          <>
                            <span className="truncate">{ev.title}</span>
                            <span className="flex items-center gap-2 shrink-0">
                              <span className="chip text-[12px] py-0.5">{ev.status}</span>
                              {hasEvLink && (
                                <ArrowUpRight aria-hidden="true" className="size-3.5 text-[#0A58CA]" />
                              )}
                            </span>
                          </>
                        );
                        return hasEvLink ? (
                          <a
                            key={ev.id}
                            href={evHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-xl bg-white hover:bg-[#F5F5F5] ring-1 ring-black/5 px-3.5 py-2.5 flex items-center justify-between gap-2 text-[13px] font-medium text-[#1C1C1C] transition-colors"
                          >
                            {body}
                          </a>
                        ) : (
                          <div
                            key={ev.id}
                            className="rounded-xl bg-white ring-1 ring-black/5 px-3.5 py-2.5 flex items-center justify-between gap-2 text-[13px] font-medium text-[#1C1C1C]"
                          >
                            {body}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </article>

      {customCards.length > 0 && (
        <DynamicTeamCardGrid
          cards={customCards.map((c) => ({
            ...c,
            displayConfig: { item_style: 'list', ...c.displayConfig },
          }))}
        />
      )}
    </SubpageLayout>
  );
}
