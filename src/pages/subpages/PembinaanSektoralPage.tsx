import React from 'react';
import { safeHref } from '../../lib/utils';
import {
  ArrowTopRightOnSquareIcon as ExternalLink,
  ArrowUpRightIcon as ArrowUpRight,
  BookOpenIcon as BookOpen,
  CalendarIcon as Calendar,
  ChartBarSquareIcon as ChartBar,
  CircleStackIcon as Database,
  ClipboardDocumentListIcon as ClipboardList,
  FolderOpenIcon as FolderOpen,
  GlobeAltIcon as Globe,
  LinkIcon as LinkIcon,
  TableCellsIcon as TableCells,
  VideoCameraIcon as Video,
} from '@heroicons/react/24/outline';
import { ApiErrorCard, ApiLinkButton, CardGridSkeleton, SubpageLayout } from '../../components';
import { useApiQuery } from '../../hooks';
import { getCardMeta, resolvePageCards } from '../../lib/pageCards';
import { ApiLink, ApiPageDetail, ApiSektoralResponse, PageNavigationProps } from '../../types';

function formatDate(iso: string | null): string {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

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
        className="group rounded-2xl bg-white px-4 py-3 ring-1 ring-black/6 hover:bg-[#DDF1EC]/60 hover:ring-[#0A6E61]/25 flex items-center justify-between gap-3 transition min-h-[44px]"
      >
        <div className="min-w-0">
          <p className="text-[14px] font-semibold text-[#1C1C1C] group-hover:text-[#0A6E61] truncate">
            {label}
          </p>
          {subtitle && <p className="text-[12px] text-[#6B6B6B] truncate">{subtitle}</p>}
        </div>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 text-[#0A6E61] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
      <span className="shrink-0 rounded-full bg-[#E6E6E6] px-2.5 py-0.5 text-[11px] font-semibold text-[#3D3D3D]">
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
                <Globe aria-hidden="true" className="size-4 text-[#0A6E61]" />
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
                <FolderOpen aria-hidden="true" className="size-4 text-[#0A6E61]" />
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
                <LinkIcon aria-hidden="true" className="size-4 text-[#0A6E61]" />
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
              <Database aria-hidden="true" className="size-4 text-[#0A6E61]" />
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
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0A6E61]">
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
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0A6E61]">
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
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0A6E61]">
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
                <TableCells aria-hidden="true" className="size-4 text-[#0A6E61]" />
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
                <ClipboardList aria-hidden="true" className="size-4 text-[#0A6E61]" />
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
      <article className="rounded-[28px] bg-[#DDF1EC]/65 p-6 sm:p-7 shadow-sm ring-1 ring-[#4DB6AC]/35 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="label-kartu text-[#0A6E61] flex items-center gap-1.5">
              <ChartBar aria-hidden="true" className="size-4 text-[#0A6E61]" />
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
                    <span className="inline-flex rounded-full bg-[#DDF1EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#0A6E61]">
                      {link.badge || slot.tag}
                    </span>
                    <h3 className="font-semibold text-[15px] text-[#1C1C1C] leading-snug group-hover:text-[#0A6E61]">
                      {link.title}
                    </h3>
                    {(link.description || slot.subtitle) && (
                      <p className="text-[12.5px] text-[#6B6B6B] leading-relaxed">
                        {link.description || slot.subtitle}
                      </p>
                    )}
                  </div>
                  <span className="text-[12.5px] font-semibold text-[#0A6E61] inline-flex items-center gap-1 pt-1">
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
                  <span className="inline-flex rounded-full bg-[#F0F0F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#3D3D3D]">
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
          <div className="flex flex-wrap gap-2.5 pt-2 border-t border-[#4DB6AC]/30">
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
              <Calendar aria-hidden="true" className="size-4 text-[#0A6E61]" />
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
                  <span className="text-[12px] font-semibold text-[#0A6E61] tabular-nums">
                    TA {agenda.year} · Series {agenda.series} · {formatDate(agenda.scheduled_at)}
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
                      <ArrowUpRight aria-hidden="true" className="size-3.5 text-[#0A6E61]" />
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
                      <ArrowUpRight aria-hidden="true" className="size-3.5 text-[#0A6E61]" />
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
              <BookOpen aria-hidden="true" className="size-4 text-[#0A6E61]" />
              <span>Modul Pembinaan Statistik Sektoral</span>
            </p>
            <span className="chip tabular-nums">{modules.length} modul</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {modules.map((mod) => (
              <a
                key={mod.id}
                href={safeHref(mod.url || '#')}
                target={mod.url ? '_blank' : undefined}
                rel={mod.url ? 'noreferrer' : undefined}
                className="group rounded-[20px] bg-[#F5F5F5] hover:bg-white p-5 ring-1 ring-black/5 hover:shadow-sm flex flex-col justify-between gap-3 transition h-full"
              >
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
                <span className="text-[12.5px] font-semibold text-[#0A6E61] inline-flex items-center gap-1 pt-2">
                  <span>Buka Modul</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </span>
              </a>
            ))}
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
            {archives.map((item) => (
              <a
                key={item.id}
                href={safeHref(item.url || '#')}
                target={item.url ? '_blank' : undefined}
                rel={item.url ? 'noreferrer' : undefined}
                className="rounded-[20px] bg-[#F5F5F5] hover:bg-white p-5 ring-1 ring-black/5 hover:shadow-sm flex flex-col justify-between gap-3 transition"
              >
                <div className="space-y-1">
                  <span className="text-[12px] font-semibold text-[#0A6E61] tabular-nums">
                    TA {item.year} · {formatDate(item.held_at)}
                  </span>
                  <h3 className="font-semibold text-[15px] text-[#1C1C1C] leading-snug">
                    {item.title}
                  </h3>
                </div>
                <span className="text-[12.5px] font-semibold text-[#0A6E61] inline-flex items-center gap-1">
                  <span>Buka Folder Arsip</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </span>
              </a>
            ))}
          </div>
        </article>
      )}

      {customCards.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {customCards.map((card) => (
            <article
              key={card.section}
              className={`card flex flex-col gap-4 h-full min-w-0 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] transition-shadow ${
                customCards.length === 1 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="label-kartu">{card.section.replace(/_/g, ' ')}</p>
                <span className="chip tabular-nums">{card.links.length} tautan</span>
              </div>
              <div className="space-y-1">
                <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C]">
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
