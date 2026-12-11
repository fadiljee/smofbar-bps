import React, { useMemo, useState } from 'react';
import {
  ArrowTopRightOnSquareIcon as ExternalLink,
  PencilSquareIcon as Pencil,
  PlusIcon as Plus,
  SparklesIcon as Sparkles,
  TrashIcon as Trash2,
} from '@heroicons/react/24/outline';
import { CardGridSkeleton } from '../../components/common/PageSkeletons';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Dialog } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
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
        .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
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
    setBadge('Spreadsheet utama · seluruh tim');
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
        ) : items.length === 0 ? (
          <div className="rounded-2xl bg-[#F5F5F5] py-10 px-5 text-center space-y-3">
            <p className="text-sm font-semibold text-[#1C1C1C]">
              Belum ada data Matriks di database (Beranda sedang memakai 2 kartu bawaan).
            </p>
            <p className="text-xs text-[#6B6B6B] max-w-md mx-auto">
              Klik tombol di bawah untuk menyalin 2 kartu bawaan ke database agar bisa langsung diedit, atau tambah kartu baru.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <Button size="sm" variant="outline" onClick={handleSeedDefaults} disabled={seeding}>
                <Sparkles className="size-3.5" />
                <span>{seeding ? 'Memuat...' : 'Muat 2 Kartu Bawaan'}</span>
              </Button>
              <Button size="sm" onClick={openCreate}>
                <Plus className="size-3.5" />
                <span>Tambah Kartu Baru</span>
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="rounded-[20px] bg-[#F5F5F5]/75 hover:bg-white p-5 ring-1 ring-black/6 hover:shadow-sm transition-all flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-[#0A6E61] truncate">
                    {item.badge || 'Dokumen Matriks'}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Badge variant="outline" className="tabular-nums text-[10.5px]">
                      #{item.sort_order ?? 0}
                    </Badge>
                    <Badge variant={item.is_active !== false ? 'success' : 'secondary'} className="text-[10.5px]">
                      {item.is_active !== false ? 'Aktif' : 'Nonaktif'}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-1 flex-1">
                  <h3 className="font-semibold text-[16px] text-[#1C1C1C] leading-snug">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-xs text-[#6B6B6B] line-clamp-2">{item.description}</p>
                  )}
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[#0A6E61] hover:underline truncate max-w-full pt-1"
                  >
                    <span className="truncate">{item.url}</span>
                    <ExternalLink className="size-3 shrink-0" />
                  </a>
                </div>

                <div className="flex items-center justify-end gap-1 pt-2 border-t border-[#E6E6E6]">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => openEdit(item)}
                    className="h-8 px-2.5 text-xs gap-1"
                  >
                    <Pencil className="size-3.5" />
                    <span>Edit</span>
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`Hapus ${item.title}`}
                    onClick={() => handleDelete(item)}
                    className="size-8 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="size-3.5" />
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
              placeholder="Spreadsheet utama · seluruh tim"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="hm-title" className="text-xs font-semibold text-[#1C1C1C]">
              Judul Kartu
            </label>
            <Input
              id="hm-title"
              required
              maxLength={180}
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
            <textarea
              id="hm-desc"
              rows={3}
              maxLength={500}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jadwal induk kegiatan sensus, survei, pengolahan, dan diseminasi lintas fungsi..."
              className="w-full rounded-xl border border-[#E6E6E6] bg-[#F5F5F5] px-3.5 py-2 text-sm text-[#1C1C1C] focus-visible:outline-none focus-visible:border-[#0A6E61] focus-visible:bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 items-center">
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
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#1C1C1C] cursor-pointer pt-5">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              <span>Tampilkan di Beranda</span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#E6E6E6]">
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
