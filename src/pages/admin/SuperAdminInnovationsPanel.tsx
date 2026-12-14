import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowTopRightOnSquareIcon as ExternalLink,
  ArrowUpTrayIcon as UploadIcon,
  LinkIcon,
  ListBulletIcon as ListIcon,
  PencilSquareIcon as Pencil,
  PhotoIcon,
  PlusIcon as Plus,
  Squares2X2Icon as GridIcon,
  TrashIcon as Trash2,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { CardGridSkeleton, TableRowsSkeleton } from '../../components/common/PageSkeletons';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Dialog } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { INOVASI_ITEMS, InovasiCategory, InovasiIconKey } from '../../data/inovasiData';
import { clearApiQueryCache, useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';

const DEFAULT_LOGO_BY_SLUG = new Map(
  INOVASI_ITEMS.map((item) => [item.id, item.logoSrc])
);

const ALLOWED_LOGO_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];
const MAX_LOGO_BYTES = 2 * 1024 * 1024; // 2 MB

function resolveInnovationLogo(item: Pick<ApiAdminInnovationRow, 'slug' | 'logo_src'>): string | undefined {
  return item.logo_src || DEFAULT_LOGO_BY_SLUG.get(item.slug) || undefined;
}

interface ApiAdminInnovationRow {
  id: number;
  slug: string;
  code: string;
  name: string;
  category: InovasiCategory;
  description: string;
  href: string;
  internal_page_id: string | null;
  logo_src: string | null;
  icon_key: InovasiIconKey;
  is_flagship: boolean;
  flagship_style: 'dark' | 'mint' | null;
  highlights: string[] | null;
  sort_order: number;
  is_active: boolean;
}

interface SuperAdminInnovationsPanelProps {
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
  onRequestConfirm: (opts: {
    title: string;
    description: string;
    confirmLabel?: string;
    onConfirm: () => Promise<void> | void;
  }) => void;
}

const CATEGORIES: InovasiCategory[] = [
  'Layanan & Portal',
  'Monitoring & Survei',
  'Administrasi & Data',
];

const ICON_KEYS: InovasiIconKey[] = [
  'smile',
  'globe',
  'layout',
  'compass',
  'file-text',
  'building',
  'smartphone',
  'book-open',
  'activity',
];

export function SuperAdminInnovationsPanel({
  onNotify,
  onError,
  onRequestConfirm,
}: SuperAdminInnovationsPanelProps) {
  const innovationsRes = useApiQuery<{ data: ApiAdminInnovationRow[] }>('/api/admin/innovations');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [drawer, setDrawer] = useState<
    { mode: 'create' } | { mode: 'edit'; item: ApiAdminInnovationRow } | null
  >(null);

  const [code, setCode] = useState('');
  const [slug, setSlug] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<InovasiCategory>('Layanan & Portal');
  const [description, setDescription] = useState('');
  const [href, setHref] = useState('');
  const [internalPageId, setInternalPageId] = useState('');
  const [logoSource, setLogoSource] = useState<'upload' | 'url'>('upload');
  const [logoUrl, setLogoUrl] = useState('');
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState('');
  const [removeLogo, setRemoveLogo] = useState(false);
  const [logoError, setLogoError] = useState<string | null>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const [iconKey, setIconKey] = useState<InovasiIconKey>('globe');
  const [isFlagship, setIsFlagship] = useState(false);
  const [flagshipStyle, setFlagshipStyle] = useState<'' | 'dark' | 'mint'>('');
  const [highlightsText, setHighlightsText] = useState('');
  const [sortOrder, setSortOrder] = useState('0');
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    return () => {
      if (logoPreviewUrl) URL.revokeObjectURL(logoPreviewUrl);
    };
  }, [logoPreviewUrl]);

  const resetLogoFile = () => {
    if (logoPreviewUrl) URL.revokeObjectURL(logoPreviewUrl);
    setLogoFile(null);
    setLogoPreviewUrl('');
    setLogoError(null);
    if (logoInputRef.current) logoInputRef.current.value = '';
  };

  const handleLogoFileChange = (file: File | null) => {
    resetLogoFile();
    if (!file) return;
    if (!ALLOWED_LOGO_TYPES.includes(file.type)) {
      setLogoError('Format logo harus PNG, JPG, WebP, atau SVG.');
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      setLogoError('Ukuran file logo maksimal 2 MB.');
      return;
    }
    setRemoveLogo(false);
    setLogoFile(file);
    setLogoPreviewUrl(URL.createObjectURL(file));
  };

  const rows = innovationsRes.data?.data ?? [];

  const openCreate = () => {
    const nextNum = rows.length + 1;
    setCode(String(nextNum).padStart(2, '0'));
    setSlug('');
    setName('');
    setCategory('Layanan & Portal');
    setDescription('');
    setHref('https://bangkabaratkab.bps.go.id/');
    setInternalPageId('');
    setLogoSource('upload');
    setLogoUrl('');
    setRemoveLogo(false);
    resetLogoFile();
    setIconKey('globe');
    setIsFlagship(false);
    setFlagshipStyle('');
    setHighlightsText('');
    setSortOrder(String(nextNum));
    setIsActive(true);
    setDrawer({ mode: 'create' });
  };

  const openEdit = (item: ApiAdminInnovationRow) => {
    setCode(item.code);
    setSlug(item.slug);
    setName(item.name);
    setCategory(item.category);
    setDescription(item.description);
    setHref(item.href);
    setInternalPageId(item.internal_page_id ?? '');
    setLogoSource(item.logo_src ? 'url' : 'upload');
    setLogoUrl(item.logo_src ?? '');
    setRemoveLogo(false);
    resetLogoFile();
    setIconKey(item.icon_key);
    setIsFlagship(Boolean(item.is_flagship));
    setFlagshipStyle(item.flagship_style ?? '');
    setHighlightsText((item.highlights ?? []).join(', '));
    setSortOrder(String(item.sort_order ?? 0));
    setIsActive(Boolean(item.is_active));
    setDrawer({ mode: 'edit', item });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!drawer) return;
    if (logoError) {
      onError(logoError);
      return;
    }
    setSaving(true);
    try {
      const highlights = highlightsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const useMultipart = logoSource === 'upload' && logoFile !== null;

      if (useMultipart && logoFile) {
        const formData = new FormData();
        formData.append('code', code.trim());
        if (slug.trim()) formData.append('slug', slug.trim());
        formData.append('name', name.trim());
        formData.append('category', category);
        formData.append('description', description.trim());
        formData.append('href', href.trim());
        if (internalPageId.trim()) formData.append('internal_page_id', internalPageId.trim());
        formData.append('logo', logoFile);
        formData.append('icon_key', iconKey);
        formData.append('is_flagship', isFlagship ? '1' : '0');
        if (isFlagship) {
          formData.append('flagship_style', flagshipStyle || 'dark');
        }
        highlights.forEach((h) => formData.append('highlights[]', h));
        formData.append('sort_order', String(Number(sortOrder) || 0));
        formData.append('is_active', isActive ? '1' : '0');

        if (drawer.mode === 'create') {
          await api('/api/admin/innovations', { method: 'POST', body: formData });
          onNotify(`Inovasi "${name.trim()}" berhasil ditambahkan.`);
        } else {
          formData.append('_method', 'PUT');
          await api(`/api/admin/innovations/${drawer.item.id}`, { method: 'POST', body: formData });
          onNotify(`Inovasi "${name.trim()}" berhasil diperbarui.`);
        }
      } else {
        const payload: Record<string, unknown> = {
          code: code.trim(),
          slug: slug.trim() || null,
          name: name.trim(),
          category,
          description: description.trim(),
          href: href.trim(),
          internal_page_id: internalPageId.trim() || null,
          icon_key: iconKey,
          is_flagship: isFlagship,
          flagship_style: isFlagship ? flagshipStyle || 'dark' : null,
          highlights: highlights.length > 0 ? highlights : null,
          sort_order: Number(sortOrder) || 0,
          is_active: isActive,
        };

        if (removeLogo) {
          payload.remove_logo = true;
          payload.logo_src = null;
        } else if (logoSource === 'url') {
          payload.logo_src = logoUrl.trim() || null;
        }

        if (drawer.mode === 'create') {
          await api('/api/admin/innovations', { method: 'POST', body: JSON.stringify(payload) });
          onNotify(`Inovasi "${name.trim()}" berhasil ditambahkan.`);
        } else {
          await api(`/api/admin/innovations/${drawer.item.id}`, {
            method: 'PUT',
            body: JSON.stringify(payload),
          });
          onNotify(`Inovasi "${name.trim()}" berhasil diperbarui.`);
        }
      }

      clearApiQueryCache();
      resetLogoFile();
      setDrawer(null);
      innovationsRes.refetch();
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (item: ApiAdminInnovationRow) => {
    onRequestConfirm({
      title: `Hapus inovasi "${item.name}"?`,
      description: 'Tautan inovasi ini akan dihapus dari halaman Inovasi portal.',
      confirmLabel: 'Hapus',
      onConfirm: async () => {
        try {
          await api(`/api/admin/innovations/${item.id}`, { method: 'DELETE' });
          clearApiQueryCache();
          onNotify(`Inovasi "${item.name}" berhasil dihapus.`);
          innovationsRes.refetch();
        } catch (err) {
          onError(extractErrorMessage(err));
        }
      },
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
        <div>
          <CardTitle>Inovasi Digital</CardTitle>
          <CardDescription>
            Kelola daftar aplikasi & inovasi layanan pada halaman Inovasi (khusus Super Admin).
          </CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="inline-flex rounded-xl bg-[#F0F0F0] p-1"
            role="group"
            aria-label="Mode tampilan inovasi"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white text-[#1C1C1C] shadow-xs'
                  : 'text-[#6B6B6B] hover:text-[#1C1C1C]'
              }`}
            >
              <GridIcon className="size-3.5" aria-hidden="true" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              aria-pressed={viewMode === 'table'}
              className={`inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'table'
                  ? 'bg-white text-[#1C1C1C] shadow-xs'
                  : 'text-[#6B6B6B] hover:text-[#1C1C1C]'
              }`}
            >
              <ListIcon className="size-3.5" aria-hidden="true" />
              <span>Tabel</span>
            </button>
          </div>
          <Button onClick={openCreate} size="sm" className="gap-1.5">
            <Plus className="size-4" />
            Tambah Inovasi
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        {viewMode === 'grid' ? (
          innovationsRes.loading ? (
            <CardGridSkeleton count={6} cols={3} pills={2} />
          ) : innovationsRes.error ? (
            <p className="text-center text-sm text-red-700 py-8">
              Gagal memuat inovasi: {innovationsRes.error}
            </p>
          ) : rows.length === 0 ? (
            <div className="rounded-2xl bg-[#F5F5F5] py-10 text-center space-y-3">
              <p className="text-sm font-medium text-[#1C1C1C]">Belum ada data inovasi.</p>
              <Button size="sm" variant="outline" onClick={openCreate}>
                <Plus className="size-3.5" />
                <span>Tambah Inovasi Pertama</span>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {rows.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[24px] bg-[#F5F5F5]/70 hover:bg-white p-5 sm:p-6 ring-1 ring-black/6 hover:shadow-sm transition-all flex flex-col gap-4 min-w-0"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-[#0A6E61] ring-1 ring-black/5">
                        {item.code}
                      </span>
                      <Badge variant="outline" className="text-[10.5px]">
                        {item.category}
                      </Badge>
                      {item.is_flagship && (
                        <Badge className="text-[10.5px]">Unggulan</Badge>
                      )}
                    </div>
                    <Badge variant={item.is_active ? 'success' : 'secondary'} className="text-[10.5px] shrink-0">
                      {item.is_active ? 'Aktif' : 'Nonaktif'}
                    </Badge>
                  </div>

                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      {resolveInnovationLogo(item) ? (
                        <img
                          src={resolveInnovationLogo(item)}
                          alt={`Logo ${item.name}`}
                          className="size-10 rounded-xl object-cover ring-1 ring-black/8 shrink-0 bg-white"
                          loading="lazy"
                        />
                      ) : (
                        <div className="size-10 rounded-xl bg-[#DDF1EC] text-[#0A6E61] flex items-center justify-center shrink-0">
                          <PhotoIcon className="size-5" aria-hidden="true" />
                        </div>
                      )}
                      <h3 className="font-semibold text-[15.5px] text-[#1C1C1C] leading-snug break-words min-w-0">
                        {item.name}
                      </h3>
                    </div>
                    {item.description && (
                      <p className="text-xs text-[#6B6B6B] leading-relaxed break-words">
                        {item.description}
                      </p>
                    )}
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[#0A6E61] hover:underline truncate max-w-full pt-0.5"
                    >
                      <span className="truncate">{item.href}</span>
                      <ExternalLink className="size-3 shrink-0" />
                    </a>
                  </div>

                  <div className="flex items-center justify-end gap-1 pt-2 border-t border-[#E6E6E6]">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openEdit(item)}
                      className="h-8 px-2.5 text-xs gap-1"
                    >
                      <Pencil className="size-3.5" />
                      <span>Edit</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Hapus ${item.name}`}
                      onClick={() => handleDelete(item)}
                      className="size-8 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">Kode</TableHead>
                <TableHead>Nama Inovasi</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Tipe</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono text-xs">{item.code}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      {resolveInnovationLogo(item) ? (
                        <img
                          src={resolveInnovationLogo(item)}
                          alt={`Logo ${item.name}`}
                          className="size-8 rounded-lg object-cover ring-1 ring-black/8 shrink-0 bg-white"
                          loading="lazy"
                        />
                      ) : (
                        <div className="size-8 rounded-lg bg-[#DDF1EC] text-[#0A6E61] flex items-center justify-center shrink-0">
                          <PhotoIcon className="size-4" aria-hidden="true" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="font-medium text-[#1C1C1C]">{item.name}</div>
                        <div className="text-xs text-[#6B6B6B] truncate max-w-xs">{item.href}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.category}</Badge>
                  </TableCell>
                  <TableCell>
                    {item.is_flagship ? (
                      <Badge>Unggulan ({item.flagship_style || 'dark'})</Badge>
                    ) : (
                      <span className="text-xs text-[#6B6B6B]">Direktori</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={item.is_active ? 'default' : 'secondary'}>
                      {item.is_active ? 'Aktif' : 'Nonaktif'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Button variant="outline" size="sm" onClick={() => openEdit(item)}>
                        <Pencil className="size-3.5" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(item)}>
                        <Trash2 className="size-3.5 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {innovationsRes.loading && <TableRowsSkeleton rows={5} cols={6} />}
              {!innovationsRes.loading && innovationsRes.error && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-sm text-red-700 py-8">
                    Gagal memuat inovasi: {innovationsRes.error}
                  </TableCell>
                </TableRow>
              )}
              {!innovationsRes.loading && !innovationsRes.error && rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-sm text-[#6B6B6B] py-8">
                    Belum ada data inovasi.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        )}
      </CardContent>

      <Dialog
        open={drawer !== null}
        onClose={() => setDrawer(null)}
        title={drawer?.mode === 'edit' ? `Edit Inovasi: ${drawer.item.name}` : 'Tambah Inovasi'}
        description="Isi detail aplikasi atau tautan inovasi digital BPS Kabupaten Bangka Barat."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1">Kode</label>
              <Input required value={code} onChange={(e) => setCode(e.target.value)} placeholder="01" />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Urutan</label>
              <Input
                type="number"
                min={0}
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">Nama Inovasi</label>
            <Input required value={name} onChange={(e) => setName(e.target.value)} placeholder="ISTIMEWA" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1">Kategori</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as InovasiCategory)}
                className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm cursor-pointer"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Ikon</label>
              <select
                value={iconKey}
                onChange={(e) => setIconKey(e.target.value as InovasiIconKey)}
                className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm cursor-pointer"
              >
                {ICON_KEYS.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <label className="block text-xs font-semibold text-[#1C1C1C]">
                  Logo Aplikasi (Opsional)
                </label>
                <p className="text-[11px] text-[#6B6B6B]">
                  Rekomendasi rasio 1:1 (256×256 px) · PNG, JPG, WebP, atau SVG · Maks. 2 MB.
                </p>
              </div>
              <div className="inline-flex rounded-lg bg-white p-0.5 ring-1 ring-black/8">
                <button
                  type="button"
                  onClick={() => setLogoSource('upload')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                    logoSource === 'upload'
                      ? 'bg-[#1C1C1C] text-white'
                      : 'text-[#6B6B6B] hover:text-[#1C1C1C]'
                  }`}
                >
                  <UploadIcon className="size-3.5" aria-hidden="true" />
                  Upload
                </button>
                <button
                  type="button"
                  onClick={() => setLogoSource('url')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                    logoSource === 'url'
                      ? 'bg-[#1C1C1C] text-white'
                      : 'text-[#6B6B6B] hover:text-[#1C1C1C]'
                  }`}
                >
                  <LinkIcon className="size-3.5" aria-hidden="true" />
                  Link URL
                </button>
              </div>
            </div>

            {(() => {
              const activePreview =
                logoPreviewUrl ||
                (!removeLogo && logoSource === 'url' && logoUrl.trim() ? logoUrl.trim() : '') ||
                (!removeLogo && drawer?.mode === 'edit' ? resolveInnovationLogo(drawer.item) : '') ||
                '';

              return (
                <div className="flex items-center gap-3">
                  {activePreview ? (
                    <img
                      src={activePreview}
                      alt="Pratinjau logo"
                      className="size-14 rounded-2xl object-cover ring-1 ring-black/10 bg-white shrink-0"
                    />
                  ) : (
                    <div className="size-14 rounded-2xl bg-[#DDF1EC] text-[#0A6E61] flex items-center justify-center shrink-0 ring-1 ring-[#86CDB9]/50">
                      <PhotoIcon className="size-6" aria-hidden="true" />
                    </div>
                  )}

                  <div className="flex-1 min-w-0 space-y-1.5">
                    {logoSource === 'upload' ? (
                      <>
                        <input
                          ref={logoInputRef}
                          type="file"
                          accept=".png,.jpg,.jpeg,.webp,.svg,image/png,image/jpeg,image/webp,image/svg+xml"
                          onChange={(e) => handleLogoFileChange(e.target.files?.[0] ?? null)}
                          className="block w-full text-xs text-slate-700 file:mr-2.5 file:rounded-lg file:border-0 file:bg-[#1C1C1C] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-[#333333] cursor-pointer"
                        />
                        {logoFile && (
                          <div className="flex items-center gap-2 text-[11px] text-[#0A6E61]">
                            <span className="truncate">{logoFile.name}</span>
                            <button
                              type="button"
                              onClick={resetLogoFile}
                              className="inline-flex items-center text-red-600 hover:underline shrink-0 cursor-pointer"
                            >
                              <XMarkIcon className="size-3.5" />
                              Batal
                            </button>
                          </div>
                        )}
                      </>
                    ) : (
                      <Input
                        type="url"
                        value={logoUrl}
                        onChange={(e) => {
                          setRemoveLogo(false);
                          setLogoUrl(e.target.value);
                        }}
                        placeholder="https://contoh.go.id/logo-aplikasi.png"
                      />
                    )}

                    {logoError && <p className="text-[11px] text-red-600 font-medium">{logoError}</p>}

                    {drawer?.mode === 'edit' && drawer.item.logo_src && !logoFile && !removeLogo && (
                      <button
                        type="button"
                        onClick={() => {
                          setRemoveLogo(true);
                          setLogoUrl('');
                          resetLogoFile();
                        }}
                        className="text-[11px] font-medium text-red-600 hover:underline cursor-pointer"
                      >
                        Hapus logo kustom (kembali ke bawaan)
                      </button>
                    )}
                    {removeLogo && (
                      <p className="text-[11px] text-amber-700">
                        Logo kustom akan dihapus saat disimpan.
                      </p>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">URL Tujuan (http/https)</label>
            <Input
              required
              type="url"
              value={href}
              onChange={(e) => setHref(e.target.value)}
              placeholder="https://bangkabaratkab.bps.go.id/"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">Deskripsi</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1">Slug (opsional)</label>
              <Input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="otomatis" />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Internal Page ID (opsional)</label>
              <Input
                value={internalPageId}
                onChange={(e) => setInternalPageId(e.target.value)}
                placeholder="mis. 01"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={isFlagship}
                onChange={(e) => setIsFlagship(e.target.checked)}
                className="cursor-pointer"
              />
              Layanan Unggulan (Flagship)
            </label>
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="cursor-pointer"
              />
              Aktif
            </label>
          </div>

          {isFlagship && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Gaya Kartu Unggulan</label>
                <select
                  value={flagshipStyle || 'dark'}
                  onChange={(e) => setFlagshipStyle(e.target.value as 'dark' | 'mint')}
                  className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm cursor-pointer"
                >
                  <option value="dark">Dark (Gelap)</option>
                  <option value="mint">Mint (Hijau Muda)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Highlights (pisah koma)</label>
                <Input
                  value={highlightsText}
                  onChange={(e) => setHighlightsText(e.target.value)}
                  placeholder="Informasi, Pendampingan"
                />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-3">
            <Button type="button" variant="outline" onClick={() => setDrawer(null)}>
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan'}
            </Button>
          </div>
        </form>
      </Dialog>
    </Card>
  );
}
