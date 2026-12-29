import React from 'react';
import { safeHref } from '../../lib/utils';
import {
  ExternalLink,
  ArrowUpRight,
  BookOpen,
  Calendar,
  BarChart2 as ChartBar,
  Database,
  ClipboardList,
  FolderOpen,
  Globe,
  Link2 as LinkIcon,
  Table2 as TableCells,
  Video,
} from 'lucide-react';
import { ApiErrorCard, ApiLinkButton, CardGridSkeleton, DynamicTeamCardGrid, SubpageLayout } from '../../components';
import { SektoralMonitoringSection } from '../../components/sektoral/SektoralMonitoringSection';
import { useApiQuery } from '../../hooks';
import { formatDateId } from '../../lib/format';
import { getCardMeta, resolvePageCards } from '../../lib/pageCards';
import { ApiLink, ApiPageDetail, ApiSektoralResponse, PageNavigationProps } from '../../types';

interface PssSlotItem {
  label: string;
  subtitle?: string;
  matchKeywords: string[];
  fallbackUrl?: string;
}

function resolveSlotLink(pool: ApiLink[], slot: PssSlotItem): ApiLink | null {
  return (
    pool.find((item) => {
      const title = item.title.toLowerCase();
      return slot.matchKeywords.some((kw) => title.includes(kw.toLowerCase()));
    }) ?? null
  );
}

function SlotLinkRow({
  label,
  subtitle,
  url,
}: {
  label: string;
  subtitle?: string;
  url: string | null;
}) {
  if (url) {
    return (
      <a
        href={safeHref(url)}
        target="_blank"
        rel="noopener noreferrer"
        className="group rounded-2xl bg-white px-4 py-3 ring-1 ring-black/6 hover:bg-[#E8F3FF]/60 hover:ring-[#0B63CE]/25 flex items-center justify-between gap-3 transition min-h-[44px]"
      >
        <div className="min-w-0">
          <p className="text-[14px] font-semibold text-[#1C1C1C] group-hover:text-[#0A58CA] truncate">
            {label}
          </p>
          {subtitle && <p className="text-[12px] text-[#6B6B6B] truncate">{subtitle}</p>}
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
      className="rounded-2xl bg-[#F5F5F5] px-4 py-3 ring-1 ring-black/5 flex items-center justify-between gap-3 min-h-[44px]"
    >
      <div className="min-w-0">
        <p className="text-[14px] font-semibold text-[#3D3D3D] truncate">{label}</p>
        {subtitle && <p className="text-[12px] text-[#6B6B6B] truncate">{subtitle}</p>}
      </div>
      <span className="shrink-0 rounded-full bg-[#E2E8F0] px-2.5 py-0.5 text-[12px] font-semibold text-[#334155]">
        Segera
      </span>
    </div>
  );
}

const ROMANTIK_SLOTS: PssSlotItem[] = [
  {
    label: 'Eksternal',
    subtitle: 'Portal Romantik eksternal BPS',
    matchKeywords: ['eksternal', 'portal romantik'],
    fallbackUrl: 'https://romantik.web.bps.go.id',
  },
  {
    label: 'Admin',
    subtitle: 'Panel admin Romantik',
    matchKeywords: ['admin'],
  },
];

const METADATA_SLOTS: PssSlotItem[] = [
  {
    label: 'Web INDAH',
    subtitle: 'Indonesia Data Hub (Metadata)',
    matchKeywords: ['indah', 'metadata'],
  },
];

const SPESIAL_SLOTS: PssSlotItem[] = [
  {
    label: 'Web Spesial',
    subtitle: 'Portal Spesial statistik sektoral',
    matchKeywords: ['spesial'],
  },
];

const EPSS_SLOTS: (PssSlotItem & { tag: string })[] = [
  {
    label: 'Materi',
    subtitle: 'Bahan dan pedoman EPSS',
    tag: 'Dokumen',
    matchKeywords: ['materi'],
  },
  {
    label: 'LK Pengerjaan',
    subtitle: 'Lembar kerja pengerjaan EPSS',
    tag: 'LK',
    matchKeywords: ['lk', 'lembar kerja', 'pengerjaan'],
  },
  {
    label: 'SIMBATIK',
    subtitle: 'Aplikasi pemantauan EPSS',
    tag: 'Aplikasi',
    matchKeywords: ['simbatik'],
  },
  {
    label: 'Folder Kerja',
    subtitle: 'Direktori bukti dukung & arsip',
    tag: 'Drive',
    matchKeywords: ['folder'],
  },
  {
    label: 'Web EPSS Eksternal',
    subtitle: 'Portal eksternal EPSS BPS',
    tag: 'Portal',
    matchKeywords: ['eksternal', 'web epss'],
  },
];

export function PembinaanSektoralPage(props: PageNavigationProps) {
  const pageRes = useApiQuery<ApiPageDetail>('/api/pages/pembinaan-sektoral');
  const sektoralRes = useApiQuery<ApiSektoralResponse>('/api/sektoral');

  const pageLoaded = pageRes.data !== null && !pageRes.error;
  const agendas = sektoralRes.data?.agendas ?? [];
  const modules = sektoralRes.data?.modules ?? [];
  const archives = sektoralRes.data?.bimtek_archives ?? [];
  const linksBySection = pageRes.data?.links ?? {};

  // Pool tautan per card (dukung section baru maupun section lama dari seeder)
  const webPssMeta = getCardMeta(pageRes.data, 'web_pss', 'Web PSS');
  const webPssLinks = [...(linksBySection.web_pss ?? []), ...(linksBySection.portal ?? [])];
  const webPssPrimary = webPssLinks[0] ?? null;
  const webPssUrl = webPssPrimary?.url || (pageLoaded ? null : 'https://pssbabar.my.canva.site/');

  const spkMeta = getCardMeta(pageRes.data, 'kumpulan_spk', 'Kumpulan SPK');
  const spkLinks = linksBySection.kumpulan_spk ?? [];
  const spkOpdLink =
    resolveSlotLink(spkLinks, {
      label: 'OPD',
      matchKeywords: ['opd', 'spk'],
    }) ?? spkLinks[0] ?? null;
  const spkExtraLinks = spkLinks.filter((l) => l.id !== spkOpdLink?.id);

  const kumpulanLinkMeta = getCardMeta(pageRes.data, 'kumpulan_link', 'Kumpulan Link');
  const kumpulanLinks =
    (linksBySection.kumpulan_link?.length ?? 0) > 0
      ? linksBySection.kumpulan_link
      : linksBySection.berkas_2026 ?? [];

  const rmsPool = [
    ...(linksBySection.romantik_metadata_spesial ?? []),
    ...(linksBySection.romantik ?? []),
  ];
  const matchedRmsIds = new Set<number>();
  const matchRms = (slot: PssSlotItem) => {
    const found = resolveSlotLink(rmsPool, slot);
    if (found) matchedRmsIds.add(found.id);
    return found;
  };
  const romantikMatched = ROMANTIK_SLOTS.map((slot) => ({ slot, link: matchRms(slot) }));
  const metadataMatched = METADATA_SLOTS.map((slot) => ({ slot, link: matchRms(slot) }));
  const spesialMatched = SPESIAL_SLOTS.map((slot) => ({ slot, link: matchRms(slot) }));
  const unmatchedRmsLinks = rmsPool.filter((l) => !matchedRmsIds.has(l.id));

  const kegiatanMeta = getCardMeta(pageRes.data, 'kegiatan_pembinaan', 'Kegiatan Pembinaan');
  const kegiatanLinks = linksBySection.kegiatan_pembinaan ?? [];
  const kegiatanPrimary =
    resolveSlotLink(kegiatanLinks, {
      label: 'Spreadsheet Rancangan Pembinaan',
      matchKeywords: ['rancangan', 'spreadsheet', 'pembinaan'],
    }) ?? kegiatanLinks[0] ?? null;
  const kegiatanExtraLinks = kegiatanLinks.filter((l) => l.id !== kegiatanPrimary?.id);

  const aliranMeta = getCardMeta(pageRes.data, 'aliran_data', 'Aliran Data');
  const aliranDataLinks = linksBySection.aliran_data ?? [];
  const aliranPrimary =
    resolveSlotLink(aliranDataLinks, {
      label: 'LK Aliran Data',
      matchKeywords: ['aliran', 'lk'],
    }) ?? aliranDataLinks[0] ?? null;
  const aliranExtraLinks = aliranDataLinks.filter((l) => l.id !== aliranPrimary?.id);

  const epssMeta = getCardMeta(pageRes.data, 'epss', 'EPSS (Evaluasi Pembinaan Statistik Sektoral)');
  const epssLinks = linksBySection.epss ?? [];
  const matchedEpssIds = new Set<number>();
  const epssMatched = EPSS_SLOTS.map((slot) => {
    const found = resolveSlotLink(epssLinks, slot);
    if (found) matchedEpssIds.add(found.id);
    return { slot, link: found };
  });
  const unmatchedEpssLinks = epssLinks.filter((l) => !matchedEpssIds.has(l.id));

  const customCards = resolvePageCards(pageRes.data, {
    excludeSections: [
      'web_pss',
      'portal',
      'kumpulan_spk',
      'kumpulan_link',
      'berkas_2026',
      'romantik_metadata_spesial',
      'romantik',
      'kegiatan_pembinaan',
      'aliran_data',
      'epss',
    ],
  });

  return (
    <SubpageLayout
      pageId="10"
      badgeText="Pembinaan Statistik Sektoral · 7 Modul Layanan"
      title={pageRes.data?.page.title || 'Pembinaan Statistik Sektoral'}
      subtitle={
        pageRes.data?.page.subtitle ||
        'Portal Web PSS, Kumpulan SPK OPD, Kumpulan Link, Romantik, Metadata, Spesial, Rancangan Pembinaan, Aliran Data, dan EPSS.'
      }
      {...props}
    >
      <SektoralMonitoringSection mode="subpage" />

      {(pageRes.loading || sektoralRes.loading) && (
        <CardGridSkeleton count={4} cols={2} pills={3} />
      )}
      {pageRes.error && <ApiErrorCard message={pageRes.error} onRetry={pageRes.refetch} />}
      {sektoralRes.error && (
        <ApiErrorCard message={sektoralRes.error} onRetry={sektoralRes.refetch} />
      )}

      {/* Baris 1: Card 1 (Web PSS), Card 2 (Kumpulan SPK), Card 3 (Kumpulan Link) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* 1. Web PSS */}
        <article className="card flex flex-col justify-between gap-5 min-w-0">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="label-kartu flex items-center gap-1.5">
                <Globe aria-hidden="true" className="size-4 text-[#0A58CA]" />
                <span>01 · Portal Utama</span>
              </p>
              <span className="chip shrink-0">Web PSS</span>
            </div>
            <h2 className="text-[22px] font-semibold tracking-tight text-[#1C1C1C]">
              {webPssMeta.title}
            </h2>
            <p className="text-[14px] text-[#3D3D3D] leading-relaxed">
              {webPssMeta.description ||
                webPssPrimary?.description ||
                'Akses situs utama Pembinaan Statistik Sektoral BPS Kabupaten Bangka Barat.'}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-2.5">
            {webPssUrl ? (
              <a
                href={safeHref(webPssUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand w-full sm:w-auto"
              >
                <span>{webPssPrimary?.title || 'Buka Web PSS'}</span>
                <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            ) : (
              <p className="text-[13px] text-[#6B6B6B]">Belum ada tautan Web PSS aktif.</p>
            )}
            {webPssLinks.slice(1).map((link) => (
              <ApiLinkButton key={link.id} link={link} variant="sunken" />
            ))}
          </div>
        </article>

        {/* 2. Kumpulan SPK */}
        <article className="card flex flex-col justify-between gap-5 min-w-0">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="label-kartu flex items-center gap-1.5">
                <FolderOpen aria-hidden="true" className="size-4 text-[#0A58CA]" />
                <span>02 · Dokumen SPK</span>
              </p>
              <span className="chip shrink-0">OPD</span>
            </div>
            <h2 className="text-[22px] font-semibold tracking-tight text-[#1C1C1C]">
              {spkMeta.title}
            </h2>
            <p className="text-[14px] text-[#3D3D3D] leading-relaxed">
              {spkMeta.description ||
                'Direktori kumpulan Surat Perintah Kerja (SPK) untuk Organisasi Perangkat Daerah (OPD).'}
            </p>
          </div>

          <div className="pt-1 flex flex-col gap-2.5">
            <SlotLinkRow
              label={spkOpdLink?.title || 'OPD'}
              subtitle={spkOpdLink?.description || 'Kumpulan SPK Organisasi Perangkat Daerah'}
              url={spkOpdLink?.url || null}
            />
            {spkExtraLinks.map((link) => (
              <ApiLinkButton key={link.id} link={link} variant="sunken" />
            ))}
          </div>
        </article>

        {/* 3. Kumpulan Link */}
        <article className="card flex flex-col justify-between gap-5 min-w-0">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <p className="label-kartu flex items-center gap-1.5">
                <LinkIcon aria-hidden="true" className="size-4 text-[#0A58CA]" />
                <span>03 · Direktori Tautan</span>
              </p>
              <span className="chip tabular-nums shrink-0">{kumpulanLinks.length} tautan</span>
            </div>
            <h2 className="text-[22px] font-semibold tracking-tight text-[#1C1C1C]">
              {kumpulanLinkMeta.title}
            </h2>
            <p className="text-[14px] text-[#3D3D3D] leading-relaxed">
              Kumpulan tautan berkas, formulir, dan referensi pendukung Pembinaan Statistik Sektoral.
            </p>
          </div>

          {kumpulanLinks.length > 0 ? (
            <div className="pt-1 flex flex-wrap gap-2.5">
              {kumpulanLinks.map((link) => (
                <ApiLinkButton key={link.id} link={link} variant="sunken" />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#F5F5F5] px-4 py-3.5 text-[13px] text-[#6B6B6B] ring-1 ring-black/5">
              Belum ada tautan ditambahkan. Kelola melalui Dashboard Panel pada bagian Kumpulan Link.
            </div>
          )}
        </article>
      </div>

      {/* Baris 2: Card 4 (Romantik, Metadata & Spesial) */}
      <article className="card flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="label-kartu flex items-center gap-1.5">
              <Database aria-hidden="true" className="size-4 text-[#0A58CA]" />
              <span>04 · Layanan Statistik Sektoral</span>
            </p>
            <h2 className="text-[22px] font-semibold tracking-tight text-[#1C1C1C]">
              Romantik, Metadata &amp; Spesial
            </h2>
          </div>
          <span className="chip shrink-0">3 Layanan</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Sub-card: Romantik */}
          <div className="rounded-[20px] bg-[#F5F5F5] p-5 ring-1 ring-black/5 flex flex-col gap-3">
            <div>
              <p className="text-[12px] font-semibold text-[#0A58CA]">
                Rekomendasi Statistik
              </p>
              <h3 className="text-[17px] font-semibold text-[#1C1C1C] mt-0.5">Romantik</h3>
            </div>
            <div className="flex flex-col gap-2 mt-auto">
              {romantikMatched.map(({ slot, link }) => (
                <SlotLinkRow
                  key={slot.label}
                  label={link?.title || slot.label}
                  subtitle={link?.description || slot.subtitle}
                  url={link?.url || (pageLoaded ? null : (slot.fallbackUrl ?? null))}
                />
              ))}
            </div>
          </div>

          {/* Sub-card: Metadata */}
          <div className="rounded-[20px] bg-[#F5F5F5] p-5 ring-1 ring-black/5 flex flex-col gap-3">
            <div>
              <p className="text-[12px] font-semibold text-[#0A58CA]">
                Metadata Statistik
              </p>
              <h3 className="text-[17px] font-semibold text-[#1C1C1C] mt-0.5">Metadata</h3>
            </div>
            <div className="flex flex-col gap-2 mt-auto">
              {metadataMatched.map(({ slot, link }) => (
                <SlotLinkRow
                  key={slot.label}
                  label={link?.title || slot.label}
                  subtitle={link?.description || slot.subtitle}
                  url={link?.url || null}
                />
              ))}
            </div>
          </div>

          {/* Sub-card: Spesial */}
          <div className="rounded-[20px] bg-[#F5F5F5] p-5 ring-1 ring-black/5 flex flex-col gap-3">
            <div>
              <p className="text-[12px] font-semibold text-[#0A58CA]">
                Layanan Khusus
              </p>
              <h3 className="text-[17px] font-semibold text-[#1C1C1C] mt-0.5">Spesial</h3>
            </div>
            <div className="flex flex-col gap-2 mt-auto">
              {spesialMatched.map(({ slot, link }) => (
                <SlotLinkRow
                  key={slot.label}
                  label={link?.title || slot.label}
                  subtitle={link?.description || slot.subtitle}
                  url={link?.url || null}
                />
              ))}
            </div>
          </div>
        </div>
        {unmatchedRmsLinks.length > 0 && (
          <div className="flex flex-wrap gap-2.5 pt-2 border-t border-[#E6E6E6]">
            {unmatchedRmsLinks.map((link) => (
              <ApiLinkButton key={link.id} link={link} variant="sunken" />
            ))}
          </div>
        )}
      </article>

      {/* Baris 3: Card 5 (Kegiatan Pembinaan) & Card 6 (Aliran Data) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* 5. Kegiatan Pembinaan */}
        <article className="card flex flex-col justify-between gap-5 min-w-0">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <p className="label-kartu flex items-center gap-1.5">
                <TableCells aria-hidden="true" className="size-4 text-[#0A58CA]" />
                <span>05 · Perencanaan Pembinaan</span>
              </p>
              <span className="chip shrink-0">Spreadsheet</span>
            </div>
            <h2 className="text-[22px] font-semibold tracking-tight text-[#1C1C1C]">
              {kegiatanMeta.title}
            </h2>
            <p className="text-[14px] text-[#3D3D3D] leading-relaxed">
              {kegiatanMeta.description ||
                'Matriks jadwal dan rancangan pelaksanaan kegiatan pembinaan statistik sektoral.'}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <SlotLinkRow
              label={kegiatanPrimary?.title || 'Spreadsheet Rancangan Pembinaan'}
              subtitle={kegiatanPrimary?.description || 'Dokumen kerja rancangan pembinaan PSS'}
              url={kegiatanPrimary?.url || null}
            />
            {kegiatanExtraLinks.map((link) => (
              <ApiLinkButton key={link.id} link={link} variant="sunken" />
            ))}
          </div>
        </article>

        {/* 6. Aliran Data */}
        <article className="card flex flex-col justify-between gap-5 min-w-0">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <p className="label-kartu flex items-center gap-1.5">
                <ClipboardList aria-hidden="true" className="size-4 text-[#0A58CA]" />
                <span>06 · Pemantauan Data</span>
              </p>
              <span className="chip shrink-0">Lembar Kerja</span>
            </div>
            <h2 className="text-[22px] font-semibold tracking-tight text-[#1C1C1C]">
              {aliranMeta.title}
            </h2>
            <p className="text-[14px] text-[#3D3D3D] leading-relaxed">
              {aliranMeta.description ||
                'Lembar kerja pemantauan aliran data statistik sektoral antar OPD dan BPS.'}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <SlotLinkRow
              label={aliranPrimary?.title || 'LK Aliran Data'}
              subtitle={aliranPrimary?.description || 'Lembar Kerja Aliran Data Sektoral'}
              url={aliranPrimary?.url || null}
            />
            {aliranExtraLinks.map((link) => (
              <ApiLinkButton key={link.id} link={link} variant="sunken" />
            ))}
          </div>
        </article>
      </div>

      {/* Baris 4: Card 7 (EPSS - Evaluasi Pembinaan Statistik Sektoral) */}
      <article className="rounded-[28px] bg-[#E8F3FF]/65 p-6 sm:p-7 shadow-sm ring-1 ring-[#2294F2]/35 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="label-kartu text-[#0A58CA] flex items-center gap-1.5">
              <ChartBar aria-hidden="true" className="size-4 text-[#0A58CA]" />
              <span>07 · Evaluasi Pembinaan Statistik Sektoral</span>
            </p>
            <h2 className="text-[22px] font-semibold tracking-tight text-[#1C1C1C]">
              {epssMeta.title}
            </h2>
          </div>
          <span className="chip bg-white tabular-nums shrink-0">
            {epssLinks.length > 0 ? `${epssLinks.length} kanal kerja` : '5 kanal kerja'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {epssMatched.map(({ slot, link }) => {
            if (link?.url) {
              return (
                <a
                  key={slot.label}
                  href={safeHref(link.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-[20px] bg-white p-5 shadow-sm ring-1 ring-black/5 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] flex flex-col justify-between gap-4 transition-shadow h-full"
                >
                  <div className="space-y-1.5">
                    <span className="inline-flex rounded-full bg-[#E8F3FF] px-2.5 py-0.5 text-[12px] font-semibold text-[#0A58CA]">
                      {link.badge || slot.tag}
                    </span>
                    <h3 className="font-semibold text-[15px] text-[#1C1C1C] leading-snug group-hover:text-[#0A58CA]">
                      {link.title}
                    </h3>
                    {(link.description || slot.subtitle) && (
                      <p className="text-[12.5px] text-[#6B6B6B] leading-relaxed">
                        {link.description || slot.subtitle}
                      </p>
                    )}
                  </div>
                  <span className="text-[12.5px] font-semibold text-[#0A58CA] inline-flex items-center gap-1 pt-1">
                    <span>Buka Tautan</span>
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </span>
                </a>
              );
            }

            return (
              <div
                key={slot.label}
                aria-disabled="true"
                className="rounded-[20px] bg-white/85 p-5 ring-1 ring-black/5 flex flex-col justify-between gap-4 h-full"
              >
                <div className="space-y-1.5">
                  <span className="inline-flex rounded-full bg-[#EDF3FA] px-2.5 py-0.5 text-[12px] font-semibold text-[#334155]">
                    {slot.tag}
                  </span>
                  <h3 className="font-semibold text-[15px] text-[#1C1C1C] leading-snug">
                    {slot.label}
                  </h3>
                  {slot.subtitle && (
                    <p className="text-[12.5px] text-[#6B6B6B] leading-relaxed">{slot.subtitle}</p>
                  )}
                </div>
                <span className="text-[11.5px] font-semibold text-[#6B6B6B] inline-flex items-center gap-1 pt-1">
                  <FolderOpen aria-hidden="true" className="size-3.5" />
                  <span>Tautan segera diisi</span>
                </span>
              </div>
            );
          })}
        </div>
        {unmatchedEpssLinks.length > 0 && (
          <div className="flex flex-wrap gap-2.5 pt-2 border-t border-[#2294F2]/30">
            {unmatchedEpssLinks.map((link) => (
              <ApiLinkButton key={link.id} link={link} variant="sunken" />
            ))}
          </div>
        )}
      </article>

      {/* Seksi Tambahan API Sektoral (Agenda, Modul, Arsip Bimtek) */}
      {agendas.length > 0 && (
        <article className="card flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <p className="label-kartu flex items-center gap-1.5">
              <Calendar aria-hidden="true" className="size-4 text-[#0A58CA]" />
              <span>Agenda Pembinaan Statistik Sektoral</span>
            </p>
            <span className="chip tabular-nums">{agendas.length} series</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {agendas.map((agenda) => (
              <div
                key={agenda.id}
                className="rounded-[20px] bg-[#F5F5F5] p-5 ring-1 ring-black/5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <span className="text-[12px] font-semibold text-[#0A58CA] tabular-nums">
                    TA {agenda.year} · Series {agenda.series} · {formatDateId(agenda.scheduled_at)}
                  </span>
                  <h3 className="text-[17px] font-semibold text-[#1C1C1C] leading-snug">
                    {agenda.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {agenda.zoom_url && (
                    <a
                      href={safeHref(agenda.zoom_url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brand min-h-11 sm:min-h-9 px-3.5 text-[12px]"
                    >
                      <Video aria-hidden="true" className="size-3.5" />
                      <span>Link Zoom</span>
                    </a>
                  )}
                  {agenda.attendance_url && (
                    <a
                      href={safeHref(agenda.attendance_url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-white min-h-11 sm:min-h-9 px-3.5 text-[12px]"
                    >
                      <span>Daftar Hadir</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5 text-[#0A58CA]" />
                    </a>
                  )}
                  {agenda.certificate_url && (
                    <a
                      href={safeHref(agenda.certificate_url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-white min-h-11 sm:min-h-9 px-3.5 text-[12px]"
                    >
                      <span>Sertifikat</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5 text-[#0A58CA]" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </article>
      )}

      {modules.length > 0 && (
        <article className="card flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <p className="label-kartu flex items-center gap-1.5">
              <BookOpen aria-hidden="true" className="size-4 text-[#0A58CA]" />
              <span>Modul Pembinaan Statistik Sektoral</span>
            </p>
            <span className="chip tabular-nums">{modules.length} modul</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {modules.map((mod) => {
              const modHref = safeHref(mod.url || '');
              const hasModLink = modHref !== '#';
              const content = (
                <>
                  <div>
                    <p className="font-semibold text-[15px] text-[#1C1C1C] leading-snug">
                      {mod.title}
                    </p>
                    {mod.description && (
                      <p className="text-[13px] text-[#3D3D3D] mt-1.5 leading-relaxed">
                        {mod.description}
                      </p>
                    )}
                  </div>
                  {hasModLink ? (
                    <span className="text-[12.5px] font-semibold text-[#0A58CA] inline-flex items-center gap-1 pt-2">
                      <span>Buka Modul</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </span>
                  ) : (
                    <span className="text-[12px] text-[#526075] pt-2">Tautan belum tersedia</span>
                  )}
                </>
              );
              return hasModLink ? (
                <a
                  key={mod.id}
                  href={modHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-[20px] bg-[#F5F5F5] hover:bg-white p-5 ring-1 ring-black/5 hover:shadow-sm flex flex-col justify-between gap-3 transition h-full"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={mod.id}
                  className="rounded-[20px] bg-[#F5F5F5] p-5 ring-1 ring-black/5 flex flex-col justify-between gap-3 h-full"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </article>
      )}

      {archives.length > 0 && (
        <article className="card flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <p className="label-kartu">Arsip Bimtek</p>
            <span className="chip tabular-nums">{archives.length} kegiatan</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {archives.map((item) => {
              const itemHref = safeHref(item.url || '');
              const hasItemLink = itemHref !== '#';
              const content = (
                <>
                  <div className="space-y-1">
                    <span className="text-[12px] font-semibold text-[#0A58CA] tabular-nums">
                      TA {item.year} · {formatDateId(item.held_at)}
                    </span>
                    <h3 className="font-semibold text-[15px] text-[#1C1C1C] leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  {hasItemLink ? (
                    <span className="text-[12.5px] font-semibold text-[#0A58CA] inline-flex items-center gap-1">
                      <span>Buka Folder Arsip</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </span>
                  ) : (
                    <span className="text-[12px] text-[#526075]">Tautan belum tersedia</span>
                  )}
                </>
              );
              return hasItemLink ? (
                <a
                  key={item.id}
                  href={itemHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[20px] bg-[#F5F5F5] hover:bg-white p-5 ring-1 ring-black/5 hover:shadow-sm flex flex-col justify-between gap-3 transition"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={item.id}
                  className="rounded-[20px] bg-[#F5F5F5] p-5 ring-1 ring-black/5 flex flex-col justify-between gap-3"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </article>
      )}

      {customCards.length > 0 && <DynamicTeamCardGrid cards={customCards} />}
    </SubpageLayout>
  );
}
