import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Upload,
  Link2 as LinkIcon,
  SquarePen as Pencil,
  Image as PhotoIcon,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { ApiErrorCard } from '../../components/common/ApiStateFeedback';
import { SlideGridSkeleton } from '../../components/common/PageSkeletons';
import { Badge, StatusBadge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { SelectField } from '../../components/ui/select';
import { Textarea } from '../../components/ui/textarea';
import { Switch } from '../../components/ui/switch';
import { Sheet } from '../../components/ui/sheet';
import { clearApiQueryCache, useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import { formatFileSize } from '../../lib/format';

type SlideContext =
  | 'potret'
  | 'distribusi_dokumentasi'
  | 'distribusi_inflasi'
  | 'struktur_tim'
  | 'produksi_hayati'
  | 'produksi_mineral'
  | 'produksi_industri'
  | 'sosial_dokumentasi';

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
  struktur_tim: 'Struktur Tim Kerja (Home)',
  distribusi_dokumentasi: 'Distribusi: Dokumentasi',
  distribusi_inflasi: 'Distribusi: Inflasi',
  produksi_hayati: 'Produksi: Pilar Hayati & Pangan',
  produksi_mineral: 'Produksi: Pilar Mineral & Konstruksi',
  produksi_industri: 'Produksi: Pilar Industri Manufaktur',
  sosial_dokumentasi: 'Sosial: Dokumentasi Kegiatan',
};

const SLIDE_SIZE_GUIDE: Record<
  SlideContext,
  { recommended: string; minWidth: number; minHeight: number; ratio: string; maxMb: number }
> = {
  potret: {
    recommended: '1600 × 900 px',
    minWidth: 1280,
    minHeight: 720,
    ratio: '16:9 (Landscape)',
    maxMb: 2,
  },
  struktur_tim: {
    recommended: '1920 × 1080 px',
    minWidth: 1280,
    minHeight: 720,
    ratio: '16:9 (Landscape / Bagan)',
    maxMb: 3,
  },
  distribusi_dokumentasi: {
    recommended: '1200 × 675 px',
    minWidth: 960,
    minHeight: 540,
    ratio: '16:9 (Landscape)',
    maxMb: 2,
  },
  distribusi_inflasi: {
    recommended: '1200 × 675 px',
    minWidth: 960,
    minHeight: 540,
    ratio: '16:9 (Landscape)',
    maxMb: 2,
  },
  produksi_hayati: {
    recommended: '1200 × 800 px',
    minWidth: 800,
    minHeight: 533,
    ratio: '3:2 (Landscape)',
    maxMb: 2,
  },
  produksi_mineral: {
    recommended: '1200 × 800 px',
    minWidth: 800,
    minHeight: 533,
    ratio: '3:2 (Landscape)',
    maxMb: 2,
  },
  produksi_industri: {
    recommended: '1200 × 800 px',
    minWidth: 800,
    minHeight: 533,
    ratio: '3:2 (Landscape)',
    maxMb: 2,
  },
  sosial_dokumentasi: {
    recommended: '1600 × 900 px',
    minWidth: 1200,
    minHeight: 675,
    ratio: '16:9 (Landscape)',
    maxMb: 2,
  },
};

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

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
  const [imageSource, setImageSource] = useState<'upload' | 'url'>('upload');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState<string>('');
  const [imageDims, setImageDims] = useState<{ width: number; height: number } | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState('0');
  const [previewImgError, setPreviewImgError] = useState(false);

  useEffect(() => {
    setPreviewImgError(false);
  }, [imageUrl, imageSource, filePreviewUrl]);
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (filePreviewUrl) URL.revokeObjectURL(filePreviewUrl);
    };
  }, [filePreviewUrl]);

  const resetFileSelection = () => {
    if (filePreviewUrl) URL.revokeObjectURL(filePreviewUrl);
    setImageFile(null);
    setFilePreviewUrl('');
    setImageDims(null);
    setFileError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleFileChange = (file: File | null) => {
    resetFileSelection();
    if (!file) return;
    const guide = SLIDE_SIZE_GUIDE[context];
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setFileError('Format file harus JPG, PNG, atau WebP.');
      return;
    }
    if (file.size > guide.maxMb * 1024 * 1024) {
      setFileError(`Ukuran file melebihi batas maksimal ${guide.maxMb} MB (${formatFileSize(file.size)}).`);
      return;
    }
    const objUrl = URL.createObjectURL(file);
    setImageFile(file);
    setFilePreviewUrl(objUrl);

    const img = new Image();
    img.onload = () => {
      setImageDims({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.src = objUrl;
  };

  const slides = (slidesRes.data?.data ?? []).filter((s) => contexts.includes(s.context));

  const openCreate = () => {
    const preferred =
      filterContext && contexts.includes(filterContext as SlideContext)
        ? (filterContext as SlideContext)
        : contexts[0];
    setContext(preferred);
    setTitle('');
    setCaption('');
    setImageSource('upload');
    setImageUrl('');
    resetFileSelection();
    setSortOrder(String(slides.length + 1));
    setIsActive(true);
    setDrawer({ mode: 'create' });
  };

  const openEdit = (s: ApiSlideRow) => {
    setContext(s.context);
    setTitle(s.title);
    setCaption(s.caption || '');
    setImageSource('url');
    setImageUrl(s.image_url);
    resetFileSelection();
    setSortOrder(String(s.sort_order ?? 0));
    setIsActive(Boolean(s.is_active));
    setDrawer({ mode: 'edit', slide: s });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!drawer) return;

    if (imageSource === 'upload' && !imageFile && drawer.mode === 'create') {
      setFileError('Silakan pilih file foto terlebih dahulu.');
      return;
    }
    if (imageSource === 'url' && !imageUrl.trim()) {
      onError('Silakan masukkan URL gambar terlebih dahulu.');
      return;
    }

    setSaving(true);
    try {
      const cleanTitle = title.trim();
      const cleanCaption = caption.trim();
      const orderNum = Number(sortOrder) || 0;

      if (imageSource === 'upload' && imageFile) {
        const form = new FormData();
        form.append('context', context);
        form.append('title', cleanTitle);
        form.append('caption', cleanCaption);
        form.append('image', imageFile);
        form.append('sort_order', String(orderNum));
        form.append('is_active', isActive ? '1' : '0');

        if (drawer.mode === 'create') {
          await api('/api/slides', { method: 'POST', body: form });
          onNotify(`Slide "${cleanTitle}" berhasil diunggah.`);
        } else {
          form.append('_method', 'PUT');
          await api(`/api/slides/${drawer.slide.id}`, { method: 'POST', body: form });
          onNotify(`Slide "${cleanTitle}" berhasil diperbarui.`);
        }
      } else {
        const payload = {
          context,
          title: cleanTitle,
          caption: cleanCaption || null,
          image_url: imageUrl.trim(),
          sort_order: orderNum,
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
      }
      clearApiQueryCache();
      resetFileSelection();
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
          clearApiQueryCache();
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
                    ? 'bg-[#0B63CE] text-white'
                    : 'bg-[#F0F0F0] hover:bg-[#E8F3FF] text-[#3D3D3D]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {slidesRes.loading ? (
          <SlideGridSkeleton count={3} />
        ) : slidesRes.error ? (
          <ApiErrorCard message={slidesRes.error} onRetry={slidesRes.refetch} />
        ) : slides.length === 0 ? (
          <div className="rounded-2xl bg-[#F5F5F5] p-8 text-center text-sm text-[#526075]">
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
                    <StatusBadge status={s.is_active ? 'completed' : 'draft'}>
                      {s.is_active ? 'Aktif' : 'Nonaktif'}
                    </StatusBadge>
                    <Badge variant="outline" className="bg-white/90">
                      #{s.sort_order}
                    </Badge>
                  </div>
                </div>
                <div className="p-4 flex flex-col gap-2.5 flex-1">
                  <div className="space-y-1 flex-1">
                    <p className="text-[12px] font-semibold text-[#0A58CA]">
                      {CONTEXT_LABELS[s.context] || s.context}
                    </p>
                    <h3 className="font-semibold text-[15px] text-[#1C1C1C] leading-snug">
                      {s.title}
                    </h3>
                    {s.caption && (
                      <p className="text-xs text-[#526075] line-clamp-2">{s.caption}</p>
                    )}
                  </div>
                  <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-[#E6E6E6]">
                    <Button size="sm" variant="outline" onClick={() => openEdit(s)}>
                      <Pencil className="size-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      aria-label={`Hapus ${s.title}`}
                      onClick={() => handleDelete(s)}
                      className="text-[#B91C1C] hover:bg-red-50"
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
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
        onClose={() => {
          resetFileSelection();
          setDrawer(null);
        }}
        title={drawer?.mode === 'edit' ? 'Edit Slide Foto' : 'Tambah Slide Foto'}
        description="Unggah foto langsung dari perangkat atau masukkan URL gambar HTTPS."
        className="h-[min(640px,88dvh)]"
        footer={
          <>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                resetFileSelection();
                setDrawer(null);
              }}
            >
              Batal
            </Button>
            <Button type="submit" form="admin-slide-form" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Slide'}
            </Button>
          </>
        }
      >
        <form id="admin-slide-form" onSubmit={handleSave} className="space-y-4">
          {drawer?.mode === 'create' && (
            <div className="space-y-1.5">
              <label htmlFor="sl-ctx" className="text-xs font-semibold text-[#1C1C1C]">
                Konteks Carousel
              </label>
              <SelectField
                id="sl-ctx"
                value={context}
                onValueChange={(v) => setContext(v as SlideContext)}
                options={contexts.map((c) => ({
                  value: c,
                  label: CONTEXT_LABELS[c],
                }))}
              />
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
          {/* Sumber Gambar: Upload Foto atau Link URL */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#1C1C1C]">Sumber Gambar</span>
              <div
                className="inline-flex rounded-xl bg-[#F0F0F0] p-0.5"
                role="group"
                aria-label="Pilih sumber gambar"
              >
                <button
                  type="button"
                  onClick={() => {
                    setImageSource('upload');
                    setFileError(null);
                  }}
                  className={`relative overflow-hidden inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg text-[12px] font-semibold transition-colors ${
                    imageSource === 'upload'
                      ? 'text-[#0A58CA]'
                      : 'text-[#526075] hover:text-[#1C1C1C]'
                  }`}
                >
                  {imageSource === 'upload' && (
                    <motion.span
                      layoutId="slide-source-pill"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-xs"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <Upload className="size-3.5" aria-hidden="true" />
                    <span>Upload Foto</span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setImageSource('url');
                    setFileError(null);
                  }}
                  className={`relative overflow-hidden inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg text-[12px] font-semibold transition-colors ${
                    imageSource === 'url'
                      ? 'text-[#0A58CA]'
                      : 'text-[#526075] hover:text-[#1C1C1C]'
                  }`}
                >
                  {imageSource === 'url' && (
                    <motion.span
                      layoutId="slide-source-pill"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-xs"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <LinkIcon className="size-3.5" aria-hidden="true" />
                    <span>Link URL</span>
                  </span>
                </button>
              </div>
            </div>

            {/* Panduan Ukuran & Resolusi */}
            <div className="rounded-xl bg-[#E8F3FF]/65 border border-[#93C5FD]/60 px-3.5 py-2.5 text-[12px] text-[#0A58CA] space-y-0.5">
              <p className="font-semibold">
                Panduan Ukuran ({CONTEXT_LABELS[context]}):
              </p>
              <p className="text-[#1C1C1C]/85">
                Resolusi disarankan <strong>{SLIDE_SIZE_GUIDE[context].recommended}</strong> (min.{' '}
                {SLIDE_SIZE_GUIDE[context].minWidth} × {SLIDE_SIZE_GUIDE[context].minHeight} px) · Rasio{' '}
                <strong>{SLIDE_SIZE_GUIDE[context].ratio}</strong> · Format JPG/PNG/WebP · Maks.{' '}
                <strong>{SLIDE_SIZE_GUIDE[context].maxMb} MB</strong>.
              </p>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={imageSource}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                {imageSource === 'upload' ? (
                  <div className="space-y-2">
                    <input
                      ref={fileInputRef}
                      id="sl-file"
                      type="file"
                      aria-label="Unggah gambar slide"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                      className="sr-only"
                    />
                    <label
                      htmlFor="sl-file"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        handleFileChange(e.dataTransfer.files?.[0] ?? null);
                      }}
                      className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed border-[#D4D4D4] hover:border-[#0B63CE] bg-[#F5F5F5] hover:bg-[#E8F3FF]/35 px-4 py-5 text-center cursor-pointer transition-colors"
                    >
                      <Upload className="size-5 text-[#0A58CA]" aria-hidden="true" />
                      <p className="text-xs font-semibold text-[#1C1C1C]">
                        {imageFile ? imageFile.name : 'Klik untuk pilih foto atau seret file ke sini'}
                      </p>
                      <p className="text-[12px] text-[#526075]">
                        {imageFile
                          ? `${formatFileSize(imageFile.size)}${
                              imageDims ? ` · ${imageDims.width} × ${imageDims.height} px` : ''
                            }`
                          : `JPG, PNG, atau WebP (maks. ${SLIDE_SIZE_GUIDE[context].maxMb} MB)`}
                      </p>
                    </label>

                    {imageFile && (
                      <div className="flex items-center justify-between gap-2 text-[12px]">
                        {imageDims &&
                        (imageDims.width < SLIDE_SIZE_GUIDE[context].minWidth ||
                          imageDims.height > imageDims.width) ? (
                          <span className="text-amber-700 font-medium">
                            {imageDims.height > imageDims.width
                              ? 'Orientasi portrait terdeteksi: disarankan landscape 16:9 agar tidak terpotong.'
                              : `Resolusi (${imageDims.width}×${imageDims.height} px) di bawah saran (${SLIDE_SIZE_GUIDE[context].recommended}).`}
                          </span>
                        ) : (
                          <span className="text-[#0A58CA] font-medium">
                            Siap diunggah{imageDims ? ` (${imageDims.width} × ${imageDims.height} px)` : ''}.
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={resetFileSelection}
                          className="inline-flex items-center gap-1 text-[#526075] hover:text-[#B91C1C] font-semibold shrink-0"
                        >
                          <X className="size-3.5" aria-hidden="true" />
                          <span>Hapus file</span>
                        </button>
                      </div>
                    )}

                    {fileError && (
                      <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                        {fileError}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <label htmlFor="sl-url" className="text-xs font-semibold text-[#1C1C1C]">
                      URL Gambar (http/https)
                    </label>
                    <Input
                      id="sl-url"
                      type="url"
                      required={imageSource === 'url'}
                      maxLength={1000}
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="https://..."
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="sl-cap" className="text-xs font-semibold text-[#1C1C1C]">
              Keterangan (opsional)
            </label>
            <Textarea
              id="sl-cap"
              rows={2}
              maxLength={500}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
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
            <div className="flex items-end">
              <Switch
                checked={isActive}
                onCheckedChange={setIsActive}
                label="Tampilkan (Aktif)"
              />
            </div>
          </div>
          {(filePreviewUrl || imageUrl) && (
            <div className="rounded-xl overflow-hidden border border-[#E6E6E6] aspect-[16/9] bg-[#F5F5F5] flex items-center justify-center">
              {previewImgError ? (
                <PhotoIcon className="size-6 text-[#526075]" aria-hidden="true" />
              ) : (
                <img
                  src={imageSource === 'upload' && filePreviewUrl ? filePreviewUrl : imageUrl}
                  alt="Pratinjau slide"
                  width={640}
                  height={360}
                  className="size-full object-cover"
                  onError={() => setPreviewImgError(true)}
                />
              )}
            </div>
          )}
        </form>
      </Sheet>
    </Card>
  );
}
