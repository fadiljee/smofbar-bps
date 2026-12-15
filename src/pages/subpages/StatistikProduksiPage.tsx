import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRightIcon as ArrowUpRight,
  BuildingOffice2Icon as Factory,
  ChevronDownIcon as ChevronDown,
  MagnifyingGlassIcon as Search,
  SunIcon as Sprout,
  WrenchScrewdriverIcon as HardHat,
  XMarkIcon as X,
} from '@heroicons/react/24/outline';
import { ApiLinkButton, SubpageLayout } from '../../components';
import {
  PRODUKSI_CATEGORIES,
  ProduksiCategory,
  ProduksiCategoryId,
  ProduksiPillarPhoto,
  SurveySubItem,
} from '../../data/produksiData';
import { useApiQuery } from '../../hooks';
import { resolvePageCards } from '../../lib/pageCards';
import { ApiPageDetail, ApiProductionPillar, ApiSlide, PageNavigationProps } from '../../types';

function CategoryIcon({ id, className }: { id: ProduksiCategoryId; className?: string }) {
  if (id === 'hayati') return <Sprout className={className} />;
  if (id === 'mineral') return <HardHat className={className} />;
  return <Factory className={className} />;
}

function SurveyDirectoryRow({ item }: { item: SurveySubItem }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-start justify-between gap-3 px-4 py-3.5 hover:bg-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F9D8A] transition-colors duration-150"
    >
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-fira font-semibold text-[11px] text-[#0A6E61] tracking-tight">
            {item.code}
          </span>
          <span className="text-[#6B6B6B]" aria-hidden="true">
            /
          </span>
          <span className="font-jakarta font-medium text-[11.5px] text-[#3D3D3D]">
            {item.period}
          </span>
        </div>
        <p className="font-jakarta font-semibold text-[13.5px] text-[#1C1C1C] group-hover:text-[#0A6E61] leading-snug transition-colors">
          {item.title}
        </p>
      </div>
      <ArrowUpRight
        className="size-4 text-[#6B6B6B] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#0A6E61] shrink-0 mt-1 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
        description: idx < PRODUKSI_CATEGORIES.length ? base.description : `Daftar survei dan kegiatan untuk pilar ${pillar.name}.`,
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

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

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

  useEffect(() => {
    return () => clearTimers();
  }, []);

  useEffect(() => {
    if (activeCategory) {
      setRenderedCategory(activeCategory);
    }
  }, [activeCategory]);

  useEffect(() => {
    if (!activeCategory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMegaMenu();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCategory]);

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

  const handleMouseEnterMegaPanel = () => {
    clearTimers();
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
      badgeText="BERANDA / STATISTIK PRODUKSI  |  HAYATI, MINERAL & KONSTRUKSI, SERTA INDUSTRI"
      title={pageRes.data?.page.title || 'Statistik Produksi'}
      subtitle={
        pageRes.data?.page.subtitle ||
        "Tim Produksi: Haris Zirtana, SST., M.Sc.  |  Aulia Rahman Prayuza, S.ST.  |  Muhammad Ibnu Ma'ruf, S.Tr.Stat."
      }
      {...props}
    >
      <section
        className="w-full"
        onMouseLeave={handleMouseLeaveWrapper}
        data-node-id="1:667"
        aria-label="Direktori Survei Statistik Produksi"
      >
        <div className="bg-white border border-[#E6E6E6] rounded-[28px] shadow-sm ring-1 ring-black/5 overflow-hidden">
          {/* Editorial Header */}
          <div className="px-5 sm:px-7 py-5 border-b border-[#E6E6E6] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="font-fira font-bold text-[11px] text-[#0A6E61] tracking-wide uppercase">
                DIREKTORI SURVEI PRODUKSI ({totalSurveys} INSTRUMEN)
              </p>
              <h2 className="font-jakarta font-extrabold text-[22px] sm:text-[24px] text-[#1C1C1C] tracking-tight">
                Tiga Pilar Survei Statistik Produksi
              </h2>
            </div>
            <p className="font-jakarta text-[13px] text-[#3D3D3D]">
              Arahkan kursor atau klik salah satu pilar untuk membuka daftar survei.
            </p>
          </div>

          {/* 3 Editorial Pillar Triggers */}
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#E6E6E6]">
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
                  className={`group relative text-left p-5 sm:p-6 min-h-[140px] flex flex-col justify-between gap-4 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F9D8A] ${
                    isOpen ? 'bg-[#F5F5F5]' : 'bg-white hover:bg-[#F5F5F5]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 w-full">
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center gap-2 text-[#0A6E61]">
                        <CategoryIcon id={category.id} className="size-4 shrink-0" />
                        <span className="font-fira font-bold text-[10.5px] tracking-wide uppercase">
                          PILAR {category.number}
                        </span>
                      </div>
                      <h3 className="font-jakarta font-extrabold text-[17px] sm:text-[18px] text-[#1C1C1C] leading-snug">
                        {category.title}
                      </h3>
                      <p className="font-jakarta text-[12.5px] text-[#3D3D3D] leading-relaxed line-clamp-2">
                        {category.description}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-jakarta font-extrabold text-[28px] leading-none text-[#1C1C1C] tabular-nums">
                        {String(category.items.length).padStart(2, '0')}
                      </span>
                      <span className="block font-fira text-[10px] text-[#3D3D3D] mt-1">
                        SURVEI
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between w-full pt-2 text-[12.5px] font-jakarta font-bold text-[#0A6E61]">
                    <span>
                      {isOpen
                        ? isPinned
                          ? 'Panel Terkunci (Klik untuk tutup)'
                          : 'Menampilkan daftar survei'
                        : 'Buka daftar survei'}
                    </span>
                    <ChevronDown
                      className={`size-4 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#1C1C1C]' : 'text-[#3D3D3D]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Active bottom state indicator */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[3px] transition-opacity duration-200 ${
                      isOpen ? 'bg-[#0A6E61] opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Integrated Expandable Mega Menu Panel */}
          {currentCategoryObj && (
          <div
            onMouseEnter={handleMouseEnterMegaPanel}
            className={`grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isMegaOpen
                ? 'grid-rows-[1fr] opacity-100 border-t border-[#E6E6E6]'
                : 'grid-rows-[0fr] opacity-0 pointer-events-none'
            }`}
          >
            <div className="overflow-hidden min-h-0">
              {/* Clean Toolbar */}
              <div
                key={`header-${currentCategoryObj.id}`}
                className="bg-[#F5F5F5] border-b border-[#E6E6E6] px-5 sm:px-7 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 mega-header-animate">
                  <div className="size-9 rounded-xl bg-[#1C1C1C] text-[#4DB6AC] flex items-center justify-center shrink-0">
                    <CategoryIcon id={currentCategoryObj.id} className="size-4.5" />
                  </div>
                  <div>
                    <h3 className="font-jakarta font-extrabold text-[17px] text-[#1C1C1C]">
                      {currentCategoryObj.title}
                    </h3>
                    <p className="font-fira text-[11px] text-[#3D3D3D] tabular-nums">
                      Menampilkan {filteredItems.length} dari {currentCategoryObj.items.length} survei
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative flex-1 sm:flex-initial sm:w-[260px]">
                    <Search
                      className="size-4 text-[#3D3D3D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={`Cari di ${currentCategoryObj.shortTitle}...`}
                      aria-label={`Cari survei di ${currentCategoryObj.shortTitle}`}
                      className="w-full min-h-[44px] bg-white border border-[#E6E6E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A] rounded-xl pl-9 pr-9 py-2 text-[13px] font-jakarta text-[#1C1C1C] placeholder:text-[#3D3D3D]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Hapus kata kunci pencarian"
                        className="absolute right-2 top-1/2 -translate-y-1/2 size-9 sm:size-7 rounded-[6px] flex items-center justify-center text-[#3D3D3D] hover:text-[#1C1C1C] hover:bg-[#F0F0F0] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A]"
                      >
                        <X className="size-3.5" />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={closeMegaMenu}
                    className="min-h-[44px] bg-white hover:bg-[#F0F0F0] border border-[#E6E6E6] text-[#1C1C1C] rounded-xl px-4 py-2 font-jakarta font-bold text-[12.5px] flex items-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A]"
                  >
                    <span>Tutup</span>
                    <X className="size-4 text-[#3D3D3D]" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Sub-Group Filter Strip */}
              <div className="bg-white border-b border-[#F0F0F0] px-5 sm:px-7 py-3 flex flex-wrap items-center gap-2">
                <span className="font-fira font-bold text-[10.5px] text-[#3D3D3D] mr-1 uppercase">
                  KELOMPOK:
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedSubGroup('ALL')}
                  className={`min-h-11 sm:min-h-9 font-jakarta font-bold text-[12px] px-3 py-1.5 rounded-xl cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A] ${
                    selectedSubGroup === 'ALL'
                      ? 'bg-[#1C1C1C] text-white'
                      : 'bg-[#F5F5F5] text-[#3D3D3D] border border-[#E6E6E6] hover:bg-[#F0F0F0]'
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
                      onClick={() => setSelectedSubGroup(group)}
                      className={`min-h-11 sm:min-h-9 font-jakarta font-semibold text-[12px] px-3 py-1.5 rounded-xl cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A] ${
                        active
                          ? 'bg-[#1C1C1C] text-white'
                          : 'bg-[#F5F5F5] text-[#3D3D3D] border border-[#E6E6E6] hover:bg-[#F0F0F0]'
                      }`}
                    >
                      {group} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Directory Content: Grouped when unfiltered, flat list when filtered */}
              <div
                key={`dir-${currentCategoryObj.id}-${selectedSubGroup}`}
                className="p-5 sm:p-7 bg-white"
              >
                {filteredItems.length === 0 ? (
                  <div className="py-10 px-4 text-center bg-[#F5F5F5] border border-[#E6E6E6] rounded-[20px] space-y-3">
                    <div className="space-y-1">
                      <p className="font-jakarta font-bold text-[#1C1C1C] text-[15px]">
                        Survei tidak ditemukan
                      </p>
                      <p className="font-jakarta text-[#3D3D3D] text-[13px]">
                        Tidak ada instrumen survei yang cocok dengan filter saat ini.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSubGroup('ALL');
                        setSearchQuery('');
                      }}
                      className="min-h-[44px] bg-[#0A6E61] hover:bg-[#1C1C1C] text-white font-jakarta font-bold text-[12.5px] px-4 py-2 rounded-xl cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F9D8A]"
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
                          className={`border border-[#E6E6E6] rounded-[20px] overflow-hidden bg-white flex flex-col ${
                            isThreeColThird ? 'md:col-span-2 lg:col-span-1' : ''
                          } ${isOddLastFullWidth ? 'md:col-span-2' : ''}`}
                        >
                          <div className="bg-[#F5F5F5] border-b border-[#E6E6E6] px-4 py-2.5 flex items-center justify-between gap-2">
                            <h4 className="font-jakarta font-extrabold text-[13px] text-[#1C1C1C]">
                              {group.groupName}
                            </h4>
                            <span className="font-fira font-bold text-[10.5px] text-[#3D3D3D] tabular-nums">
                              {group.items.length} survei
                            </span>
                          </div>
                          <div
                            className={
                              isOddLastFullWidth
                                ? 'grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#F0F0F0]'
                                : 'divide-y divide-[#F0F0F0] flex-1'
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
                                    isOddLastFullWidth ? 'border-b border-[#F0F0F0]' : ''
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
                  <div className="border border-[#E6E6E6] rounded-[20px] overflow-hidden bg-white">
                    <div
                      className={
                        filteredItems.length === 1
                          ? 'grid grid-cols-1 divide-y divide-[#F0F0F0]'
                          : 'grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#F0F0F0]'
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
                            className={`border-b border-[#F0F0F0] ${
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

      {/* SECTION 02 / DOKUMENTASI KEGIATAN PER PILAR */}
      <section className="w-full" aria-label="Dokumentasi kegiatan Statistik Produksi per pilar">
        <div className="rounded-[28px] bg-white shadow-sm ring-1 ring-black/5 overflow-hidden">
          <div className="px-5 sm:px-7 py-5 border-b border-[#E6E6E6] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="label-kartu text-[#0A6E61]">DOKUMENTASI KEGIATAN TIM PRODUKSI</p>
              <h2 className="font-display font-bold text-[22px] sm:text-[24px] text-[#1C1C1C] leading-tight">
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
                    ? 'bg-[#1C1C1C] text-white'
                    : 'bg-[#F5F5F5] hover:bg-[#EBEBEB] text-[#3D3D3D]'
                }`}
              >
                <span>Semua Pilar</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-md tabular-nums ${
                    docFilter === 'ALL'
                      ? 'bg-white/15 text-white'
                      : 'bg-white text-[#6B6B6B] ring-1 ring-black/5'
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
                        ? 'bg-[#1C1C1C] text-white'
                        : 'bg-[#F5F5F5] hover:bg-[#EBEBEB] text-[#3D3D3D]'
                    }`}
                  >
                    <span className="tabular-nums">Pilar {cat.number}</span>
                    <span
                      className={`text-[11px] px-1.5 py-0.5 rounded-md tabular-nums ${
                        active
                          ? 'bg-white/15 text-white'
                          : 'bg-white text-[#6B6B6B] ring-1 ring-black/5'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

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
                  className="relative aspect-[16/10] w-full rounded-[12px] overflow-hidden bg-[#EBEBEB] ring-1 ring-inset ring-black/8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/92 backdrop-blur-xs text-[#1C1C1C] ring-1 ring-black/8 px-2.5 py-1 text-[11px] font-semibold tabular-nums">
                    <CategoryIcon id={category.id} className="size-3.5 text-[#0A6E61] shrink-0" />
                    <span>PILAR {category.number}</span>
                  </span>
                </button>

                <div className="px-2 pb-1.5 space-y-1.5">
                  <p className="text-[11.5px] font-semibold text-[#0A6E61]">
                    {category.shortTitle}
                  </p>
                  <h3 className="text-[15.5px] font-semibold text-[#1C1C1C] leading-snug">
                    {photo.title}
                  </h3>
                  {photo.caption && (
                    <p className="text-[13px] text-[#3D3D3D] leading-relaxed">
                      {photo.caption}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.photo.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#1C1C1C]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-[28px] bg-white p-3 sm:p-4 shadow-float ring-1 ring-black/10 space-y-3"
          >
            <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden bg-[#EBEBEB] ring-1 ring-inset ring-black/8">
              <img
                src={lightboxItem.photo.src}
                alt={lightboxItem.photo.alt}
                className="size-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Tutup pratinjau foto"
                className="absolute top-3 right-3 size-11 sm:size-9 rounded-full bg-white/92 hover:bg-white text-[#1C1C1C] ring-1 ring-black/10 shadow-xs flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="px-2 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-0.5">
                <p className="text-[11.5px] font-semibold text-[#0A6E61] tabular-nums">
                  PILAR {lightboxItem.category.number} · {lightboxItem.category.shortTitle}
                </p>
                <h3 className="text-[17px] font-semibold text-[#1C1C1C]">
                  {lightboxItem.photo.title}
                </h3>
                {lightboxItem.photo.caption && (
                  <p className="text-[13px] text-[#3D3D3D]">{lightboxItem.photo.caption}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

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
