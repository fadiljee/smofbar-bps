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
import { CardGridSkeleton } from '../../components/common/PageSkeletons';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Sheet } from '../../components/ui/sheet';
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
  | { kind: 'rename-card'; section: string; cardTitle: string; isBuiltIn: boolean }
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
  const [selectedSection, setSelectedSection] = useState<string>('');
  const [drawer, setDrawer] = useState<DrawerMode>({ kind: 'closed' });

  // Form fields inside Sheet drawer
  const [newCardName, setNewCardName] = useState('');
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [badge, setBadge] = useState('');
  const [saving, setSaving] = useState(false);

  const items = useMemo(
    () => (linksRes.data?.data ?? []).filter((item) => item.section !== 'home_matriks'),
    [linksRes.data]
  );
  const teamConfig = TEAM_CARD_CONFIGS[team.code];
  const builtInSections = useMemo(
    () => new Set((teamConfig?.cards ?? []).map((c) => c.section)),
    [teamConfig]
  );

  const grouped = useMemo(
    () => Object.groupBy(items, (item) => item.section),
    [items]
  );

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

  const openRenameCard = (section: string, cardTitle: string) => {
    closeDrawer();
    setNewCardName(cardTitle);
    setDrawer({
      kind: 'rename-card',
      section,
      cardTitle,
      isBuiltIn: builtInSections.has(section),
    });
  };

  const handleDeleteCard = (section: string, cardTitle: string, count: number) => {
    const isBuiltIn = builtInSections.has(section);
    onRequestConfirm({
      title: isBuiltIn ? `Kosongkan Card "${cardTitle}"?` : `Hapus Card "${cardTitle}"?`,
      description: isBuiltIn
        ? `Seluruh ${count} tautan di dalam card bawaan "${cardTitle}" akan dihapus permanen.`
        : `Card "${cardTitle}" beserta seluruh ${count} tautan di dalamnya akan dihapus permanen dari halaman ${team.name}.`,
      confirmLabel: isBuiltIn ? 'Ya, Kosongkan' : 'Ya, Hapus Card',
      onConfirm: async () => {
        if (!team.id) return;
        try {
          await api('/api/links/sections', {
            method: 'DELETE',
            body: JSON.stringify({ team_id: team.id, section }),
          });
          if (selectedSection === section) setSelectedSection('');
          linksRes.refetch();
          onNotify(
            isBuiltIn
              ? `Seluruh tautan di "${cardTitle}" berhasil dikosongkan.`
              : `Card "${cardTitle}" berhasil dihapus.`
          );
        } catch (err) {
          onError(extractErrorMessage(err, 'Gagal menghapus card.'));
        }
      },
    });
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
        setSelectedSection(slug);
        onNotify(`Card baru "${newCardName.trim()}" berhasil dibuat.`);
      } else if (drawer.kind === 'rename-card') {
        if (!team.id) throw new Error('ID tim tidak ditemukan. Silakan refresh halaman.');
        const newSlug = toSectionSlug(newCardName);
        if (!newSlug) throw new Error('Nama card baru harus mengandung huruf atau angka.');
        if (newSlug === 'home_matriks') {
          throw new Error('Nama section tersebut dicadangkan oleh sistem.');
        }
        if (newSlug !== drawer.section) {
          await api('/api/links/sections/rename', {
            method: 'PUT',
            body: JSON.stringify({
              team_id: team.id,
              old_section: drawer.section,
              new_section: newSlug,
            }),
          });
          setSelectedSection(newSlug);
        }
        onNotify(`Nama card berhasil diubah menjadi "${formatSectionTitle(newSlug)}".`);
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
    return <CardGridSkeleton count={4} cols={1} pills={3} />;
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

  const activeCard =
    cardDefs.find((c) => c.section === selectedSection) ?? cardDefs[0] ?? null;
  const activeCardItems = activeCard ? grouped[activeCard.section] ?? [] : [];

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative w-full sm:w-[320px]">
          <Search
            aria-hidden="true"
            className="size-4 text-[#9B9B9B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Cari card atau tautan di ${team.name}...`}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-medium text-[#6B6B6B] tabular-nums hidden sm:inline">
            {cardDefs.length} card · {items.length} tautan
          </span>
          <Button onClick={openNewCard}>
            <FolderPlus className="size-4" />
            <span>Tambah Card Baru</span>
          </Button>
        </div>
      </div>

      {/* Master-Detail Layout */}
      {cardDefs.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center space-y-3">
            <p className="text-sm font-medium text-[#1C1C1C]">
              Tidak ada card yang cocok dengan &quot;{search}&quot;
            </p>
            <Button size="sm" variant="outline" onClick={() => setSearch('')}>
              Reset Pencarian
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Master: Daftar Card */}
          <div className="lg:col-span-4 rounded-[24px] bg-white p-2.5 shadow-sm ring-1 ring-black/5 space-y-1">
            <div className="px-3 py-2 flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6B6B]">
                Daftar Card ({cardDefs.length})
              </p>
            </div>
            <div className="space-y-1 max-h-[540px] overflow-y-auto pr-0.5">
              {cardDefs.map((card) => {
                const count = (grouped[card.section] ?? []).length;
                const isSelected = activeCard?.section === card.section;
                return (
                  <button
                    key={card.section}
                    type="button"
                    onClick={() => setSelectedSection(card.section)}
                    className={`w-full text-left rounded-2xl px-3.5 py-3 transition-all duration-150 flex items-start justify-between gap-2.5 cursor-pointer ${
                      isSelected
                        ? 'bg-[#DDF1EC] text-[#0A6E61] ring-1 ring-[#0A6E61]/25'
                        : 'bg-transparent text-[#1C1C1C] hover:bg-[#F5F5F5]'
                    }`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-[13.5px] font-semibold leading-snug truncate">
                        {card.title}
                      </p>
                      <p
                        className={`text-[11.5px] line-clamp-1 ${
                          isSelected ? 'text-[#0A6E61]/80' : 'text-[#6B6B6B]'
                        }`}
                      >
                        {card.description}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                        isSelected
                          ? 'bg-[#0A6E61] text-white'
                          : 'bg-[#F0F0F0] text-[#3D3D3D]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail: Isi Card Terpilih */}
          {activeCard && (
            <Card key={activeCard.section} className="lg:col-span-8 tab-enter">
              <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 border-b border-[#E6E6E6] pb-4">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="text-[18px]">{activeCard.title}</CardTitle>
                    <Badge variant="secondary" className="tabular-nums">
                      {activeCardItems.length} item
                    </Badge>
                  </div>
                  <CardDescription>{activeCard.description}</CardDescription>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {activeCardItems.length > 0 && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openRenameCard(activeCard.section, activeCard.title)}
                        title="Ubah nama card"
                      >
                        <Pencil className="size-3.5" />
                        <span>Edit Card</span>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handleDeleteCard(
                            activeCard.section,
                            activeCard.title,
                            activeCardItems.length
                          )
                        }
                        title={
                          builtInSections.has(activeCard.section)
                            ? 'Kosongkan seluruh isi card'
                            : 'Hapus card beserta isinya'
                        }
                        className="text-red-600 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="size-3.5" />
                        <span>
                          {builtInSections.has(activeCard.section) ? 'Kosongkan' : 'Hapus Card'}
                        </span>
                      </Button>
                    </>
                  )}
                  <Button
                    size="sm"
                    onClick={() => openAddItem(activeCard.section, activeCard.title)}
                  >
                    <Plus className="size-3.5" />
                    <span>Tambah Data</span>
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="pt-4">
                {activeCardItems.length === 0 ? (
                  <div className="rounded-2xl bg-[#F5F5F5] py-10 px-4 text-center space-y-3">
                    <p className="text-sm font-medium text-[#1C1C1C]">
                      Belum ada tautan di card ini
                    </p>
                    <p className="text-xs text-[#6B6B6B] max-w-sm mx-auto">
                      Tambahkan tautan dokumen, spreadsheet, atau aplikasi kerja untuk ditampilkan pada halaman {team.name}.
                    </p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openAddItem(activeCard.section, activeCard.title)}
                    >
                      <Plus className="size-3.5" />
                      <span>Tambah Data Pertama</span>
                    </Button>
                  </div>
                ) : (
                  <div className="divide-y divide-[#E6E6E6] rounded-2xl border border-[#E6E6E6] overflow-hidden">
                    {activeCardItems.map((item) => (
                      <div
                        key={item.id}
                        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 bg-white hover:bg-[#F5F9F8] transition-colors"
                      >
                        <div className="min-w-0 space-y-1 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-semibold text-[13.5px] text-[#1C1C1C] leading-snug">
                              {item.title}
                            </p>
                            {item.badge && (
                              <Badge variant="outline" className="text-[10.5px]">
                                {item.badge}
                              </Badge>
                            )}
                          </div>
                          {item.description && (
                            <p className="text-xs text-[#6B6B6B] line-clamp-1">
                              {item.description}
                            </p>
                          )}
                          <div className="font-mono text-[11.5px] truncate">
                            {/^https?:\/\//i.test(item.url) ? (
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-[#0A6E61] hover:underline max-w-full"
                              >
                                <span className="truncate">{item.url}</span>
                                <ExternalLink className="size-3 shrink-0" />
                              </a>
                            ) : (
                              <span className="text-[#9B9B9B]">{item.url}</span>
                            )}
                          </div>
                        </div>

                        <div className="inline-flex items-center gap-1 shrink-0 self-end sm:self-center">
                          <Button
                            size="icon"
                            variant="ghost"
                            aria-label={`Edit ${item.title}`}
                            title="Edit"
                            onClick={() => openEditItem(item, activeCard.title)}
                          >
                            <Pencil className="size-4 text-[#3D3D3D]" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            aria-label={`Hapus ${item.title}`}
                            title="Hapus"
                            onClick={() =>
                              onRequestConfirm({
                                title: `Hapus Item dari ${activeCard.title}?`,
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
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Slide-over Sheet Form (shadcn/ui) */}
      <Sheet
        open={drawer.kind !== 'closed'}
        onClose={closeDrawer}
        title={
          drawer.kind === 'new-card'
            ? `Buat Card Baru (${team.name})`
            : drawer.kind === 'rename-card'
            ? `Ubah Nama Card: ${drawer.cardTitle}`
            : drawer.kind === 'add-item'
            ? `Tambah Data: ${drawer.cardTitle}`
            : drawer.kind === 'edit-item'
            ? `Edit Data: ${drawer.cardTitle}`
            : ''
        }
        description={
          drawer.kind === 'new-card'
            ? 'Masukkan nama card baru dan item pertamanya. Card langsung tampil di halaman tim.'
            : drawer.kind === 'rename-card'
            ? 'Mengubah nama card akan memperbarui grup section seluruh tautan di dalam card ini.'
            : 'Perubahan langsung tersimpan ke database REST API.'
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {(drawer.kind === 'new-card' || drawer.kind === 'rename-card') && (
            <div className="space-y-1.5">
              <Label htmlFor="sheet-card-name">
                {drawer.kind === 'rename-card' ? 'Nama Card Baru' : 'Nama Card Baru'}
              </Label>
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
              {drawer.kind === 'rename-card' && drawer.isBuiltIn && (
                <p className="text-[11.5px] text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  Catatan: Card ini adalah slot bawaan halaman {team.name}. Jika diubah namanya,
                  tautan di dalamnya akan tampil sebagai card kustom dengan nama baru.
                </p>
              )}
            </div>
          )}

          {drawer.kind !== 'rename-card' && (
            <>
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
            </>
          )}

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
