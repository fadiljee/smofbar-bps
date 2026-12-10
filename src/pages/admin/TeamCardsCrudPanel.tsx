import React, { useMemo, useState } from 'react';
import {
  ArrowTopRightOnSquareIcon as ExternalLink,
  CheckIcon as Save,
  FolderPlusIcon as FolderPlus,
  MagnifyingGlassIcon as Search,
  PencilSquareIcon as Pencil,
  PlusIcon as Plus,
  TrashIcon as Trash2,
} from '@heroicons/react/24/outline';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Sheet } from '../../components/ui/sheet';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { TEAM_CARD_CONFIGS, formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import { ApiLink, AuthTeam, PaginatedResponse } from '../../types';

interface TeamCardsCrudPanelProps {
  team: AuthTeam;
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
  onRequestConfirm: (opts: {
    title: string;
    description: string;
    confirmLabel: string;
    onConfirm: () => Promise<void>;
  }) => void;
}

type DrawerMode =
  | { kind: 'closed' }
  | { kind: 'new-card' }
  | { kind: 'add-item'; section: string; cardTitle: string }
  | { kind: 'edit-item'; item: ApiLink; cardTitle: string };

export function TeamCardsCrudPanel({
  team,
  onNotify,
  onError,
  onRequestConfirm,
}: TeamCardsCrudPanelProps) {
  const queryPath = team.id
    ? `/api/links?team_id=${team.id}&per_page=200`
    : '/api/links?per_page=200';
  const linksRes = useApiQuery<PaginatedResponse<ApiLink>>(queryPath);

  const [search, setSearch] = useState('');
  const [drawer, setDrawer] = useState<DrawerMode>({ kind: 'closed' });

  // Form fields inside Sheet drawer
  const [newCardName, setNewCardName] = useState('');
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [badge, setBadge] = useState('');
  const [saving, setSaving] = useState(false);

  const items = linksRes.data?.data ?? [];
  const teamConfig = TEAM_CARD_CONFIGS[team.code];

  const grouped = useMemo(() => {
    const map: Record<string, ApiLink[]> = {};
    for (const item of items) {
      if (!map[item.section]) map[item.section] = [];
      map[item.section].push(item);
    }
    return map;
  }, [items]);

  const cardDefs = useMemo(() => {
    const base = teamConfig?.cards ?? [];
    const known = new Set(base.map((c) => c.section));
    const extras = Object.keys(grouped)
      .filter((sec) => !known.has(sec))
      .map((sec) => ({
        section: sec,
        title: formatSectionTitle(sec),
        description: 'Card kustom pada halaman tim.',
      }));
    const all = [...base, ...extras];
    const q = search.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        (grouped[c.section] ?? []).some(
          (it) => it.title.toLowerCase().includes(q) || it.url.toLowerCase().includes(q)
        )
    );
  }, [teamConfig, grouped, search]);

  const toSectionSlug = (label: string): string =>
    label
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 60);

  const closeDrawer = () => {
    setDrawer({ kind: 'closed' });
    setNewCardName('');
    setTitle('');
    setUrl('');
    setDescription('');
    setBadge('');
  };

  const openNewCard = () => {
    closeDrawer();
    setDrawer({ kind: 'new-card' });
  };

  const openAddItem = (section: string, cardTitle: string) => {
    closeDrawer();
    setDrawer({ kind: 'add-item', section, cardTitle });
  };

  const openEditItem = (item: ApiLink, cardTitle: string) => {
    setNewCardName('');
    setTitle(item.title);
    setUrl(item.url);
    setDescription(item.description || '');
    setBadge(item.badge || '');
    setDrawer({ kind: 'edit-item', item, cardTitle });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (drawer.kind === 'closed') return;
    setSaving(true);
    try {
      if (drawer.kind === 'new-card') {
        if (!team.id) throw new Error('ID tim tidak ditemukan. Silakan refresh halaman.');
        const slug = toSectionSlug(newCardName);
        if (!slug) throw new Error('Nama card baru harus mengandung huruf atau angka.');
        await api('/api/links', {
          method: 'POST',
          body: JSON.stringify({
            team_id: team.id,
            section: slug,
            title: title.trim(),
            url: url.trim(),
            description: description.trim() || null,
            badge: badge.trim() || null,
            is_active: true,
          }),
        });
        onNotify(`Card baru "${newCardName.trim()}" berhasil dibuat.`);
      } else if (drawer.kind === 'add-item') {
        if (!team.id) throw new Error('ID tim tidak ditemukan. Silakan refresh halaman.');
        await api('/api/links', {
          method: 'POST',
          body: JSON.stringify({
            team_id: team.id,
            section: drawer.section,
            title: title.trim(),
            url: url.trim(),
            description: description.trim() || null,
            badge: badge.trim() || null,
            is_active: true,
          }),
        });
        onNotify(`Item ditambahkan ke "${drawer.cardTitle}".`);
      } else if (drawer.kind === 'edit-item') {
        await api(`/api/links/${drawer.item.id}`, {
          method: 'PUT',
          body: JSON.stringify({
            title: title.trim(),
            url: url.trim(),
            description: description.trim() || null,
            badge: badge.trim() || null,
          }),
        });
        onNotify(`Item "${title.trim()}" berhasil diperbarui.`);
      }
      closeDrawer();
      linksRes.refetch();
    } catch (err) {
      onError(extractErrorMessage(err, 'Gagal menyimpan data.'));
    } finally {
      setSaving(false);
    }
  };

  if (linksRes.loading) {
    return <p className="text-sm text-slate-500">Memuat data card {team.name}...</p>;
  }

  if (linksRes.error) {
    return (
      <Alert variant="destructive">
        <AlertDescription className="flex flex-wrap items-center justify-between gap-2">
          <span>Gagal memuat data card {team.name}: {linksRes.error}</span>
          <Button size="sm" variant="outline" onClick={linksRes.refetch}>
            Coba Lagi
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative w-full sm:w-[300px]">
          <Search
            aria-hidden="true"
            className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
          />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Cari card atau item di ${team.name}...`}
            className="pl-9"
          />
        </div>
        <Button onClick={openNewCard}>
          <FolderPlus className="size-4" />
          <span>Tambah Card Baru</span>
        </Button>
      </div>

      {/* Daftar Card */}
      <div className="space-y-4">
        {cardDefs.map((card) => {
          const cardItems = grouped[card.section] ?? [];
          return (
            <Card key={card.section}>
              <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-base">{card.title}</CardTitle>
                    <Badge variant="secondary">{cardItems.length} item</Badge>
                  </div>
                  <CardDescription>{card.description}</CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => openAddItem(card.section, card.title)}>
                  <Plus className="size-3.5" />
                  <span>Tambah Data</span>
                </Button>
              </CardHeader>

              <CardContent>
                {cardItems.length === 0 ? (
                  <p className="text-sm text-slate-500 py-2">
                    Belum ada item. Klik <strong>Tambah Data</strong> untuk mengisi card ini.
                  </p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nama Item</TableHead>
                        <TableHead>URL</TableHead>
                        <TableHead>Badge</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {cardItems.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>
                            <p className="font-medium text-slate-900">{item.title}</p>
                            {item.description && (
                              <p className="text-xs text-slate-500 mt-0.5">{item.description}</p>
                            )}
                          </TableCell>
                          <TableCell className="font-mono text-xs max-w-[260px] truncate">
                            {/^https?:\/\//i.test(item.url) ? (
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-slate-700 hover:underline"
                              >
                                <span className="truncate max-w-[220px]">{item.url}</span>
                                <ExternalLink className="size-3 shrink-0" />
                              </a>
                            ) : (
                              <span className="text-slate-400">{item.url}</span>
                            )}
                          </TableCell>
                          <TableCell>
                            {item.badge ? <Badge variant="outline">{item.badge}</Badge> : '-'}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="inline-flex items-center gap-1">
                              <Button
                                size="icon"
                                variant="ghost"
                                aria-label={`Edit ${item.title}`}
                                onClick={() => openEditItem(item, card.title)}
                              >
                                <Pencil className="size-4 text-slate-600" />
                              </Button>
                              <Button
                                size="icon"
                                variant="ghost"
                                aria-label={`Hapus ${item.title}`}
                                onClick={() =>
                                  onRequestConfirm({
                                    title: `Hapus Item dari ${card.title}?`,
                                    description: `Item "${item.title}" akan dihapus permanen dari card ini.`,
                                    confirmLabel: 'Ya, Hapus',
                                    onConfirm: async () => {
                                      await api(`/api/links/${item.id}`, { method: 'DELETE' });
                                      linksRes.refetch();
                                      onNotify(`"${item.title}" berhasil dihapus.`);
                                    },
                                  })
                                }
                              >
                                <Trash2 className="size-4 text-red-600" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Slide-over Sheet Form (shadcn/ui) */}
      <Sheet
        open={drawer.kind !== 'closed'}
        onClose={closeDrawer}
        title={
          drawer.kind === 'new-card'
            ? `Buat Card Baru (${team.name})`
            : drawer.kind === 'add-item'
            ? `Tambah Data — ${drawer.cardTitle}`
            : drawer.kind === 'edit-item'
            ? `Edit Data — ${drawer.cardTitle}`
            : ''
        }
        description={
          drawer.kind === 'new-card'
            ? 'Masukkan nama card baru dan item pertamanya. Card langsung tampil di halaman tim.'
            : 'Perubahan langsung tersimpan ke database REST API.'
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {drawer.kind === 'new-card' && (
            <div className="space-y-1.5">
              <Label htmlFor="sheet-card-name">Nama Card Baru</Label>
              <Input
                id="sheet-card-name"
                required
                value={newCardName}
                onChange={(e) => setNewCardName(e.target.value)}
                placeholder="Contoh: Materi Rapat 2026"
              />
              {newCardName.trim() && (
                <p className="text-[11px] font-mono text-slate-500">
                  section: {toSectionSlug(newCardName) || '-'}
                </p>
              )}
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="sheet-title">Nama / Judul Item</Label>
            <Input
              id="sheet-title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Template SPJ 2026"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="sheet-url">URL Tautan (awali https://)</Label>
            <Input
              id="sheet-url"
              type="url"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://drive.google.com/..."
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="sheet-desc">Keterangan (Opsional)</Label>
            <Input
              id="sheet-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Deskripsi singkat item"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="sheet-badge">Badge (Opsional)</Label>
            <Input
              id="sheet-badge"
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              placeholder="UTAMA / BARU / PDF"
            />
          </div>

          <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-200">
            <Button variant="outline" onClick={closeDrawer}>
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              <Save className="size-4" />
              <span>{saving ? 'Menyimpan...' : 'Simpan'}</span>
            </Button>
          </div>
        </form>
      </Sheet>
    </div>
  );
}
