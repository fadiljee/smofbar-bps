import React, { useMemo, useState } from 'react';
import { safeHref } from '../../lib/utils';
import {
  ExternalLink,
  SquarePen as Pencil,
  Plus,
  Bookmark as HighlightIcon,
  Trash2,
} from 'lucide-react';
import { ApiErrorCard } from '../../components/common/ApiStateFeedback';
import { CardGridSkeleton } from '../../components/common/PageSkeletons';
import { Badge, StatusBadge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Dialog } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Switch } from '../../components/ui/switch';
import { clearApiQueryCache, useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import { ApiAdminTeam, ApiLink, PaginatedResponse } from '../../types';
import { DEFAULT_HOME_MATRIKS } from '../home/MatrixEvaluasiSection';

interface SuperAdminHomeMatriksPanelProps {
  teams: ApiAdminTeam[];
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
  onRequestConfirm: (opts: {
    title: string;
    description: string;
    confirmLabel?: string;
    onConfirm: () => Promise<void> | void;
  }) => void;
}

export function SuperAdminHomeMatriksPanel({
  teams,
  onNotify,
  onError,
  onRequestConfirm,
}: SuperAdminHomeMatriksPanelProps) {
  const linksRes = useApiQuery<PaginatedResponse<ApiLink>>(
    '/api/links?section=home_matriks&per_page=50'
  );

  const items = useMemo(
    () =>
      (linksRes.data?.data ?? [])
        .filter((l) => l.section === 'home_matriks')
        .toSorted((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
    [linksRes.data]
  );

  const defaultTeamId = useMemo(() => {
    const umum = teams.find((t) => t.code === 'umum');
    return umum?.id ?? teams[0]?.id ?? 1;
  }, [teams]);

  const [modal, setModal] = useState<{ mode: 'create' } | { mode: 'edit'; item: ApiLink } | null>(
    null
  );
  const [title, setTitle] = useState('');
  const [badge, setBadge] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [sortOrder, setSortOrder] = useState('1');
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);

  const openCreate = () => {
    setTitle('');
    setBadge('Spreadsheet utama · semua tim');
    setDescription('');
    setUrl('');
    setSortOrder(String(items.length + 1));
    setIsActive(true);
    setModal({ mode: 'create' });
  };

  const openEdit = (item: ApiLink) => {
    setTitle(item.title);
    setBadge(item.badge || '');
    setDescription(item.description || '');
    setUrl(item.url);
    setSortOrder(String(item.sort_order ?? 1));
    setIsActive(item.is_active !== false);
    setModal({ mode: 'edit', item });
  };

  const handleSeedDefaults = async () => {
    setSeeding(true);
    try {
      for (let i = 0; i < DEFAULT_HOME_MATRIKS.length; i++) {
        const def = DEFAULT_HOME_MATRIKS[i];
        await api('/api/links', {
          method: 'POST',
          body: JSON.stringify({
            team_id: defaultTeamId,
            section: 'home_matriks',
            title: def.title,
            description: def.description,
            url: def.url,
            badge: def.kicker,
            sort_order: i + 1,
            is_active: true,
          }),
        });
      }
      clearApiQueryCache();
      linksRes.refetch();
      onNotify('2 kartu Matriks bawaan berhasil dimuat ke database dan siap diedit.');
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setSeeding(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modal) return;
    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        badge: badge.trim() || null,
        description: description.trim() || null,
        url: url.trim(),
        sort_order: Number(sortOrder) || 0,
        is_active: isActive,
      };
      if (modal.mode === 'create') {
        await api('/api/links', {
          method: 'POST',
          body: JSON.stringify({
            ...payload,
            team_id: defaultTeamId,
            section: 'home_matriks',
          }),
        });
        onNotify(`Kartu "${payload.title}" berhasil ditambahkan ke Beranda.`);
      } else {
        await api(`/api/links/${modal.item.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        onNotify(`Kartu "${payload.title}" berhasil diperbarui.`);
      }
      clearApiQueryCache();
      setModal(null);
      linksRes.refetch();
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (item: ApiLink) => {
    onRequestConfirm({
      title: `Hapus "${item.title}"?`,
      description: 'Kartu matriks ini akan dihapus dari bagian Matriks Kegiatan & Beban Kerja di Beranda.',
      confirmLabel: 'Ya, Hapus',
      onConfirm: async () => {
        try {
          await api(`/api/links/${item.id}`, { method: 'DELETE' });
          clearApiQueryCache();
          linksRes.refetch();
          onNotify(`Kartu "${item.title}" berhasil dihapus.`);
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
          <CardTitle>Matriks Kegiatan &amp; Beban Kerja (Home)</CardTitle>
          <CardDescription>
            Kelola kartu tautan Matriks Kegiatan &amp; Beban Kerja yang tampil di halaman Beranda.
          </CardDescription>
        </div>
        <Button onClick={openCreate} size="sm" className="gap-1.5 shrink-0">
          <Plus className="size-4" />
          <span>Tambah Kartu Matriks</span>
        </Button>
      </CardHeader>

      <CardContent>
        {linksRes.loading ? (
          <CardGridSkeleton count={2} cols={2} pills={1} />
        ) : linksRes.error ? (
          <ApiErrorCard message={linksRes.error} onRetry={linksRes.refetch} />
        ) : items.length === 0 ? (
          <div className="rounded-2xl bg-[#F5F5F5] py-10 px-5 text-center space-y-3">
            <p className="text-sm font-semibold text-[#1C1C1C]">
              Belum ada data Matriks di database (Beranda sedang memakai 2 kartu bawaan).
            </p>
            <p className="text-xs text-[#526075] max-w-md mx-auto">
              Klik tombol di bawah untuk menyalin 2 kartu bawaan ke database agar bisa langsung diedit, atau tambah kartu baru.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <Button size="sm" variant="outline" onClick={handleSeedDefaults} disabled={seeding}>
                <HighlightIcon className="size-3.5" aria-hidden="true" />
                <span>{seeding ? 'Memuat...' : 'Muat 2 Kartu Bawaan'}</span>
              </Button>
              <Button size="sm" onClick={openCreate}>
                <Plus className="size-3.5" aria-hidden="true" />
                <span>Tambah Kartu Baru</span>
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="rounded-[20px] bg-[#F5F5F5]/75 hover:bg-white p-5 ring-1 ring-black/6 hover:shadow-sm transition-colors flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold text-[#0A58CA] truncate">
                    {item.badge || 'Dokumen Matriks'}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Badge variant="outline" className="tabular-nums text-[12px]">
                      #{item.sort_order ?? 0}
                    </Badge>
                    <StatusBadge status={item.is_active !== false ? 'completed' : 'draft'} className="text-[12px]">
                      {item.is_active !== false ? 'Aktif' : 'Nonaktif'}
                    </StatusBadge>
                  </div>
                </div>

                <div className="space-y-1 flex-1">
                  <h3 className="font-semibold text-[16px] text-[#1C1C1C] leading-snug">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-xs text-[#526075] line-clamp-2">{item.description}</p>
                  )}
                  <a
                    href={safeHref(item.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[12px] text-[#0A58CA] hover:underline truncate max-w-full pt-1"
                  >
                    <span className="truncate">{item.url}</span>
                    <ExternalLink className="size-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex items-center justify-end gap-1 pt-2 border-t border-[#E6E6E6]">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => openEdit(item)}
                    className="h-8 px-2.5 text-xs gap-1"
                  >
                    <Pencil className="size-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`Hapus ${item.title}`}
                    onClick={() => handleDelete(item)}
                    className="size-8 text-[#B91C1C] hover:bg-red-50"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>

      <Dialog
        open={modal !== null}
        onClose={() => setModal(null)}
        title={modal?.mode === 'edit' ? 'Edit Kartu Matriks' : 'Tambah Kartu Matriks'}
        description="Kartu aktif akan langsung ditampilkan pada bagian Matriks Kegiatan & Beban Kerja di halaman Beranda."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="hm-badge" className="text-xs font-semibold text-[#1C1C1C]">
              Label Atas (Kicker)
            </label>
            <Input
              id="hm-badge"
              maxLength={80}
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              placeholder="Spreadsheet utama · semua tim"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="hm-title" className="text-xs font-semibold text-[#1C1C1C]">
              Judul Kartu
            </label>
            <Input
              id="hm-title"
              required
              maxLength={150}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="2026 - Matriks Seluruh Kegiatan BPS Kabupaten Bangka Barat"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="hm-url" className="text-xs font-semibold text-[#1C1C1C]">
              URL Spreadsheet / Tautan (https://...)
            </label>
            <Input
              id="hm-url"
              type="url"
              required
              maxLength={1000}
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://docs.google.com/spreadsheets/..."
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="hm-desc" className="text-xs font-semibold text-[#1C1C1C]">
              Deskripsi Singkat
            </label>
            <Textarea
              id="hm-desc"
              rows={3}
              maxLength={255}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jadwal induk kegiatan sensus, survei, pengolahan, dan diseminasi lintas fungsi..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <div className="space-y-1.5">
              <label htmlFor="hm-sort" className="text-xs font-semibold text-[#1C1C1C]">
                Urutan
              </label>
              <Input
                id="hm-sort"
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
                label="Tampilkan di Beranda"
              />
            </div>
          </div>

          <div className="sticky bottom-0 -mx-6 -mb-5 mt-5 px-6 py-3.5 bg-white/95 border-t border-[#DCE5F0] flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setModal(null)}>
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Kartu'}
            </Button>
          </div>
        </form>
      </Dialog>
    </Card>
  );
}
