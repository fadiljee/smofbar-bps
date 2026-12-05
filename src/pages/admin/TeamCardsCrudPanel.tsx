import React, { useMemo, useState } from 'react';
import { ExternalLink, FolderPlus, Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { TEAM_CARD_CONFIGS } from '../../data/teamCards';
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

export function TeamCardsCrudPanel({
  team,
  onNotify,
  onError,
  onRequestConfirm,
}: TeamCardsCrudPanelProps) {
  const queryPath = team.id ? `/api/links?team_id=${team.id}` : '/api/links';
  const linksRes = useApiQuery<PaginatedResponse<ApiLink>>(queryPath);

  const [addingSection, setAddingSection] = useState<string | null>(null);
  const [addingNewCard, setAddingNewCard] = useState(false);
  const [newCardName, setNewCardName] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);

  // Form state (reused for add/edit)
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
        title: sec.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        description: 'Card tambahan pada halaman tim.',
      }));
    return [...base, ...extras];
  }, [teamConfig, grouped]);

  const resetForm = () => {
    setAddingSection(null);
    setAddingNewCard(false);
    setNewCardName('');
    setEditingId(null);
    setTitle('');
    setUrl('');
    setDescription('');
    setBadge('');
  };

  const toSectionSlug = (label: string): string =>
    label
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 60);

  const handleCreateNewCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!team.id) {
      onError('ID tim tidak ditemukan. Silakan refresh halaman.');
      return;
    }
    const slug = toSectionSlug(newCardName);
    if (!slug) {
      onError('Nama card baru harus mengandung huruf atau angka.');
      return;
    }
    setSaving(true);
    try {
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
      resetForm();
      linksRes.refetch();
      onNotify(`Card baru "${newCardName.trim()}" berhasil dibuat dan langsung tampil di halaman tim.`);
    } catch (err) {
      onError(extractErrorMessage(err, 'Gagal membuat card baru.'));
    } finally {
      setSaving(false);
    }
  };

  const startAdd = (section: string) => {
    resetForm();
    setAddingSection(section);
  };

  const startEdit = (item: ApiLink) => {
    setAddingSection(null);
    setEditingId(item.id);
    setTitle(item.title);
    setUrl(item.url);
    setDescription(item.description || '');
    setBadge(item.badge || '');
  };

  const handleCreate = async (e: React.FormEvent, section: string) => {
    e.preventDefault();
    if (!team.id) {
      onError('ID tim tidak ditemukan. Silakan refresh halaman.');
      return;
    }
    setSaving(true);
    try {
      await api('/api/links', {
        method: 'POST',
        body: JSON.stringify({
          team_id: team.id,
          section,
          title: title.trim(),
          url: url.trim(),
          description: description.trim() || null,
          badge: badge.trim() || null,
          is_active: true,
        }),
      });
      resetForm();
      linksRes.refetch();
      onNotify('Item baru berhasil ditambahkan ke card.');
    } catch (err) {
      onError(extractErrorMessage(err, 'Gagal menambahkan item.'));
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (e: React.FormEvent, id: number) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api(`/api/links/${id}`, {
        method: 'PUT',
        body: JSON.stringify({
          title: title.trim(),
          url: url.trim(),
          description: description.trim() || null,
          badge: badge.trim() || null,
        }),
      });
      resetForm();
      linksRes.refetch();
      onNotify('Perubahan item berhasil disimpan.');
    } catch (err) {
      onError(extractErrorMessage(err, 'Gagal menyimpan perubahan.'));
    } finally {
      setSaving(false);
    }
  };

  if (linksRes.loading) {
    return <p className="text-sm text-slate-500">Memuat data card {team.name}...</p>;
  }

  if (cardDefs.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{teamConfig?.pageTitle || team.name}</CardTitle>
          <CardDescription>
            Tim ini menggunakan modul data khusus (lihat menu di sidebar).
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      {/* Toolbar Tambah Card Baru */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            Kelola Card Halaman {teamConfig?.pageTitle || team.name}
          </p>
          <p className="text-xs text-slate-500">
            {cardDefs.length} card aktif • Setiap perubahan langsung tampil di halaman tim.
          </p>
        </div>
        <Button
          variant={addingNewCard ? 'outline' : 'default'}
          onClick={() => {
            if (addingNewCard) {
              resetForm();
            } else {
              resetForm();
              setAddingNewCard(true);
            }
          }}
        >
          {addingNewCard ? (
            <>
              <X className="size-4" />
              <span>Batal</span>
            </>
          ) : (
            <>
              <FolderPlus className="size-4" />
              <span>Tambah Card Baru</span>
            </>
          )}
        </Button>
      </div>

      {addingNewCard && (
        <Card className="border-slate-900/20 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Buat Card Baru di Halaman {team.name}</CardTitle>
            <CardDescription>
              Masukkan nama card baru beserta item pertamanya. Card akan otomatis muncul di halaman
              tim kerja.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleCreateNewCard}
              className="grid grid-cols-1 md:grid-cols-2 gap-3"
            >
              <div className="space-y-1 md:col-span-2">
                <Label htmlFor="new-card-name">Nama Card Baru</Label>
                <Input
                  id="new-card-name"
                  required
                  value={newCardName}
                  onChange={(e) => setNewCardName(e.target.value)}
                  placeholder="Contoh: Materi Rapat 2026 / Panduan Operasional"
                />
                {newCardName.trim() && (
                  <p className="text-[11px] font-mono text-slate-500">
                    Kode section: {toSectionSlug(newCardName) || '-'}
                  </p>
                )}
              </div>
              <div className="space-y-1">
                <Label htmlFor="new-card-item-title">Judul Item Pertama</Label>
                <Input
                  id="new-card-item-title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Notulensi Rapat Triwulan I"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="new-card-item-url">URL Item Pertama</Label>
                <Input
                  id="new-card-item-url"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="new-card-item-desc">Keterangan (Opsional)</Label>
                <Input
                  id="new-card-item-desc"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Deskripsi singkat item"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="new-card-item-badge">Badge (Opsional)</Label>
                <Input
                  id="new-card-item-badge"
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  placeholder="BARU / DRIVE / PDF"
                />
              </div>
              <div className="md:col-span-2 flex justify-end gap-2 pt-1">
                <Button variant="outline" size="sm" onClick={resetForm}>
                  Batal
                </Button>
                <Button type="submit" size="sm" disabled={saving}>
                  <Save className="size-3.5" />
                  <span>{saving ? 'Membuat Card...' : 'Buat Card Baru'}</span>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {cardDefs.map((card) => {
        const cardItems = grouped[card.section] ?? [];
        const isAddingHere = addingSection === card.section;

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
              <Button
                size="sm"
                variant={isAddingHere ? 'outline' : 'default'}
                onClick={() => (isAddingHere ? resetForm() : startAdd(card.section))}
              >
                {isAddingHere ? (
                  <>
                    <X className="size-3.5" />
                    <span>Tutup</span>
                  </>
                ) : (
                  <>
                    <Plus className="size-3.5" />
                    <span>Tambah Data</span>
                  </>
                )}
              </Button>
            </CardHeader>

            <CardContent className="space-y-4">
              {isAddingHere && (
                <form
                  onSubmit={(e) => handleCreate(e, card.section)}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4 grid grid-cols-1 md:grid-cols-2 gap-3"
                >
                  <div className="space-y-1">
                    <Label htmlFor={`add-title-${card.section}`}>Nama / Judul</Label>
                    <Input
                      id={`add-title-${card.section}`}
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Contoh: Template SPJ 2026"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor={`add-url-${card.section}`}>Tautan (URL)</Label>
                    <Input
                      id={`add-url-${card.section}`}
                      required
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="https://..."
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor={`add-desc-${card.section}`}>Keterangan (Opsional)</Label>
                    <Input
                      id={`add-desc-${card.section}`}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Deskripsi singkat"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor={`add-badge-${card.section}`}>Label / Badge (Opsional)</Label>
                    <Input
                      id={`add-badge-${card.section}`}
                      value={badge}
                      onChange={(e) => setBadge(e.target.value)}
                      placeholder="UTAMA / BARU / PDF"
                    />
                  </div>
                  <div className="md:col-span-2 flex justify-end gap-2">
                    <Button variant="outline" size="sm" onClick={resetForm}>
                      Batal
                    </Button>
                    <Button type="submit" size="sm" disabled={saving}>
                      <Save className="size-3.5" />
                      <span>{saving ? 'Menyimpan...' : 'Simpan ke Card'}</span>
                    </Button>
                  </div>
                </form>
              )}

              {cardItems.length === 0 ? (
                <p className="text-sm text-slate-500 py-2">
                  Belum ada item di card ini. Klik <strong>Tambah Data</strong> untuk mengisi.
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
                    {cardItems.map((item) => {
                      const isEditing = editingId === item.id;

                      if (isEditing) {
                        return (
                          <TableRow key={item.id} className="bg-slate-50">
                            <TableCell colSpan={4}>
                              <form
                                onSubmit={(e) => handleUpdate(e, item.id)}
                                className="grid grid-cols-1 md:grid-cols-2 gap-3"
                              >
                                <Input
                                  required
                                  value={title}
                                  onChange={(e) => setTitle(e.target.value)}
                                  placeholder="Judul"
                                />
                                <Input
                                  required
                                  value={url}
                                  onChange={(e) => setUrl(e.target.value)}
                                  placeholder="URL"
                                />
                                <Input
                                  value={description}
                                  onChange={(e) => setDescription(e.target.value)}
                                  placeholder="Deskripsi (opsional)"
                                />
                                <Input
                                  value={badge}
                                  onChange={(e) => setBadge(e.target.value)}
                                  placeholder="Badge (opsional)"
                                />
                                <div className="md:col-span-2 flex justify-end gap-2">
                                  <Button variant="outline" size="sm" onClick={resetForm}>
                                    Batal
                                  </Button>
                                  <Button type="submit" size="sm" disabled={saving}>
                                    <Save className="size-3.5" />
                                    <span>{saving ? 'Menyimpan...' : 'Simpan'}</span>
                                  </Button>
                                </div>
                              </form>
                            </TableCell>
                          </TableRow>
                        );
                      }

                      return (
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
                                onClick={() => startEdit(item)}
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
                      );
                    })}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
