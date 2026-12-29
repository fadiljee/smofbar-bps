import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Archive, Newspaper, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { ApiErrorCard } from '../../components/common/ApiStateFeedback';
import { TableRowsSkeleton } from '../../components/common/PageSkeletons';
import { NEWS_REGIONS, SOSIAL_NEWS_CATEGORIES } from '../../components/nerwilis/HarianEkonomiNeracaSection';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Dialog } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { PaginationBar } from '../../components/ui/pagination';
import { SelectField } from '../../components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { clearApiQueryCache, useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import {
  ApiNewsItem,
  ApiPartner,
  ApiProductionPillar,
  ApiSektoralResponse,
  ApiZiPillar,
  PaginatedResponse,
} from '../../types';

interface ModuleCallbacks {
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
  onRequestConfirm: (opts: {
    title: string;
    description: string;
    confirmLabel: string;
    onConfirm: () => Promise<void>;
  }) => void;
}

const NERWILIS_CRUD_CATEGORIES = [
  { value: 'ekonomi', label: 'Ekonomi' },
  { value: 'pertambangan', label: 'Pertambangan & Timah' },
  { value: 'pertanian', label: 'Pertanian & Perkebunan' },
  { value: 'perikanan', label: 'Perikanan' },
  { value: 'pemerintahan', label: 'Pemerintahan' },
  { value: 'lingkungan', label: 'Lingkungan' },
  { value: 'umum', label: 'Umum' },
];

const SOSIAL_CRUD_CATEGORIES = SOSIAL_NEWS_CATEGORIES.filter((c) => c.slug).map((c) => ({
  value: c.slug,
  label: c.label,
}));

const ALL_NEWS_CRUD_CATEGORIES = [...NERWILIS_CRUD_CATEGORIES, ...SOSIAL_CRUD_CATEGORIES];
const REGION_SELECT_OPTIONS = NEWS_REGIONS.filter((r) => r.value);

export function NerwilisNewsCrudCard({
  onNotify,
  onError,
  onRequestConfirm,
  variant = 'nerwilis',
}: ModuleCallbacks & { variant?: 'nerwilis' | 'sosial' }) {
  const isSosial = variant === 'sosial';
  const categoryOptions = isSosial ? ALL_NEWS_CRUD_CATEGORIES : NERWILIS_CRUD_CATEGORIES;
  const filterOptions = [
    { value: '', label: 'Semua Kategori' },
    ...categoryOptions,
  ];
  const [viewMode, setViewMode] = useState<'active' | 'archive'>('active');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterRegion, setFilterRegion] = useState('');
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [source, setSource] = useState('');
  const [region, setRegion] = useState('Bangka Barat');
  const [categorySlug, setCategorySlug] = useState(isSosial ? 'umum' : 'ekonomi');

  const [editingItem, setEditingItem] = useState<ApiNewsItem | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editUrl, setEditUrl] = useState('');
  const [editSource, setEditSource] = useState('');
  const [editRegion, setEditRegion] = useState('Bangka Barat');
  const [editCategorySlug, setEditCategorySlug] = useState(isSosial ? 'umum' : 'umum');
  const [savingEdit, setSavingEdit] = useState(false);

  const endpoint = viewMode === 'archive' ? '/api/news/archive' : '/api/news';
  const categoryFilter = filterCategory ? `&category=${encodeURIComponent(filterCategory)}` : '';
  const regionFilter = filterRegion ? `&region=${encodeURIComponent(filterRegion)}` : '';
  const newsQuery = `${endpoint}?per_page=10&page=${page}${categoryFilter}${regionFilter}${search.trim() ? `&q=${encodeURIComponent(search.trim())}` : ''}`;
  const res = useApiQuery<PaginatedResponse<ApiNewsItem>>(newsQuery);
  const currentPage = res.data?.meta?.current_page ?? res.data?.current_page ?? page;
  const lastPage = res.data?.meta?.last_page ?? res.data?.last_page ?? 1;
  const total = res.data?.meta?.total ?? res.data?.total ?? res.data?.data.length ?? 0;

  const editCategoryOptions = (() => {
    const currentSlug = editingItem?.category?.slug;
    if (!currentSlug || categoryOptions.some((o) => o.value === currentSlug)) {
      return categoryOptions;
    }
    const matched = ALL_NEWS_CRUD_CATEGORIES.find((o) => o.value === currentSlug);
    return [
      { value: currentSlug, label: matched?.label ?? editingItem?.category?.name ?? currentSlug },
      ...categoryOptions,
    ];
  })();

  const handleOpenEdit = (item: ApiNewsItem) => {
    setEditingItem(item);
    setEditTitle(item.title);
    setEditUrl(item.url);
    setEditSource(item.source);
    setEditRegion(item.region || 'Bangka Barat');
    setEditCategorySlug(item.category?.slug || 'umum');
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    setSavingEdit(true);
    try {
      const targetUrl =
        viewMode === 'archive'
          ? `/api/news/archive/${editingItem.id}`
          : `/api/news/${editingItem.id}`;
      await api(targetUrl, {
        method: 'PUT',
        body: JSON.stringify({
          title: editTitle.trim(),
          url: editUrl.trim(),
          source: editSource.trim(),
          region: editRegion.trim() || 'Bangka Barat',
          category_slug: editCategorySlug,
        }),
      });
      clearApiQueryCache();
      setEditingItem(null);
      res.refetch();
      onNotify('Perubahan berita berhasil disimpan.');
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setSavingEdit(false);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api('/api/news', {
        method: 'POST',
        body: JSON.stringify({
          title: title.trim(),
          url: url.trim(),
          source: source.trim(),
          region: region.trim() || 'Bangka Barat',
          category_slug: categorySlug,
          published_at: new Date().toISOString(),
        }),
      });
      clearApiQueryCache();
      setTitle('');
      setUrl('');
      setSource('');
      if (viewMode === 'archive') {
        setViewMode('active');
        setPage(1);
      } else {
        res.refetch();
      }
      onNotify(isSosial ? 'Berita Sosial berhasil ditambahkan.' : 'Berita Nerwilis berhasil ditambahkan.');
    } catch (err) {
      onError(extractErrorMessage(err));
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {isSosial ? 'Card Berita Statistik Sosial' : 'Card Berita Harian Ekonomi Nerwilis'}
        </CardTitle>
        <CardDescription>
          {isSosial
            ? 'Kelola seluruh berita daerah Bangka Barat lintas kategori dan wilayah kecamatan beserta arsipnya.'
            : 'Tambah, edit, atau hapus berita daerah Bangka Barat pada halaman Nerwilis beserta arsipnya.'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {viewMode === 'active' && (
          <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
            <div className="space-y-1">
              <Label htmlFor={`add-news-title-${variant}`}>Judul Berita</Label>
              <Input id={`add-news-title-${variant}`} required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Judul artikel" />
            </div>
            <div className="space-y-1">
              <Label htmlFor={`add-news-url-${variant}`}>URL Sumber</Label>
              <Input id={`add-news-url-${variant}`} type="url" required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." />
            </div>
            <div className="space-y-1">
              <Label htmlFor={`add-news-source-${variant}`}>Portal Sumber</Label>
              <Input id={`add-news-source-${variant}`} required value={source} onChange={(e) => setSource(e.target.value)} placeholder="Bangkapos / ANTARA" />
            </div>
            <div className="space-y-1">
              <Label htmlFor={`add-news-cat-${variant}`}>Kategori</Label>
              <SelectField
                id={`add-news-cat-${variant}`}
                aria-label="Kategori berita"
                value={categorySlug}
                onValueChange={setCategorySlug}
                options={categoryOptions}
              />
            </div>
            <div className="flex gap-2 items-end">
              {isSosial ? (
                <div className="space-y-1 flex-1 min-w-0">
                  <Label htmlFor={`add-news-reg-${variant}`}>Wilayah</Label>
                  <SelectField
                    id={`add-news-reg-${variant}`}
                    aria-label="Wilayah berita"
                    value={region}
                    onValueChange={setRegion}
                    options={REGION_SELECT_OPTIONS}
                  />
                </div>
              ) : (
                <Input aria-label="Wilayah berita" value={region} onChange={(e) => setRegion(e.target.value)} placeholder="Wilayah" />
              )}
              <Button type="submit">
                <Plus className="size-4" aria-hidden="true" />
                <span>Tambah</span>
              </Button>
            </div>
          </form>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div
            className="inline-flex items-center rounded-full bg-[#F0F0F0] p-1 self-start"
            role="tablist"
            aria-label="Mode daftar berita admin"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'active'}
              onClick={() => {
                setViewMode('active');
                setPage(1);
              }}
              className={`relative overflow-hidden min-h-9 px-3.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'active'
                  ? 'text-[#0A58CA]'
                  : 'text-[#3D3D3D] hover:text-[#1C1C1C]'
              }`}
            >
              {viewMode === 'active' && (
                <motion.span
                  layoutId={`admin-news-mode-pill-${variant}`}
                  aria-hidden="true"
                  transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                  className="absolute inset-0 rounded-full bg-white shadow-sm"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <Newspaper aria-hidden="true" className="size-3.5" />
                <span>Berita Aktif (7 Hari)</span>
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'archive'}
              onClick={() => {
                setViewMode('archive');
                setPage(1);
              }}
              className={`relative overflow-hidden min-h-9 px-3.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'archive'
                  ? 'text-[#0A58CA]'
                  : 'text-[#3D3D3D] hover:text-[#1C1C1C]'
              }`}
            >
              {viewMode === 'archive' && (
                <motion.span
                  layoutId={`admin-news-mode-pill-${variant}`}
                  aria-hidden="true"
                  transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                  className="absolute inset-0 rounded-full bg-white shadow-sm"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <Archive aria-hidden="true" className="size-3.5" />
                <span>Arsip (&gt; 7 Hari)</span>
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="min-w-[180px]">
              <SelectField
                aria-label="Filter kategori berita"
                value={filterCategory}
                onValueChange={(v) => {
                  setFilterCategory(v);
                  setPage(1);
                }}
                options={filterOptions}
              />
            </div>

            {isSosial && (
              <div className="min-w-[170px]">
                <SelectField
                  aria-label="Filter wilayah berita"
                  value={filterRegion}
                  onValueChange={(v) => {
                    setFilterRegion(v);
                    setPage(1);
                  }}
                  options={NEWS_REGIONS}
                />
              </div>
            )}

            <div className="relative w-full sm:w-64">
              <Search
                aria-hidden="true"
                className="size-4 text-[#526075] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <Input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Cari judul atau sumber berita..."
                aria-label={isSosial ? 'Cari berita Statistik Sosial' : 'Cari berita Nerwilis'}
                className="h-9 pl-9 text-xs"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={viewMode}
              initial={{ opacity: 0, x: viewMode === 'archive' ? 12 : -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: viewMode === 'archive' ? -12 : 12 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
        {res.error && !res.loading ? (
          <ApiErrorCard message={res.error} onRetry={res.refetch} />
        ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Judul</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead>Wilayah</TableHead>
              <TableHead>Sumber</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {res.loading && !res.data ? (
              <TableRowsSkeleton rows={5} cols={5} />
            ) : (res.data?.data ?? []).length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-xs text-[#526075] py-8">
                  {viewMode === 'archive'
                    ? 'Tidak ada berita arsip yang cocok dengan filter.'
                    : 'Tidak ada berita aktif yang cocok dengan filter.'}
                </TableCell>
              </TableRow>
            ) : (res.data?.data ?? []).map((n) => (
              <TableRow key={n.id}>
                <TableCell className="font-medium max-w-md truncate">{n.title}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{n.category?.name ?? 'Umum'}</Badge>
                </TableCell>
                <TableCell className="text-xs text-[#526075] whitespace-nowrap">
                  {n.region || 'Bangka Barat'}
                </TableCell>
                <TableCell className="text-xs text-[#526075]">{n.source}</TableCell>
                <TableCell className="text-right whitespace-nowrap">
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`Edit ${n.title}`}
                    onClick={() => handleOpenEdit(n)}
                  >
                    <Pencil className="size-4 text-[#0A58CA]" aria-hidden="true" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`Hapus ${n.title}`}
                    onClick={() =>
                      onRequestConfirm({
                        title:
                          viewMode === 'archive'
                            ? 'Hapus Berita Arsip?'
                            : isSosial
                              ? 'Hapus Berita Sosial?'
                              : 'Hapus Berita Nerwilis?',
                        description: `Berita "${n.title}" akan dihapus permanen.`,
                        confirmLabel: 'Ya, Hapus',
                        onConfirm: async () => {
                          try {
                            const targetUrl =
                              viewMode === 'archive'
                                ? `/api/news/archive/${n.id}`
                                : `/api/news/${n.id}`;
                            await api(targetUrl, { method: 'DELETE' });
                            clearApiQueryCache();
                            res.refetch();
                            onNotify('Berita dihapus.');
                          } catch (err) {
                            onError(extractErrorMessage(err));
                          }
                        },
                      })
                    }
                  >
                    <Trash2 className="size-4 text-[#B91C1C]" aria-hidden="true" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        )}
            </motion.div>
          </AnimatePresence>
        </div>
        <PaginationBar currentPage={currentPage} lastPage={lastPage} total={total} onPageChange={setPage} />
      </CardContent>

      <Dialog
        open={Boolean(editingItem)}
        onClose={() => !savingEdit && setEditingItem(null)}
        title={viewMode === 'archive' ? 'Edit Berita Arsip' : 'Edit Berita'}
        description="Perbarui judul, kategori, wilayah, portal sumber, atau tautan artikel."
        className="max-w-lg"
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="edit-news-title">Judul Berita</Label>
            <Input
              id="edit-news-title"
              required
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Judul artikel"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="edit-news-url">URL Sumber</Label>
            <Input
              id="edit-news-url"
              type="url"
              required
              value={editUrl}
              onChange={(e) => setEditUrl(e.target.value)}
              placeholder="https://..."
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="edit-news-source">Portal Sumber</Label>
              <Input
                id="edit-news-source"
                required
                value={editSource}
                onChange={(e) => setEditSource(e.target.value)}
                placeholder="Bangkapos / ANTARA"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="edit-news-region">Wilayah</Label>
              {isSosial ? (
                <SelectField
                  id="edit-news-region"
                  aria-label="Wilayah berita"
                  value={editRegion}
                  onValueChange={setEditRegion}
                  options={
                    REGION_SELECT_OPTIONS.some((r) => r.value === editRegion)
                      ? REGION_SELECT_OPTIONS
                      : [{ value: editRegion, label: editRegion }, ...REGION_SELECT_OPTIONS]
                  }
                />
              ) : (
                <Input
                  id="edit-news-region"
                  value={editRegion}
                  onChange={(e) => setEditRegion(e.target.value)}
                  placeholder="Bangka Barat"
                />
              )}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="edit-news-category">Kategori</Label>
            <SelectField
              id="edit-news-category"
              aria-label="Kategori berita"
              value={editCategorySlug}
              onValueChange={setEditCategorySlug}
              options={editCategoryOptions}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E6E6]">
            <Button
              type="button"
              variant="outline"
              disabled={savingEdit}
              onClick={() => setEditingItem(null)}
            >
              Batal
            </Button>
            <Button type="submit" disabled={savingEdit}>
              {savingEdit ? 'Menyimpan...' : 'Simpan Perubahan'}
            </Button>
          </div>
        </form>
      </Dialog>
    </Card>
  );
}

export function SektoralCrudCard({ onNotify, onError, onRequestConfirm }: ModuleCallbacks) {
  const res = useApiQuery<ApiSektoralResponse>('/api/sektoral');
  const [agendaYear, setAgendaYear] = useState(String(new Date().getFullYear()));
  const [series, setSeries] = useState('5');
  const [agendaTitle, setAgendaTitle] = useState('');
  const [zoomUrl, setZoomUrl] = useState('');
  const [modTitle, setModTitle] = useState('');
  const [modUrl, setModUrl] = useState('');

  const addAgenda = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api('/api/sektoral/agendas', {
        method: 'POST',
        body: JSON.stringify({
          year: Number(agendaYear) || new Date().getFullYear(),
          series: Number(series),
          title: agendaTitle.trim(),
          zoom_url: zoomUrl.trim() || null,
        }),
      });
      setAgendaTitle('');
      setZoomUrl('');
      res.refetch();
      onNotify('Agenda Pembinaan Sektoral ditambahkan.');
    } catch (err) {
      onError(extractErrorMessage(err));
    }
  };

  const addModule = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api('/api/sektoral/modules', {
        method: 'POST',
        body: JSON.stringify({ title: modTitle.trim(), url: modUrl.trim() || null }),
      });
      setModTitle('');
      setModUrl('');
      res.refetch();
      onNotify('Modul PSS ditambahkan.');
    } catch (err) {
      onError(extractErrorMessage(err));
    }
  };

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle>Card Agenda Pembinaan Statistik Sektoral</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={addAgenda} className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
            <Input aria-label="Tahun agenda" type="number" min={2020} max={2100} value={agendaYear} onChange={(e) => setAgendaYear(e.target.value)} placeholder="Tahun" />
            <Input aria-label="Nomor seri agenda" type="number" min={1} value={series} onChange={(e) => setSeries(e.target.value)} placeholder="Series #" />
            <Input aria-label="Judul agenda" required value={agendaTitle} onChange={(e) => setAgendaTitle(e.target.value)} placeholder="Judul Agenda" />
            <Input aria-label="Link Zoom agenda" value={zoomUrl} onChange={(e) => setZoomUrl(e.target.value)} placeholder="Link Zoom (opsional)" />
            <Button type="submit">
              <Plus className="size-4" aria-hidden="true" />
              <span>Tambah Agenda</span>
            </Button>
          </form>
          {res.error && !res.loading ? (
            <ApiErrorCard message={res.error} onRetry={res.refetch} />
          ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Series</TableHead>
                <TableHead>Judul</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {res.loading && !res.data ? (
                <TableRowsSkeleton rows={4} cols={3} />
              ) : (res.data?.agendas ?? []).length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center text-xs text-[#526075] py-6">
                    Belum ada agenda pembinaan sektoral.
                  </TableCell>
                </TableRow>
              ) : (res.data?.agendas ?? []).map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="font-mono text-xs">TA {a.year} • S{a.series}</TableCell>
                  <TableCell className="font-medium">{a.title}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label={`Hapus agenda ${a.title}`}
                      onClick={() =>
                        onRequestConfirm({
                          title: 'Hapus Agenda Sektoral?',
                          description: `Agenda "${a.title}" akan dihapus permanen.`,
                          confirmLabel: 'Ya, Hapus',
                          onConfirm: async () => {
                            try {
                              await api(`/api/sektoral/agendas/${a.id}`, { method: 'DELETE' });
                              res.refetch();
                              onNotify('Agenda dihapus.');
                            } catch (err) {
                              onError(extractErrorMessage(err));
                            }
                          },
                        })
                      }
                    >
                      <Trash2 className="size-4 text-[#B91C1C]" aria-hidden="true" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Card Modul Pembinaan Statistik Sektoral</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={addModule} className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
            <Input aria-label="Judul modul PSS" required value={modTitle} onChange={(e) => setModTitle(e.target.value)} placeholder="Judul Modul" />
            <Input aria-label="URL Drive modul" value={modUrl} onChange={(e) => setModUrl(e.target.value)} placeholder="URL Drive Modul" />
            <Button type="submit">
              <Plus className="size-4" aria-hidden="true" />
              <span>Tambah Modul</span>
            </Button>
          </form>
          {res.error && !res.loading ? (
            <ApiErrorCard message={res.error} onRetry={res.refetch} />
          ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Modul</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {res.loading && !res.data ? (
                <TableRowsSkeleton rows={4} cols={2} />
              ) : (res.data?.modules ?? []).length === 0 ? (
                <TableRow>
                  <TableCell colSpan={2} className="text-center text-xs text-[#526075] py-6">
                    Belum ada modul pembinaan sektoral.
                  </TableCell>
                </TableRow>
              ) : (res.data?.modules ?? []).map((m) => (
                <TableRow key={m.id}>
                  <TableCell className="font-medium">{m.title}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label={`Hapus modul ${m.title}`}
                      onClick={() =>
                        onRequestConfirm({
                          title: 'Hapus Modul PSS?',
                          description: `Modul "${m.title}" akan dihapus permanen.`,
                          confirmLabel: 'Ya, Hapus',
                          onConfirm: async () => {
                            try {
                              await api(`/api/sektoral/modules/${m.id}`, { method: 'DELETE' });
                              res.refetch();
                              onNotify('Modul dihapus.');
                            } catch (err) {
                              onError(extractErrorMessage(err));
                            }
                          },
                        })
                      }
                    >
                      <Trash2 className="size-4 text-[#B91C1C]" aria-hidden="true" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export function ZiEvidencesCrudCard({ onNotify, onError, onRequestConfirm }: ModuleCallbacks) {
  const res = useApiQuery<{ data: ApiZiPillar[] }>('/api/zi/pillars');
  const pillars = res.data?.data ?? [];
  const [pillarId, setPillarId] = useState('');
  const [year, setYear] = useState('2027');
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const pid = Number(pillarId || pillars[0]?.id || 0);
    if (!pid) return;
    try {
      await api('/api/zi/evidences', {
        method: 'POST',
        body: JSON.stringify({
          zi_pillar_id: pid,
          year: Number(year),
          title: title.trim(),
          url: url.trim() || null,
          status: 'review',
        }),
      });
      setTitle('');
      setUrl('');
      res.refetch();
      onNotify('Bukti dukung ZI ditambahkan.');
    } catch (err) {
      onError(extractErrorMessage(err));
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Card Bukti Dukung 6 Pilar Zona Integritas</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
          <SelectField
            aria-label="Pilih pilar ZI"
            value={pillarId}
            onValueChange={setPillarId}
            className="h-10 text-xs"
            options={pillars.map((p) => ({
              value: String(p.id),
              label: `[${p.type.toUpperCase()}] ${p.name}`,
            }))}
          />
          <Input aria-label="Tahun bukti dukung ZI" type="number" value={year} onChange={(e) => setYear(e.target.value)} placeholder="Tahun" />
          <Input aria-label="Judul bukti dukung ZI" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Judul Bukti Dukung" />
          <Input aria-label="URL Drive bukti dukung ZI" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL Drive" />
          <Button type="submit">
            <Plus className="size-4" aria-hidden="true" />
            <span>Tambah</span>
          </Button>
        </form>

        {res.error && !res.loading ? (
          <ApiErrorCard message={res.error} onRetry={res.refetch} />
        ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pilar</TableHead>
              <TableHead>Bukti Dukung</TableHead>
              <TableHead>Tahun</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {res.loading && !res.data ? (
              <TableRowsSkeleton rows={5} cols={4} />
            ) : pillars.every((p) => p.evidences.length === 0) ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-xs text-[#526075] py-6">
                  Belum ada bukti dukung Zona Integritas.
                </TableCell>
              </TableRow>
            ) : pillars.flatMap((p) =>
              p.evidences.map((ev) => (
                <TableRow key={ev.id}>
                  <TableCell>
                    <Badge variant="outline" className="uppercase mr-1.5">
                      {p.type}
                    </Badge>
                    <span className="text-xs font-medium">{p.name}</span>
                  </TableCell>
                  <TableCell className="font-medium">{ev.title}</TableCell>
                  <TableCell className="font-mono text-xs">{ev.year}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label={`Hapus bukti dukung ${ev.title}`}
                      onClick={() =>
                        onRequestConfirm({
                          title: 'Hapus Bukti Dukung ZI?',
                          description: `"${ev.title}" akan dihapus permanen.`,
                          confirmLabel: 'Ya, Hapus',
                          onConfirm: async () => {
                            try {
                              await api(`/api/zi/evidences/${ev.id}`, { method: 'DELETE' });
                              res.refetch();
                              onNotify('Bukti dukung dihapus.');
                            } catch (err) {
                              onError(extractErrorMessage(err));
                            }
                          },
                        })
                      }
                    >
                      <Trash2 className="size-4 text-[#B91C1C]" aria-hidden="true" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        )}
      </CardContent>
    </Card>
  );
}

export function ProductionSurveysCrudCard({ onNotify, onError, onRequestConfirm }: ModuleCallbacks) {
  const res = useApiQuery<{ data: ApiProductionPillar[] }>('/api/production/pillars');
  const pillars = res.data?.data ?? [];
  const [pillarId, setPillarId] = useState('');
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const pid = Number(pillarId || pillars[0]?.id || 0);
    if (!pid) return;
    try {
      await api('/api/production/surveys', {
        method: 'POST',
        body: JSON.stringify({
          production_pillar_id: pid,
          code: code.trim() || null,
          name: name.trim(),
          url: url.trim() || null,
          is_active: true,
        }),
      });
      setCode('');
      setName('');
      setUrl('');
      res.refetch();
      onNotify('Survei Produksi ditambahkan.');
    } catch (err) {
      onError(extractErrorMessage(err));
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Card Pilar &amp; Survei Statistik Produksi</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
          <SelectField
            aria-label="Pilih pilar produksi"
            value={pillarId}
            onValueChange={setPillarId}
            className="h-10 text-xs"
            options={pillars.map((p) => ({
              value: String(p.id),
              label: p.name,
            }))}
          />
          <Input aria-label="Kode survei produksi" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Kode (KSA-PADI)" />
          <Input aria-label="Nama survei produksi" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama Survei" />
          <Input aria-label="URL webentry survei" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL Webentry" />
          <Button type="submit">
            <Plus className="size-4" aria-hidden="true" />
            <span>Tambah</span>
          </Button>
        </form>

        {res.error && !res.loading ? (
          <ApiErrorCard message={res.error} onRetry={res.refetch} />
        ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pilar</TableHead>
              <TableHead>Kode</TableHead>
              <TableHead>Nama Survei</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {res.loading && !res.data ? (
              <TableRowsSkeleton rows={5} cols={4} />
            ) : pillars.every((p) => p.surveys.length === 0) ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-xs text-[#526075] py-6">
                  Belum ada survei produksi.
                </TableCell>
              </TableRow>
            ) : pillars.flatMap((p) =>
              p.surveys.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="text-xs text-[#526075]">{p.name}</TableCell>
                  <TableCell className="font-mono text-xs">{s.code || '-'}</TableCell>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label={`Hapus survei ${s.name}`}
                      onClick={() =>
                        onRequestConfirm({
                          title: 'Hapus Survei Produksi?',
                          description: `Survei "${s.name}" akan dihapus permanen.`,
                          confirmLabel: 'Ya, Hapus',
                          onConfirm: async () => {
                            try {
                              await api(`/api/production/surveys/${s.id}`, { method: 'DELETE' });
                              res.refetch();
                              onNotify('Survei dihapus.');
                            } catch (err) {
                              onError(extractErrorMessage(err));
                            }
                          },
                        })
                      }
                    >
                      <Trash2 className="size-4 text-[#B91C1C]" aria-hidden="true" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        )}
      </CardContent>
    </Card>
  );
}

export function PartnersCrudCard({ onNotify, onError, onRequestConfirm }: ModuleCallbacks) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [sobatId, setSobatId] = useState('');
  const [name, setName] = useState('');
  const [district, setDistrict] = useState('');
  const [phone, setPhone] = useState('');

  const partnersQuery = `/api/partners?per_page=15&page=${page}${search.trim() ? `&q=${encodeURIComponent(search.trim())}` : ''}`;
  const res = useApiQuery<PaginatedResponse<ApiPartner>>(partnersQuery);
  const currentPage = res.data?.meta?.current_page ?? res.data?.current_page ?? page;
  const lastPage = res.data?.meta?.last_page ?? res.data?.last_page ?? 1;
  const total = res.data?.meta?.total ?? res.data?.total ?? res.data?.data.length ?? 0;

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api('/api/partners', {
        method: 'POST',
        body: JSON.stringify({
          sobat_id: sobatId.trim(),
          name: name.trim(),
          district: district.trim() || null,
          phone: phone.trim() || null,
          is_active: true,
        }),
      });
      setSobatId('');
      setName('');
      setDistrict('');
      setPhone('');
      res.refetch();
      onNotify('Mitra lapangan ditambahkan.');
    } catch (err) {
      onError(extractErrorMessage(err));
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Card Direktori Mitra Lapangan</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
          <Input aria-label="SOBAT ID mitra" required value={sobatId} onChange={(e) => setSobatId(e.target.value)} placeholder="SOBAT ID" />
          <Input aria-label="Nama mitra" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama Mitra" />
          <Input aria-label="Kecamatan mitra" value={district} onChange={(e) => setDistrict(e.target.value)} placeholder="Kecamatan" />
          <Input aria-label="Nomor HP mitra" type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="No. HP" />
          <Button type="submit">
            <Plus className="size-4" aria-hidden="true" />
            <span>Tambah</span>
          </Button>
        </form>

        <div className="relative max-w-xs">
          <Search
            aria-hidden="true"
            className="size-4 text-[#526075] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <Input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Cari nama, SOBAT ID, kecamatan..."
            aria-label="Cari mitra lapangan"
            className="h-9 pl-9 text-xs"
          />
        </div>

        {res.error && !res.loading ? (
          <ApiErrorCard message={res.error} onRetry={res.refetch} />
        ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>SOBAT ID</TableHead>
              <TableHead>Nama</TableHead>
              <TableHead>Kecamatan</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {res.loading && !res.data ? (
              <TableRowsSkeleton rows={5} cols={4} />
            ) : (res.data?.data ?? []).length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-xs text-[#526075] py-6">
                  Belum ada mitra lapangan yang cocok.
                </TableCell>
              </TableRow>
            ) : (res.data?.data ?? []).map((p) => (
              <TableRow key={p.id}>
                <TableCell className="font-mono text-xs">{p.sobat_id}</TableCell>
                <TableCell className="font-medium">{p.name}</TableCell>
                <TableCell>{p.district || '-'}</TableCell>
                <TableCell className="text-right">
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`Hapus mitra ${p.name}`}
                    onClick={() =>
                      onRequestConfirm({
                        title: 'Hapus Mitra Lapangan?',
                        description: `Mitra "${p.name}" akan dihapus permanen.`,
                        confirmLabel: 'Ya, Hapus',
                        onConfirm: async () => {
                          try {
                            await api(`/api/partners/${p.id}`, { method: 'DELETE' });
                            res.refetch();
                            onNotify('Mitra dihapus.');
                          } catch (err) {
                            onError(extractErrorMessage(err));
                          }
                        },
                      })
                    }
                  >
                    <Trash2 className="size-4 text-[#B91C1C]" aria-hidden="true" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        )}
        <PaginationBar currentPage={currentPage} lastPage={lastPage} total={total} onPageChange={setPage} />
      </CardContent>
    </Card>
  );
}
