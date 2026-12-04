import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Factory,
  HardHat,
  Search,
  Sprout,
  X,
} from 'lucide-react';
import { SubpageLayout } from '../../components';
import {
  PRODUKSI_CATEGORIES,
  ProduksiCategoryId,
  SurveySubItem,
} from '../../data/produksiData';
import { PageNavigationProps } from '../../types';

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
      rel="noreferrer"
      className="group flex items-start justify-between gap-3 px-4 py-3.5 hover:bg-[#f4f7f6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#134f5c] transition-colors duration-150"
    >
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-fira font-semibold text-[11px] text-[#134f5c] tracking-tight">
            {item.code}
          </span>
          <span className="text-[#8fa4a8]" aria-hidden="true">
            /
          </span>
          <span className="font-jakarta font-medium text-[11.5px] text-[#546a70]">
            {item.period}
          </span>
        </div>
        <p className="font-jakarta font-semibold text-[13.5px] text-[#0e1d21] group-hover:text-[#134f5c] leading-snug transition-colors">
          {item.title}
        </p>
      </div>
      <ArrowUpRight
        className="size-4 text-[#8fa4a8] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#134f5c] shrink-0 mt-1 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

export function StatistikProduksiPage(props: PageNavigationProps) {
  const [activeCategory, setActiveCategory] = useState<ProduksiCategoryId | null>(null);
  const [renderedCategory, setRenderedCategory] = useState<ProduksiCategoryId>('hayati');
  const [pinnedCategory, setPinnedCategory] = useState<ProduksiCategoryId | null>(null);
  const [selectedSubGroup, setSelectedSubGroup] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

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
    PRODUKSI_CATEGORIES.find((cat) => cat.id === (activeCategory ?? renderedCategory)) ??
    PRODUKSI_CATEGORIES[0];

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
    if (!isGroupedView) return [];
    return currentCategoryObj.subGroups
      .map((groupName) => ({
        groupName,
        items: currentCategoryObj.items.filter((item) => item.subGroup === groupName),
      }))
      .filter((group) => group.items.length > 0);
  }, [currentCategoryObj, isGroupedView]);

  const totalSurveys = PRODUKSI_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0);

  return (
    <SubpageLayout
      pageId="05"
      badgeText="BERANDA / STATISTIK PRODUKSI  |  HAYATI, MINERAL & KONSTRUKSI, SERTA INDUSTRI"
      title="Statistik Produksi"
      subtitle="Tim Produksi: Haris Zirtana, SST., M.Sc.  |  Aulia Rahman Prayuza, S.ST.  |  Muhammad Ibnu Ma'ruf, S.Tr.Stat."
      {...props}
    >
      <section
        className="w-full"
        onMouseLeave={handleMouseLeaveWrapper}
        data-node-id="1:667"
        aria-label="Direktori Survei Statistik Produksi"
      >
        <div className="bg-white border border-[#d6e0de] rounded-[16px] overflow-hidden">
          {/* Editorial Header */}
          <div className="px-5 sm:px-7 py-5 border-b border-[#e2eae8] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="font-fira font-bold text-[11px] text-[#134f5c] tracking-wide uppercase">
                DIREKTORI SURVEI PRODUKSI ({totalSurveys} INSTRUMEN)
              </p>
              <h2 className="font-jakarta font-extrabold text-[22px] sm:text-[24px] text-[#0e1d21] tracking-tight">
                Tiga Pilar Survei Statistik Produksi
              </h2>
            </div>
            <p className="font-jakarta text-[13px] text-[#546a70]">
              Arahkan kursor atau klik salah satu pilar untuk membuka daftar survei.
            </p>
          </div>

          {/* 3 Editorial Pillar Triggers */}
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#e2eae8]">
            {PRODUKSI_CATEGORIES.map((category) => {
              const isOpen = activeCategory === category.id;
              const isPinned = pinnedCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onMouseEnter={() => handleMouseEnterCategory(category.id)}
                  onClick={() => handleClickCategory(category.id)}
                  aria-expanded={isOpen}
                  className={`group relative text-left p-5 sm:p-6 min-h-[140px] flex flex-col justify-between gap-4 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#134f5c] ${
                    isOpen ? 'bg-[#f4f7f6]' : 'bg-white hover:bg-[#f7f9f8]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 w-full">
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center gap-2 text-[#134f5c]">
                        <CategoryIcon id={category.id} className="size-4 shrink-0" />
                        <span className="font-fira font-bold text-[10.5px] tracking-wide uppercase">
                          PILAR {category.number}
                        </span>
                      </div>
                      <h3 className="font-jakarta font-extrabold text-[17px] sm:text-[18px] text-[#0e1d21] leading-snug">
                        {category.title}
                      </h3>
                      <p className="font-jakarta text-[12.5px] text-[#546a70] leading-relaxed line-clamp-2">
                        {category.description}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-jakarta font-extrabold text-[28px] leading-none text-[#0c343d] tabular-nums">
                        {String(category.items.length).padStart(2, '0')}
                      </span>
                      <span className="block font-fira text-[10px] text-[#546a70] mt-1">
                        SURVEI
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between w-full pt-2 text-[12.5px] font-jakarta font-bold text-[#134f5c]">
                    <span>
                      {isOpen
                        ? isPinned
                          ? 'Panel Terkunci (Klik untuk tutup)'
                          : 'Menampilkan daftar survei'
                        : 'Buka daftar survei'}
                    </span>
                    <ChevronDown
                      className={`size-4 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#0c343d]' : 'text-[#546a70]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Active bottom state indicator */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[3px] transition-opacity duration-200 ${
                      isOpen ? 'bg-[#134f5c] opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Integrated Expandable Mega Menu Panel */}
          <div
            onMouseEnter={handleMouseEnterMegaPanel}
            className={`grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isMegaOpen
                ? 'grid-rows-[1fr] opacity-100 border-t border-[#d6e0de]'
                : 'grid-rows-[0fr] opacity-0 pointer-events-none'
            }`}
          >
            <div className="overflow-hidden min-h-0">
              {/* Clean Toolbar */}
              <div
                key={`header-${currentCategoryObj.id}`}
                className="bg-[#f4f7f6] border-b border-[#e2eae8] px-5 sm:px-7 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 mega-header-animate">
                  <div className="size-9 rounded-[8px] bg-[#0c343d] text-[#facc15] flex items-center justify-center shrink-0">
                    <CategoryIcon id={currentCategoryObj.id} className="size-4.5" />
                  </div>
                  <div>
                    <h3 className="font-jakarta font-extrabold text-[17px] text-[#0e1d21]">
                      {currentCategoryObj.title}
                    </h3>
                    <p className="font-fira text-[11px] text-[#546a70] tabular-nums">
                      Menampilkan {filteredItems.length} dari {currentCategoryObj.items.length} survei
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative flex-1 sm:flex-initial sm:w-[260px]">
                    <Search
                      className="size-4 text-[#546a70] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={`Cari di ${currentCategoryObj.shortTitle}...`}
                      aria-label={`Cari survei di ${currentCategoryObj.shortTitle}`}
                      className="w-full min-h-[44px] bg-white border border-[#d6e0de] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134f5c] rounded-[8px] pl-9 pr-9 py-2 text-[13px] font-jakarta text-[#0e1d21] placeholder:text-[#546a70]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Hapus kata kunci pencarian"
                        className="absolute right-2 top-1/2 -translate-y-1/2 size-7 rounded-[6px] flex items-center justify-center text-[#546a70] hover:text-[#0e1d21] hover:bg-[#eef3f1] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134f5c]"
                      >
                        <X className="size-3.5" />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={closeMegaMenu}
                    className="min-h-[44px] bg-white hover:bg-[#eef3f1] border border-[#d6e0de] text-[#0e1d21] rounded-[8px] px-4 py-2 font-jakarta font-bold text-[12.5px] flex items-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134f5c]"
                  >
                    <span>Tutup</span>
                    <X className="size-4 text-[#546a70]" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Sub-Group Filter Strip */}
              <div className="bg-white border-b border-[#eef3f1] px-5 sm:px-7 py-3 flex flex-wrap items-center gap-2">
                <span className="font-fira font-bold text-[10.5px] text-[#546a70] mr-1 uppercase">
                  KELOMPOK:
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedSubGroup('ALL')}
                  className={`min-h-[38px] font-jakarta font-bold text-[12px] px-3 py-1.5 rounded-[8px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134f5c] ${
                    selectedSubGroup === 'ALL'
                      ? 'bg-[#0c343d] text-white'
                      : 'bg-[#f4f7f6] text-[#3d5258] border border-[#d6e0de] hover:bg-[#eef3f1]'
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
                      className={`min-h-[38px] font-jakarta font-semibold text-[12px] px-3 py-1.5 rounded-[8px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134f5c] ${
                        active
                          ? 'bg-[#0c343d] text-white'
                          : 'bg-[#f4f7f6] text-[#3d5258] border border-[#d6e0de] hover:bg-[#eef3f1]'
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
                  <div className="py-10 px-4 text-center bg-[#f7f9f8] border border-[#e2eae8] rounded-[12px] space-y-3">
                    <div className="space-y-1">
                      <p className="font-jakarta font-bold text-[#0e1d21] text-[15px]">
                        Survei tidak ditemukan
                      </p>
                      <p className="font-jakarta text-[#546a70] text-[13px]">
                        Tidak ada instrumen survei yang cocok dengan filter saat ini.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSubGroup('ALL');
                        setSearchQuery('');
                      }}
                      className="min-h-[44px] bg-[#134f5c] hover:bg-[#0c343d] text-white font-jakarta font-bold text-[12.5px] px-4 py-2 rounded-[8px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#134f5c]"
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
                          className={`border border-[#e2eae8] rounded-[12px] overflow-hidden bg-white flex flex-col ${
                            isThreeColThird ? 'md:col-span-2 lg:col-span-1' : ''
                          } ${isOddLastFullWidth ? 'md:col-span-2' : ''}`}
                        >
                          <div className="bg-[#f7f9f8] border-b border-[#e2eae8] px-4 py-2.5 flex items-center justify-between gap-2">
                            <h4 className="font-jakarta font-extrabold text-[13px] text-[#0c343d]">
                              {group.groupName}
                            </h4>
                            <span className="font-fira font-bold text-[10.5px] text-[#546a70] tabular-nums">
                              {group.items.length} survei
                            </span>
                          </div>
                          <div
                            className={
                              isOddLastFullWidth
                                ? 'grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#eef3f1]'
                                : 'divide-y divide-[#eef3f1] flex-1'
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
                                    isOddLastFullWidth ? 'border-b border-[#eef3f1]' : ''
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
                  <div className="border border-[#e2eae8] rounded-[12px] overflow-hidden bg-white">
                    <div
                      className={
                        filteredItems.length === 1
                          ? 'grid grid-cols-1 divide-y divide-[#eef3f1]'
                          : 'grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#eef3f1]'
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
                            className={`border-b border-[#eef3f1] ${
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
        </div>
      </section>
    </SubpageLayout>
  );
}
