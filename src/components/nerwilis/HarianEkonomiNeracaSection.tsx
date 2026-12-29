import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { safeHref } from '../../lib/utils';
import {
  Archive as ArchiveBox,
  RefreshCw as ResetIcon,
  ArrowUpRight,
  CalendarDays,
  Clock,
  Search,
  MapPin,
  Newspaper,
  X,
} from 'lucide-react';
import { useApiQuery } from '../../hooks';
import { api } from '../../lib/api';
import { formatShortDateId } from '../../lib/format';
import { ApiNewsItem, PaginatedResponse } from '../../types';
import { ApiErrorCard } from '../common/ApiStateFeedback';
import { Badge, StatusBadge } from '../ui/badge';
import { DialogContent, DialogRoot, DialogTitle } from '../ui/dialog';
import { LiquidGlassIcon } from '../ui/liquid-glass-icon';
import { PaginationBar } from '../ui/pagination';
import { SelectField } from '../ui/select';
import { NewsGridSkeleton } from '../common/PageSkeletons';

const NEWS_CATEGORIES = [
  { slug: '', label: 'Semua' },
  { slug: 'ekonomi', label: 'Ekonomi' },
  { slug: 'pertambangan', label: 'Pertambangan & Timah' },
  { slug: 'pertanian', label: 'Pertanian & Perkebunan' },
  { slug: 'perikanan', label: 'Perikanan' },
  { slug: 'pemerintahan', label: 'Pemerintahan' },
  { slug: 'lingkungan', label: 'Lingkungan' },
  { slug: 'umum', label: 'Umum' },
];

export const SOSIAL_NEWS_CATEGORIES = [
  { slug: '', label: 'Semua Sosial' },
  { slug: 'ketenagakerjaan', label: 'Ketenagakerjaan' },
  { slug: 'kemiskinan', label: 'Kemiskinan & Bansos' },
  { slug: 'kesehatan', label: 'Kesehatan & Stunting' },
  { slug: 'pendidikan', label: 'Pendidikan' },
  { slug: 'kependudukan', label: 'Kependudukan & Desa' },
  { slug: 'sosial', label: 'Sosial & Kesejahteraan' },
];

export const SOSIAL_NEWS_CATEGORY_SLUGS = SOSIAL_NEWS_CATEGORIES.map((c) => c.slug)
  .filter(Boolean)
  .join(',');

const ALL_NEWS_CATEGORIES = [
  ...NEWS_CATEGORIES.filter((c) => c.slug !== 'umum'),
  ...SOSIAL_NEWS_CATEGORIES.filter((c) => c.slug),
  { slug: 'umum', label: 'Umum' },
];

export const NEWS_REGIONS = [
  { value: '', label: 'Semua Wilayah' },
  { value: 'Bangka Barat', label: 'Bangka Barat' },
  { value: 'Mentok', label: 'Mentok' },
  { value: 'Parittiga', label: 'Parittiga' },
  { value: 'Simpang Teritip', label: 'Simpang Teritip' },
  { value: 'Jebus', label: 'Jebus' },
  { value: 'Kelapa', label: 'Kelapa' },
  { value: 'Tempilang', label: 'Tempilang' },
];

const RECENT_TIME_PRESETS = [
  { value: '', label: '7 Hari Terakhir' },
  { value: 'days:1', label: 'Hari Ini (24 Jam)' },
  { value: 'days:3', label: '3 Hari Terakhir' },
];

const ARCHIVE_TIME_PRESETS = [
  { value: '', label: 'Semua Arsip' },
  { value: 'days:30', label: '30 Hari Terakhir' },
  { value: 'days:90', label: '90 Hari Terakhir' },
  { value: 'year:2026', label: 'Tahun 2026' },
  { value: 'year:2025', label: 'Tahun 2025' },
  { value: 'year:2024', label: 'Tahun 2024' },
];

const CRIME_KEYWORDS = [
  'kriminal',
  'kejahatan',
  'tindak pidana',
  'pidana',
  'pembunuhan',
  'membunuh',
  'dibunuh',
  'bunuh diri',
  'pencurian',
  'mencuri',
  'dicuri',
  'curanmor',
  'begal',
  'perampokan',
  'dirampok',
  'penipuan',
  'penggelapan',
  'narkoba',
  'narkotika',
  'sabu',
  'ganja',
  'penganiayaan',
  'aniaya',
  'pengeroyokan',
  'tawuran',
  'penjambretan',
  'jambret',
  'pemerkosaan',
  'pencabulan',
  'asusila',
  'kdrt',
  'tersangka',
  'terdakwa',
  'ditangkap',
  'diringkus',
  'ringkus',
  'satreskrim',
  'reskrim',
  'polres',
  'polsek',
  'polda',
  'penjara',
  'lapas',
  'tahanan',
  'buronan',
  'korupsi',
  'pungli',
  'perjudian',
  'judi',
  'penyelundupan',
  'vonis',
  'mayat',
  'penemuan kerangka',
  'tengkorak',
  'kasus kematian',
  'berujung maut',
  'propam',
  'kapolres',
  'kapolsek',
];

const TOPIC_TITLE_PATTERNS = [
  /^berita\s+(?:dan\s+informasi|terbaru|terkini)\b.*\b(?:terkini|terbaru|hari\s+ini)\b/i,
  /^kumpulan\s+berita\b/i,
  /^indeks\s+berita\b/i,
  /^daftar\s+berita\b/i,
  /^(?:tag|topik|kategori)\s*[:|-]\s*/i,
  /\bterkini\s+dan\s+terbaru\s+hari\s+ini\b/i,
];

function isTopicTitle(title: string): boolean {
  const cleaned = title.trim();
  return TOPIC_TITLE_PATTERNS.some((rx) => rx.test(cleaned));
}

function isCrimeNews(item: ApiNewsItem): boolean {
  const haystack = `${item.title} ${item.summary ?? ''}`.toLowerCase();
  return CRIME_KEYWORDS.some((kw) => haystack.includes(kw));
}

interface HarianEkonomiNeracaSectionProps {
  compact?: boolean;
  variant?: 'nerwilis' | 'sosial';
  onOpenNerwilis?: () => void;
}

export function HarianEkonomiNeracaSection({
  compact = false,
  variant = 'nerwilis',
  onOpenNerwilis,
}: HarianEkonomiNeracaSectionProps) {
  const isSosial = variant === 'sosial';
  const categories = isSosial ? ALL_NEWS_CATEGORIES : NEWS_CATEGORIES;
  const perPage = compact ? 6 : 9;
  const [viewMode, setViewMode] = useState<'recent' | 'archive'>('recent');
  const [category, setCategory] = useState('');
  const [region, setRegion] = useState('');
  const [timePreset, setTimePreset] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selectedNews, setSelectedNews] = useState<ApiNewsItem | null>(null);
  const [failedImageId, setFailedImageId] = useState<number | null>(null);

  const apiPath = useMemo(() => {
    const params = new URLSearchParams();
    params.set('per_page', String(perPage));
    params.set('page', String(page));
    if (category) params.set('category', category);
    if (region) params.set('region', region);
    if (query) params.set('q', query);
    if (timePreset.startsWith('days:')) {
      params.set('days', timePreset.slice(5));
    } else if (timePreset.startsWith('year:')) {
      params.set('year', timePreset.slice(5));
    }
    if (dateFrom) params.set('date_from', dateFrom);
    if (dateTo) params.set('date_to', dateTo);
    const endpoint = viewMode === 'archive' ? '/api/news/archive' : '/api/news';
    return `${endpoint}?${params.toString()}`;
  }, [viewMode, perPage, category, region, query, timePreset, dateFrom, dateTo, page]);

  const { data, loading, error, refetch } = useApiQuery<PaginatedResponse<ApiNewsItem>>(apiPath);

  const items = useMemo(
    () => (data?.data ?? []).filter((item) => !isCrimeNews(item) && !isTopicTitle(item.title)),
    [data]
  );
  const currentPage = data?.meta?.current_page ?? data?.current_page ?? page;
  const lastPage = data?.meta?.last_page ?? data?.last_page ?? 1;
  const total = data?.meta?.total ?? data?.total ?? items.length;

  const hasActiveFilter = Boolean(category || region || query || timePreset || dateFrom || dateTo);
  const timePresets = viewMode === 'archive' ? ARCHIVE_TIME_PRESETS : RECENT_TIME_PRESETS;

  const handleSwitchMode = (mode: 'recent' | 'archive') => {
    setViewMode(mode);
    setTimePreset('');
    setDateFrom('');
    setDateTo('');
    setPage(1);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setQuery(searchInput.trim());
  };

  const handleResetFilters = () => {
    setCategory('');
    setRegion('');
    setTimePreset('');
    setDateFrom('');
    setDateTo('');
    setSearchInput('');
    setQuery('');
    setPage(1);
  };

  const detailReqIdRef = useRef(0);
  const isDetailOpenRef = useRef(false);

  const handleCloseDetail = () => {
    isDetailOpenRef.current = false;
    detailReqIdRef.current += 1;
    setSelectedNews(null);
  };

  const handleOpenDetail = async (item: ApiNewsItem) => {
    const reqId = ++detailReqIdRef.current;
    isDetailOpenRef.current = true;
    setSelectedNews(item);
    const detailEndpoint =
      viewMode === 'archive' ? `/api/news/archive/${item.id}` : `/api/news/${item.id}`;
    try {
      const res = await api<{ data: ApiNewsItem }>(detailEndpoint);
      if (isDetailOpenRef.current && reqId === detailReqIdRef.current) {
        setSelectedNews(res.data);
      }
    } catch {
      // tetap tampilkan data ringkas jika detail gagal
    }
  };

  return (
    <section className="card p-6 sm:p-7 flex flex-col gap-5 w-full">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E6E6E6] pb-4">
        <div className="flex items-start gap-3.5">
          <LiquidGlassIcon tone={viewMode === 'archive' ? 'neutral' : 'mint'} size="lg" className="mt-0.5">
            {viewMode === 'archive' ? (
              <ArchiveBox aria-hidden="true" className="size-5" />
            ) : (
              <Newspaper aria-hidden="true" className="size-5" />
            )}
          </LiquidGlassIcon>
          <div className="space-y-1">
            <p className="label-kartu tabular-nums">
              {viewMode === 'archive'
                ? `Arsip Berita (> 7 Hari) · ${total} artikel`
                : `Berita Terbaru (7 Hari Terakhir) · ${total} artikel`}
            </p>
            <h2 className="font-display font-bold text-[#1C1C1C] text-[22px] sm:text-[24px] tracking-tight">
              {isSosial
                ? 'Monitoring Berita Daerah Bangka Barat'
                : 'Harian Ekonomi & Monitoring Berita Nerwilis'}
            </h2>
            <p className="text-[13px] text-[#6B6B6B]">
              {isSosial
                ? 'Seluruh berita daerah Kabupaten Bangka Barat (non-kriminal) lintas kategori dan wilayah kecamatan. Berita lewat 7 hari otomatis masuk Arsip.'
                : 'Berita ekonomi, pemerintahan, dan sektoral Bangka Barat (non-kriminal). Berita lewat 7 hari otomatis masuk Arsip.'}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 flex-1">
            <div className="relative flex-1 lg:w-[250px]">
              <Search
                aria-hidden="true"
                className="size-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                aria-label="Cari judul berita Bangka Barat"
                placeholder="Cari judul berita Bangka Barat..."
                className="w-full h-11 bg-[#F4F7FB] ring-1 ring-[#7A8CA3]/60 focus-visible:ring-2 focus-visible:ring-[#0B63CE] focus-visible:bg-white focus-visible:outline-none rounded-xl pl-9 pr-3 text-[16px] sm:text-[13.5px] text-[#0F172A] placeholder:text-[#526075] transition"
              />
            </div>
            <button type="submit" className="btn-brand h-11 px-5 shrink-0">
              Cari
            </button>
          </form>

          {onOpenNerwilis && (
            <button
              type="button"
              onClick={onOpenNerwilis}
              className="btn-white h-11 px-4 shrink-0"
            >
              <span>Kanal Nerwilis</span>
              <ArrowUpRight aria-hidden="true" className="size-4 text-[#0A58CA]" />
            </button>
          )}
        </div>
      </div>

      {/* Mode Tabs: Berita Terbaru (<= 7 Hari) vs Arsip Berita (> 7 Hari) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          className="inline-flex items-center rounded-full bg-[#F0F0F0] p-1 self-start"
          role="tablist"
          aria-label="Mode tampilan berita"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'recent'}
            onClick={() => handleSwitchMode('recent')}
            className={`min-h-10 sm:min-h-9 px-4 rounded-full text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-colors ${
              viewMode === 'recent'
                ? 'bg-white text-[#0A58CA] shadow-sm'
                : 'text-[#3D3D3D] hover:text-[#1C1C1C]'
            }`}
          >
            <Newspaper aria-hidden="true" className="size-3.5" />
            <span>Berita Terbaru (7 Hari)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'archive'}
            onClick={() => handleSwitchMode('archive')}
            className={`min-h-10 sm:min-h-9 px-4 rounded-full text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-colors ${
              viewMode === 'archive'
                ? 'bg-white text-[#0A58CA] shadow-sm'
                : 'text-[#3D3D3D] hover:text-[#1C1C1C]'
            }`}
          >
            <ArchiveBox aria-hidden="true" className="size-3.5" />
            <span>Arsip Berita (&gt; 7 Hari)</span>
          </button>
        </div>

        {/* Filter Waktu (Preset + Rentang Tanggal) & Wilayah */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[165px]">
            <CalendarDays
              aria-hidden="true"
              className="size-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10"
            />
            <SelectField
              aria-label="Filter rentang waktu berita"
              value={timePreset}
              onValueChange={(v) => {
                setTimePreset(v);
                setDateFrom('');
                setDateTo('');
                setPage(1);
              }}
              className="h-11 sm:h-9 pl-9 pr-3 text-[12.5px] font-medium"
              options={timePresets.map((opt) => ({ value: opt.value, label: opt.label }))}
            />
          </div>

          <input
            type="date"
            aria-label="Tanggal mulai berita"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value);
              setTimePreset('');
              setPage(1);
            }}
            className="min-h-11 sm:min-h-9 rounded-xl bg-[#F5F5F5] ring-1 ring-[#E6E6E6] px-3 text-[12.5px] text-[#1C1C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
          />
          <span className="text-[12px] text-[#6B6B6B]">s.d.</span>
          <input
            type="date"
            aria-label="Tanggal akhir berita"
            value={dateTo}
            onChange={(e) => {
              setDateTo(e.target.value);
              setTimePreset('');
              setPage(1);
            }}
            className="min-h-11 sm:min-h-9 rounded-xl bg-[#F5F5F5] ring-1 ring-[#E6E6E6] px-3 text-[12.5px] text-[#1C1C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
          />

          <div className="relative min-w-[165px]">
            <MapPin
              aria-hidden="true"
              className="size-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10"
            />
            <SelectField
              aria-label="Filter wilayah berita"
              value={region}
              onValueChange={(v) => {
                setRegion(v);
                setPage(1);
              }}
              className="h-11 sm:h-9 pl-9 pr-3 text-[12.5px] font-medium"
              options={NEWS_REGIONS.map((reg) => ({ value: reg.value, label: reg.label }))}
            />
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="btn-white min-h-11 sm:min-h-9 px-3 text-[12px] text-[#B91C1C] gap-1.5 cursor-pointer"
            >
              <ResetIcon aria-hidden="true" className="size-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Kategori */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori berita">
        {categories.map((cat) => {
          const active = category === cat.slug;
          return (
            <button
              key={cat.slug || 'all'}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setCategory(cat.slug);
                setPage(1);
              }}
              className={`min-h-11 sm:min-h-9 px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0B63CE] text-white'
                  : 'bg-[#F0F0F0] hover:bg-[#E8F3FF] text-[#3D3D3D] hover:text-[#0A58CA]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Fixed-Height Tab Panel Content Area */}
      <div className={compact ? 'min-h-[420px] flex flex-col' : 'min-h-[640px] flex flex-col'}>
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="news-loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              className="flex-1"
            >
              <NewsGridSkeleton compact={compact} />
            </motion.div>
          ) : error ? (
            <motion.div
              key="news-error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              className="flex-1 flex items-center justify-center"
            >
              <ApiErrorCard message={error} onRetry={refetch} />
            </motion.div>
          ) : items.length === 0 ? (
            <motion.div
              key={`news-empty-${viewMode}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="flex-1 bg-[#FAFAFA] ring-1 ring-black/5 rounded-[20px] p-8 text-center flex flex-col items-center justify-center gap-2"
            >
              <p className="text-[#1C1C1C] font-semibold text-[14.5px]">
                {viewMode === 'archive'
                  ? 'Belum ada berita di arsip yang cocok dengan filter saat ini.'
                  : 'Tidak ada berita dalam 7 hari terakhir untuk filter saat ini.'}
              </p>
              <p className="text-[#6B6B6B] text-[13px] max-w-md">
                {viewMode === 'recent'
                  ? 'Anda dapat membuka tab Arsip Berita (> 7 Hari) atau mengubah filter pencarian.'
                  : 'Coba ubah rentang tanggal, kategori, wilayah, atau kata kunci.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
                {viewMode === 'recent' && (
                  <button
                    type="button"
                    onClick={() => handleSwitchMode('archive')}
                    className="btn-brand min-h-10 px-4 text-[12.5px] cursor-pointer"
                  >
                    <ArchiveBox aria-hidden="true" className="size-4" />
                    <span>Lihat Arsip Berita</span>
                  </button>
                )}
                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="btn-white min-h-10 px-4 text-[12.5px] cursor-pointer"
                  >
                    Reset Filter
                  </button>
                )}
              </div>
              {lastPage > 1 && (
                <div className="w-full mt-4 pt-4 border-t border-[#E6E6E6]">
                  <PaginationBar
                    currentPage={currentPage}
                    lastPage={lastPage}
                    total={total}
                    onPageChange={(p) => setPage(p)}
                  />
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key={`news-grid-${viewMode}-${category}-${region}-${page}-${query}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex flex-col justify-between gap-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="group rounded-[20px] bg-white ring-1 ring-black/6 hover:ring-[#0B63CE]/30 hover:shadow-card p-5 flex flex-col justify-between gap-3.5 min-h-[205px] transition-[border-color,box-shadow]"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <StatusBadge status={viewMode === 'archive' ? 'draft' : 'completed'}>
                            {viewMode === 'archive' ? 'Arsip' : 'Terbaru'}
                          </StatusBadge>
                          <Badge variant="secondary" className="text-[12px]">
                            {item.category?.name || 'Umum'}
                          </Badge>
                        </div>
                        <span className="text-[12px] text-[#526075] font-mono inline-flex items-center gap-1 tabular-nums shrink-0">
                          <Clock aria-hidden="true" className="size-3.5" />
                          {formatShortDateId(item.published_at)}
                        </span>
                      </div>

                      <h3 className="font-semibold text-[15px] text-[#1C1C1C] group-hover:text-[#0A58CA] transition-colors leading-snug line-clamp-3 min-h-[60px]">
                        {item.title}
                      </h3>

                      <div className="flex items-center gap-2 text-[12px] text-[#6B6B6B]">
                        <span className="truncate font-medium text-[#3D3D3D]">{item.source}</span>
                        {item.region && (
                          <span className="inline-flex items-center gap-0.5 shrink-0">
                            <MapPin aria-hidden="true" className="size-3 text-[#0A58CA]" />
                            {item.region}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#F0F0F0]">
                      <button
                        type="button"
                        onClick={() => handleOpenDetail(item)}
                        className="h-8 px-3 rounded-full bg-[#F5F5F5] hover:bg-[#E8F3FF] text-[#3D3D3D] hover:text-[#0A58CA] font-semibold text-[12px] cursor-pointer transition-colors"
                      >
                        Ringkasan
                      </button>
                      <a
                        href={safeHref(item.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[12.5px] text-[#0A58CA] hover:underline h-8 px-1"
                      >
                        <span>Baca Sumber</span>
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              <PaginationBar
                currentPage={currentPage}
                lastPage={lastPage}
                total={total}
                onPageChange={(p) => setPage(p)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Modal Detail Berita (Fixed-Height Modal) */}
      <DialogRoot
        open={selectedNews !== null}
        onOpenChange={(open) => !open && handleCloseDetail()}
      >
        <DialogContent className="max-w-[560px] rounded-[24px] p-0 ring-1 ring-black/6 overflow-hidden">
          {selectedNews && (
            <div className="p-6 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <StatusBadge status={viewMode === 'archive' ? 'draft' : 'completed'}>
                    {viewMode === 'archive' ? 'Arsip' : 'Terbaru'}
                  </StatusBadge>
                  <Badge variant="secondary">
                    {selectedNews.category?.name || 'Umum'}
                  </Badge>
                  <span className="text-[12px] font-mono text-[#526075] tabular-nums ml-0.5">
                    {formatShortDateId(selectedNews.published_at)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCloseDetail}
                  aria-label="Tutup ringkasan berita"
                  className="size-9 rounded-full hover:bg-[#F0F0F0] flex items-center justify-center text-[#1C1C1C] cursor-pointer shrink-0 transition-colors"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </div>

              <DialogTitle className="font-display font-bold text-[18.5px] text-[#1C1C1C] leading-snug whitespace-normal">
                {selectedNews.title}
              </DialogTitle>

              {selectedNews.image_url &&
                safeHref(selectedNews.image_url) !== '#' &&
                failedImageId !== selectedNews.id && (
                  <img
                    src={safeHref(selectedNews.image_url)}
                    alt={selectedNews.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImageId(selectedNews.id)}
                    className="aspect-[16/9] max-h-[200px] w-full object-cover rounded-xl bg-[#F0F0F0]"
                  />
                )}

              <div className="h-[180px] overflow-y-auto pr-1 rounded-xl bg-[#FAFAFA] ring-1 ring-black/5 p-3.5">
                <p className="text-[14px] text-[#3D3D3D] leading-relaxed">
                  {selectedNews.summary || 'Klik tautan sumber untuk membaca artikel lengkap.'}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#EFEFEF]">
                <div className="flex items-center gap-2 text-[12px] text-[#6B6B6B] min-w-0">
                  <span className="font-mono font-medium text-[#3D3D3D] truncate">
                    {selectedNews.source}
                  </span>
                  {selectedNews.region && (
                    <span className="inline-flex items-center gap-0.5 shrink-0">
                      <MapPin aria-hidden="true" className="size-3 text-[#0A58CA]" />
                      {selectedNews.region}
                    </span>
                  )}
                </div>
                <a
                  href={safeHref(selectedNews.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand h-9 px-4 text-[12.5px] shrink-0"
                >
                  <span>Buka Artikel Sumber</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              </div>
            </div>
          )}
        </DialogContent>
      </DialogRoot>
    </section>
  );
}
