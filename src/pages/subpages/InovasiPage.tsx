import React, { useMemo, useState } from 'react';
import {
  ArrowRightIcon as ArrowRight,
  ArrowUpRightIcon as ArrowUpRight,
  BookOpenIcon as BookOpen,
  BuildingOffice2Icon as Building2,
  ChartBarIcon as Activity,
  CheckIcon as Check,
  DevicePhoneMobileIcon as Smartphone,
  DocumentDuplicateIcon as Copy,
  DocumentTextIcon as FileText,
  FaceSmileIcon as Smile,
  GlobeAltIcon as Globe,
  MagnifyingGlassIcon as Search,
  MapIcon as Compass,
  Squares2X2Icon as LayoutGrid,
  XMarkIcon as X,
} from '@heroicons/react/24/outline';
import { SubpageLayout } from '../../components';
import {
  INOVASI_CATEGORIES,
  INOVASI_ITEMS,
  InovasiCategory,
  InovasiIconKey,
  InovasiItem,
} from '../../data/inovasiData';
import { PageNavigationProps } from '../../types';

function renderInovasiIcon(iconKey: InovasiIconKey, className = 'size-5') {
  switch (iconKey) {
    case 'smile':
      return <Smile className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'layout':
      return <LayoutGrid className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'file-text':
      return <FileText className={className} aria-hidden="true" />;
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'book-open':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'activity':
      return <Activity className={className} aria-hidden="true" />;
  }
}

function InovasiEmblem({
  item,
  size = 'md',
  darkSurface = false,
}: {
  item: InovasiItem;
  size?: 'lg' | 'md';
  darkSurface?: boolean;
}) {
  const dimensionClass = size === 'lg' ? 'size-16' : 'size-12';
  const iconClass = size === 'lg' ? 'size-8 text-[#1C1C1C]' : 'size-5 text-[#0F9D8A]';
  const surfaceClass = darkSurface
    ? 'bg-[#4DB6AC] border-[#86CDB9]'
    : 'bg-[#DDF1EC] border-[#4DB6AC]';

  if (item.logoSrc) {
    return (
      <div
        className={`${dimensionClass} rounded-full border ${surfaceClass} overflow-hidden shrink-0 flex items-center justify-center p-1`}
      >
        <img
          src={item.logoSrc}
          alt={`Logo ${item.name}`}
          width={64}
          height={64}
          loading="lazy"
          className="size-full object-contain rounded-full"
        />
      </div>
    );
  }

  return (
    <div
      className={`${dimensionClass} rounded-full border ${surfaceClass} shrink-0 flex items-center justify-center`}
    >
      {renderInovasiIcon(item.iconKey, iconClass)}
    </div>
  );
}

export function InovasiPage(props: PageNavigationProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | InovasiCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isDefaultView = selectedCategory === 'Semua' && normalizedQuery === '';

  const filteredItems = useMemo(() => {
    return INOVASI_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchesQuery =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, normalizedQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: INOVASI_ITEMS.length };
    for (const item of INOVASI_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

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

  const flagshipItem = INOVASI_ITEMS[0];
  const topStackItems = INOVASI_ITEMS.slice(1, 3);
  const gridItems = INOVASI_ITEMS.slice(3);

  const renderPrimaryAction = (item: InovasiItem, variant: 'flagship' | 'compact' | 'card') => {
    if (item.internalPageId) {
      return (
        <button
          type="button"
          onClick={() => props.onNavigate(item.internalPageId!)}
          className={`${
            variant === 'compact' ? 'min-h-[44px] px-[14px]' : 'flex-1 min-h-[44px] px-[16px]'
          } group bg-[#0F9D8A] hover:bg-[#1C1C1C] rounded-xl py-[10px] font-jakarta font-bold text-[13px] text-[#FFFFFF] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F9D8A]`}
        >
          <span>Buka {item.name}</span>
          <ArrowRight
            className="size-3.5 text-[#4DB6AC] transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      );
    }

    if (variant === 'flagship') {
      return (
        <a
          href={item.href}
          target="_blank"
          rel="noreferrer"
          className="group bg-[#4DB6AC] hover:bg-[#86CDB9] min-h-[46px] rounded-xl px-[20px] py-[12px] inline-flex items-center gap-2 font-jakarta font-bold text-[14px] text-[#1C1C1C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1C1C] focus-visible:ring-[#4DB6AC]"
        >
          <span>Buka {item.name}</span>
          <ArrowUpRight
            className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      );
    }

    return (
      <a
        href={item.href}
        target="_blank"
        rel="noreferrer"
        className={`${
          variant === 'compact' ? 'min-h-[44px] px-[14px]' : 'flex-1 min-h-[44px] px-[16px]'
        } group bg-[#0F9D8A] hover:bg-[#1C1C1C] rounded-xl py-[10px] font-jakarta font-bold text-[13px] text-[#FFFFFF] inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F9D8A]`}
      >
        <span>Buka Tautan</span>
        <ArrowUpRight
          className="size-3.5 text-[#4DB6AC] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    );
  };

  return (
    <SubpageLayout
      pageId="13"
      badgeText="13 / INOVASI DIGITAL BPS KABUPATEN BANGKA BARAT"
      title="Inovasi"
      subtitle="Kumpulan tautan aplikasi dan inovasi layanan digital BPS Kabupaten Bangka Barat."
      headerRight={
        <div className="bg-[#0F9D8A] border border-[#3D3D3D] rounded-[10px] px-4 py-2.5 flex items-center gap-3">
          <span className="font-jakarta font-extrabold text-[22px] text-[#4DB6AC] tabular-nums">
            {INOVASI_ITEMS.length}
          </span>
          <span className="font-fira font-medium text-[11px] text-[#DDF1EC] leading-tight">
            INOVASI &amp; APLIKASI
            <br />
            TERHUBUNG
          </span>
        </div>
      }
      {...props}
    >
      {/* Interactive Category Filter & Search Toolbar */}
      <section className="bg-white border border-[#E6E6E6] rounded-[28px] shadow-sm ring-1 ring-black/5 p-4 sm:p-[18px] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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
                    ? 'bg-[#1C1C1C] text-[#FFFFFF] border-[#1C1C1C] font-bold'
                    : 'bg-[#F5F5F5] hover:bg-[#F0F0F0] text-[#1C1C1C] border-[#E6E6E6] font-semibold'
                } border min-h-[44px] rounded-xl px-3.5 py-2 font-jakarta text-[12.5px] inline-flex items-center gap-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A]`}
              >
                <span>{category}</span>
                <span
                  className={`${
                    active ? 'bg-[#0F9D8A] text-[#4DB6AC]' : 'bg-white text-[#3D3D3D]'
                  } font-fira text-[11px] px-1.5 py-0.5 rounded-[5px] tabular-nums`}
                >
                  {categoryCounts[category] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-[290px] shrink-0">
          <Search
            className="size-4 text-[#3D3D3D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama inovasi..."
            aria-label="Cari nama inovasi"
            className="w-full min-h-[44px] bg-[#F5F5F5] focus:bg-white border border-[#E6E6E6] focus:border-[#0F9D8A] rounded-xl pl-10 pr-10 py-2 font-jakarta text-[13px] text-[#1C1C1C] placeholder:text-[#3D3D3D] focus:outline-none focus:ring-2 focus:ring-[#0F9D8A]/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus kata kunci pencarian"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] rounded-[6px] flex items-center justify-center text-[#3D3D3D] hover:text-[#1C1C1C] hover:bg-[#E6E6E6] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>

      {isDefaultView ? (
        <>
          {/* Asymmetric Top Bento: Flagship Spotlight (7 cols) + Hairline 2-Row Stack (5 cols) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-[20px] items-stretch w-full">
            {/* Left (7 cols): Flagship Spotlight - ISTIMEWA */}
            <div className="lg:col-span-7 bg-[#1C1C1C] border border-[#262626] rounded-[28px] shadow-sm ring-1 ring-black/5 p-[24px] sm:p-[28px] flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-5">
                <div className="flex items-start justify-between gap-4">
                  <InovasiEmblem item={flagshipItem} size="lg" darkSurface />
                  <span className="font-fira font-bold text-[11px] text-[#4DB6AC] bg-[#0F9D8A] border border-[#3D3D3D] rounded-[6px] px-2.5 py-1 tabular-nums">
                    {flagshipItem.code} / INOVASI UNGGULAN
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="font-fira font-medium text-[11px] text-[#DDF1EC] tracking-[0.6px]">
                    {flagshipItem.category.toUpperCase()}
                  </p>
                  <h2 className="font-jakarta font-extrabold text-[26px] sm:text-[30px] text-[#FFFFFF] tracking-[-0.6px]">
                    {flagshipItem.name}
                  </h2>
                  <p className="font-jakarta font-normal text-[14.5px] leading-[23px] text-[#DDF1EC] max-w-[540px]">
                    {flagshipItem.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#262626]">
                {renderPrimaryAction(flagshipItem, 'flagship')}
                <button
                  type="button"
                  onClick={() => handleCopy(flagshipItem)}
                  className="bg-[#0F9D8A] hover:bg-[#0F9D8A] border border-[#3D3D3D] min-h-[46px] rounded-xl px-[16px] py-[12px] font-jakarta font-semibold text-[13px] text-[#FFFFFF] inline-flex items-center gap-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DB6AC]"
                >
                  {copiedId === flagshipItem.id ? (
                    <>
                      <Check className="size-4 text-[#4DB6AC]" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-4 text-[#DDF1EC]" aria-hidden="true" />
                      <span>Salin Tautan</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right (5 cols): Unified Hairline-Divided 2-Row Stack (All in 1 PST & SMOFBAR) */}
            <div className="lg:col-span-5 bg-white border border-[#E6E6E6] rounded-[28px] shadow-sm ring-1 ring-black/5 overflow-hidden flex flex-col divide-y divide-[#E6E6E6]">
              {topStackItems.map((item) => (
                <div
                  key={item.id}
                  className="flex-1 p-[22px] flex flex-col justify-between gap-4 hover:bg-[#F5F5F5]/70 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <InovasiEmblem item={item} size="md" />
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="font-fira font-bold text-[10.5px] text-[#0F9D8A] tabular-nums">
                        {item.code} / {item.category.toUpperCase()}
                      </span>
                      <h3 className="font-jakarta font-bold text-[19px] text-[#1C1C1C] leading-snug">
                        {item.name}
                      </h3>
                      <p className="font-jakarta font-normal text-[13px] leading-[20px] text-[#3D3D3D]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {renderPrimaryAction(item, 'compact')}
                    <button
                      type="button"
                      onClick={() => handleCopy(item)}
                      aria-label={`Salin tautan ${item.name}`}
                      className="bg-white hover:bg-[#F0F0F0] border border-[#9B9B9B] min-h-[44px] rounded-xl px-3 py-2 font-jakarta font-semibold text-[12.5px] text-[#0F9D8A] inline-flex items-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A]"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="size-3.5 text-[#0F9D8A]" aria-hidden="true" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" aria-hidden="true" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Structured 6-Item Grid (2 Balanced Rows of 3) */}
          <section className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-fira font-bold text-[11px] text-[#0F9D8A] tracking-[0.8px]">
                DIREKTORI INOVASI LAINNYA (04 - 09)
              </p>
              <span className="font-fira text-[11px] text-[#3D3D3D] tabular-nums">
                {gridItems.length} APLIKASI &amp; LAYANAN
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[18px]">
              {gridItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#E6E6E6] hover:border-[#9B9B9B] rounded-[28px] shadow-sm ring-1 ring-black/5 p-[22px] flex flex-col justify-between gap-5 transition-colors"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-3">
                      <InovasiEmblem item={item} size="md" />
                      <span className="font-fira font-bold text-[10.5px] text-[#0F9D8A] bg-[#F0F0F0] border border-[#E6E6E6] rounded-[6px] px-2.5 py-1 tabular-nums">
                        {item.code} / {item.category.toUpperCase()}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-jakarta font-bold text-[18px] text-[#1C1C1C] leading-snug">
                        {item.name}
                      </h3>
                      <p className="font-jakarta font-normal text-[13.5px] leading-[21px] text-[#3D3D3D]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-[#E6E6E6]">
                    {renderPrimaryAction(item, 'card')}
                    <button
                      type="button"
                      onClick={() => handleCopy(item)}
                      aria-label={`Salin tautan ${item.name}`}
                      className="bg-white hover:bg-[#F0F0F0] border border-[#9B9B9B] min-h-[44px] rounded-xl px-3 py-2 font-jakarta font-semibold text-[12.5px] text-[#0F9D8A] inline-flex items-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A]"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="size-3.5 text-[#0F9D8A]" aria-hidden="true" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" aria-hidden="true" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : filteredItems.length > 0 ? (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[18px]">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#E6E6E6] hover:border-[#9B9B9B] rounded-[28px] shadow-sm ring-1 ring-black/5 p-[22px] flex flex-col justify-between gap-5 transition-colors"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <InovasiEmblem item={item} size="md" />
                  <span className="font-fira font-bold text-[10.5px] text-[#0F9D8A] bg-[#F0F0F0] border border-[#E6E6E6] rounded-[6px] px-2.5 py-1 tabular-nums">
                    {item.code} / {item.category.toUpperCase()}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-jakarta font-bold text-[18px] text-[#1C1C1C] leading-snug">
                    {item.name}
                  </h3>
                  <p className="font-jakarta font-normal text-[13.5px] leading-[21px] text-[#3D3D3D]">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-[#E6E6E6]">
                {renderPrimaryAction(item, 'card')}
                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  aria-label={`Salin tautan ${item.name}`}
                  className="bg-white hover:bg-[#F0F0F0] border border-[#9B9B9B] min-h-[44px] rounded-xl px-3 py-2 font-jakarta font-semibold text-[12.5px] text-[#0F9D8A] inline-flex items-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A]"
                >
                  {copiedId === item.id ? (
                    <>
                      <Check className="size-3.5 text-[#0F9D8A]" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" aria-hidden="true" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </section>
      ) : (
        <section className="bg-white border border-[#E6E6E6] rounded-[28px] shadow-sm ring-1 ring-black/5 p-10 flex flex-col items-center justify-center text-center gap-3">
          <p className="font-jakarta font-bold text-[17px] text-[#1C1C1C]">
            Inovasi Tidak Ditemukan
          </p>
          <p className="font-jakarta text-[13.5px] text-[#3D3D3D] max-w-[420px]">
            Tidak ada inovasi yang cocok dengan kata kunci atau kategori yang dipilih.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Semua');
              setSearchQuery('');
            }}
            className="bg-[#0F9D8A] hover:bg-[#1C1C1C] min-h-[44px] rounded-xl px-4 py-2 font-jakarta font-bold text-[13px] text-white cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A]"
          >
            Reset Filter
          </button>
        </section>
      )}
    </SubpageLayout>
  );
}
