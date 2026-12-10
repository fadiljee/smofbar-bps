import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArchiveBoxIcon as ArchiveBox,
  ArrowPathIcon as ResetIcon,
  ArrowUpRightIcon as ArrowUpRight,
  CalendarDaysIcon as CalendarDays,
  ChevronLeftIcon as ChevronLeft,
  ChevronRightIcon as ChevronRight,
  ClockIcon as Clock,
  MagnifyingGlassIcon as Search,
  MapPinIcon as MapPin,
  NewspaperIcon as Newspaper,
  XMarkIcon as X,
} from '@heroicons/react/24/outline';
import { useApiQuery } from '../../hooks';
import { api } from '../../lib/api';
import { ApiNewsItem, PaginatedResponse } from '../../types';
import { ApiErrorCard, ApiLoadingCard } from '../common/ApiStateFeedback';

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

const NEWS_REGIONS = [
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
];

function isCrimeNews(item: ApiNewsItem): boolean {
  const haystack = `${item.title} ${item.summary ?? ''}`.toLowerCase();
  return CRIME_KEYWORDS.some((kw) => haystack.includes(kw));
}

function formatDateId(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

interface HarianEkonomiNeracaSectionProps {
  compact?: boolean;
  onOpenNerwilis?: () => void;
}

export function HarianEkonomiNeracaSection({
  compact = false,
  onOpenNerwilis,
}: HarianEkonomiNeracaSectionProps) {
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

  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedNews) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedNews]);

  const isPointerOutside = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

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
    () => (data?.data ?? []).filter((item) => !isCrimeNews(item)),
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

  const handleOpenDetail = async (item: ApiNewsItem) => {
    setSelectedNews(item);
    try {
      const res = await api<{ data: ApiNewsItem }>(`/api/news/${item.id}`);
      setSelectedNews(res.data);
    } catch {
      // tetap tampilkan data ringkas jika detail gagal
    }
  };

  const pageNumbers = useMemo(() => {
    const nums: number[] = [];
    const start = Math.max(1, currentPage - 2);
    const end = Math.min(lastPage, currentPage + 2);
    for (let i = start; i <= end; i += 1) nums.push(i);
    return nums;
  }, [currentPage, lastPage]);

  return (
    <section className="card p-6 sm:p-7 flex flex-col gap-5 w-full">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E6E6E6] pb-4">
        <div className="space-y-1">
          <p className="label-kartu flex items-center gap-1.5">
            {viewMode === 'archive' ? (
              <ArchiveBox aria-hidden="true" className="size-4 text-[#0A6E61]" />
            ) : (
              <Newspaper aria-hidden="true" className="size-4 text-[#0A6E61]" />
            )}
            <span>
              {viewMode === 'archive'
                ? `Arsip Berita (> 7 Hari) · ${total} artikel`
                : `Berita Terbaru (7 Hari Terakhir) · ${total} artikel`}
            </span>
          </p>
          <h2 className="font-display font-bold text-[#1C1C1C] text-[22px] sm:text-[24px] tracking-tight">
            Harian Ekonomi &amp; Monitoring Berita Nerwilis
          </h2>
          <p className="text-[13px] text-[#6B6B6B]">
            Berita ekonomi, pemerintahan, dan sektoral Bangka Barat (non-kriminal). Berita lewat 7
            hari otomatis masuk Arsip.
          </p>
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
                className="w-full h-11 bg-[#F5F5F5] ring-1 ring-[#E6E6E6] focus-visible:ring-2 focus-visible:ring-[#0A6E61] focus-visible:bg-white focus-visible:outline-none rounded-xl pl-9 pr-3 text-[13.5px] text-[#1C1C1C] placeholder:text-[#6B6B6B] transition"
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
              <ArrowUpRight aria-hidden="true" className="size-4 text-[#0A6E61]" />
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
                ? 'bg-white text-[#0A6E61] shadow-sm'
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
                ? 'bg-white text-[#0A6E61] shadow-sm'
                : 'text-[#3D3D3D] hover:text-[#1C1C1C]'
            }`}
          >
            <ArchiveBox aria-hidden="true" className="size-3.5" />
            <span>Arsip Berita (&gt; 7 Hari)</span>
          </button>
        </div>

        {/* Filter Waktu (Preset + Rentang Tanggal) & Wilayah */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <CalendarDays
              aria-hidden="true"
              className="size-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <select
              aria-label="Filter rentang waktu berita"
              value={timePreset}
              onChange={(e) => {
                setTimePreset(e.target.value);
                setDateFrom('');
                setDateTo('');
                setPage(1);
              }}
              className="min-h-11 sm:min-h-9 rounded-xl bg-[#F5F5F5] ring-1 ring-[#E6E6E6] pl-9 pr-8 text-[12.5px] font-medium text-[#1C1C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61]"
            >
              {timePresets.map((opt) => (
                <option key={opt.value || 'default-time'} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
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
            className="min-h-11 sm:min-h-9 rounded-xl bg-[#F5F5F5] ring-1 ring-[#E6E6E6] px-3 text-[12.5px] text-[#1C1C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61]"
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
            className="min-h-11 sm:min-h-9 rounded-xl bg-[#F5F5F5] ring-1 ring-[#E6E6E6] px-3 text-[12.5px] text-[#1C1C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61]"
          />

          <div className="relative">
            <MapPin
              aria-hidden="true"
              className="size-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <select
              aria-label="Filter wilayah berita"
              value={region}
              onChange={(e) => {
                setRegion(e.target.value);
                setPage(1);
              }}
              className="min-h-11 sm:min-h-9 rounded-xl bg-[#F5F5F5] ring-1 ring-[#E6E6E6] pl-9 pr-8 text-[12.5px] font-medium text-[#1C1C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61]"
            >
              {NEWS_REGIONS.map((reg) => (
                <option key={reg.value || 'all-region'} value={reg.value}>
                  {reg.label}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="min-h-11 sm:min-h-9 px-3 rounded-xl bg-[#F5F5F5] hover:bg-[#FDE8E8] text-[#3D3D3D] hover:text-[#B91C1C] text-[12px] font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <ResetIcon aria-hidden="true" className="size-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Kategori */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori berita">
        {NEWS_CATEGORIES.map((cat) => {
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
              className={`min-h-11 sm:min-h-9 px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${
                active
                  ? 'bg-[#0A6E61] text-white'
                  : 'bg-[#F0F0F0] hover:bg-[#DDF1EC] text-[#3D3D3D] hover:text-[#0A6E61]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {loading && (
        <ApiLoadingCard
          label={
            viewMode === 'archive'
              ? 'Memuat arsip berita Bangka Barat dari API...'
              : 'Memuat berita Bangka Barat dari API...'
          }
        />
      )}
      {error && <ApiErrorCard message={error} onRetry={refetch} />}

      {!loading && !error && items.length === 0 && (
        <div className="bg-[#F5F5F5] ring-1 ring-black/5 rounded-[20px] p-8 text-center flex flex-col items-center gap-2">
          <p className="text-[#1C1C1C] font-semibold text-[14px]">
            {viewMode === 'archive'
              ? 'Belum ada berita di arsip yang cocok dengan filter saat ini.'
              : 'Tidak ada berita dalam 7 hari terakhir untuk filter saat ini.'}
          </p>
          <p className="text-[#6B6B6B] text-[13px]">
            {viewMode === 'recent'
              ? 'Anda dapat membuka tab Arsip Berita (> 7 Hari) atau mengubah filter pencarian.'
              : 'Coba ubah rentang tanggal, kategori, wilayah, atau kata kunci.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
            {viewMode === 'recent' && (
              <button
                type="button"
                onClick={() => handleSwitchMode('archive')}
                className="btn-brand min-h-10 px-4 text-[12.5px]"
              >
                <ArchiveBox aria-hidden="true" className="size-4" />
                <span>Lihat Arsip Berita</span>
              </button>
            )}
            {hasActiveFilter && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="btn-white min-h-10 px-4 text-[12.5px]"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>
      )}

      {!loading && !error && items.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <article
                key={item.id}
                className="rounded-[20px] bg-[#F5F5F5] hover:bg-white ring-1 ring-black/5 hover:shadow-sm p-5 flex flex-col justify-between gap-3 transition"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <span className="chip py-0.5 text-[11px]">
                        {item.category?.name || 'Umum'}
                      </span>
                      {viewMode === 'archive' && (
                        <span className="rounded-full bg-[#E6E6E6] px-2 py-0.5 text-[10.5px] font-semibold text-[#3D3D3D]">
                          Arsip
                        </span>
                      )}
                    </div>
                    <span className="text-[#6B6B6B] font-mono flex items-center gap-1">
                      <Clock aria-hidden="true" className="size-3" />
                      {formatDateId(item.published_at)}
                    </span>
                  </div>
                  <h3 className="font-semibold text-[15px] text-[#1C1C1C] leading-snug line-clamp-3">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 text-[12px] text-[#6B6B6B]">
                    <span className="truncate font-medium text-[#3D3D3D]">{item.source}</span>
                    {item.region && (
                      <span className="flex items-center gap-0.5 shrink-0">
                        <MapPin aria-hidden="true" className="size-3" />
                        {item.region}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[#E6E6E6]">
                  <button
                    type="button"
                    onClick={() => handleOpenDetail(item)}
                    className="font-semibold text-[12.5px] text-[#3D3D3D] hover:text-[#0A6E61] hover:underline min-h-[32px]"
                  >
                    Ringkasan
                  </button>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[12.5px] text-[#0A6E61] hover:underline min-h-[32px]"
                  >
                    <span>Baca Sumber</span>
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination Bernomor */}
          {lastPage > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E6E6E6]">
              <p className="font-mono text-[11.5px] text-[#6B6B6B]">
                Halaman {currentPage} dari {lastPage} ({total} berita)
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="min-h-11 sm:min-h-9 px-3 rounded-xl border border-[#E6E6E6] bg-white hover:bg-[#DDF1EC] disabled:opacity-40 text-[12px] font-semibold text-[#1C1C1C] flex items-center gap-1"
                >
                  <ChevronLeft aria-hidden="true" className="size-3.5" />
                  <span>Sebelumnya</span>
                </button>
                {pageNumbers.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setPage(num)}
                    className={`min-h-11 min-w-11 sm:min-h-9 sm:min-w-9 rounded-xl font-mono text-[12px] font-bold ${
                      num === currentPage
                        ? 'bg-[#0A6E61] text-white'
                        : 'bg-[#F0F0F0] hover:bg-[#DDF1EC] text-[#1C1C1C]'
                    }`}
                  >
                    {num}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={currentPage >= lastPage}
                  onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
                  className="min-h-11 sm:min-h-9 px-3 rounded-xl border border-[#E6E6E6] bg-white hover:bg-[#DDF1EC] disabled:opacity-40 text-[12px] font-semibold text-[#1C1C1C] flex items-center gap-1"
                >
                  <span>Berikutnya</span>
                  <ChevronRight aria-hidden="true" className="size-3.5" />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Modal Detail Berita (Native <dialog>) */}
      <dialog
        ref={dialogRef}
        aria-label={selectedNews?.title || 'Ringkasan Berita'}
        {...({ closedby: 'any' } as Record<string, string>)}
        onClose={() => setSelectedNews(null)}
        onPointerDown={(e) => {
          if (!('closedBy' in HTMLDialogElement.prototype)) {
            pressedOutsideRef.current = isPointerOutside(e);
          }
        }}
        onPointerUp={(e) => {
          if (
            !('closedBy' in HTMLDialogElement.prototype) &&
            pressedOutsideRef.current &&
            isPointerOutside(e)
          ) {
            dialogRef.current?.close();
          }
          pressedOutsideRef.current = false;
        }}
        className="fixed inset-0 m-auto bg-white ring-1 ring-black/5 rounded-[28px] max-w-[560px] w-[calc(100%-2rem)] p-0 shadow-[0_24px_48px_-12px_rgba(20,20,20,0.16)] backdrop:bg-black/50"
      >
        {selectedNews && (
          <div className="p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <span className="chip text-[11px]">
                {selectedNews.category?.name || 'Umum'} · {formatDateId(selectedNews.published_at)}
              </span>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Tutup ringkasan berita"
                className="size-11 sm:size-9 rounded-full hover:bg-[#F0F0F0] flex items-center justify-center text-[#1C1C1C]"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </div>
            <h3 className="font-display font-bold text-[19px] text-[#1C1C1C] leading-snug">
              {selectedNews.title}
            </h3>
            <p className="text-[14px] text-[#3D3D3D] leading-relaxed">
              {selectedNews.summary || 'Klik tautan sumber untuk membaca artikel lengkap.'}
            </p>
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#E6E6E6]">
              <span className="font-mono text-[11.5px] text-[#6B6B6B] truncate">
                {selectedNews.source}
              </span>
              <a
                href={selectedNews.url}
                target="_blank"
                rel="noreferrer"
                className="btn-brand px-4 py-2 text-[13px] shrink-0"
              >
                <span>Buka Artikel Sumber</span>
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
