import React, { useMemo, useState } from 'react';
import {
  ArrowUpRightIcon as ArrowUpRight,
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

const PER_PAGE = 9;

function formatDateId(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

export function HarianEkonomiNeracaSection() {
  const [category, setCategory] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selectedNews, setSelectedNews] = useState<ApiNewsItem | null>(null);

  const apiPath = useMemo(() => {
    const params = new URLSearchParams();
    params.set('per_page', String(PER_PAGE));
    params.set('page', String(page));
    if (category) params.set('category', category);
    if (query) params.set('q', query);
    return `/api/news?${params.toString()}`;
  }, [category, query, page]);

  const { data, loading, error, refetch } = useApiQuery<PaginatedResponse<ApiNewsItem>>(apiPath);

  const items = data?.data ?? [];
  const currentPage = data?.meta?.current_page ?? data?.current_page ?? page;
  const lastPage = data?.meta?.last_page ?? data?.last_page ?? 1;
  const total = data?.meta?.total ?? data?.total ?? items.length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setQuery(searchInput.trim());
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
    <section className="bg-white border border-[#E4E1DA] rounded-[14px] p-5 sm:p-[25px] flex flex-col gap-5 w-full">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E4E1DA] pb-4">
        <div className="space-y-1">
          <p className="font-fira font-bold text-[#6A6A64] text-[11px] flex items-center gap-1.5">
            <Newspaper aria-hidden="true" className="size-3.5" />
            <span>BERITA DAERAH &amp; EKONOMI BANGKA BARAT ({total} ARTIKEL • REST API)</span>
          </p>
          <h2 className="font-jakarta font-extrabold text-[#141414] text-[22px]">
            Harian Ekonomi &amp; Monitoring Berita Nerwilis
          </h2>
        </div>

        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-[280px]">
            <Search
              aria-hidden="true"
              className="size-4 text-[#6A6A64] absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Cari judul berita Bangka Barat..."
              className="w-full min-h-[42px] bg-[#F6F3EE] border border-[#E4E1DA] rounded-[8px] pl-9 pr-3 text-[13px] font-jakarta text-[#141414]"
            />
          </div>
          <button
            type="submit"
            className="bg-[#6A6A64] hover:bg-[#141414] text-white min-h-[42px] px-4 rounded-[8px] font-jakarta font-bold text-[12.5px]"
          >
            Cari
          </button>
        </form>
      </div>

      {/* Filter Kategori */}
      <div className="flex flex-wrap gap-2">
        {NEWS_CATEGORIES.map((cat) => {
          const active = category === cat.slug;
          return (
            <button
              key={cat.slug || 'all'}
              type="button"
              onClick={() => {
                setCategory(cat.slug);
                setPage(1);
              }}
              className={`min-h-[36px] px-3 py-1.5 rounded-[8px] font-jakarta text-[12px] font-semibold transition-colors ${
                active
                  ? 'bg-[#141414] text-[#EBFA9C]'
                  : 'bg-[#EBFA9C] hover:bg-[#E4E1DA] text-[#141414]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {loading && <ApiLoadingCard label="Memuat berita Bangka Barat dari API..." />}
      {error && <ApiErrorCard message={error} onRetry={refetch} />}

      {!loading && !error && items.length === 0 && (
        <div className="bg-[#F6F3EE] border border-[#E4E1DA] rounded-[10px] p-8 text-center text-[#6A6A64] font-jakarta text-[13.5px]">
          Tidak ada berita ditemukan untuk filter saat ini.
        </div>
      )}

      {!loading && !error && items.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <article
                key={item.id}
                className="bg-[#F6F3EE] border border-[#E4E1DA] rounded-[12px] p-4 flex flex-col justify-between gap-3 hover:border-[#6A6A64] transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-fira">
                    <span className="bg-[#EBFA9C] text-[#141414] font-bold px-2 py-0.5 rounded">
                      {item.category?.name || 'Umum'}
                    </span>
                    <span className="text-[#6A6A64] flex items-center gap-1">
                      <Clock aria-hidden="true" className="size-3" />
                      {formatDateId(item.published_at)}
                    </span>
                  </div>
                  <h3 className="font-jakarta font-bold text-[14.5px] text-[#141414] leading-snug line-clamp-3">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 text-[11.5px] text-[#6A6A64] font-jakarta">
                    <span className="truncate font-semibold">{item.source}</span>
                    {item.region && (
                      <span className="flex items-center gap-0.5 shrink-0">
                        <MapPin aria-hidden="true" className="size-3" />
                        {item.region}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E4E1DA]">
                  <button
                    type="button"
                    onClick={() => handleOpenDetail(item)}
                    className="font-jakarta font-bold text-[12px] text-[#6A6A64] hover:underline"
                  >
                    Ringkasan
                  </button>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-jakarta font-bold text-[12px] text-[#141414] hover:text-[#6A6A64]"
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
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E4E1DA]">
              <p className="font-fira text-[11.5px] text-[#6A6A64]">
                Halaman {currentPage} dari {lastPage} ({total} berita)
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="min-h-[38px] px-3 rounded-[8px] border border-[#E4E1DA] bg-white hover:bg-[#EBFA9C] disabled:opacity-40 font-jakarta text-[12px] font-semibold flex items-center gap-1"
                >
                  <ChevronLeft aria-hidden="true" className="size-3.5" />
                  <span>Sebelumnya</span>
                </button>
                {pageNumbers.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setPage(num)}
                    className={`min-h-[38px] min-w-[38px] rounded-[8px] font-fira text-[12px] font-bold ${
                      num === currentPage
                        ? 'bg-[#141414] text-[#EBFA9C]'
                        : 'bg-[#EBFA9C] hover:bg-[#E4E1DA] text-[#141414]'
                    }`}
                  >
                    {num}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={currentPage >= lastPage}
                  onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
                  className="min-h-[38px] px-3 rounded-[8px] border border-[#E4E1DA] bg-white hover:bg-[#EBFA9C] disabled:opacity-40 font-jakarta text-[12px] font-semibold flex items-center gap-1"
                >
                  <span>Berikutnya</span>
                  <ChevronRight aria-hidden="true" className="size-3.5" />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Modal Detail Berita */}
      {selectedNews && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedNews(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="bg-white border border-[#E4E1DA] rounded-[14px] max-w-[560px] w-full p-6 flex flex-col gap-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="bg-[#EBFA9C] text-[#141414] font-fira font-bold text-[10.5px] px-2.5 py-1 rounded">
                {selectedNews.category?.name || 'Umum'} • {formatDateId(selectedNews.published_at)}
              </span>
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                aria-label="Tutup ringkasan berita"
                className="p-1.5 rounded-[6px] hover:bg-[#EBFA9C]"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </div>
            <h3 className="font-jakarta font-bold text-[18px] text-[#141414]">
              {selectedNews.title}
            </h3>
            <p className="font-jakarta text-[13.5px] text-[#6A6A64] leading-relaxed">
              {selectedNews.summary || 'Klik tautan sumber untuk membaca artikel lengkap.'}
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-[#E4E1DA]">
              <span className="font-fira text-[11px] text-[#6A6A64]">{selectedNews.source}</span>
              <a
                href={selectedNews.url}
                target="_blank"
                rel="noreferrer"
                className="bg-[#6A6A64] hover:bg-[#141414] text-white px-4 py-2 rounded-[8px] font-jakarta font-bold text-[12.5px] inline-flex items-center gap-1.5"
              >
                <span>Buka Artikel Sumber</span>
                <ArrowUpRight aria-hidden="true" className="size-3.5 text-[#EBFA9C]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
