import React, { useState } from 'react';
import {
  PencilSquareIcon as Pencil,
  PlusIcon as Plus,
  TrashIcon as Trash2,
} from '@heroicons/react/24/outline';
import { TableSkeleton } from '../../components/common/PageSkeletons';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Sheet } from '../../components/ui/sheet';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { usePortalPages } from '../../context/PortalContext';
import { useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import { ApiAdminTeam } from '../../types';

interface ApiAdminPageRow {
  id: number;
  code: string;
  slug: string;
  title: string;
  subtitle: string | null;
  team_id: number | null;
  team?: { id: number; code: string; name: string } | null;
  in_more_menu: boolean;
  is_active: boolean;
  sort_order: number;
}

interface SuperAdminPagesPanelProps {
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

export function SuperAdminPagesPanel({
  teams,
  onNotify,
  onError,
  onRequestConfirm,
}: SuperAdminPagesPanelProps) {
  const { refetchPages } = usePortalPages();
  const pagesRes = useApiQuery<{ data: ApiAdminPageRow[] }>('/api/admin/pages');
  const [drawer, setDrawer] = useState<
    { mode: 'create' } | { mode: 'edit'; page: ApiAdminPageRow } | null
  >(null);

  const [code, setCode] = useState('');
  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [teamId, setTeamId] = useState('');
  const [sortOrder, setSortOrder] = useState('0');
  const [inMoreMenu, setInMoreMenu] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const pages = pagesRes.data?.data ?? [];

  const openCreate = () => {
    setCode('');
    setSlug('');
    setTitle('');
    setSubtitle('');
    setTeamId('');
    setSortOrder(String(pages.length + 1));
    setInMoreMenu(false);
    setIsActive(true);
    setDrawer({ mode: 'create' });
  };

  const openEdit = (p: ApiAdminPageRow) => {
    setCode(p.code);
    setSlug(p.slug);
    setTitle(p.title);
    setSubtitle(p.subtitle || '');
    setTeamId(p.team_id ? String(p.team_id) : '');
    setSortOrder(String(p.sort_order ?? 0));
    setInMoreMenu(Boolean(p.in_more_menu));
    setIsActive(Boolean(p.is_active));
    setDrawer({ mode: 'edit', page: p });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!drawer) return;
    setSaving(true);
    try {
      const payload = {
        code: code.trim(),
        slug: slug.trim(),
        title: title.trim(),
        subtitle: subtitle.trim() || null,
        team_id: teamId ? Number(teamId) : null,
        sort_order: Number(sortOrder) || 0,
        in_more_menu: inMoreMenu,
        is_active: isActive,
      };
      if (drawer.mode === 'create') {
        await api('/api/admin/pages', { method: 'POST', body: JSON.stringify(payload) });
        onNotify(`Halaman "${payload.title}" berhasil ditambahkan.`);
      } else {
        await api(`/api/admin/pages/${drawer.page.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        onNotify(`Halaman "${payload.title}" berhasil diperbarui.`);
      }
      setDrawer(null);
      pagesRes.refetch();
      refetchPages();
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (p: ApiAdminPageRow) => {
    onRequestConfirm({
      title: `Hapus Halaman ${p.title}?`,
      description: `Halaman "${p.title}" (/${p.slug}) akan dihapus dari daftar halaman portal.`,
      confirmLabel: 'Ya, Hapus',
      onConfirm: async () => {
        try {
          await api(`/api/admin/pages/${p.id}`, { method: 'DELETE' });
          onNotify(`Halaman "${p.title}" berhasil dihapus.`);
          pagesRes.refetch();
          refetchPages();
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
          <CardTitle>Manajemen Halaman Portal</CardTitle>
          <CardDescription>
            Kelola judul, subjudul, slug, urutan, dan status aktif halaman portal SMOFBAR.
          </CardDescription>
        </div>
        <Button onClick={openCreate}>
          <Plus className="size-4" />
          <span>Tambah Halaman</span>
        </Button>
      </CardHeader>
      <CardContent>
        {pagesRes.loading ? (
          <TableSkeleton rows={6} cols={5} />
        ) : (
          <div className="rounded-2xl border border-[#E6E6E6] overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Kode</TableHead>
                  <TableHead>Judul &amp; Subjudul</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Tim Pemilik</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pages.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-mono font-semibold text-xs">{p.code}</TableCell>
                    <TableCell>
                      <p className="font-semibold text-sm text-[#1C1C1C]">{p.title}</p>
                      {p.subtitle && (
                        <p className="text-xs text-[#6B6B6B] line-clamp-1">{p.subtitle}</p>
                      )}
                    </TableCell>
                    <TableCell className="font-mono text-xs text-[#3D3D3D]">/{p.slug}</TableCell>
                    <TableCell>
                      {p.team ? (
                        <Badge variant="outline" className="font-mono uppercase text-[11px]">
                          {p.team.code}
                        </Badge>
                      ) : (
                        <span className="text-xs text-[#6B6B6B]">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant={p.is_active ? 'success' : 'secondary'}>
                          {p.is_active ? 'Aktif' : 'Nonaktif'}
                        </Badge>
                        {p.in_more_menu && <Badge variant="outline">Menu Lainnya</Badge>}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          aria-label={`Edit ${p.title}`}
                          onClick={() => openEdit(p)}
                        >
                          <Pencil className="size-3.5" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          aria-label={`Hapus ${p.title}`}
                          onClick={() => handleDelete(p)}
                          className="text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="size-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>

      <Sheet
        open={Boolean(drawer)}
        onClose={() => setDrawer(null)}
        title={drawer?.mode === 'edit' ? `Edit Halaman (${drawer.page.code})` : 'Tambah Halaman'}
        description="Perubahan judul dan subjudul langsung tampil di header halaman portal."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="pg-code" className="text-xs font-semibold text-[#1C1C1C]">
                Kode (2 karakter)
              </label>
              <Input
                id="pg-code"
                required
                minLength={2}
                maxLength={2}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="15"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="pg-sort" className="text-xs font-semibold text-[#1C1C1C]">
                Urutan
              </label>
              <Input
                id="pg-sort"
                type="number"
                min={0}
                max={255}
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="pg-slug" className="text-xs font-semibold text-[#1C1C1C]">
              Slug URL
            </label>
            <Input
              id="pg-slug"
              required
              maxLength={60}
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="pembinaan-sektoral"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="pg-title" className="text-xs font-semibold text-[#1C1C1C]">
              Judul Halaman
            </label>
            <Input
              id="pg-title"
              required
              maxLength={120}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="pg-sub" className="text-xs font-semibold text-[#1C1C1C]">
              Subjudul
            </label>
            <textarea
              id="pg-sub"
              rows={2}
              maxLength={255}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full rounded-xl border border-[#E6E6E6] bg-[#F5F5F5] px-3.5 py-2 text-sm text-[#1C1C1C] focus-visible:outline-none focus-visible:border-[#0A6E61] focus-visible:bg-white"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="pg-team" className="text-xs font-semibold text-[#1C1C1C]">
              Tim Pemilik (opsional)
            </label>
            <select
              id="pg-team"
              value={teamId}
              onChange={(e) => setTeamId(e.target.value)}
              className="w-full h-11 rounded-xl border border-[#E6E6E6] bg-[#F5F5F5] px-3 text-sm text-[#1C1C1C]"
            >
              <option value="">-- Tanpa Tim --</option>
              {teams.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.code})
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap gap-4 pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#1C1C1C] cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              <span>Halaman Aktif</span>
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#1C1C1C] cursor-pointer">
              <input
                type="checkbox"
                checked={inMoreMenu}
                onChange={(e) => setInMoreMenu(e.target.checked)}
              />
              <span>Tampil di Menu Lainnya</span>
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-[#E6E6E6]">
            <Button type="button" variant="outline" onClick={() => setDrawer(null)}>
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Halaman'}
            </Button>
          </div>
        </form>
      </Sheet>
    </Card>
  );
}
