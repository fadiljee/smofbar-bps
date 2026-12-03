import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  MapPin,
  Newspaper,
  RefreshCw,
  Search,
} from 'lucide-react';
import {
  GOOGLE_NEWS_RSS_QUERY,
  GOOGLE_NEWS_WEB_URL,
  NERWILIS_NEWS_SOURCES,
  NerwilisNewsItem,
  NewsCategory,
  VERIFIED_NERWILIS_NEWS,
} from '../../data/nerwilisNewsData';

const CATEGORY_OPTIONS: ('Semua' | NewsCategory)[] = [
  'Semua',
  'Perdagangan',
  'Pertambangan',
  'Perkebunan',
  'Perikanan',
  'Pelabuhan',
  'Pemerintahan',
];

function inferCategory(title: string): NewsCategory {
  const lower = title.toLowerCase();
  if (/timah|tambang|smelter|mineral/.test(lower)) return 'Pertambangan';
  if (/lada|sawit|kebun|tani|pertanian|pangan/.test(lower)) return 'Perkebunan';
  if (/nelayan|ikan|laut|pesisir/.test(lower)) return 'Perikanan';
  if (/pelabuhan|tanjungular|tanjungkalian|kapal|logistik/.test(lower)) return 'Pelabuhan';
  if (/pasar|harga|inflasi|umkm|dagang|ekonomi/.test(lower)) return 'Perdagangan';
  return 'Pemerintahan';
}

function inferLocation(title: string): string {
  const lower = title.toLowerCase();
  if (lower.includes('parittiga')) return 'Parittiga';
  if (lower.includes('mentok') || lower.includes('muntok')) return 'Mentok';
  if (lower.includes('jebus')) return 'Jebus';
  if (lower.includes('kelapa')) return 'Kelapa';
  if (lower.includes('tempilang')) return 'Tempilang';
  if (lower.includes('simpang teritip')) return 'Simpang Teritip';
  return 'Bangka Barat';
}

function formatRssDate(raw: string): string {
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw || 'Terbaru';
  return parsed.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function parseGoogleNewsRss(xmlText: string): NerwilisNewsItem[] {
  const doc = new DOMParser().parseFromString(xmlText, 'text/xml');
  const nodes = Array.from(doc.querySelectorAll('item')).slice(0, 9);
  const parsed: NerwilisNewsItem[] = [];

  nodes.forEach((node, idx) => {
    const rawTitle = node.querySelector('title')?.textContent?.trim() || '';
    const link = node.querySelector('link')?.textContent?.trim() || '';
    const pubDate = node.querySelector('pubDate')?.textContent?.trim() || '';
    const sourceEl = node.querySelector('source');
    const source = sourceEl?.textContent?.trim() || 'Google News';
    const sourceUrl = sourceEl?.getAttribute('url')?.trim() || GOOGLE_NEWS_WEB_URL;

    if (!rawTitle || !link) return;

    const cleanTitle = rawTitle.replace(/\s+-\s+[^-]+$/, '').trim();
    let sourceDomain = 'news.google.com';
    try {
      sourceDomain = new URL(sourceUrl).hostname.replace(/^www\./, '');
    } catch {
      sourceDomain = 'news.google.com';
    }

    parsed.push({
      id: `rss-${idx}-${cleanTitle.slice(0, 16)}`,
      title: cleanTitle,
      summary: `Berita regional Bangka Barat dari ${source}. Klik tautan untuk membaca artikel lengkap pada portal sumber.`,
      source,
      sourceDomain,
      sourceUrl,
      articleUrl: link,
      publishedAt: formatRssDate(pubDate),
      category: inferCategory(cleanTitle),
      location: inferLocation(cleanTitle),
    });
  });

  return parsed;
}

const PAGE_SIZE = 9;

function getPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push('ellipsis');
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export function HarianEkonomiNeracaSection() {
  const [articles, setArticles] = useState<NerwilisNewsItem[]>(VERIFIED_NERWILIS_NEWS);
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | NewsCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [status, setStatus] = useState<'idle' | 'loading' | 'live' | 'fallback'>('idle');
  const [statusNote, setStatusNote] = useState(
    'Memuat berita ekonomi & regional Bangka Barat hasil sinkronisasi harian...'
  );

  useEffect(() => {
    let active = true;
    fetch('/data/nerwilis-news.json')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('not found'))))
      .then((data: { updatedLabel?: string; items?: NerwilisNewsItem[] }) => {
        if (!active || !Array.isArray(data.items) || data.items.length === 0) return;
        setArticles(data.items);
        setStatusNote(
          `Menampilkan ${data.items.length} berita Bangka Barat (sinkronisasi cron harian: ${
            data.updatedLabel || 'terbaru'
          }).`
        );
      })
      .catch(() => {
        if (!active) return;
        setStatusNote(
          `Menampilkan ${VERIFIED_NERWILIS_NEWS.length} berita ekonomi & regional Bangka Barat terverifikasi.`
        );
      });
    return () => {
      active = false;
    };
  }, []);

  const handleRefreshRss = async () => {
    setStatus('loading');
    setStatusNote('Mengambil umpan Google News RSS Bangka Barat...');

    try {
      const rssUrl = `/api/google-news-rss/search?q=${encodeURIComponent(
        GOOGLE_NEWS_RSS_QUERY
      )}&hl=id&gl=ID&ceid=ID:id`;
      const response = await fetch(rssUrl);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const xmlText = await response.text();
      const freshItems = parseGoogleNewsRss(xmlText);
      if (freshItems.length === 0) {
        throw new Error('RSS kosong');
      }
      setArticles(freshItems);
      setStatus('live');
      setStatusNote(`Berhasil memuat ${freshItems.length} berita terbaru dari Google News RSS.`);
    } catch {
      setArticles(VERIFIED_NERWILIS_NEWS);
      setStatus('fallback');
      setStatusNote(
        'Proxy RSS tidak aktif di mode statis; menampilkan arsip berita terverifikasi dengan tautan sumber asli.'
      );
    }
  };

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((item) => {
      const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [articles, selectedCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery, articles]);

  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;

  const paginatedArticles = useMemo(
    () => filteredArticles.slice(startIdx, startIdx + PAGE_SIZE),
    [filteredArticles, startIdx]
  );

  const pageNumbers = useMemo(
    () => getPageNumbers(safePage, totalPages),
    [safePage, totalPages]
  );

  return (
    <section
      className="bg-[#fbfcfc] border border-[#d2ddda] rounded-[14px] w-full p-[22px] sm:p-[26px] flex flex-col gap-[20px]"
      aria-labelledby="harian-ekonomi-heading"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#e2eae8] pb-4">
        <div className="space-y-1">
          <p className="font-fira font-bold text-[#235c69] text-[11px] flex items-center gap-1.5">
            <Newspaper aria-hidden="true" className="size-3.5" />
            <span>NEWS UPDATE  /  &quot;HARIAN EKONOMI NERACA&quot;</span>
          </p>
          <h2
            id="harian-ekonomi-heading"
            className="font-display font-extrabold text-[#1e2f34] text-[22px] sm:text-[24px] leading-tight"
          >
            Kabar Ekonomi &amp; Fenomena PDRB Bangka Barat
          </h2>
          <p className="font-jakarta text-[13px] text-[#465c62]">{statusNote}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleRefreshRss}
            disabled={status === 'loading'}
            className="bg-[#235c69] hover:bg-[#2b6d7c] disabled:opacity-60 text-[#f8faf9] min-h-[44px] sm:min-h-[40px] rounded-[8px] px-4 py-2 font-jakarta font-bold text-[12.5px] flex items-center gap-2 transition-colors"
          >
            <RefreshCw
              aria-hidden="true"
              className={`size-3.5 text-[#e5c158] ${status === 'loading' ? 'animate-spin' : ''}`}
            />
            <span>{status === 'loading' ? 'Memuat RSS...' : 'Segarkan Berita RSS'}</span>
          </button>
          <a
            href={GOOGLE_NEWS_WEB_URL}
            target="_blank"
            rel="noreferrer"
            className="bg-[#f4f7f6] hover:bg-[#eaf0ee] border border-[#c4d5d2] text-[#1e2f34] min-h-[44px] sm:min-h-[40px] rounded-[8px] px-3.5 py-2 font-jakarta font-semibold text-[12.5px] flex items-center gap-1.5 transition-colors"
          >
            <span>Google News</span>
            <ArrowUpRight aria-hidden="true" className="size-3.5 text-[#235c69]" />
          </a>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter kategori berita">
          {CATEGORY_OPTIONS.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                type="button"
                key={cat}
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`${
                  active
                    ? 'bg-[#1a454f] text-[#e5c158] border-[#1a454f]'
                    : 'bg-[#f4f7f6] hover:bg-[#eaf0ee] text-[#465c62] border-[#d2ddda]'
                } border rounded-[8px] px-3 py-1.5 min-h-[38px] font-jakarta font-semibold text-[12px] transition-colors`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-[260px] shrink-0">
          <label htmlFor="nerwilis-news-search" className="visually-hidden">
            Cari berita ekonomi Bangka Barat
          </label>
          <Search
            aria-hidden="true"
            className="size-3.5 text-[#566c72] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            id="nerwilis-news-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari topik, wilayah, sumber..."
            className="w-full bg-[#f4f7f6] border border-[#d2ddda] focus:border-[#235c69] rounded-[8px] pl-8 pr-3 py-2 min-h-[40px] font-jakarta text-[12.5px] text-[#1e2f34] placeholder:text-[#566c72]"
          />
        </div>
      </div>

      {/* News Cards Grid / Empty State */}
      {filteredArticles.length === 0 ? (
        <div className="bg-[#f4f7f6] border border-[#d2ddda] rounded-[12px] p-8 text-center space-y-2">
          <p className="font-jakarta font-bold text-[#1e2f34] text-[14px]">
            Tidak ada berita yang cocok dengan filter saat ini.
          </p>
          <p className="font-jakarta text-[12.5px] text-[#566c72]">
            Ubah kata kunci pencarian atau pilih kategori &quot;Semua&quot; untuk melihat seluruh
            berita Bangka Barat.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Semua');
              setSearchQuery('');
            }}
            className="mt-2 bg-[#235c69] hover:bg-[#2b6d7c] text-[#f8faf9] rounded-[8px] px-4 py-2 font-jakarta font-semibold text-[12px]"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px]">
            {paginatedArticles.map((item) => (
            <article
              key={item.id}
              className="bg-[#f4f7f6] hover:bg-[#eef3f1] border border-[#d2ddda] hover:border-[#235c69] rounded-[12px] p-[18px] flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="bg-[#1a454f] text-[#e5c158] font-fira font-bold text-[10px] px-2.5 py-0.5 rounded-[5px]">
                    {item.category}
                  </span>
                  <span className="font-fira text-[10.5px] text-[#566c72] flex items-center gap-1">
                    <Calendar aria-hidden="true" className="size-3 text-[#235c69]" />
                    <span>{item.publishedAt}</span>
                  </span>
                </div>

                <h3 className="font-jakarta font-bold text-[#1e2f34] text-[15px] leading-snug">
                  <a
                    href={item.articleUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#235c69] underline-offset-2 hover:underline"
                  >
                    {item.title}
                  </a>
                </h3>

                <p className="font-jakarta text-[12.5px] text-[#465c62] leading-relaxed">
                  {item.summary}
                </p>
              </div>

              {/* Source & Direct URL Row */}
              <div className="border-t border-[#d2ddda] pt-3 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-fira text-[#465c62] flex items-center gap-1 truncate">
                    <MapPin aria-hidden="true" className="size-3 text-[#235c69] shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </span>
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-fira font-semibold text-[#235c69] hover:underline truncate"
                    title={item.sourceUrl}
                  >
                    {item.sourceDomain}
                  </a>
                </div>

                <a
                  href={item.articleUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-[#fbfcfc] hover:bg-[#235c69] border border-[#c4d5d2] hover:border-[#235c69] rounded-[8px] px-3 py-2 min-h-[40px] flex items-center justify-between gap-2 text-[#1e2f34] hover:text-[#f8faf9] font-jakarta font-bold text-[12px] transition-colors"
                >
                  <span className="truncate">Sumber: {item.source}</span>
                  <ExternalLink
                    aria-hidden="true"
                    className="size-3.5 text-[#235c69] group-hover:text-[#e5c158] shrink-0"
                  />
                </a>
              </div>
            </article>
          ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Navigasi halaman berita"
              className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#e2eae8] pt-4"
            >
              <p className="font-fira text-[11px] text-[#566c72]">
                Menampilkan {startIdx + 1}–{Math.min(startIdx + PAGE_SIZE, filteredArticles.length)}{' '}
                dari {filteredArticles.length} berita (Hal. {safePage}/{totalPages})
              </p>

              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Halaman sebelumnya"
                  className="bg-[#f4f7f6] hover:bg-[#eaf0ee] disabled:opacity-45 border border-[#d2ddda] text-[#1e2f34] min-h-[40px] min-w-[40px] px-2.5 rounded-[8px] flex items-center justify-center gap-1 font-jakarta font-semibold text-[12px] transition-colors"
                >
                  <ChevronLeft aria-hidden="true" className="size-4" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                {pageNumbers.map((entry, idx) =>
                  entry === 'ellipsis' ? (
                    <span
                      key={`ellipsis-${idx}`}
                      className="px-2 font-fira text-[12px] text-[#566c72]"
                      aria-hidden="true"
                    >
                      ...
                    </span>
                  ) : (
                    <button
                      type="button"
                      key={entry}
                      aria-current={entry === safePage ? 'page' : undefined}
                      onClick={() => setCurrentPage(entry)}
                      className={`min-h-[40px] min-w-[40px] px-2.5 rounded-[8px] border font-fira font-bold text-[12px] transition-colors ${
                        entry === safePage
                          ? 'bg-[#1a454f] border-[#1a454f] text-[#e5c158]'
                          : 'bg-[#f4f7f6] hover:bg-[#eaf0ee] border-[#d2ddda] text-[#1e2f34]'
                      }`}
                    >
                      {entry}
                    </button>
                  )
                )}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  aria-label="Halaman berikutnya"
                  className="bg-[#f4f7f6] hover:bg-[#eaf0ee] disabled:opacity-45 border border-[#d2ddda] text-[#1e2f34] min-h-[40px] min-w-[40px] px-2.5 rounded-[8px] flex items-center justify-center gap-1 font-jakarta font-semibold text-[12px] transition-colors"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight aria-hidden="true" className="size-4" />
                </button>
              </div>
            </nav>
          )}
        </div>
      )}

      {/* Verified Sources Strip */}
      <div className="bg-[#e6efe8] border border-[#c5d7ca] rounded-[10px] p-4 flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-fira font-bold text-[#1a454f] text-[10.5px] flex items-center gap-1.5">
            <Globe aria-hidden="true" className="size-3.5" />
            <span>SUMBER RUJUKAN BERITA TERVERIFIKASI (BANGKA BARAT &amp; BABEL)</span>
          </p>
          <span className="font-jakarta text-[11px] text-[#465c62]">
            Kepatuhan hak cipta: hanya menampilkan judul, ringkasan singkat &amp; tautan sumber asli.
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {NERWILIS_NEWS_SOURCES.map((portal) => (
            <a
              key={portal.domain}
              href={portal.href}
              target="_blank"
              rel="noreferrer"
              className="bg-[#fbfcfc] hover:bg-[#1a454f] border border-[#c5d7ca] hover:border-[#1a454f] text-[#1e2f34] hover:text-[#f3f7f6] rounded-[7px] px-3 py-1.5 font-jakarta text-[11.5px] font-semibold flex items-center gap-1.5 transition-colors"
            >
              <span>{portal.name}</span>
              <span className="font-fira text-[10px] opacity-75">({portal.domain})</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
