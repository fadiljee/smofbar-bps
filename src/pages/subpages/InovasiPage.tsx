import React, { useEffect, useMemo, useState } from 'react';
import { safeHref } from '../../lib/utils';
import {
  ArrowRight as ArrowRightIcon,
  ArrowUpRight as ArrowUpRightIcon,
  BookOpen as BookOpenIcon,
  Building2 as BuildingOffice2Icon,
  Check as CheckIcon,
  MousePointerClick as CursorArrowRaysIcon,
  Smartphone as DevicePhoneMobileIcon,
  Copy as DocumentDuplicateIcon,
  FileText as DocumentTextIcon,
  Smile as FaceSmileIcon,
  Globe as GlobeAltIcon,
  Info as InformationCircleIcon,
  Search as MagnifyingGlassIcon,
  Presentation as PresentationChartLineIcon,
  LayoutGrid as Squares2X2Icon,
  X as XMarkIcon,
} from 'lucide-react';
import { SubpageLayout } from '../../components';
import {
  INOVASI_CATEGORIES,
  INOVASI_ITEMS,
  InovasiCategory,
  InovasiIconKey,
  InovasiItem,
} from '../../data/inovasiData';
import { usePortalPages } from '../../context/PortalContext';
import { useApiQuery } from '../../hooks';
import { PageId, PageNavigationProps } from '../../types';

interface ApiInnovationRow {
  id: number;
  slug: string;
  code: string;
  name: string;
  category: InovasiCategory;
  description: string;
  purpose?: string | null;
  functions?: string[] | null;
  audience?: string | null;
  href: string;
  internal_page_id: PageId | null;
  logo_src: string | null;
  icon_key: InovasiIconKey;
  is_flagship: boolean;
  flagship_style: 'dark' | 'mint' | null;
  highlights: string[] | null;
}

function renderInovasiIcon(iconKey: InovasiIconKey, className = 'size-5') {
  switch (iconKey) {
    case 'smile':
      return <FaceSmileIcon className={className} aria-hidden="true" />;
    case 'globe':
      return <GlobeAltIcon className={className} aria-hidden="true" />;
    case 'layout':
      return <Squares2X2Icon className={className} aria-hidden="true" />;
    case 'compass':
      return <CursorArrowRaysIcon className={className} aria-hidden="true" />;
    case 'file-text':
      return <DocumentTextIcon className={className} aria-hidden="true" />;
    case 'building':
      return <BuildingOffice2Icon className={className} aria-hidden="true" />;
    case 'smartphone':
      return <DevicePhoneMobileIcon className={className} aria-hidden="true" />;
    case 'book-open':
      return <BookOpenIcon className={className} aria-hidden="true" />;
    case 'activity':
      return <PresentationChartLineIcon className={className} aria-hidden="true" />;
  }
}

function InovasiEmblem({
  item,
  tone = 'soft',
  size = 'md',
}: {
  item: InovasiItem;
  tone?: 'dark' | 'mint' | 'soft' | 'neutral';
  size?: 'lg' | 'md' | 'sm';
}) {
  const sizeClass =
    size === 'lg'
      ? 'size-14 rounded-2xl'
      : size === 'sm'
      ? 'size-11 rounded-xl'
      : 'size-12 rounded-2xl';

  const iconSizeClass = size === 'lg' ? 'size-7' : 'size-5';

  const toneClass =
    tone === 'dark'
      ? 'bg-[#DDF1EC]/12 border border-[#4DB6AC]/30 text-[#86CDB9]'
      : tone === 'mint'
      ? 'bg-[#0A6E61] border border-[#0A6E61] text-white shadow-xs'
      : tone === 'neutral'
      ? 'bg-[#F5F5F5] border border-[#E6E6E6] text-[#0A6E61]'
      : 'bg-[#DDF1EC] border border-[#86CDB9]/50 text-[#0A6E61]';

  if (item.logoSrc) {
    const logoFrameClass =
      tone === 'dark' ? 'ring-1 ring-white/15 shadow-sm' : 'ring-1 ring-black/8 shadow-xs';
    return (
      <div className={`${sizeClass} ${logoFrameClass} overflow-hidden shrink-0 flex items-center justify-center`}>
        <img
          src={item.logoSrc}
          alt={`Logo ${item.name}`}
          width={64}
          height={64}
          loading="lazy"
          className="size-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`${sizeClass} ${toneClass} shrink-0 flex items-center justify-center`}>
      {renderInovasiIcon(item.iconKey, iconSizeClass)}
    </div>
  );
}

function CopyLinkButton({
  item,
  copied,
  onCopy,
  variant = 'light',
  compact = false,
}: {
  item: InovasiItem;
  copied: boolean;
  onCopy: (item: InovasiItem) => void;
  variant?: 'dark' | 'light' | 'subtle';
  compact?: boolean;
}) {
  const variantClass =
    variant === 'dark'
      ? 'bg-white/8 hover:bg-white/14 border border-white/12 text-white min-h-11 rounded-xl px-4'
      : variant === 'subtle'
      ? 'bg-[#F5F5F5] hover:bg-[#EBEBEB] border border-[#E6E6E6] text-[#3D3D3D] min-h-10 rounded-xl px-3'
      : 'btn-white px-4';

  return (
    <button
      type="button"
      onClick={() => onCopy(item)}
      aria-label={`Salin tautan ${item.name}`}
      className={`${variantClass} text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors shrink-0`}
    >
      {copied ? (
        <>
          <CheckIcon
            className={`size-4 ${variant === 'dark' ? 'text-[#86CDB9]' : 'text-[#0A6E61]'}`}
            aria-hidden="true"
          />
          <span>Tersalin</span>
        </>
      ) : (
        <>
          <DocumentDuplicateIcon className="size-4 opacity-80" aria-hidden="true" />
          <span>{compact ? 'Salin' : 'Salin Tautan'}</span>
        </>
      )}
    </button>
  );
}

function PrimaryInovasiAction({
  item,
  onNavigate,
  label,
  styleClass,
}: {
  item: InovasiItem;
  onNavigate: PageNavigationProps['onNavigate'];
  label: string;
  styleClass: string;
}) {
  if (item.internalPageId) {
    return (
      <button
        type="button"
        onClick={() => onNavigate(item.internalPageId!)}
        className={`${styleClass} group cursor-pointer`}
      >
        <span>{label}</span>
        <ArrowRightIcon
          className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </button>
    );
  }

  return (
    <a
      href={safeHref(item.href)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styleClass} group`}
    >
      <span>{label}</span>
      <ArrowUpRightIcon
        className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

function DetailInfoButton({
  item,
  onOpenDetail,
  variant = 'light',
}: {
  item: InovasiItem;
  onOpenDetail: (item: InovasiItem) => void;
  variant?: 'dark' | 'light' | 'subtle';
}) {
  const variantClass =
    variant === 'dark'
      ? 'bg-white/8 hover:bg-white/14 border border-white/12 text-white min-h-11 rounded-xl px-3.5'
      : variant === 'subtle'
      ? 'bg-[#F5F5F5] hover:bg-[#EBEBEB] border border-[#E6E6E6] text-[#1C1C1C] min-h-10 rounded-xl px-3'
      : 'btn-white px-3.5';

  return (
    <button
      type="button"
      onClick={() => onOpenDetail(item)}
      aria-label={`Lihat detail dan fungsi ${item.name}`}
      className={`${variantClass} text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors shrink-0`}
    >
      <InformationCircleIcon className="size-4 opacity-85" aria-hidden="true" />
      <span>Detail</span>
    </button>
  );
}

function InovasiDetailModal({
  item,
  copied,
  onCopy,
  onNavigate,
  onClose,
}: {
  item: InovasiItem;
  copied: boolean;
  onCopy: (item: InovasiItem) => void;
  onNavigate: PageNavigationProps['onNavigate'];
  onClose: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inovasi-detail-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#1C1C1C]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-[28px] bg-white p-6 sm:p-7 shadow-float ring-1 ring-black/10 flex flex-col gap-5 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <InovasiEmblem item={item} tone="soft" size="md" />
            <div className="min-w-0 space-y-0.5">
              <p className="text-[11.5px] font-semibold text-[#0A6E61] tabular-nums">
                {item.code} · {item.category}
              </p>
              <h2
                id="inovasi-detail-title"
                className="font-display font-bold text-[24px] text-[#1C1C1C] leading-tight"
              >
                {item.name}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail aplikasi"
            className="size-9 rounded-xl bg-[#F5F5F5] hover:bg-[#EBEBEB] text-[#3D3D3D] hover:text-[#1C1C1C] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <XMarkIcon className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl bg-[#F5F5F5] border border-[#E6E6E6] p-4 space-y-1">
            <p className="label-kartu">Tentang Aplikasi</p>
            <p className="text-[14px] text-[#1C1C1C] leading-relaxed">{item.description}</p>
          </div>

          <div className="space-y-1">
            <p className="label-kartu text-[#0A6E61]">Tujuan &amp; Kegunaan</p>
            <p className="text-[14px] text-[#3D3D3D] leading-relaxed">{item.purpose}</p>
          </div>

          {item.functions.length > 0 && (
            <div className="space-y-2">
              <p className="label-kartu text-[#0A6E61]">Fungsi Utama</p>
              <ul className="space-y-2">
                {item.functions.map((fn) => (
                  <li key={fn} className="flex items-start gap-2.5 text-[13.5px] text-[#3D3D3D] leading-relaxed">
                    <span className="mt-0.5 size-5 rounded-full bg-[#DDF1EC] text-[#0A6E61] flex items-center justify-center shrink-0">
                      <CheckIcon className="size-3.5" aria-hidden="true" />
                    </span>
                    <span>{fn}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-2 border-t border-[#E6E6E6] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
            <span className="label-kartu">Sasaran Pengguna</span>
            <span className="text-[13px] font-medium text-[#1C1C1C] sm:text-right">
              {item.audience}
            </span>
          </div>
        </div>

        <div className="pt-4 border-t border-[#E6E6E6] flex flex-wrap items-center gap-2.5">
          <PrimaryInovasiAction
            item={item}
            onNavigate={(pageId) => {
              onClose();
              onNavigate(pageId);
            }}
            label={item.internalPageId ? `Buka ${item.name}` : 'Buka Aplikasi'}
            styleClass="btn-brand flex-1 px-5"
          />
          <CopyLinkButton item={item} copied={copied} onCopy={onCopy} />
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 rounded-xl px-4 bg-[#F5F5F5] hover:bg-[#EBEBEB] text-[13px] font-semibold text-[#3D3D3D] cursor-pointer transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

function FlagshipCard({
  item,
  copied,
  onCopy,
  onNavigate,
  onOpenDetail,
}: {
  item: InovasiItem;
  copied: boolean;
  onCopy: (item: InovasiItem) => void;
  onNavigate: PageNavigationProps['onNavigate'];
  onOpenDetail: (item: InovasiItem) => void;
}) {
  const isDark = item.flagshipStyle !== 'mint';

  return (
    <article
      className={
        isDark
          ? 'relative overflow-hidden rounded-[32px] bg-[#1C1C1C] text-white p-7 sm:p-9 ring-4 ring-white shadow-card border border-[#262626] flex flex-col justify-between gap-6 h-full min-w-0'
          : 'relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#DDF1EC] via-[#EEF8F5] to-[#FFFFFF] text-[#1C1C1C] p-7 sm:p-9 ring-4 ring-white shadow-card border border-[#86CDB9]/55 flex flex-col justify-between gap-6 h-full min-w-0'
      }
    >
      {/* Aksen garis arsitektural halus untuk membedakan kartu unggulan tanpa glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-16 -right-16 size-56 rounded-full border ${
          isDark ? 'border-[#4DB6AC]/15' : 'border-[#0A6E61]/10'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-6 -right-6 size-32 rounded-full border ${
          isDark ? 'border-[#4DB6AC]/10' : 'border-[#0A6E61]/10'
        }`}
      />

      <div className="relative z-10 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <InovasiEmblem item={item} tone={isDark ? 'dark' : 'mint'} size="lg" />
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold tabular-nums ${
              isDark
                ? 'bg-white/10 border border-white/10 text-[#DDF1EC]'
                : 'bg-white/90 border border-[#86CDB9]/60 text-[#0A6E61]'
            }`}
          >
            {item.code} · Layanan Unggulan
          </span>
        </div>

        <div className="space-y-2.5">
          <p
            className={`text-[12px] font-semibold ${
              isDark ? 'text-[#86CDB9]' : 'text-[#0A6E61]'
            }`}
          >
            {item.category}
          </p>
          <h2
            className={`font-display font-bold text-[28px] sm:text-[32px] tracking-[-0.03em] leading-[1.1] ${
              isDark ? 'text-white' : 'text-[#1C1C1C]'
            }`}
          >
            {item.name}
          </h2>
          <p
            className={`text-[14.5px] leading-[1.6] max-w-[52ch] ${
              isDark ? 'text-[#DDF1EC]/90' : 'text-[#3D3D3D]'
            }`}
          >
            {item.description}
          </p>
        </div>

        <div
          className={`rounded-2xl p-3.5 space-y-1 ${
            isDark
              ? 'bg-white/[0.05] border border-white/10'
              : 'bg-white/75 border border-[#86CDB9]/45'
          }`}
        >
          <p
            className={`text-[11px] font-semibold ${
              isDark ? 'text-[#86CDB9]' : 'text-[#0A6E61]'
            }`}
          >
            Kegunaan &amp; Fungsi
          </p>
          <p
            className={`text-[13px] leading-relaxed ${
              isDark ? 'text-[#DDF1EC]/90' : 'text-[#3D3D3D]'
            }`}
          >
            {item.purpose}
          </p>
        </div>

        {item.highlights && item.highlights.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label={`Fokus layanan ${item.name}`}>
            {item.highlights.map((highlight) => (
              <li
                key={highlight}
                className={`rounded-lg px-2.5 py-1 text-[12px] font-medium ${
                  isDark
                    ? 'bg-white/[0.06] border border-white/10 text-[#DDF1EC]'
                    : 'bg-white/85 border border-[#86CDB9]/50 text-[#1C1C1C]'
                }`}
              >
                {highlight}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div
        className={`relative z-10 pt-5 mt-auto border-t flex flex-wrap items-center gap-2.5 ${
          isDark ? 'border-white/10' : 'border-[#86CDB9]/40'
        }`}
      >
        <PrimaryInovasiAction
          item={item}
          onNavigate={onNavigate}
          label={`Buka ${item.name}`}
          styleClass={isDark ? 'btn-mint px-5' : 'btn-brand px-5'}
        />
        <CopyLinkButton
          item={item}
          copied={copied}
          onCopy={onCopy}
          variant={isDark ? 'dark' : 'light'}
        />
        <DetailInfoButton
          item={item}
          onOpenDetail={onOpenDetail}
          variant={isDark ? 'dark' : 'light'}
        />
      </div>
    </article>
  );
}

function StandardInovasiCard({
  item,
  copied,
  onCopy,
  onNavigate,
  onOpenDetail,
  showFlagshipTag = false,
}: {
  item: InovasiItem;
  copied: boolean;
  onCopy: (item: InovasiItem) => void;
  onNavigate: PageNavigationProps['onNavigate'];
  onOpenDetail: (item: InovasiItem) => void;
  showFlagshipTag?: boolean;
}) {
  return (
    <article className="rounded-[28px] bg-white p-7 sm:p-8 shadow-xs ring-1 ring-black/5 hover:shadow-card transition-shadow duration-200 flex flex-col justify-between gap-5 h-full min-w-0">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <InovasiEmblem item={item} tone="soft" size="md" />
          <div className="flex items-center gap-2">
            {showFlagshipTag && item.isFlagship && (
              <span className="chip">Unggulan</span>
            )}
            <span className="rounded-lg bg-[#F5F5F5] border border-[#E6E6E6] px-2.5 py-1 text-[11px] font-semibold text-[#6B6B6B] tabular-nums">
              {item.code}
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="label-kartu">{item.category}</p>
          <h3 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C] leading-snug">
            {item.name}
          </h3>
          <p className="text-[14px] text-[#3D3D3D] leading-[1.6]">{item.description}</p>
          <p className="text-[12.5px] text-[#6B6B6B] leading-relaxed line-clamp-2 pt-1">
            <span className="font-semibold text-[#1C1C1C]">Kegunaan:</span> {item.purpose}
          </p>
        </div>
      </div>

      <div className="pt-4 mt-auto border-t border-[#E6E6E6] flex flex-wrap items-center gap-2">
        <PrimaryInovasiAction
          item={item}
          onNavigate={onNavigate}
          label={item.internalPageId ? `Buka ${item.name}` : 'Buka Tautan'}
          styleClass="btn-brand flex-1 px-4"
        />
        <DetailInfoButton item={item} onOpenDetail={onOpenDetail} variant="subtle" />
        <CopyLinkButton item={item} copied={copied} onCopy={onCopy} compact />
      </div>
    </article>
  );
}

export function InovasiPage(props: PageNavigationProps) {
  const { pages: portalPages } = usePortalPages();
  const inovasiPageMeta = useMemo(
    () => portalPages.find((p) => p.slug === 'inovasi') ?? null,
    [portalPages]
  );
  const innovationsRes = useApiQuery<{ data: ApiInnovationRow[] }>('/api/innovations');
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | InovasiCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedDetailItem, setSelectedDetailItem] = useState<InovasiItem | null>(null);

  useEffect(() => {
    if (!selectedDetailItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDetailItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedDetailItem]);

  const items: InovasiItem[] = useMemo(() => {
    const apiLoaded = innovationsRes.data !== null && !innovationsRes.error;
    const rows = innovationsRes.data?.data;
    if (!Array.isArray(rows) || rows.length === 0) {
      return apiLoaded ? [] : INOVASI_ITEMS;
    }
    return rows.map((row) => {
      const localMeta = INOVASI_ITEMS.find((item) => item.id === row.slug);
      return {
        id: row.slug,
        code: row.code,
        name: row.name,
        category: row.category,
        description: row.description,
        purpose: row.purpose || row.description || localMeta?.purpose || '',
        functions:
          row.functions && row.functions.length > 0
            ? row.functions
            : localMeta?.functions ?? [],
        audience: row.audience || localMeta?.audience || 'Pegawai & pengguna data BPS Kabupaten Bangka Barat',
        href: row.href,
        internalPageId: row.internal_page_id ?? undefined,
        logoSrc: row.logo_src ?? undefined,
        iconKey: row.icon_key,
        isFlagship: row.is_flagship,
        flagshipStyle: row.flagship_style ?? undefined,
        highlights: row.highlights ?? undefined,
      };
    });
  }, [innovationsRes.data, innovationsRes.error]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isDefaultView = selectedCategory === 'Semua' && normalizedQuery === '';

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchesQuery =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.purpose.toLowerCase().includes(normalizedQuery) ||
        item.audience.toLowerCase().includes(normalizedQuery) ||
        item.functions.some((fn) => fn.toLowerCase().includes(normalizedQuery)) ||
        item.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [items, selectedCategory, normalizedQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: items.length };
    for (const item of items) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [items]);

  const handleCopy = (item: InovasiItem) => {
    const targetUrl = item.internalPageId
      ? `${window.location.origin}${window.location.pathname}`
      : item.href;
    navigator.clipboard?.writeText(targetUrl);
    setCopiedId(item.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === item.id ? null : prev));
    }, 1800);
  };

  const flagshipItems = items.filter((item) => item.isFlagship);
  const nonFlagshipItems = items.filter((item) => !item.isFlagship);
  const corePortalItems = nonFlagshipItems.slice(0, 2);
  const operationalItems = nonFlagshipItems.slice(2);

  return (
    <SubpageLayout
      pageId="13"
      badgeText="Inovasi Digital · BPS Kabupaten Bangka Barat"
      title={inovasiPageMeta?.title || 'Inovasi'}
      subtitle={
        inovasiPageMeta?.subtitle ||
        'Kumpulan tautan aplikasi dan inovasi layanan digital BPS Kabupaten Bangka Barat.'
      }
      headerRight={
        <div className="bg-white rounded-2xl px-4 py-2.5 ring-1 ring-black/5 shadow-xs flex items-center gap-3.5">
          <span className="font-display font-bold text-[26px] text-[#1C1C1C] leading-none tabular-nums">
            {items.length}
          </span>
          <span aria-hidden="true" className="h-7 w-px bg-[#E6E6E6]" />
          <div className="text-[12px] leading-tight text-[#6B6B6B] tabular-nums">
            <p className="font-semibold text-[#1C1C1C]">
              {flagshipItems.length} Layanan Unggulan
            </p>
            <p>{nonFlagshipItems.length} Direktori Lainnya</p>
          </div>
        </div>
      }
      {...props}
    >
      {/* Toolbar Filter Kategori & Pencarian */}
      <section
        aria-label="Filter dan pencarian inovasi"
        className="rounded-[24px] bg-white p-3 sm:p-4 shadow-xs ring-1 ring-black/5 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
      >
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter kategori inovasi"
        >
          {INOVASI_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`${
                  active
                    ? 'bg-[#1C1C1C] text-white font-semibold'
                    : 'bg-[#F5F5F5] hover:bg-[#EBEBEB] text-[#3D3D3D] font-medium'
                } min-h-[42px] rounded-xl px-3.5 py-2 text-[13px] inline-flex items-center gap-2 cursor-pointer transition-colors`}
              >
                <span>{category}</span>
                <span
                  className={`${
                    active
                      ? 'bg-white/15 text-white'
                      : 'bg-white text-[#6B6B6B] ring-1 ring-black/5'
                  } text-[11px] font-semibold px-1.5 py-0.5 rounded-md tabular-nums`}
                >
                  {categoryCounts[category] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-[290px] shrink-0">
          <MagnifyingGlassIcon
            className="size-4 text-[#6B6B6B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama inovasi..."
            aria-label="Cari nama inovasi"
            className="w-full min-h-[42px] bg-[#F5F5F5] focus:bg-white border border-[#E6E6E6] focus:border-[#0A6E61] rounded-xl pl-10 pr-10 py-2 text-[13.5px] text-[#1C1C1C] placeholder:text-[#6B6B6B] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus kata kunci pencarian"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 size-8 rounded-lg flex items-center justify-center text-[#6B6B6B] hover:text-[#1C1C1C] hover:bg-[#E6E6E6] cursor-pointer transition-colors"
            >
              <XMarkIcon className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>

      {isDefaultView ? (
        <div className="flex flex-col gap-10 sm:gap-12">
          {/* Lapisan 1: Dua Layanan Unggulan Teratas (ISTIMEWA & SOPACAK) */}
          <section className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <p className="label-kartu">Layanan Unggulan</p>
              <span className="text-[12px] font-medium text-[#6B6B6B] tabular-nums">
                {flagshipItems.length} inovasi prioritas
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {flagshipItems.map((item) => (
                <FlagshipCard
                  key={item.id}
                  item={item}
                  copied={copiedId === item.id}
                  onCopy={handleCopy}
                  onNavigate={props.onNavigate}
                  onOpenDetail={setSelectedDetailItem}
                />
              ))}
            </div>
          </section>

          {/* Lapisan 2: Portal & Navigasi Inti (03 - 04) */}
          <section className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <p className="label-kartu">Portal &amp; Navigasi Inti</p>
              <span className="text-[12px] font-medium text-[#6B6B6B] tabular-nums">
                03 – 04
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
              {corePortalItems.map((item) => (
                <StandardInovasiCard
                  key={item.id}
                  item={item}
                  copied={copiedId === item.id}
                  onCopy={handleCopy}
                  onNavigate={props.onNavigate}
                  onOpenDetail={setSelectedDetailItem}
                />
              ))}
            </div>
          </section>

          {/* Lapisan 3: Direktori Operasional & Survei (05 - 09) */}
          <section className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <p className="label-kartu">Direktori Operasional &amp; Survei</p>
              <span className="text-[12px] font-medium text-[#6B6B6B] tabular-nums">
                {operationalItems.length} aplikasi
              </span>
            </div>

            <div className="rounded-[28px] bg-white shadow-xs ring-1 ring-black/5 overflow-hidden divide-y divide-[#E6E6E6]">
              {operationalItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 sm:px-7 py-5 sm:py-6 hover:bg-[#F5F5F5]/70 transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                    <span className="text-[12px] font-semibold text-[#6B6B6B] tabular-nums w-6 shrink-0 pt-1 sm:pt-0">
                      {item.code}
                    </span>
                    <InovasiEmblem item={item} tone="neutral" size="sm" />
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[16px] font-semibold text-[#1C1C1C] leading-snug">
                          {item.name}
                        </h3>
                        <span className="chip">{item.category}</span>
                      </div>
                      <p className="text-[13.5px] text-[#3D3D3D] leading-relaxed">
                        {item.description}
                      </p>
                      <p className="text-[12.5px] text-[#6B6B6B] leading-relaxed line-clamp-1">
                        <span className="font-semibold text-[#1C1C1C]">Kegunaan:</span> {item.purpose}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 pl-9 sm:pl-0">
                    <DetailInfoButton
                      item={item}
                      onOpenDetail={setSelectedDetailItem}
                      variant="subtle"
                    />
                    <PrimaryInovasiAction
                      item={item}
                      onNavigate={props.onNavigate}
                      label={item.internalPageId ? `Buka ${item.name}` : 'Buka Tautan'}
                      styleClass="btn-white min-h-10 px-4"
                    />
                    <CopyLinkButton
                      item={item}
                      copied={copiedId === item.id}
                      onCopy={handleCopy}
                      variant="subtle"
                      compact
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : filteredItems.length > 0 ? (
        <section className="flex flex-col gap-4 min-h-[420px]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] font-medium text-[#3D3D3D] tabular-nums">
              Menampilkan <span className="font-semibold text-[#1C1C1C]">{filteredItems.length}</span> inovasi
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setSearchQuery('');
              }}
              className="text-[13px] font-semibold text-[#0A6E61] hover:text-[#1C1C1C] cursor-pointer transition-colors"
            >
              Reset filter
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {filteredItems.map((item) => (
              <StandardInovasiCard
                key={item.id}
                item={item}
                copied={copiedId === item.id}
                onCopy={handleCopy}
                onNavigate={props.onNavigate}
                onOpenDetail={setSelectedDetailItem}
                showFlagshipTag
              />
            ))}
          </div>
        </section>
      ) : (
        <section className="min-h-[420px] rounded-[28px] bg-white shadow-xs ring-1 ring-black/5 p-10 flex flex-col items-center justify-center text-center gap-3">
          <p className="text-[18px] font-semibold text-[#1C1C1C]">
            Inovasi Tidak Ditemukan
          </p>
          <p className="text-[14px] text-[#3D3D3D] max-w-[420px] leading-relaxed">
            Tidak ada inovasi yang cocok dengan kata kunci atau kategori yang dipilih.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Semua');
              setSearchQuery('');
            }}
            className="btn-brand mt-1"
          >
            Reset Filter
          </button>
        </section>
      )}

      {selectedDetailItem && (
        <InovasiDetailModal
          item={selectedDetailItem}
          copied={copiedId === selectedDetailItem.id}
          onCopy={handleCopy}
          onNavigate={props.onNavigate}
          onClose={() => setSelectedDetailItem(null)}
        />
      )}
    </SubpageLayout>
  );
}
