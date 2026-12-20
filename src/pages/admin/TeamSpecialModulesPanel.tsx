import React, { useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import { TableRowsSkeleton } from '../../components/common/PageSkeletons';
import { SOSIAL_NEWS_CATEGORIES, SOSIAL_NEWS_CATEGORY_SLUGS } from '../../components/nerwilis/HarianEkonomiNeracaSection';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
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
import { useApiQuery } from '../../hooks';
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

export function NerwilisNewsCrudCard({
  onNotify,
  onError,
  onRequestConfirm,
  variant = 'nerwilis',
}: ModuleCallbacks & { variant?: 'nerwilis' | 'sosial' }) {
  const isSosial = variant === 'sosial';
  const categoryOptions = isSosial ? SOSIAL_CRUD_CATEGORIES : NERWILIS_CRUD_CATEGORIES;
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [source, setSource] = useState('');
  const [region, setRegion] = useState('Bangka Barat');
  const [categorySlug, setCategorySlug] = useState(isSosial ? 'sosial' : 'ekonomi');

  const categoryFilter = isSosial ? `&category=${encodeURIComponent(SOSIAL_NEWS_CATEGORY_SLUGS)}` : '';
  const newsQuery = `/api/news?per_page=10&page=${page}${categoryFilter}${search.trim() ? `&q=${encodeURIComponent(search.trim())}` : ''}`;
  const res = useApiQuery<PaginatedResponse<ApiNewsItem>>(newsQuery);
  const currentPage = res.data?.meta?.current_page ?? res.data?.current_page ?? page;
  const lastPage = res.data?.meta?.last_page ?? res.data?.last_page ?? 1;
  const total = res.data?.meta?.total ?? res.data?.total ?? res.data?.data.length ?? 0;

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
      setTitle('');
      setUrl('');
      setSource('');
      res.refetch();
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
            ? 'Tambah atau hapus berita topik sosial (ketenagakerjaan, kemiskinan, kesehatan, pendidikan, kependudukan & desa) pada halaman Statistik Sosial.'
            : 'Tambah atau hapus berita daerah Bangka Barat pada halaman Nerwilis.'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
          <div className="space-y-1">
            <Label>Judul Berita</Label>
            <Input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Judul artikel" />
          </div>
          <div className="space-y-1">
            <Label>URL Sumber</Label>
            <Input required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." />
          </div>
          <div className="space-y-1">
            <Label>Portal Sumber</Label>
            <Input required value={source} onChange={(e) => setSource(e.target.value)} placeholder="Bangkapos / ANTARA" />
          </div>
          <div className="space-y-1">
            <Label>Kategori</Label>
            <SelectField
              aria-label="Kategori berita"
              value={categorySlug}
              onValueChange={setCategorySlug}
              options={categoryOptions}
            />
          </div>
          <div className="flex gap-2">
            <Input value={region} onChange={(e) => setRegion(e.target.value)} placeholder="Wilayah" />
            <Button type="submit">
              <Plus className="size-4" />
              <span>Tambah</span>
            </Button>
          </div>
        </form>

        <div className="relative max-w-xs">
          <Search
            aria-hidden="true"
            className="size-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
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

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Judul</TableHead>
              <TableHead>Sumber</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {res.loading && !res.data ? (
              <TableRowsSkeleton rows={5} cols={3} />
            ) : (res.data?.data ?? []).map((n) => (
              <TableRow key={n.id}>
                <TableCell className="font-medium max-w-md truncate">{n.title}</TableCell>
                <TableCell className="text-xs text-slate-600">{n.source}</TableCell>
                <TableCell className="text-right">
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`Hapus ${n.title}`}
                    onClick={() =>
                      onRequestConfirm({
                        title: isSosial ? 'Hapus Berita Sosial?' : 'Hapus Berita Nerwilis?',
                        description: `Berita "${n.title}" akan dihapus permanen.`,
                        confirmLabel: 'Ya, Hapus',
                        onConfirm: async () => {
                          await api(`/api/news/${n.id}`, { method: 'DELETE' });
                          res.refetch();
                          onNotify('Berita dihapus.');
                        },
                      })
                    }
                  >
                    <Trash2 className="size-4 text-red-600" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <PaginationBar currentPage={currentPage} lastPage={lastPage} total={total} onPageChange={setPage} />
      </CardContent>
    </Card>
  );
}

export function SektoralCrudCard({ onNotify, onError, onRequestConfirm }: ModuleCallbacks) {
  const res = useApiQuery<ApiSektoralResponse>('/api/sektoral');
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
          year: 2026,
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
          <form onSubmit={addAgenda} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
            <Input type="number" min={1} value={series} onChange={(e) => setSeries(e.target.value)} placeholder="Series #" />
            <Input required value={agendaTitle} onChange={(e) => setAgendaTitle(e.target.value)} placeholder="Judul Agenda" />
            <Input value={zoomUrl} onChange={(e) => setZoomUrl(e.target.value)} placeholder="Link Zoom (opsional)" />
            <Button type="submit">
              <Plus className="size-4" />
              <span>Tambah Agenda</span>
            </Button>
          </form>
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
              ) : (res.data?.agendas ?? []).map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="font-mono text-xs">TA {a.year} • S{a.series}</TableCell>
                  <TableCell className="font-medium">{a.title}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() =>
                        onRequestConfirm({
                          title: 'Hapus Agenda Sektoral?',
                          description: `Agenda "${a.title}" akan dihapus permanen.`,
                          confirmLabel: 'Ya, Hapus',
                          onConfirm: async () => {
                            await api(`/api/sektoral/agendas/${a.id}`, { method: 'DELETE' });
                            res.refetch();
                            onNotify('Agenda dihapus.');
                          },
                        })
                      }
                    >
                      <Trash2 className="size-4 text-red-600" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Card Modul Pembinaan Statistik Sektoral</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={addModule} className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
            <Input required value={modTitle} onChange={(e) => setModTitle(e.target.value)} placeholder="Judul Modul" />
            <Input value={modUrl} onChange={(e) => setModUrl(e.target.value)} placeholder="URL Drive Modul" />
            <Button type="submit">
              <Plus className="size-4" />
              <span>Tambah Modul</span>
            </Button>
          </form>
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
              ) : (res.data?.modules ?? []).map((m) => (
                <TableRow key={m.id}>
                  <TableCell className="font-medium">{m.title}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() =>
                        onRequestConfirm({
                          title: 'Hapus Modul PSS?',
                          description: `Modul "${m.title}" akan dihapus permanen.`,
                          confirmLabel: 'Ya, Hapus',
                          onConfirm: async () => {
                            await api(`/api/sektoral/modules/${m.id}`, { method: 'DELETE' });
                            res.refetch();
                            onNotify('Modul dihapus.');
                          },
                        })
                      }
                    >
                      <Trash2 className="size-4 text-red-600" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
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
          <Input type="number" value={year} onChange={(e) => setYear(e.target.value)} placeholder="Tahun" />
          <Input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Judul Bukti Dukung" />
          <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL Drive" />
          <Button type="submit">
            <Plus className="size-4" />
            <span>Tambah</span>
          </Button>
        </form>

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
                      onClick={() =>
                        onRequestConfirm({
                          title: 'Hapus Bukti Dukung ZI?',
                          description: `"${ev.title}" akan dihapus permanen.`,
                          confirmLabel: 'Ya, Hapus',
                          onConfirm: async () => {
                            await api(`/api/zi/evidences/${ev.id}`, { method: 'DELETE' });
                            res.refetch();
                            onNotify('Bukti dukung dihapus.');
                          },
                        })
                      }
                    >
                      <Trash2 className="size-4 text-red-600" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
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
          <Input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Kode (KSA-PADI)" />
          <Input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama Survei" />
          <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL Webentry" />
          <Button type="submit">
            <Plus className="size-4" />
            <span>Tambah</span>
          </Button>
        </form>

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
            ) : pillars.flatMap((p) =>
              p.surveys.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="text-xs text-slate-600">{p.name}</TableCell>
                  <TableCell className="font-mono text-xs">{s.code || '-'}</TableCell>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() =>
                        onRequestConfirm({
                          title: 'Hapus Survei Produksi?',
                          description: `Survei "${s.name}" akan dihapus permanen.`,
                          confirmLabel: 'Ya, Hapus',
                          onConfirm: async () => {
                            await api(`/api/production/surveys/${s.id}`, { method: 'DELETE' });
                            res.refetch();
                            onNotify('Survei dihapus.');
                          },
                        })
                      }
                    >
                      <Trash2 className="size-4 text-red-600" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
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
          <Input required value={sobatId} onChange={(e) => setSobatId(e.target.value)} placeholder="SOBAT ID" />
          <Input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama Mitra" />
          <Input value={district} onChange={(e) => setDistrict(e.target.value)} placeholder="Kecamatan" />
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="No. HP" />
          <Button type="submit">
            <Plus className="size-4" />
            <span>Tambah</span>
          </Button>
        </form>

        <div className="relative max-w-xs">
          <Search
            aria-hidden="true"
            className="size-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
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
            ) : (res.data?.data ?? []).map((p) => (
              <TableRow key={p.id}>
                <TableCell className="font-mono text-xs">{p.sobat_id}</TableCell>
                <TableCell className="font-medium">{p.name}</TableCell>
                <TableCell>{p.district || '-'}</TableCell>
                <TableCell className="text-right">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() =>
                      onRequestConfirm({
                        title: 'Hapus Mitra Lapangan?',
                        description: `Mitra "${p.name}" akan dihapus permanen.`,
                        confirmLabel: 'Ya, Hapus',
                        onConfirm: async () => {
                          await api(`/api/partners/${p.id}`, { method: 'DELETE' });
                          res.refetch();
                          onNotify('Mitra dihapus.');
                        },
                      })
                    }
                  >
                    <Trash2 className="size-4 text-red-600" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <PaginationBar currentPage={currentPage} lastPage={lastPage} total={total} onPageChange={setPage} />
      </CardContent>
    </Card>
  );
}
