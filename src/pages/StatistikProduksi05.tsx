import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Factory,
  HardHat,
  Layers,
  Search,
  Sparkles,
  Sprout,
  X,
} from 'lucide-react';
import { PageId } from '../types/smofbar';
import { SubpageLayout } from '../components/SubpageLayout';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onOpenMore: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

type ProduksiCategoryId = 'hayati' | 'mineral' | 'industri';

interface SurveySubItem {
  id: string;
  code: string;
  title: string;
  subGroup: string;
  period: string;
  href: string;
}

interface ProduksiCategory {
  id: ProduksiCategoryId;
  number: string;
  badge: string;
  title: string;
  shortTitle: string;
  description: string;
  accentBg: string;
  accentText: string;
  subGroups: string[];
  items: SurveySubItem[];
}

const PRODUKSI_CATEGORIES: ProduksiCategory[] = [
  {
    id: 'hayati',
    number: '01',
    badge: 'SUBFUNGSI 01 • 20 SURVEI AKTIF',
    title: 'Survei Sumber Daya Hayati',
    shortTitle: 'Sumber Daya Hayati',
    description:
      'Pendataan tanaman pangan (KSA & Ubinan), hortikultura, perkebunan, peternakan, perikanan, kehutanan, dan direktori pertanian.',
    accentBg: 'from-[#0c343d] via-[#134f5c] to-[#1b6574]',
    accentText: '#a3e635',
    subGroups: [
      'Tanaman Pangan & KSA',
      'Perkebunan & Komoditas',
      'Hortikultura',
      'Peternakan, Perikanan & Kehutanan',
      'Konversi & Direktori Pertanian',
    ],
    items: [
      {
        id: 'hayati-1',
        code: 'KSA-PADI',
        title: 'Pengambilan amatan Survei KSA Padi',
        subGroup: 'Tanaman Pangan & KSA',
        period: 'Bulanan',
        href: 'https://ksa.bps.go.id',
      },
      {
        id: 'hayati-2',
        code: 'KSA-JAGUNG',
        title: 'Pengambilan amatan Survei KSA Jagung',
        subGroup: 'Tanaman Pangan & KSA',
        period: 'Bulanan',
        href: 'https://ksa.bps.go.id',
      },
      {
        id: 'hayati-3',
        code: 'SP-PALAWIJA',
        title: 'SP - Palawija',
        subGroup: 'Tanaman Pangan & KSA',
        period: 'Rutin',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-4',
        code: 'SKB-BLN',
        title: 'Survei Perusahaan Perkebunan (SKB) Bulanan',
        subGroup: 'Perkebunan & Komoditas',
        period: 'Bulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-5',
        code: 'SKB-THN',
        title: 'Survei Perusahaan Perkebunan (SKB) Tahunan',
        subGroup: 'Perkebunan & Komoditas',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-6',
        code: 'KOM-STRATEGIS',
        title: 'Survei Komoditas Strategis Triwulanan',
        subGroup: 'Perkebunan & Komoditas',
        period: 'Triwulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-7',
        code: 'UBINAN-PADI',
        title: 'Survei Ubinan Padi',
        subGroup: 'Tanaman Pangan & KSA',
        period: 'Subround',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-8',
        code: 'UBINAN-PLW',
        title: 'Survei Ubinan Palawija',
        subGroup: 'Tanaman Pangan & KSA',
        period: 'Subround',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-9',
        code: 'VIP-UTP',
        title: 'Survei VIP-Horti UTP',
        subGroup: 'Hortikultura',
        period: 'Rutin',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-10',
        code: 'VIP-UTL',
        title: 'Survei VIP-Horti UTL',
        subGroup: 'Hortikultura',
        period: 'Rutin',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-11',
        code: 'VN-HORTI',
        title: 'Survei VN-Horti',
        subGroup: 'Hortikultura',
        period: 'Rutin',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-12',
        code: 'LPTB',
        title: 'Survei Laporan Pemotongan Ternak Bulanan (LPTB)',
        subGroup: 'Peternakan, Perikanan & Kehutanan',
        period: 'Bulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-13',
        code: 'LTB-IKAN',
        title: 'Survei Laporan Perusahaan Budidaya Ikan (LTB)',
        subGroup: 'Peternakan, Perikanan & Kehutanan',
        period: 'Triwulanan / Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-14',
        code: 'KEHUTANAN',
        title: 'Survei Perusahaan Kehutanan',
        subGroup: 'Peternakan, Perikanan & Kehutanan',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-15',
        code: 'PIT-IKAN',
        title: 'Survei Pendaratan Ikan Tradisional (PIT)',
        subGroup: 'Peternakan, Perikanan & Kehutanan',
        period: 'Triwulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-16',
        code: 'KONV-KERING',
        title: 'Survei Konversi Gabah Kering ke Beras (Kering)',
        subGroup: 'Konversi & Direktori Pertanian',
        period: 'Terjadwal',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-17',
        code: 'KONV-GILING',
        title: 'Survei Konversi Gabah Kering ke Beras (Giling)',
        subGroup: 'Konversi & Direktori Pertanian',
        period: 'Terjadwal',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-18',
        code: 'SKP-PETANI',
        title: 'Survei Kesejahteraan Petani',
        subGroup: 'Konversi & Direktori Pertanian',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-19',
        code: 'DPP-DUTL',
        title: 'Updating DPP DUTL',
        subGroup: 'Konversi & Direktori Pertanian',
        period: 'Pemutakhiran',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'hayati-20',
        code: 'SITASI',
        title: 'Survei Pertanian Terintegrasi',
        subGroup: 'Konversi & Direktori Pertanian',
        period: 'Terintegrasi',
        href: 'https://webentry.bps.go.id',
      },
    ],
  },
  {
    id: 'mineral',
    number: '02',
    badge: 'SUBFUNGSI 02 • 9 SURVEI AKTIF',
    title: 'Survei Sumber Daya Mineral dan Konstruksi',
    shortTitle: 'Sumber Daya Mineral & Konstruksi',
    description:
      'Pemutakhiran direktori dan pendataan perusahaan pertambangan, energi, kelistrikan, air bersih, konstruksi, serta galian URT.',
    accentBg: 'from-[#0c343d] via-[#154552] to-[#1e5b6a]',
    accentText: '#facc15',
    subGroups: ['Pertambangan & Energi', 'Konstruksi', 'Air Bersih & Kelistrikan'],
    items: [
      {
        id: 'mineral-1',
        code: 'DIR-PEK',
        title: 'Updating Direktori Perusahaan Pertambangan dan Energi',
        subGroup: 'Pertambangan & Energi',
        period: 'Pemutakhiran',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-2',
        code: 'LISTRIK',
        title: 'Survei Perusahaan Listrik',
        subGroup: 'Air Bersih & Kelistrikan',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-3',
        code: 'CAPTIVE-PWR',
        title: 'Survei Captive Power',
        subGroup: 'Air Bersih & Kelistrikan',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-4',
        code: 'KONSTRUKSI-TW',
        title: 'Survei Perusahaan Konstruksi Triwulanan',
        subGroup: 'Konstruksi',
        period: 'Triwulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-5',
        code: 'KONSTRUKSI-TH',
        title: 'Survei Perusahaan Konstruksi Tahunan',
        subGroup: 'Konstruksi',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-6',
        code: 'AIR-TW',
        title: 'Survei Perusahaan Air Bersih Triwulanan',
        subGroup: 'Air Bersih & Kelistrikan',
        period: 'Triwulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-7',
        code: 'AIR-TH',
        title: 'Survei Perusahaan Air Bersih Tahunan',
        subGroup: 'Air Bersih & Kelistrikan',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-8',
        code: 'TAMBANG-NONMIGAS',
        title: 'Survei Perusahaan Pertambangan Non Migas',
        subGroup: 'Pertambangan & Energi',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'mineral-9',
        code: 'GALIAN-URT',
        title: 'Survei Bahan Galian Usaha Rumah Tangga (URT)',
        subGroup: 'Pertambangan & Energi',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
    ],
  },
  {
    id: 'industri',
    number: '03',
    badge: 'SUBFUNGSI 03 • 6 SURVEI AKTIF',
    title: 'Survei Industri',
    shortTitle: 'Industri',
    description:
      'Pendataan kinerja industri manufaktur besar sedang (IBS/STPIM), industri mikro dan kecil (IMK), serta direktori perusahaan awal (DPA).',
    accentBg: 'from-[#09252c] via-[#0c343d] to-[#134f5c]',
    accentText: '#38bdf8',
    subGroups: ['Industri Besar Sedang (IBS & STPIM)', 'Industri Mikro Kecil (IMK)', 'Direktori Industri'],
    items: [
      {
        id: 'industri-1',
        code: 'STPIM',
        title: 'Survei Tahunan Perusahaan Industri Manufaktur (STPIM)',
        subGroup: 'Industri Besar Sedang (IBS & STPIM)',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'industri-2',
        code: 'IBS-TW',
        title: 'Survei Industri Besar Sedang (IBS) Triwulanan',
        subGroup: 'Industri Besar Sedang (IBS & STPIM)',
        period: 'Triwulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'industri-3',
        code: 'IBS-TH',
        title: 'Survei Industri Besar Sedang (IBS) Tahunan',
        subGroup: 'Industri Besar Sedang (IBS & STPIM)',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'industri-4',
        code: 'IMK-TW',
        title: 'Survei Industri Mikro Kecil (IMK) Triwulanan',
        subGroup: 'Industri Mikro Kecil (IMK)',
        period: 'Triwulanan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'industri-5',
        code: 'IMK-TH',
        title: 'Survei Industri Mikro Kecil (IMK) Tahunan',
        subGroup: 'Industri Mikro Kecil (IMK)',
        period: 'Tahunan',
        href: 'https://webentry.bps.go.id',
      },
      {
        id: 'industri-6',
        code: 'UPD-DPA',
        title: 'Updating Daftar Perusahaan Awal (DPA)',
        subGroup: 'Direktori Industri',
        period: 'Pemutakhiran',
        href: 'https://webentry.bps.go.id',
      },
    ],
  },
];

function CategoryIcon({ id, className }: { id: ProduksiCategoryId; className?: string }) {
  if (id === 'hayati') return <Sprout className={className} />;
  if (id === 'mineral') return <HardHat className={className} />;
  return <Factory className={className} />;
}

export function StatistikProduksi05(props: PageProps) {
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

  useEffect(() => {
    return () => clearTimers();
  }, []);

  useEffect(() => {
    if (activeCategory) {
      setRenderedCategory(activeCategory);
    }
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
      }, 130);
    }
  };

  const closeMegaMenu = () => {
    clearTimers();
    setPinnedCategory(null);
    setActiveCategory(null);
    setSelectedSubGroup('ALL');
    setSearchQuery('');
  };

  const filteredItems = currentCategoryObj.items.filter((item) => {
    const matchesGroup = selectedSubGroup === 'ALL' || item.subGroup === selectedSubGroup;
    const matchesQuery =
      searchQuery.trim() === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.subGroup.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGroup && matchesQuery;
  });

  return (
    <SubpageLayout
      pageId="05"
      badgeText="BERANDA / STATISTIK PRODUKSI  |  HAYATI, MINERAL & KONSTRUKSI, SERTA INDUSTRI"
      title="Statistik Produksi"
      subtitle="Tim Produksi: Haris Zirtana, SST., M.Sc.  |  Aulia Rahman Prayuza, S.ST.  |  Muhammad Ibnu Ma'ruf, S.Tr.Stat."
      {...props}
    >
      {/* Interactive Mega Menu Container (Hover or Click to Expand) */}
      <div
        className="w-full flex flex-col gap-4 relative"
        onMouseLeave={handleMouseLeaveWrapper}
        data-node-id="1:667"
      >
        {/* Top Command Header & 3 Pilar Trigger Cards */}
        <div className="bg-[#0c343d] border border-[#245866] rounded-[18px] p-6 sm:p-[28px] flex flex-col gap-6 shadow-sm relative overflow-hidden">
          {/* Subtle Ambient Grid */}
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.9) 1px, transparent 0)',
              backgroundSize: '20px 20px',
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#1d4d59] pb-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-fira font-bold text-[#facc15] text-[11px] tracking-wider uppercase">
                  FUNGSI STATISTIK PRODUKSI • INTERACTIVE MEGA MENU
                </span>
                <span className="bg-[#134f5c] border border-[#2d6d7c] text-[#c2d8dc] font-fira text-[10px] px-2.5 py-0.5 rounded-full">
                  35 INSTRUMEN SURVEI TERPADU
                </span>
              </div>
              <h2 className="font-jakarta font-extrabold text-[22px] sm:text-[24px] text-white tracking-tight">
                Direktori Survei Fungsi Statistik Produksi
              </h2>
              <p className="font-jakarta text-[#c2d8dc] text-[13.5px] max-w-3xl leading-relaxed">
                Arahkan kursor (<span className="text-[#facc15] font-semibold">hover</span>) atau{' '}
                <span className="text-[#facc15] font-semibold">klik</span> salah satu dari 3 pilar
                survei di bawah ini untuk membuka panel <strong className="text-white">Mega Menu</strong>{' '}
                daftar survei secara lengkap.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start lg:self-center shrink-0">
              <div className="bg-[#09252c]/90 border border-[#245866] rounded-[10px] px-3.5 py-2 flex items-center gap-2.5">
                <Sparkles className="size-4 text-[#facc15] shrink-0" />
                <span className="font-fira text-[11px] text-[#c2d8dc]">
                  {activeCategory
                    ? `Mega Menu Aktif: ${currentCategoryObj?.shortTitle}`
                    : 'Sentuh / Klik Kartu untuk Membuka Mega Menu'}
                </span>
              </div>
            </div>
          </div>

          {/* 3 Main Survey Trigger Cards */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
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
                  className={`group text-left rounded-[14px] p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-5 relative overflow-hidden border ${
                    isOpen
                      ? 'bg-white text-[#0e1d21] border-[#facc15] shadow-lg -translate-y-0.5 ring-2 ring-[#facc15]/40'
                      : 'bg-[#113f4a]/90 hover:bg-[#154c59] text-white border-[#27606e] hover:border-[#418899]'
                  }`}
                >
                  <div className="space-y-3.5 w-full">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-fira font-bold text-[10px] px-2.5 py-1 rounded-[6px] transition-colors ${
                          isOpen
                            ? 'bg-[#0c343d] text-[#facc15]'
                            : 'bg-[#09252c]/80 text-[#facc15] border border-[#27606e]'
                        }`}
                      >
                        {category.badge}
                      </span>
                      <div
                        className={`size-9 rounded-[10px] flex items-center justify-center transition-colors ${
                          isOpen
                            ? 'bg-[#eef3f1] text-[#0c343d]'
                            : 'bg-[#0c343d] text-[#facc15] border border-[#27606e]'
                        }`}
                      >
                        <CategoryIcon id={category.id} className="size-4.5" />
                      </div>
                    </div>

                    <div>
                      <h3
                        className={`font-jakarta font-extrabold text-[18px] leading-snug transition-colors ${
                          isOpen ? 'text-[#0e1d21]' : 'text-white'
                        }`}
                      >
                        {category.title}
                      </h3>
                      <p
                        className={`font-jakarta text-[12.5px] mt-1.5 leading-relaxed transition-colors ${
                          isOpen ? 'text-[#3d5258]' : 'text-[#c2d8dc]'
                        }`}
                      >
                        {category.description}
                      </p>
                    </div>
                  </div>

                  {/* Trigger Footer Indicator */}
                  <div
                    className={`w-full pt-3 border-t flex items-center justify-between text-[12.5px] font-jakarta font-bold transition-colors ${
                      isOpen
                        ? 'border-[#d6e0de] text-[#134f5c]'
                        : 'border-[#235866] text-[#facc15]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Layers className="size-3.5 shrink-0" />
                      <span>
                        {isOpen
                          ? isPinned
                            ? `Mega Menu Terkunci (${category.items.length} Survei)`
                            : `Menampilkan ${category.items.length} Survei`
                          : `Buka Mega Menu (${category.items.length} Survei)`}
                      </span>
                    </span>
                    <ChevronDown
                      className={`size-4 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#0c343d]' : 'text-[#facc15]'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* EXPANDABLE MEGA MENU PANEL (Smooth CSS Grid 0fr -> 1fr + Staggered Submenu Cascade) */}
        <div
          onMouseEnter={handleMouseEnterMegaPanel}
          className={`grid transition-[grid-template-rows,opacity,transform] duration-420 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top will-change-[grid-template-rows,opacity,transform] ${
            isMegaOpen
              ? 'grid-rows-[1fr] opacity-100 translate-y-0 scale-100'
              : 'grid-rows-[0fr] opacity-0 -translate-y-2.5 scale-[0.985] pointer-events-none'
          }`}
        >
          <div className="overflow-hidden min-h-0">
            <div className="bg-white border-2 border-[#134f5c] rounded-[18px] shadow-xl overflow-hidden">
              {/* Mega Menu Header Bar */}
              <div
                key={`header-${currentCategoryObj.id}`}
                className="bg-gradient-to-r from-[#09252c] via-[#0c343d] to-[#134f5c] px-6 py-4 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 mega-header-animate">
                  <div className="size-10 rounded-[10px] bg-white/10 border border-white/20 flex items-center justify-center text-[#facc15] shrink-0">
                    <CategoryIcon id={currentCategoryObj.id} className="size-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-fira font-bold text-[10px] text-[#facc15] uppercase tracking-wider">
                        MEGA MENU SUB-DIREKTORI {currentCategoryObj.number} / 03
                      </span>
                      <span className="font-fira text-[10px] bg-white/15 px-2 py-0.5 rounded text-white">
                        {currentCategoryObj.items.length} SURVEI
                      </span>
                    </div>
                    <h3 className="font-jakarta font-extrabold text-[19px] text-white">
                      {currentCategoryObj.title}
                    </h3>
                  </div>
                </div>

                {/* Search & Filter Controls inside Mega Menu */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative flex-1 sm:flex-initial sm:w-[250px]">
                    <Search className="size-3.5 text-[#c2d8dc] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={`Cari di ${currentCategoryObj.shortTitle}...`}
                      className="w-full bg-[#09252c]/80 border border-[#2b6b79] focus:border-[#facc15] rounded-[8px] pl-8 pr-3 py-1.5 text-[12px] font-jakarta text-white placeholder:text-[#8eb2b9] outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={closeMegaMenu}
                    className="bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-[8px] px-3 py-1.5 font-jakarta font-bold text-[12px] flex items-center gap-1.5 cursor-pointer transition-colors"
                    title="Tutup Mega Menu"
                  >
                    <span>Tutup</span>
                    <X className="size-3.5" />
                  </button>
                </div>
              </div>

              {/* Sub-Group Filter Pills */}
              <div className="bg-[#f4f7f6] border-b border-[#d6e0de] px-6 py-3 flex flex-wrap items-center gap-2">
                <span className="font-fira font-bold text-[10px] text-[#546a70] mr-1 uppercase">
                  KELOMPOK SURVEI:
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedSubGroup('ALL')}
                  className={`font-jakarta font-bold text-[11.5px] px-3 py-1 rounded-full cursor-pointer transition-all duration-200 ${
                    selectedSubGroup === 'ALL'
                      ? 'bg-[#134f5c] text-white shadow-2xs scale-[1.02]'
                      : 'bg-white text-[#3d5258] border border-[#d6e0de] hover:bg-[#eef3f1]'
                  }`}
                >
                  Semua ({currentCategoryObj.items.length})
                </button>
                {currentCategoryObj.subGroups.map((group) => {
                  const count = currentCategoryObj.items.filter(
                    (i) => i.subGroup === group
                  ).length;
                  return (
                    <button
                      key={group}
                      type="button"
                      onClick={() => setSelectedSubGroup(group)}
                      className={`font-jakarta font-semibold text-[11.5px] px-3 py-1 rounded-full cursor-pointer transition-all duration-200 ${
                        selectedSubGroup === group
                          ? 'bg-[#134f5c] text-white shadow-2xs scale-[1.02]'
                          : 'bg-white text-[#3d5258] border border-[#d6e0de] hover:bg-[#eef3f1]'
                      }`}
                    >
                      {group} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Mega Menu Survey Grid with Staggered Item Entrance */}
              <div
                key={`grid-${currentCategoryObj.id}-${selectedSubGroup}`}
                className="p-6 bg-white"
              >
                {filteredItems.length === 0 ? (
                  <div className="py-10 text-center space-y-2">
                    <p className="font-jakarta font-bold text-[#0e1d21] text-[15px]">
                      Survei tidak ditemukan
                    </p>
                    <p className="font-jakarta text-[#546a70] text-[13px]">
                      Tidak ada survei yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
                    </p>
                  </div>
                ) : (
                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 ${
                      currentCategoryObj.items.length > 10
                        ? 'lg:grid-cols-4'
                        : 'lg:grid-cols-3'
                    } gap-3`}
                  >
                    {filteredItems.map((item, idx) => (
                      <a
                        key={item.id}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          animationDelay: isMegaOpen ? `${Math.min(idx * 22, 320)}ms` : '0ms',
                        }}
                        className="mega-item-animate group bg-[#f7f9f8] hover:bg-[#134f5c] border border-[#d6e0de] hover:border-[#134f5c] rounded-[12px] p-4 flex flex-col justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className="font-fira font-bold text-[10px] text-[#546a70] group-hover:text-[#c2d8dc] tabular-nums">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span className="font-fira font-bold text-[10px] text-[#134f5c] group-hover:text-[#facc15] bg-white group-hover:bg-[#0c343d] border border-[#d6e0de] group-hover:border-[#245866] px-2 py-0.5 rounded transition-colors">
                                {item.code}
                              </span>
                            </div>
                            <ArrowUpRight className="size-4 text-[#546a70] group-hover:text-[#facc15] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </div>

                          <p className="font-jakarta font-bold text-[13.5px] text-[#0e1d21] group-hover:text-white leading-snug transition-colors">
                            {item.title}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-[#e2eae8] group-hover:border-[#245866] flex items-center justify-between gap-2 transition-colors">
                          <span className="font-jakarta text-[11px] text-[#546a70] group-hover:text-[#c2d8dc] truncate">
                            {item.subGroup}
                          </span>
                          <span className="font-fira font-semibold text-[10px] text-[#134f5c] group-hover:text-[#facc15] shrink-0">
                            {item.period}
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Mega Menu Bottom Bar */}
              <div className="bg-[#eef3f1] border-t border-[#d6e0de] px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] font-jakarta text-[#3d5258]">
                <span>
                  Menampilkan <strong>{filteredItems.length}</strong> dari{' '}
                  <strong>{currentCategoryObj.items.length}</strong> instrumen survei pada{' '}
                  <strong>{currentCategoryObj.title}</strong>.
                </span>
                <span className="font-fira text-[11px] text-[#134f5c]">
                  Klik kartu survei untuk membuka halaman entri / monitoring kegiatan
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Standby Quick Preview Strip (Smooth Collapse Saat Mega Menu Aktif) */}
        <div
          className={`grid transition-[grid-template-rows,opacity,transform] duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            !isMegaOpen
              ? 'grid-rows-[1fr] opacity-100 translate-y-0'
              : 'grid-rows-[0fr] opacity-0 translate-y-1 pointer-events-none'
          }`}
        >
          <div className="overflow-hidden min-h-0">
            <div className="bg-white border border-[#d6e0de] rounded-[16px] p-5 sm:px-7 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-2xs">
              <div className="space-y-1">
                <p className="font-fira font-bold text-[10.5px] text-[#134f5c] uppercase">
                  RINGKASAN CAKUPAN SURVEI STATISTIK PRODUKSI
                </p>
                <p className="font-jakarta text-[13.5px] text-[#3d5258]">
                  Submenu survei disembunyikan secara otomatis agar tampilan ringkas. Sentuh atau
                  klik salah satu pilar di atas untuk melihat daftar survei.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {PRODUKSI_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleClickCategory(cat.id)}
                    className="group bg-[#f4f7f6] hover:bg-[#134f5c] border border-[#d6e0de] hover:border-[#134f5c] rounded-[10px] px-3.5 py-2 flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <span className="font-jakarta font-bold text-[12px] text-[#0e1d21] group-hover:text-white">
                      {cat.shortTitle}
                    </span>
                    <span className="font-fira font-bold text-[10.5px] bg-white group-hover:bg-[#0c343d] text-[#134f5c] group-hover:text-[#facc15] px-2 py-0.5 rounded">
                      {cat.items.length}
                    </span>
                    <ArrowRight className="size-3.5 text-[#546a70] group-hover:text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SubpageLayout>
  );
}
