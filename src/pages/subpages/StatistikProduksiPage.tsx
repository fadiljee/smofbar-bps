import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Building2 as Factory,
  ChevronDown,
  Search,
  Sun as Sprout,
  Wrench as HardHat,
  X,
} from 'lucide-react';
import { ApiErrorCard, CardGridSkeleton, DynamicTeamCardGrid, SubpageLayout } from '../../components';
import { Dialog } from '../../components/ui/dialog';
import { LiquidGlassIcon } from '../../components/ui/liquid-glass-icon';
import {
  PRODUKSI_CATEGORIES,
  ProduksiCategory,
  ProduksiCategoryId,
  ProduksiPillarPhoto,
  SurveySubItem,
} from '../../data/produksiData';
import { useApiQuery } from '../../hooks';
import { resolvePageCards } from '../../lib/pageCards';
import { safeHref } from '../../lib/utils';
import { ApiPageDetail, ApiProductionPillar, ApiSlide, PageNavigationProps } from '../../types';

function CategoryIcon({ id, className }: { id: ProduksiCategoryId; className?: string }) {
  if (id === 'hayati') return <Sprout className={className} aria-hidden="true" />;
  if (id === 'mineral') return <HardHat className={className} aria-hidden="true" />;
  return <Factory className={className} aria-hidden="true" />;
}

function SurveyDirectoryRow({ item }: { item: SurveySubItem }) {
  const safeUrl = safeHref(item.href);
  return (
    <a
      href={safeUrl}
      target={safeUrl === '#' ? undefined : '_blank'}
      rel={safeUrl === '#' ? undefined : 'noopener noreferrer'}
      onClick={safeUrl === '#' ? (e) => e.preventDefault() : undefined}
      className="group flex items-start justify-between gap-3 px-4 py-3.5 hover:bg-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B63CE] transition-colors duration-150"
    >
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-fira font-semibold text-[12px] text-[#0A58CA] tracking-tight">
            {item.code}
          </span>
          <span className="text-[#526075]" aria-hidden="true">
            /
          </span>
          <span className="font-jakarta font-medium text-[12px] text-[#334155]">
            {item.period}
          </span>
        </div>
        <p className="font-jakarta font-semibold text-[13.5px] text-[#0F172A] group-hover:text-[#0A58CA] leading-snug transition-colors">
          {item.title}
        </p>
      </div>
      <ArrowUpRight
        className="size-4 text-[#526075] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#0A58CA] shrink-0 mt-1 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

export function StatistikProduksiPage(props: PageNavigationProps) {
  const pageRes = useApiQuery<ApiPageDetail>('/api/pages/statistik-produksi');
  const pillarsRes = useApiQuery<{ data: ApiProductionPillar[] }>('/api/production/pillars');
  const galleryRes = useApiQuery<{ data: ApiSlide[] }>(
    '/api/slides?contexts=produksi_hayati,produksi_mineral,produksi_industri'
  );

  const dynamicCards = useMemo(() => resolvePageCards(pageRes.data), [pageRes.data]);

  const categories: ProduksiCategory[] = useMemo(() => {
    const pillarsLoaded = pillarsRes.data !== null && !pillarsRes.error;
    const slidesLoaded = galleryRes.data !== null && !galleryRes.error;
    const apiPillars = pillarsRes.data?.data ?? [];
    const apiSlides = (galleryRes.data?.data ?? []).filter((s) => s.is_active !== false);
    const contextByCat: Record<ProduksiCategoryId, string> = {
      hayati: 'produksi_hayati',
      mineral: 'produksi_mineral',
      industri: 'produksi_industri',
    };

    const resolvePhotos = (
      catId: ProduksiCategoryId,
      fallbackPhotos: ProduksiPillarPhoto[]
    ): ProduksiPillarPhoto[] => {
      const matched = apiSlides.filter((s) => s.context === contextByCat[catId]);
      if (matched.length > 0) {
        return matched.map((s) => ({
          src: s.image_url,
          alt: s.title,
          title: s.title,
          caption: s.caption || s.title,
        }));
      }
      return slidesLoaded ? [] : fallbackPhotos;
    };

    if (apiPillars.length === 0) {
      if (pillarsLoaded) return [];
      return PRODUKSI_CATEGORIES.map((cat) => ({
        ...cat,
        photos: resolvePhotos(cat.id, cat.photos),
      }));
    }

    const idOrder: ProduksiCategoryId[] = ['hayati', 'mineral', 'industri'];
    return apiPillars.map((pillar, idx) => {
      const base = PRODUKSI_CATEGORIES[idx] ?? PRODUKSI_CATEGORIES[0];
      const catId = (idOrder[idx] ?? `pillar-${pillar.id}`) as ProduksiCategoryId;
      const activeSurveys = (pillar.surveys ?? []).filter((s) => s.is_active !== false);
      const items: SurveySubItem[] = activeSurveys.map((s) => ({
        id: `api-survey-${s.id}`,
        code: s.code || `S-${s.id}`,
        title: s.name,
        subGroup: pillar.name,
        period: 'Aktif',
        href: s.url || '#',
      }));
      return {
        ...base,
        id: catId,
        number: String(idx + 1).padStart(2, '0'),
        title: pillar.name,
        shortTitle: pillar.name,
        description:
          idx < PRODUKSI_CATEGORIES.length
            ? base.description
            : `Daftar survei dan kegiatan untuk pilar ${pillar.name}.`,
        subGroups: items.length > 0 ? [pillar.name] : [],
        items,
        photos: idx < idOrder.length ? resolvePhotos(idOrder[idx], base.photos) : [],
      };
    });
  }, [pillarsRes.data, pillarsRes.error, galleryRes.data, galleryRes.error]);

  const [activeCategory, setActiveCategory] = useState<ProduksiCategoryId | null>(null);
  const [renderedCategory, setRenderedCategory] = useState<ProduksiCategoryId>('hayati');
  const [pinnedCategory, setPinnedCategory] = useState<ProduksiCategoryId | null>(null);
  const [selectedSubGroup, setSelectedSubGroup] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [docFilter, setDocFilter] = useState<'ALL' | ProduksiCategoryId>('ALL');
  const [lightboxItem, setLightboxItem] = useState<{
    category: ProduksiCategory;
    photo: ProduksiPillarPhoto;
  } | null>(null);

  const documentationItems = useMemo(() => {
    const all = categories.flatMap((category) =>
      (category.photos ?? []).map((photo) => ({ category, photo }))
    );
    if (docFilter === 'ALL') return all;
    return all.filter((entry) => entry.category.id === docFilter);
  }, [categories, docFilter]);

  const closeTimerRef = useRef<number | null>(null);
  const switchTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (switchTimerRef.current !== null) {
      window.clearTimeout(switchTimerRef.current);
      switchTimerRef.current = null;
    }
  };

  const closeMegaMenu = () => {
    clearTimers();
    setPinnedCategory(null);
    setActiveCategory(null);
    setSelectedSubGroup('ALL');
    setSearchQuery('');
  };

  const isMegaOpen = activeCategory !== null;
  const currentCategoryObj =
    categories.find((cat) => cat.id === (activeCategory ?? renderedCategory)) ??
    categories[0];

  const handleMouseEnterCategory = (id: ProduksiCategoryId) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (pinnedCategory) return;

    if (!activeCategory) {
      setActiveCategory(id);
      setRenderedCategory(id);
      setSelectedSubGroup('ALL');
      setSearchQuery('');
    } else if (activeCategory !== id) {
      if (switchTimerRef.current !== null) {
        window.clearTimeout(switchTimerRef.current);
      }
      switchTimerRef.current = window.setTimeout(() => {
        setActiveCategory(id);
        setRenderedCategory(id);
        setSelectedSubGroup('ALL');
        setSearchQuery('');
      }, 65);
    }
  };

  const handleClickCategory = (id: ProduksiCategoryId) => {
    clearTimers();
    if (pinnedCategory === id && activeCategory === id) {
      setPinnedCategory(null);
      setActiveCategory(null);
    } else {
      setPinnedCategory(id);
      setActiveCategory(id);
      setRenderedCategory(id);
      setSelectedSubGroup('ALL');
      setSearchQuery('');
    }
  };

  const handleMouseLeaveWrapper = () => {
    if (switchTimerRef.current !== null) {
      window.clearTimeout(switchTimerRef.current);
      switchTimerRef.current = null;
    }
    if (!pinnedCategory) {
      closeTimerRef.current = window.setTimeout(() => {
        setActiveCategory(null);
        setSelectedSubGroup('ALL');
        setSearchQuery('');
      }, 140);
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isGroupedView = selectedSubGroup === 'ALL' && normalizedQuery === '';

  const filteredItems = useMemo(() => {
    if (!currentCategoryObj) return [];
    return currentCategoryObj.items.filter((item) => {
      const matchesGroup = selectedSubGroup === 'ALL' || item.subGroup === selectedSubGroup;
      const matchesQuery =
        normalizedQuery === '' ||
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.code.toLowerCase().includes(normalizedQuery) ||
        item.subGroup.toLowerCase().includes(normalizedQuery) ||
        item.period.toLowerCase().includes(normalizedQuery);
      return matchesGroup && matchesQuery;
    });
  }, [currentCategoryObj, selectedSubGroup, normalizedQuery]);

  const groupedSections = useMemo(() => {
    if (!isGroupedView || !currentCategoryObj) return [];
    return currentCategoryObj.subGroups
      .map((groupName) => ({
        groupName,
        items: currentCategoryObj.items.filter((item) => item.subGroup === groupName),
      }))
      .filter((group) => group.items.length > 0);
  }, [currentCategoryObj, isGroupedView]);

  const totalSurveys = categories.reduce((sum, cat) => sum + cat.items.length, 0);

  return (
    <SubpageLayout
      pageId="05"
      badgeText="Statistik Produksi · Hayati, Mineral & Industri"
      title={pageRes.data?.page.title || 'Statistik Produksi'}
      subtitle={
        pageRes.data?.page.subtitle ||
        "Tim Produksi: Haris Zirtana, SST., M.Sc. | Aulia Rahman Prayuza, S.ST. | Muhammad Ibnu Ma'ruf, S.Tr.Stat."
      }
      {...props}
    >
      {pillarsRes.loading && !pillarsRes.data && <CardGridSkeleton count={3} cols={3} pills={2} />}
      {pillarsRes.error && <ApiErrorCard message={pillarsRes.error} onRetry={pillarsRes.refetch} />}

      {!pillarsRes.loading && !pillarsRes.error && categories.length === 0 && (
        <article className="card text-[14px] text-[#526075]">
          Belum ada pilar atau survei statistik produksi yang aktif.
        </article>
      )}

      {categories.length > 0 && (
        <section
          className="w-full"
          onMouseLeave={handleMouseLeaveWrapper}
          aria-label="Direktori Survei Statistik Produksi"
        >
          <div className="bg-white border border-[#DCE5F0] rounded-[28px] shadow-sm ring-1 ring-black/5 overflow-hidden">
            <div className="px-5 sm:px-7 py-5 border-b border-[#DCE5F0] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1">
                <p className="font-fira font-semibold text-[12px] text-[#0A58CA]">
                  Direktori survei produksi ({totalSurveys} instrumen)
                </p>
                <h2 className="font-jakarta font-semibold text-[22px] sm:text-[24px] text-[#0F172A] tracking-tight">
                  Tiga Pilar Survei Statistik Produksi
                </h2>
              </div>
              <p className="font-jakarta text-[13px] text-[#526075]">
                Arahkan kursor atau pilih pilar untuk membuka daftar survei.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#DCE5F0]">
              {categories.map((category) => {
                const isOpen = activeCategory === category.id;
                const isPinned = pinnedCategory === category.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onMouseEnter={() => handleMouseEnterCategory(category.id)}
                    onClick={() => handleClickCategory(category.id)}
                    aria-expanded={isOpen}
                    className={`group relative text-left p-5 sm:p-6 min-h-[140px] flex flex-col justify-between gap-4 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B63CE] ${
                      isOpen ? 'bg-[#F4F7FB]' : 'bg-white hover:bg-[#F4F7FB]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 w-full">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-2 text-[#0A58CA]">
                          <CategoryIcon id={category.id} className="size-4 shrink-0" />
                          <span className="font-fira font-semibold text-[12px]">
                            Pilar {category.number}
                          </span>
                        </div>
                        <h3 className="font-jakarta font-semibold text-[17px] sm:text-[18px] text-[#0F172A] leading-snug">
                          {category.title}
                        </h3>
                        <p className="font-jakarta text-[12.5px] text-[#334155] leading-relaxed line-clamp-2">
                          {category.description}
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="font-jakarta font-semibold text-[28px] leading-none text-[#0F172A] tabular-nums">
                          {String(category.items.length).padStart(2, '0')}
                        </span>
                        <span className="block font-fira text-[12px] text-[#526075] mt-1">
                          Survei
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between w-full pt-2 text-[12.5px] font-jakarta font-bold text-[#0A58CA]">
                      <span>
                        {isOpen
                          ? isPinned
                            ? 'Panel terkunci (klik untuk tutup)'
                            : 'Menampilkan daftar survei'
                          : 'Buka daftar survei'}
                      </span>
                      <ChevronDown
                        className={`size-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#0F172A]' : 'text-[#526075]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 right-0 h-[3px] transition-opacity duration-200 ${
                        isOpen ? 'bg-[#0B63CE] opacity-100' : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {currentCategoryObj && (
              <div
                onMouseEnter={clearTimers}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isMegaOpen
                    ? 'grid-rows-[1fr] opacity-100 border-t border-[#DCE5F0]'
                    : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                }`}
              >
                <div className="overflow-hidden min-h-0">
                  <div
                    key={`header-${currentCategoryObj.id}`}
                    className="bg-[#F4F7FB] border-b border-[#DCE5F0] px-5 sm:px-7 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3 mega-header-animate">
                      <LiquidGlassIcon tone="dark" size="sm">
                        <CategoryIcon id={currentCategoryObj.id} className="size-4.5 text-[#BAE6FD]" />
                      </LiquidGlassIcon>
                      <div>
                        <h3 className="font-jakarta font-semibold text-[17px] text-[#0F172A]">
                          {currentCategoryObj.title}
                        </h3>
                        <p className="font-fira text-[12px] text-[#526075] tabular-nums">
                          Menampilkan {filteredItems.length} dari {currentCategoryObj.items.length} survei
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <div className="relative flex-1 sm:flex-initial sm:w-[260px]">
                        <Search
                          className="size-4 text-[#526075] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder={`Cari di ${currentCategoryObj.shortTitle}...`}
                          aria-label={`Cari survei di ${currentCategoryObj.shortTitle}`}
                          className="w-full min-h-[44px] bg-white border border-[#7A8CA3]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] rounded-xl pl-9 pr-9 py-2 text-[16px] sm:text-[13px] font-jakarta text-[#0F172A] placeholder:text-[#526075]"
                        />
                        {searchQuery && (
                          <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            aria-label="Hapus kata kunci pencarian"
                            className="absolute right-2 top-1/2 -translate-y-1/2 size-9 sm:size-7 rounded-[6px] flex items-center justify-center text-[#526075] hover:text-[#0F172A] hover:bg-[#E2E8F0] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
                          >
                            <X className="size-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={closeMegaMenu}
                        className="btn-white min-h-[44px] px-4 py-2 font-jakarta font-bold text-[12.5px] gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
                      >
                        <span>Tutup</span>
                        <X className="size-4 text-[#526075]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="bg-white border-b border-[#E2E8F0] px-5 sm:px-7 py-3 flex flex-wrap items-center gap-2">
                    <span className="font-fira font-semibold text-[12px] text-[#526075] mr-1">
                      Kelompok:
                    </span>
                    <button
                      type="button"
                      aria-pressed={selectedSubGroup === 'ALL'}
                      onClick={() => setSelectedSubGroup('ALL')}
                      className={`min-h-11 sm:min-h-9 font-jakarta font-bold text-[12px] px-3 py-1.5 rounded-xl cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] ${
                        selectedSubGroup === 'ALL'
                          ? 'bg-[#0F1E36] text-white'
                          : 'bg-[#F4F7FB] text-[#1E293B] border border-[#CBD5E1] hover:bg-[#E2E8F0]'
                      }`}
                    >
                      Semua ({currentCategoryObj.items.length})
                    </button>
                    {currentCategoryObj.subGroups.map((group) => {
                      const count = currentCategoryObj.items.filter(
                        (i) => i.subGroup === group
                      ).length;
                      const active = selectedSubGroup === group;
                      return (
                        <button
                          key={group}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedSubGroup(group)}
                          className={`min-h-11 sm:min-h-9 font-jakarta font-semibold text-[12px] px-3 py-1.5 rounded-xl cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] ${
                            active
                              ? 'bg-[#0F1E36] text-white'
                              : 'bg-[#F4F7FB] text-[#1E293B] border border-[#CBD5E1] hover:bg-[#E2E8F0]'
                          }`}
                        >
                          {group} ({count})
                        </button>
                      );
                    })}
                  </div>

                  <div
                    key={`dir-${currentCategoryObj.id}-${selectedSubGroup}`}
                    className="p-5 sm:p-7 bg-white"
                  >
                    {filteredItems.length === 0 ? (
                      <div className="py-10 px-4 text-center bg-[#F4F7FB] border border-[#DCE5F0] rounded-[20px] space-y-3">
                        <div className="space-y-1">
                          <p className="font-jakarta font-bold text-[#0F172A] text-[15px]">
                            Survei tidak ditemukan
                          </p>
                          <p className="font-jakarta text-[#334155] text-[13px]">
                            Tidak ada instrumen survei yang cocok dengan filter saat ini.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSubGroup('ALL');
                            setSearchQuery('');
                          }}
                          className="btn-brand min-h-[44px] font-jakarta font-bold text-[12.5px] px-4 py-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B63CE]"
                        >
                          Reset filter
                        </button>
                      </div>
                    ) : isGroupedView ? (
                      <div
                        className={
                          groupedSections.length === 3
                            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch'
                            : 'grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch'
                        }
                      >
                        {groupedSections.map((group, idx) => {
                          const isThreeColThird = groupedSections.length === 3 && idx === 2;
                          const isOddLastFullWidth =
                            groupedSections.length !== 3 &&
                            groupedSections.length % 2 === 1 &&
                            idx === groupedSections.length - 1;

                          return (
                            <div
                              key={group.groupName}
                              className={`border border-[#DCE5F0] rounded-[20px] overflow-hidden bg-white flex flex-col ${
                                isThreeColThird ? 'md:col-span-2 lg:col-span-1' : ''
                              } ${isOddLastFullWidth ? 'md:col-span-2' : ''}`}
                            >
                              <div className="bg-[#F4F7FB] border-b border-[#DCE5F0] px-4 py-2.5 flex items-center justify-between gap-2">
                                <h4 className="font-jakarta font-semibold text-[13px] text-[#0F172A]">
                                  {group.groupName}
                                </h4>
                                <span className="font-fira font-semibold text-[12px] text-[#526075] tabular-nums">
                                  {group.items.length} survei
                                </span>
                              </div>
                              <div
                                className={
                                  isOddLastFullWidth
                                    ? 'grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0]'
                                    : 'divide-y divide-[#E2E8F0] flex-1'
                                }
                              >
                                {group.items.map((item, itemIdx) => {
                                  const isOddLastRow =
                                    isOddLastFullWidth &&
                                    group.items.length > 1 &&
                                    group.items.length % 2 === 1 &&
                                    itemIdx === group.items.length - 1;
                                  return (
                                    <div
                                      key={item.id}
                                      className={`${
                                        isOddLastFullWidth ? 'border-b border-[#E2E8F0]' : ''
                                      } ${isOddLastRow ? 'md:col-span-2' : ''}`}
                                    >
                                      <SurveyDirectoryRow item={item} />
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="border border-[#DCE5F0] rounded-[20px] overflow-hidden bg-white">
                        <div
                          className={
                            filteredItems.length === 1
                              ? 'grid grid-cols-1 divide-y divide-[#E2E8F0]'
                              : 'grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0]'
                          }
                        >
                          {filteredItems.map((item, idx) => {
                            const isOddLastItem =
                              filteredItems.length > 1 &&
                              filteredItems.length % 2 === 1 &&
                              idx === filteredItems.length - 1;
                            return (
                              <div
                                key={item.id}
                                className={`border-b border-[#E2E8F0] ${
                                  isOddLastItem ? 'md:col-span-2' : ''
                                }`}
                              >
                                <SurveyDirectoryRow item={item} />
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="w-full" aria-label="Dokumentasi kegiatan Statistik Produksi per pilar">
        <div className="rounded-[28px] bg-white shadow-sm ring-1 ring-black/5 overflow-hidden">
          <div className="px-5 sm:px-7 py-5 border-b border-[#DCE5F0] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="label-kartu text-[#0A58CA]">Dokumentasi kegiatan tim produksi</p>
              <h2 className="font-display font-bold text-[22px] sm:text-[24px] text-[#0F172A] leading-tight">
                Dokumentasi Kegiatan per Pilar
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter dokumentasi berdasarkan pilar"
            >
              <button
                type="button"
                role="tab"
                aria-selected={docFilter === 'ALL'}
                onClick={() => setDocFilter('ALL')}
                className={`min-h-11 sm:min-h-9 rounded-xl px-3.5 py-1.5 text-[12.5px] font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                  docFilter === 'ALL'
                    ? 'bg-[#0F1E36] text-white'
                    : 'bg-[#F4F7FB] hover:bg-[#E2E8F0] text-[#1E293B]'
                }`}
              >
                <span>Semua Pilar</span>
                <span
                  className={`text-[12px] px-1.5 py-0.5 rounded-md tabular-nums ${
                    docFilter === 'ALL'
                      ? 'bg-white/15 text-white'
                      : 'bg-white text-[#526075] ring-1 ring-black/6'
                  }`}
                >
                  {categories.reduce((sum, c) => sum + (c.photos?.length ?? 0), 0)}
                </span>
              </button>

              {categories.map((cat) => {
                const active = docFilter === cat.id;
                const count = cat.photos?.length ?? 0;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDocFilter(cat.id)}
                    className={`min-h-11 sm:min-h-9 rounded-xl px-3.5 py-1.5 text-[12.5px] font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#0F1E36] text-white'
                        : 'bg-[#F4F7FB] hover:bg-[#E2E8F0] text-[#1E293B]'
                    }`}
                  >
                    <span className="tabular-nums">Pilar {cat.number}</span>
                    <span
                      className={`text-[12px] px-1.5 py-0.5 rounded-md tabular-nums ${
                        active
                          ? 'bg-white/15 text-white'
                          : 'bg-white text-[#526075] ring-1 ring-black/6'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {documentationItems.length === 0 ? (
            <div className="p-8 text-center text-[13.5px] text-[#526075]">
              Belum ada foto dokumentasi untuk filter ini.
            </div>
          ) : (
            <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {documentationItems.map(({ category, photo }) => (
                <article
                  key={`${category.id}-${photo.src}`}
                  className="group rounded-[22px] bg-white p-2.5 ring-1 ring-black/6 shadow-xs hover:shadow-card transition-shadow duration-200 flex flex-col gap-3"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem({ category, photo })}
                    aria-label={`Perbesar foto ${photo.title}`}
                    className="relative aspect-[16/10] w-full rounded-[12px] overflow-hidden bg-[#E2E8F0] ring-1 ring-inset ring-black/8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={640}
                      height={400}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                    <span className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-white text-[#0F172A] ring-1 ring-black/10 shadow-xs px-2.5 py-1 text-[12px] font-semibold tabular-nums">
                      <CategoryIcon id={category.id} className="size-3.5 text-[#0A58CA] shrink-0" />
                      <span>Pilar {category.number}</span>
                    </span>
                  </button>

                  <div className="px-2 pb-1.5 space-y-1.5">
                    <p className="text-[12px] font-semibold text-[#0A58CA]">
                      {category.shortTitle}
                    </p>
                    <h3 className="text-[15.5px] font-semibold text-[#0F172A] leading-snug">
                      {photo.title}
                    </h3>
                    {photo.caption && (
                      <p className="text-[13px] text-[#334155] leading-relaxed">
                        {photo.caption}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Dialog
        open={lightboxItem !== null}
        onClose={() => setLightboxItem(null)}
        title={lightboxItem?.photo.title || 'Pratinjau Foto'}
        description={
          lightboxItem
            ? `Pilar ${lightboxItem.category.number} · ${lightboxItem.category.shortTitle}`
            : ''
        }
        className="max-w-3xl"
      >
        {lightboxItem && (
          <div className="space-y-3">
            <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden bg-[#E2E8F0] ring-1 ring-inset ring-black/8">
              <img
                src={lightboxItem.photo.src}
                alt={lightboxItem.photo.alt}
                width={960}
                height={600}
                className="size-full object-cover"
              />
            </div>
            {lightboxItem.photo.caption && (
              <p className="text-[13.5px] text-[#334155] leading-relaxed">
                {lightboxItem.photo.caption}
              </p>
            )}
          </div>
        )}
      </Dialog>

      {dynamicCards.length > 0 && <DynamicTeamCardGrid cards={dynamicCards} />}
    </SubpageLayout>
  );
}
