import React, { useState } from 'react';
import {
  PencilSquareIcon as Pencil,
  PhotoIcon as PhotoIcon,
  PlusIcon as Plus,
  TrashIcon as Trash2,
} from '@heroicons/react/24/outline';
import { SlideGridSkeleton } from '../../components/common/PageSkeletons';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Sheet } from '../../components/ui/sheet';
import { useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';

type SlideContext = 'potret' | 'distribusi_dokumentasi' | 'distribusi_inflasi';

interface ApiSlideRow {
  id: number;
  context: SlideContext;
  title: string;
  caption: string | null;
  image_url: string;
  sort_order: number;
  is_active: boolean;
}

const CONTEXT_LABELS: Record<SlideContext, string> = {
  potret: 'Potret Statistik (Home)',
  distribusi_dokumentasi: 'Distribusi: Dokumentasi',
  distribusi_inflasi: 'Distribusi: Inflasi',
};

interface AdminSlidesPanelProps {
  allowedContexts?: SlideContext[];
  title?: string;
  description?: string;
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
  onRequestConfirm: (opts: {
    title: string;
    description: string;
    confirmLabel?: string;
    onConfirm: () => Promise<void> | void;
  }) => void;
}

const ALL_CONTEXTS: SlideContext[] = ['potret', 'distribusi_dokumentasi', 'distribusi_inflasi'];

export function AdminSlidesPanel({
  allowedContexts,
  title: panelTitle,
  description: panelDescription,
  onNotify,
  onError,
  onRequestConfirm,
}: AdminSlidesPanelProps) {
  const contexts = allowedContexts && allowedContexts.length > 0 ? allowedContexts : ALL_CONTEXTS;
  const isSingleContext = contexts.length === 1;
  const [filterContext, setFilterContext] = useState<string>(isSingleContext ? contexts[0] : '');
  const queryPath = filterContext
    ? `/api/slides?all=1&context=${encodeURIComponent(filterContext)}`
    : '/api/slides?all=1';
  const slidesRes = useApiQuery<{ data: ApiSlideRow[] }>(queryPath);

  const [drawer, setDrawer] = useState<
    { mode: 'create' } | { mode: 'edit'; slide: ApiSlideRow } | null
  >(null);
  const [context, setContext] = useState<SlideContext>(contexts[0]);
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [sortOrder, setSortOrder] = useState('0');
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const slides = (slidesRes.data?.data ?? []).filter((s) => contexts.includes(s.context));

  const openCreate = () => {
    const preferred =
      filterContext && contexts.includes(filterContext as SlideContext)
        ? (filterContext as SlideContext)
        : contexts[0];
    setContext(preferred);
    setTitle('');
    setCaption('');
    setImageUrl('');
    setSortOrder(String(slides.length + 1));
    setIsActive(true);
    setDrawer({ mode: 'create' });
  };

  const openEdit = (s: ApiSlideRow) => {
    setContext(s.context);
    setTitle(s.title);
    setCaption(s.caption || '');
    setImageUrl(s.image_url);
    setSortOrder(String(s.sort_order ?? 0));
    setIsActive(Boolean(s.is_active));
    setDrawer({ mode: 'edit', slide: s });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!drawer) return;
    setSaving(true);
    try {
      const payload = {
        context,
        title: title.trim(),
        caption: caption.trim() || null,
        image_url: imageUrl.trim(),
        sort_order: Number(sortOrder) || 0,
        is_active: isActive,
      };
      if (drawer.mode === 'create') {
        await api('/api/slides', { method: 'POST', body: JSON.stringify(payload) });
        onNotify(`Slide "${payload.title}" berhasil ditambahkan.`);
      } else {
        await api(`/api/slides/${drawer.slide.id}`, {
          method: 'PUT',
          body: JSON.stringify({
            title: payload.title,
            caption: payload.caption,
            image_url: payload.image_url,
            sort_order: payload.sort_order,
            is_active: payload.is_active,
          }),
        });
        onNotify(`Slide "${payload.title}" berhasil diperbarui.`);
      }
      setDrawer(null);
      slidesRes.refetch();
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (s: ApiSlideRow) => {
    onRequestConfirm({
      title: `Hapus Slide "${s.title}"?`,
      description: 'Slide foto ini akan dihapus dari carousel portal.',
      confirmLabel: 'Ya, Hapus',
      onConfirm: async () => {
        try {
          await api(`/api/slides/${s.id}`, { method: 'DELETE' });
          onNotify(`Slide "${s.title}" berhasil dihapus.`);
          slidesRes.refetch();
        } catch (err) {
          onError(extractErrorMessage(err));
        }
      },
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <CardTitle>{panelTitle || 'Slide Potret Statistik & Distribusi'}</CardTitle>
          <CardDescription>
            {panelDescription ||
              'Kelola foto slide untuk carousel Potret Statistik Home Page dan halaman Distribusi.'}
          </CardDescription>
        </div>
        <Button onClick={openCreate}>
          <Plus className="size-4" />
          <span>Tambah Slide</span>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {!isSingleContext && (
          <div className="flex flex-wrap gap-2">
            {[
              { value: '', label: 'Semua Konteks' },
              ...contexts.map((c) => ({ value: c, label: CONTEXT_LABELS[c] })),
            ].map((opt) => (
              <button
                key={opt.value || 'all'}
                type="button"
                onClick={() => setFilterContext(opt.value)}
                className={`min-h-9 px-3.5 rounded-full text-xs font-semibold transition-colors ${
                  filterContext === opt.value
                    ? 'bg-[#0A6E61] text-white'
                    : 'bg-[#F0F0F0] hover:bg-[#DDF1EC] text-[#3D3D3D]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {slidesRes.loading ? (
          <SlideGridSkeleton count={3} />
        ) : slides.length === 0 ? (
          <div className="rounded-2xl bg-[#F5F5F5] p-8 text-center text-sm text-[#6B6B6B]">
            Belum ada slide untuk konteks ini.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {slides.map((s) => (
              <div
                key={s.id}
                className="rounded-[20px] bg-[#F5F5F5] overflow-hidden ring-1 ring-black/5 flex flex-col justify-between"
              >
                <div className="aspect-[16/9] bg-[#E6E6E6] relative overflow-hidden">
                  <img
                    src={s.image_url}
                    alt={s.title}
                    width={640}
                    height={360}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <Badge variant={s.is_active ? 'success' : 'secondary'}>
                      {s.is_active ? 'Aktif' : 'Nonaktif'}
                    </Badge>
                    <Badge variant="outline" className="bg-white/90">
                      #{s.sort_order}
                    </Badge>
                  </div>
                </div>
                <div className="p-4 flex flex-col gap-2.5 flex-1">
                  <div className="space-y-1 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0A6E61]">
                      {CONTEXT_LABELS[s.context] || s.context}
                    </p>
                    <h3 className="font-semibold text-[15px] text-[#1C1C1C] leading-snug">
                      {s.title}
                    </h3>
                    {s.caption && (
                      <p className="text-xs text-[#6B6B6B] line-clamp-2">{s.caption}</p>
                    )}
                  </div>
                  <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-[#E6E6E6]">
                    <Button size="sm" variant="outline" onClick={() => openEdit(s)}>
                      <Pencil className="size-3.5" />
                      <span>Edit</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      aria-label={`Hapus ${s.title}`}
                      onClick={() => handleDelete(s)}
                      className="text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>

      <Sheet
        open={Boolean(drawer)}
        onClose={() => setDrawer(null)}
        title={drawer?.mode === 'edit' ? 'Edit Slide Foto' : 'Tambah Slide Foto'}
        description="Masukkan URL gambar HTTPS yang dapat diakses publik."
      >
        <form onSubmit={handleSave} className="space-y-4">
          {drawer?.mode === 'create' && (
            <div className="space-y-1.5">
              <label htmlFor="sl-ctx" className="text-xs font-semibold text-[#1C1C1C]">
                Konteks Carousel
              </label>
              <select
                id="sl-ctx"
                value={context}
                onChange={(e) => setContext(e.target.value as SlideContext)}
                className="w-full h-11 rounded-xl border border-[#E6E6E6] bg-[#F5F5F5] px-3 text-sm text-[#1C1C1C]"
              >
                {contexts.map((c) => (
                  <option key={c} value={c}>
                    {CONTEXT_LABELS[c]}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="space-y-1.5">
            <label htmlFor="sl-title" className="text-xs font-semibold text-[#1C1C1C]">
              Judul Slide
            </label>
            <Input
              id="sl-title"
              required
              maxLength={200}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="sl-url" className="text-xs font-semibold text-[#1C1C1C]">
              URL Gambar (http/https)
            </label>
            <Input
              id="sl-url"
              type="url"
              required
              maxLength={1000}
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://..."
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="sl-cap" className="text-xs font-semibold text-[#1C1C1C]">
              Keterangan (opsional)
            </label>
            <textarea
              id="sl-cap"
              rows={2}
              maxLength={500}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full rounded-xl border border-[#E6E6E6] bg-[#F5F5F5] px-3.5 py-2 text-sm text-[#1C1C1C] focus-visible:outline-none focus-visible:border-[#0A6E61] focus-visible:bg-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-3 items-center">
            <div className="space-y-1.5">
              <label htmlFor="sl-sort" className="text-xs font-semibold text-[#1C1C1C]">
                Urutan
              </label>
              <Input
                id="sl-sort"
                type="number"
                min={0}
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              />
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#1C1C1C] cursor-pointer pt-5">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              <span>Tampilkan (Aktif)</span>
            </label>
          </div>
          {imageUrl && (
            <div className="rounded-xl overflow-hidden border border-[#E6E6E6] aspect-[16/9] bg-[#F5F5F5] flex items-center justify-center">
              <img
                src={imageUrl}
                alt="Pratinjau slide"
                className="size-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />
              <PhotoIcon className="size-6 text-[#6B6B6B] hidden" aria-hidden="true" />
            </div>
          )}
          <div className="flex justify-end gap-2 pt-3 border-t border-[#E6E6E6]">
            <Button type="button" variant="outline" onClick={() => setDrawer(null)}>
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Slide'}
            </Button>
          </div>
        </form>
      </Sheet>
    </Card>
  );
}
