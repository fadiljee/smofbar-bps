import React, { useMemo, useState } from 'react';
import { safeHref } from '../../lib/utils';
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
import { Switch } from '../../components/ui/switch';
import { formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import { ApiLink, ApiTeamCard, AuthTeam, PaginatedResponse } from '../../types';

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
  | { kind: 'edit-card'; card: ApiTeamCard }
  | { kind: 'add-item'; section: string; cardTitle: string }
  | { kind: 'edit-item'; item: ApiLink; cardTitle: string };

const toSectionSlug = (label: string): string =>
  label
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 55);

export function TeamCardsCrudPanel({
  team,
  onNotify,
  onError,
  onRequestConfirm,
}: TeamCardsCrudPanelProps) {
  const cardsQueryPath = team.id ? `/api/team-cards?team_id=${team.id}` : '/api/team-cards';
  const linksQueryPath = team.id
    ? `/api/links?team_id=${team.id}&per_page=200`
    : '/api/links?per_page=200';

  const cardsRes = useApiQuery<{ data: ApiTeamCard[] }>(cardsQueryPath);
  const linksRes = useApiQuery<PaginatedResponse<ApiLink>>(linksQueryPath);

  const [search, setSearch] = useState('');
  const [selectedSection, setSelectedSection] = useState<string>('');
  const [drawer, setDrawer] = useState<DrawerMode>({ kind: 'closed' });

  // Card fields
  const [cardTitle, setCardTitle] = useState('');
  const [cardDescription, setCardDescription] = useState('');
  const [cardSortOrder, setCardSortOrder] = useState('1');
  const [cardIsActive, setCardIsActive] = useState(true);

  // Item fields
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [badge, setBadge] = useState('');
  const [saving, setSaving] = useState(false);

  const items = useMemo(
    () => (linksRes.data?.data ?? []).filter((item) => item.section !== 'home_matriks'),
    [linksRes.data]
  );

  const grouped = useMemo(() => Object.groupBy(items, (item) => item.section), [items]);

  const dbCards = cardsRes.data?.data ?? [];

  const cardDefs = useMemo(() => {
    const known = new Set(dbCards.map((c) => c.section));
    // Fallback for any legacy link section not yet in team_cards
    const orphanExtras: ApiTeamCard[] = Object.keys(grouped)
      .filter((sec) => !known.has(sec))
      .map((sec, idx) => ({
        id: -(idx + 1),
        team_id: team.id ?? 0,
        section: sec,
        title: formatSectionTitle(sec),
        description: null,
        sort_order: dbCards.length + idx + 1,
        is_active: true,
      }));

    const all = [...dbCards, ...orphanExtras];
    const q = search.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        (c.description ?? '').toLowerCase().includes(q) ||
        (grouped[c.section] ?? []).some(
          (it) => it.title.toLowerCase().includes(q) || it.url.toLowerCase().includes(q)
        )
    );
  }, [dbCards, grouped, search, team.id]);

  const closeDrawer = () => {
    setDrawer({ kind: 'closed' });
    setCardTitle('');
    setCardDescription('');
    setCardSortOrder('1');
    setCardIsActive(true);
    setTitle('');
    setUrl('');
    setDescription('');
    setBadge('');
  };

  const openNewCard = () => {
    closeDrawer();
    setCardSortOrder(String(dbCards.length + 1));
    setCardIsActive(true);
    setDrawer({ kind: 'new-card' });
  };

  const openEditCard = (card: ApiTeamCard) => {
    closeDrawer();
    setCardTitle(card.title);
    setCardDescription(card.description ?? '');
    setCardSortOrder(String(card.sort_order ?? 1));
    setCardIsActive(card.is_active !== false);
    setDrawer({ kind: 'edit-card', card });
  };

  const openAddItem = (section: string, label: string) => {
    closeDrawer();
    setDrawer({ kind: 'add-item', section, cardTitle: label });
  };

  const openEditItem = (item: ApiLink, label: string) => {
    closeDrawer();
    setTitle(item.title);
    setUrl(item.url);
    setDescription(item.description || '');
    setBadge(item.badge || '');
    setDrawer({ kind: 'edit-item', item, cardTitle: label });
  };

  const refetchAll = () => {
    cardsRes.refetch();
    linksRes.refetch();
  };

  const handleDeleteCard = (card: ApiTeamCard, itemCount: number) => {
    onRequestConfirm({
      title: `Hapus Card "${card.title}"?`,
      description:
        itemCount > 0
          ? `Card "${card.title}" beserta seluruh ${itemCount} tautan di dalamnya akan dihapus permanen dari halaman ${team.name}.`
          : `Card "${card.title}" akan dihapus permanen dari halaman ${team.name}.`,
      confirmLabel: 'Ya, Hapus Card',
      onConfirm: async () => {
        try {
          if (card.id > 0) {
            await api(`/api/team-cards/${card.id}`, { method: 'DELETE' });
          } else if (team.id) {
            await api('/api/links/sections', {
              method: 'DELETE',
              body: JSON.stringify({ team_id: team.id, section: card.section }),
            });
          }
          if (selectedSection === card.section) setSelectedSection('');
          refetchAll();
          onNotify(`Card "${card.title}" berhasil dihapus.`);
        } catch (err) {
          onError(extractErrorMessage(err, 'Gagal menghapus card.'));
        }
      },
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (drawer.kind === 'closed') return;
    setSaving(true);
    try {
      if (drawer.kind === 'new-card') {
        if (!team.id) throw new Error('ID tim tidak ditemukan. Silakan refresh halaman.');
        const res = await api<{ data: ApiTeamCard }>('/api/team-cards', {
          method: 'POST',
          body: JSON.stringify({
            team_id: team.id,
            title: cardTitle.trim(),
            description: cardDescription.trim() || null,
            sort_order: Number(cardSortOrder) || 0,
            is_active: cardIsActive,
          }),
        });
        const createdCard = res.data;

        // Opsional: jika user sekalian mengisi item pertama, langsung simpan tautannya
        if (title.trim() && url.trim()) {
          await api('/api/links', {
            method: 'POST',
            body: JSON.stringify({
              team_id: team.id,
              section: createdCard.section,
              title: title.trim(),
              url: url.trim(),
              description: description.trim() || null,
              badge: badge.trim() || null,
              is_active: true,
            }),
          });
        }

        setSelectedSection(createdCard.section);
        onNotify(`Card baru "${createdCard.title}" berhasil dibuat.`);
      } else if (drawer.kind === 'edit-card') {
        if (!team.id) throw new Error('ID tim tidak ditemukan. Silakan refresh halaman.');
        if (drawer.card.id > 0) {
          const res = await api<{ data: ApiTeamCard }>(`/api/team-cards/${drawer.card.id}`, {
            method: 'PUT',
            body: JSON.stringify({
              title: cardTitle.trim(),
              description: cardDescription.trim() || null,
              sort_order: Number(cardSortOrder) || 0,
              is_active: cardIsActive,
            }),
          });
          setSelectedSection(res.data.section);
        } else {
          const newSlug = toSectionSlug(cardTitle);
          if (!newSlug) throw new Error('Judul card harus mengandung huruf atau angka.');
          await api('/api/team-cards', {
            method: 'POST',
            body: JSON.stringify({
              team_id: team.id,
              section: drawer.card.section,
              title: cardTitle.trim(),
              description: cardDescription.trim() || null,
              sort_order: Number(cardSortOrder) || 0,
              is_active: cardIsActive,
            }),
          });
          setSelectedSection(drawer.card.section);
        }
        onNotify(`Card "${cardTitle.trim()}" berhasil diperbarui.`);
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
      refetchAll();
    } catch (err) {
      onError(extractErrorMessage(err, 'Gagal menyimpan data.'));
    } finally {
      setSaving(false);
    }
  };

  if (cardsRes.loading || linksRes.loading) {
    return <CardGridSkeleton count={4} cols={1} pills={3} />;
  }

  const loadError = cardsRes.error || linksRes.error;
  if (loadError) {
    return (
      <Alert variant="destructive">
        <AlertDescription className="flex flex-wrap items-center justify-between gap-2">
          <span>
            Gagal memuat data card {team.name}: {loadError}
          </span>
          <Button size="sm" variant="outline" onClick={refetchAll}>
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
            className="size-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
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
            {search ? (
              <>
                <p className="text-sm font-medium text-[#1C1C1C]">
                  Tidak ada card yang cocok dengan &quot;{search}&quot;
                </p>
                <Button size="sm" variant="outline" onClick={() => setSearch('')}>
                  Reset Pencarian
                </Button>
              </>
            ) : (
              <>
                <p className="text-sm font-medium text-[#1C1C1C]">
                  Belum ada card di halaman {team.name}.
                </p>
                <Button size="sm" onClick={openNewCard}>
                  <FolderPlus className="size-4" />
                  <span>Buat Card Pertama</span>
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Master: Daftar Card */}
          <div className="lg:col-span-4 rounded-[24px] bg-white p-2.5 shadow-sm ring-1 ring-black/5 space-y-1">
            <div className="px-3 py-2 flex items-center justify-between">
              <p className="text-[11px] font-semibold r text-[#6B6B6B]">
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
                    className={`w-full text-left rounded-2xl px-3.5 py-3 transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150 flex items-start justify-between gap-2.5 cursor-pointer ${
                      isSelected
                        ? 'bg-[#DDF1EC] text-[#0A6E61] ring-1 ring-[#0A6E61]/25'
                        : 'bg-transparent text-[#1C1C1C] hover:bg-[#F5F5F5]'
                    }`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <p className="text-[13.5px] font-semibold leading-snug truncate">
                          {card.title}
                        </p>
                        {card.is_active === false && (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#E6E6E6] text-[#6B6B6B] shrink-0">
                            Nonaktif
                          </span>
                        )}
                      </div>
                      <p
                        className={`text-[11.5px] line-clamp-1 ${
                          isSelected ? 'text-[#0A6E61]/80' : 'text-[#6B6B6B]'
                        }`}
                      >
                        {card.description || `section: ${card.section}`}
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
            <Card key={activeCard.section} className="lg:col-span-8">
              <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 border-b border-[#E6E6E6] pb-4">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="text-[18px]">{activeCard.title}</CardTitle>
                    <Badge variant="secondary" className="tabular-nums">
                      {activeCardItems.length} item
                    </Badge>
                    {activeCard.is_active === false && (
                      <Badge variant="outline" className="text-[#6B6B6B]">
                        Nonaktif
                      </Badge>
                    )}
                  </div>
                  <CardDescription>
                    {activeCard.description || `Grup tautan (${activeCard.section}) pada halaman ${team.name}.`}
                  </CardDescription>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openEditCard(activeCard)}
                    title="Edit judul, keterangan, urutan, dan status card"
                  >
                    <Pencil className="size-3.5" />
                    <span>Edit Card</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDeleteCard(activeCard, activeCardItems.length)}
                    title="Hapus card beserta seluruh tautan di dalamnya"
                    className="text-red-600 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="size-3.5" />
                    <span>Hapus Card</span>
                  </Button>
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
                                href={safeHref(item.url)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[#0A6E61] hover:underline max-w-full"
                              >
                                <span className="truncate">{item.url}</span>
                                <ExternalLink className="size-3 shrink-0" />
                              </a>
                            ) : (
                              <span className="text-[#6B6B6B]">{item.url}</span>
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

      {/* Slide-over Sheet Form */}
      <Sheet
        open={drawer.kind !== 'closed'}
        onClose={closeDrawer}
        title={
          drawer.kind === 'new-card'
            ? `Buat Card Baru (${team.name})`
            : drawer.kind === 'edit-card'
            ? `Edit Card: ${drawer.card.title}`
            : drawer.kind === 'add-item'
            ? `Tambah Data: ${drawer.cardTitle}`
            : drawer.kind === 'edit-item'
            ? `Edit Data: ${drawer.cardTitle}`
            : ''
        }
        description={
          drawer.kind === 'new-card'
            ? 'Buat card baru untuk mengelompokkan tautan kerja di halaman tim. Item pertama bersifat opsional.'
            : drawer.kind === 'edit-card'
            ? 'Perbarui judul, keterangan, urutan tampil, atau status aktif card ini.'
            : 'Perubahan langsung tersimpan ke database REST API.'
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {(drawer.kind === 'new-card' || drawer.kind === 'edit-card') && (
            <>
              <div className="space-y-1.5">
                <Label htmlFor="sheet-card-title">Judul Card</Label>
                <Input
                  id="sheet-card-title"
                  required
                  value={cardTitle}
                  onChange={(e) => setCardTitle(e.target.value)}
                  placeholder="Contoh: Materi Rapat 2026"
                />
                {drawer.kind === 'new-card' && cardTitle.trim() && (
                  <p className="text-[11px] font-mono text-slate-500">
                    section: {toSectionSlug(cardTitle) || '-'}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="sheet-card-desc">Keterangan Card (Opsional)</Label>
                <Input
                  id="sheet-card-desc"
                  value={cardDescription}
                  onChange={(e) => setCardDescription(e.target.value)}
                  placeholder="Deskripsi singkat isi card"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                <div className="space-y-1.5">
                  <Label htmlFor="sheet-card-order">Urutan Tampil</Label>
                  <Input
                    id="sheet-card-order"
                    type="number"
                    min={0}
                    value={cardSortOrder}
                    onChange={(e) => setCardSortOrder(e.target.value)}
                  />
                </div>
                <Switch
                  checked={cardIsActive}
                  onCheckedChange={setCardIsActive}
                  label="Tampilkan di Halaman"
                />
              </div>
            </>
          )}

          {drawer.kind === 'new-card' && (
            <div className="pt-2 border-t border-slate-200 space-y-3">
              <p className="text-xs font-semibold text-[#6B6B6B]">
                Tautan Pertama (Opsional)
              </p>
              <div className="space-y-1.5">
                <Label htmlFor="sheet-title">Nama / Judul Item</Label>
                <Input
                  id="sheet-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Kosongkan jika ingin membuat card kosong dulu"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="sheet-url">URL Tautan (awali https://)</Label>
                <Input
                  id="sheet-url"
                  type="url"
                  required={Boolean(title.trim())}
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://drive.google.com/..."
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="sheet-desc">Keterangan Item (Opsional)</Label>
                <Input
                  id="sheet-desc"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Deskripsi singkat item"
                />
              </div>
            </div>
          )}

          {(drawer.kind === 'add-item' || drawer.kind === 'edit-item') && (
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
