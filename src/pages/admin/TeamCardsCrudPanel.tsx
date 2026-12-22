import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check as Save,
  ExternalLink,
  FolderPlus,
  RotateCcw,
  Search,
  SquarePen as Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  DynamicTeamCardItem,
  TEAM_CARD_ICON_META,
} from '../../components/common/DynamicTeamCardGrid';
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
import { clearApiQueryCache, useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import { ResolvedTeamCard } from '../../lib/pageCards';
import { cn, groupBy, safeHref } from '../../lib/utils';
import {
  ApiLink,
  ApiTeamCard,
  AuthTeam,
  PaginatedResponse,
  TeamCardDisplayConfig,
  TeamCardIconKey,
  TeamCardIconTone,
  TeamCardItemStyle,
  TeamCardSpan,
  TeamCardVariant,
} from '../../types';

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

const SPAN_CHOICES: Array<{ value: TeamCardSpan; label: string; hint: string }> = [
  { value: 'half', label: 'Setengah', hint: '1/2 lebar' },
  { value: 'full', label: 'Penuh', hint: '1/1 lebar' },
  { value: 'third', label: 'Sepertiga', hint: '1/3 lebar' },
];

const VARIANT_CHOICES: Array<{ value: TeamCardVariant; label: string; swatch: string }> = [
  { value: 'default', label: 'Putih', swatch: 'bg-white border border-black/15' },
  { value: 'mint', label: 'Biru Sky', swatch: 'bg-[#DCEEFF] border border-[#0B63CE]/35' },
  { value: 'dark', label: 'Gelap', swatch: 'bg-[#111B2E] border border-white/20' },
  { value: 'outline', label: 'Garis', swatch: 'bg-transparent border border-dashed border-[#0B63CE]/60' },
];

const ITEM_STYLE_CHOICES: Array<{ value: TeamCardItemStyle; label: string; hint: string }> = [
  { value: 'pills', label: 'Pil', hint: 'Tombol fleksibel' },
  { value: 'list', label: 'List', hint: 'Baris penuh' },
  { value: 'grid', label: 'Grid 2', hint: 'Dua kolom' },
  { value: 'compact', label: 'Ringkas', hint: 'Daftar rapat' },
];

const ICON_CHOICES = Object.keys(TEAM_CARD_ICON_META) as TeamCardIconKey[];

const ICON_TONE_CHOICES: Array<{ value: TeamCardIconTone; label: string; swatch: string }> = [
  { value: 'mint', label: 'Biru Muda', swatch: 'bg-[#DCEEFF] border border-[#0B63CE]/35' },
  { value: 'brand', label: 'Biru BPS', swatch: 'bg-[#0B63CE]' },
  { value: 'teal', label: 'Sky Cerah', swatch: 'bg-[#0EA5E9]' },
  { value: 'neutral', label: 'Netral', swatch: 'bg-[#E5E5E5] border border-black/10' },
  { value: 'dark', label: 'Gelap', swatch: 'bg-[#1C1C1C]' },
];

const SPAN_TAG: Record<TeamCardSpan, string> = {
  half: '1/2',
  full: 'Full',
  third: '1/3',
};

const VARIANT_TAG: Record<TeamCardVariant, string> = {
  default: 'Putih',
  mint: 'Biru Sky',
  dark: 'Gelap',
  outline: 'Garis',
};

const STYLE_TAG: Record<TeamCardItemStyle, string> = {
  pills: 'Pil',
  list: 'List',
  grid: 'Grid',
  compact: 'Ringkas',
};

const SAMPLE_PREVIEW_LINKS: ApiLink[] = [
  {
    id: -101,
    section: 'preview',
    title: 'Rekap Data Utama 2026',
    description: 'Contoh tampilan tautan spreadsheet atau dokumen kerja.',
    url: '#',
    icon: null,
    badge: 'AKTIF',
  },
  {
    id: -102,
    section: 'preview',
    title: 'Folder Arsip & Panduan',
    description: 'Contoh tautan kedua untuk menguji tata letak kartu.',
    url: '#',
    icon: null,
    badge: 'PDF',
  },
];

function summarizeDisplayConfig(cfg?: TeamCardDisplayConfig | null): string | null {
  if (!cfg) return null;
  const parts: string[] = [];
  if (cfg.span && cfg.span !== 'half') parts.push(SPAN_TAG[cfg.span]);
  if (cfg.variant && cfg.variant !== 'default') parts.push(VARIANT_TAG[cfg.variant]);
  if (cfg.item_style && cfg.item_style !== 'pills') parts.push(STYLE_TAG[cfg.item_style]);
  if (cfg.icon && cfg.icon !== 'none') parts.push(TEAM_CARD_ICON_META[cfg.icon].label);
  if (cfg.badge_text) parts.push(cfg.badge_text);
  if (cfg.show_count === false) parts.push('Tanpa hitungan');
  return parts.length > 0 ? parts.join(' · ') : null;
}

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

  // Card display_config fields
  const [cardSpan, setCardSpan] = useState<TeamCardSpan>('half');
  const [cardVariant, setCardVariant] = useState<TeamCardVariant>('default');
  const [cardItemStyle, setCardItemStyle] = useState<TeamCardItemStyle>('pills');
  const [cardIcon, setCardIcon] = useState<TeamCardIconKey>('none');
  const [cardIconTone, setCardIconTone] = useState<TeamCardIconTone>('mint');
  const [cardKicker, setCardKicker] = useState('');
  const [cardBadgeText, setCardBadgeText] = useState('');
  const [cardShowCount, setCardShowCount] = useState(true);

  // Item fields
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [badge, setBadge] = useState('');
  const [saving, setSaving] = useState(false);
  const [reorderingId, setReorderingId] = useState<number | null>(null);

  const items = useMemo(
    () => (linksRes.data?.data ?? []).filter((item) => item.section !== 'home_matriks'),
    [linksRes.data]
  );

  const grouped = useMemo(() => groupBy(items, (item) => item.section), [items]);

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
        display_config: null,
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

  const resetStyleFields = (cfg?: TeamCardDisplayConfig | null) => {
    setCardSpan(cfg?.span ?? 'half');
    setCardVariant(cfg?.variant ?? 'default');
    setCardItemStyle(cfg?.item_style ?? 'pills');
    setCardIcon(cfg?.icon ?? 'none');
    setCardIconTone(cfg?.icon_tone ?? 'mint');
    setCardKicker(cfg?.kicker ?? '');
    setCardBadgeText(cfg?.badge_text ?? '');
    setCardShowCount(cfg?.show_count !== false);
  };

  const buildDisplayConfig = (): TeamCardDisplayConfig => {
    const cfg: TeamCardDisplayConfig = {
      span: cardSpan,
      variant: cardVariant,
      item_style: cardItemStyle,
      icon: cardIcon,
      icon_tone: cardIcon === 'none' ? undefined : cardIconTone,
      show_count: cardShowCount,
    };
    const trimmedKicker = cardKicker.trim().slice(0, 80);
    const trimmedBadge = cardBadgeText.trim().slice(0, 40);
    if (trimmedKicker) cfg.kicker = trimmedKicker;
    if (trimmedBadge) cfg.badge_text = trimmedBadge;
    return cfg;
  };

  const closeDrawer = () => {
    setDrawer({ kind: 'closed' });
    setCardTitle('');
    setCardDescription('');
    setCardSortOrder('1');
    setCardIsActive(true);
    resetStyleFields(null);
    setTitle('');
    setUrl('');
    setDescription('');
    setBadge('');
  };

  const openNewCard = () => {
    closeDrawer();
    setCardSortOrder(String(dbCards.length + 1));
    setCardIsActive(true);
    resetStyleFields(null);
    setDrawer({ kind: 'new-card' });
  };

  const openEditCard = (card: ApiTeamCard) => {
    closeDrawer();
    setCardTitle(card.title);
    setCardDescription(card.description ?? '');
    setCardSortOrder(String(card.sort_order ?? 1));
    setCardIsActive(card.is_active !== false);
    resetStyleFields(card.display_config);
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
    clearApiQueryCache();
    cardsRes.refetch();
    linksRes.refetch();
  };

  const handleReorderCard = async (card: ApiTeamCard, direction: 'up' | 'down') => {
    if (reorderingId !== null || card.id <= 0) return;
    const idx = dbCards.findIndex((c) => c.id === card.id);
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (idx < 0 || targetIdx < 0 || targetIdx >= dbCards.length) return;

    const neighbor = dbCards[targetIdx];
    const orderA = card.sort_order ?? idx + 1;
    const orderB = neighbor.sort_order ?? targetIdx + 1;
    const nextOrderForCard = orderA === orderB ? targetIdx + 1 : orderB;
    const nextOrderForNeighbor = orderA === orderB ? idx + 1 : orderA;

    setReorderingId(card.id);
    try {
      await Promise.all([
        api(`/api/team-cards/${card.id}`, {
          method: 'PUT',
          body: JSON.stringify({ sort_order: nextOrderForCard }),
        }),
        api(`/api/team-cards/${neighbor.id}`, {
          method: 'PUT',
          body: JSON.stringify({ sort_order: nextOrderForNeighbor }),
        }),
      ]);
      refetchAll();
      onNotify(`Urutan card "${card.title}" diperbarui.`);
    } catch (err) {
      onError(extractErrorMessage(err, 'Gagal mengubah urutan card.'));
    } finally {
      setReorderingId(null);
    }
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
            display_config: buildDisplayConfig(),
            sort_order: Number(cardSortOrder) || 0,
            is_active: cardIsActive,
          }),
        });
        const createdCard = res.data;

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
              display_config: buildDisplayConfig(),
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
              display_config: buildDisplayConfig(),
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
  const activeStyleSummary = activeCard ? summarizeDisplayConfig(activeCard.display_config) : null;

  const isCardDrawer = drawer.kind === 'new-card' || drawer.kind === 'edit-card';
  const previewLinks: ApiLink[] =
    drawer.kind === 'edit-card' && (grouped[drawer.card.section]?.length ?? 0) > 0
      ? (grouped[drawer.card.section] ?? []).slice(0, 4)
      : drawer.kind === 'new-card' && title.trim()
        ? [
            {
              id: -100,
              section: 'preview',
              title: title.trim(),
              description: description.trim() || null,
              url: '#',
              icon: null,
              badge: badge.trim() || null,
            },
            SAMPLE_PREVIEW_LINKS[1],
          ]
        : SAMPLE_PREVIEW_LINKS;

  const previewCard: ResolvedTeamCard = {
    section:
      drawer.kind === 'edit-card'
        ? drawer.card.section
        : toSectionSlug(cardTitle) || 'kartu_baru',
    title: cardTitle.trim() || 'Judul Kartu Contoh',
    description:
      cardDescription.trim() ||
      'Ringkasan singkat isi kartu akan tampil di sini pada halaman tim.',
    sortOrder: Number(cardSortOrder) || 1,
    links: previewLinks,
    fromDbCard: true,
    hasExplicitSpan: true,
    displayConfig: buildDisplayConfig(),
  };

  const canReorder = !search.trim();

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
                <p className="text-sm font-medium text-[#1C1C1C] dark:text-[#F0F6FC]">
                  Tidak ada card yang cocok dengan &quot;{search}&quot;
                </p>
                <Button size="sm" variant="outline" onClick={() => setSearch('')}>
                  Reset Pencarian
                </Button>
              </>
            ) : (
              <>
                <p className="text-sm font-medium text-[#1C1C1C] dark:text-[#F0F6FC]">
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
          <div className="lg:col-span-4 rounded-[24px] bg-white dark:bg-[#111B2E] p-2.5 shadow-sm ring-1 ring-black/5 dark:ring-white/10 space-y-1">
            <div className="px-3 py-2 flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold text-[#6B6B6B] dark:text-[#8EA3C0]">
                Daftar Card ({cardDefs.length})
              </p>
              {canReorder && dbCards.length > 1 && (
                <p className="text-[10.5px] text-[#6B6B6B] dark:text-[#8EA3C0]">
                  Gunakan ↑↓ untuk urutkan
                </p>
              )}
            </div>
            <div className="space-y-1 max-h-[540px] overflow-y-auto pr-0.5">
              {cardDefs.map((card) => {
                const count = (grouped[card.section] ?? []).length;
                const isSelected = activeCard?.section === card.section;
                const dbIdx = dbCards.findIndex((c) => c.id === card.id);
                const showOrderButtons = canReorder && card.id > 0 && dbIdx >= 0 && dbCards.length > 1;
                const styleTag = summarizeDisplayConfig(card.display_config);

                return (
                  <div
                    key={card.section}
                    className={cn(
                      'rounded-2xl transition-[background-color,border-color,color,box-shadow] duration-150 flex items-center gap-1 pr-1.5',
                      isSelected
                        ? 'bg-[#E8F3FF] dark:bg-[#132945] text-[#0A58CA] dark:text-[#7DD3FC] ring-1 ring-[#0B63CE]/25 dark:ring-[#2294F2]/30'
                        : 'bg-transparent text-[#1C1C1C] dark:text-[#F0F6FC] hover:bg-[#F5F5F5] dark:hover:bg-white/[0.06]'
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedSection(card.section)}
                      className="flex-1 min-w-0 text-left px-3.5 py-3 flex items-start justify-between gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] dark:focus-visible:ring-[#60A5FA] rounded-2xl"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <p className="text-[13.5px] font-semibold leading-snug truncate">
                            {card.title}
                          </p>
                          {card.is_active === false && (
                            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#E6E6E6] dark:bg-white/10 text-[#6B6B6B] dark:text-[#8EA3C0] shrink-0">
                              Nonaktif
                            </span>
                          )}
                        </div>
                        <p
                          className={cn(
                            'text-[11.5px] line-clamp-1',
                            isSelected
                              ? 'text-[#0A58CA]/80 dark:text-[#7DD3FC]/80'
                              : 'text-[#6B6B6B] dark:text-[#8EA3C0]'
                          )}
                        >
                          {card.description || `section: ${card.section}`}
                        </p>
                        {styleTag && (
                          <p
                            className={cn(
                              'text-[10.5px] font-medium truncate',
                              isSelected
                                ? 'text-[#0A58CA]/90 dark:text-[#7DD3FC]/90'
                                : 'text-[#0A58CA] dark:text-[#60A5FA]'
                            )}
                          >
                            {styleTag}
                          </p>
                        )}
                      </div>
                      <span
                        className={cn(
                          'shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums',
                          isSelected
                            ? 'bg-[#0B63CE] dark:bg-[#60A5FA] text-white dark:text-[#080D18]'
                            : 'bg-[#F0F0F0] dark:bg-white/10 text-[#3D3D3D] dark:text-[#C5D4E8]'
                        )}
                      >
                        {count}
                      </span>
                    </button>

                    {showOrderButtons && (
                      <div className="flex flex-col shrink-0 gap-0.5">
                        <button
                          type="button"
                          disabled={dbIdx === 0 || reorderingId !== null}
                          onClick={() => handleReorderCard(card, 'up')}
                          aria-label={`Geser ${card.title} ke atas`}
                          title="Geser ke atas"
                          className="p-1 rounded-lg text-[#525252] dark:text-[#C5D4E8] hover:bg-black/10 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
                        >
                          <ArrowUp aria-hidden="true" className="size-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={dbIdx === dbCards.length - 1 || reorderingId !== null}
                          onClick={() => handleReorderCard(card, 'down')}
                          aria-label={`Geser ${card.title} ke bawah`}
                          title="Geser ke bawah"
                          className="p-1 rounded-lg text-[#525252] dark:text-[#C5D4E8] hover:bg-black/10 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
                        >
                          <ArrowDown aria-hidden="true" className="size-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detail: Isi Card Terpilih */}
          {activeCard && (
            <Card key={activeCard.section} className="lg:col-span-8">
              <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 border-b border-[#E6E6E6] dark:border-white/10 pb-4">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="text-[18px]">{activeCard.title}</CardTitle>
                    <Badge variant="secondary" className="tabular-nums">
                      {activeCardItems.length} item
                    </Badge>
                    {activeStyleSummary && (
                      <Badge
                        variant="outline"
                        className="text-[11px] text-[#0A58CA] dark:text-[#7DD3FC] border-[#0B63CE]/25 dark:border-[#2294F2]/30"
                      >
                        {activeStyleSummary}
                      </Badge>
                    )}
                    {activeCard.is_active === false && (
                      <Badge variant="outline" className="text-[#6B6B6B]">
                        Nonaktif
                      </Badge>
                    )}
                  </div>
                  <CardDescription>
                    {activeCard.description ||
                      `Grup tautan (${activeCard.section}) pada halaman ${team.name}.`}
                  </CardDescription>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openEditCard(activeCard)}
                    title="Edit judul, tampilan, keterangan, urutan, dan status card"
                  >
                    <Pencil className="size-3.5" />
                    <span>Edit & Gaya</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDeleteCard(activeCard, activeCardItems.length)}
                    title="Hapus card beserta seluruh tautan di dalamnya"
                    className="text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-700"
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
                  <div className="rounded-2xl bg-[#F5F5F5] dark:bg-white/[0.04] py-10 px-4 text-center space-y-3">
                    <p className="text-sm font-medium text-[#1C1C1C] dark:text-[#F0F6FC]">
                      Belum ada tautan di card ini
                    </p>
                    <p className="text-xs text-[#6B6B6B] dark:text-[#8EA3C0] max-w-sm mx-auto">
                      Tambahkan tautan dokumen, spreadsheet, atau aplikasi kerja untuk ditampilkan
                      pada halaman {team.name}.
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
                  <div className="divide-y divide-[#E6E6E6] dark:divide-white/10 rounded-2xl border border-[#E6E6E6] dark:border-white/10 overflow-hidden">
                    {activeCardItems.map((item) => (
                      <div
                        key={item.id}
                        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 bg-white dark:bg-[#111B2E] hover:bg-[#F0F6FE] dark:hover:bg-white/[0.04] transition-colors"
                      >
                        <div className="min-w-0 space-y-1 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-semibold text-[13.5px] text-[#1C1C1C] dark:text-[#F0F6FC] leading-snug">
                              {item.title}
                            </p>
                            {item.badge && (
                              <Badge variant="outline" className="text-[10.5px]">
                                {item.badge}
                              </Badge>
                            )}
                          </div>
                          {item.description && (
                            <p className="text-xs text-[#6B6B6B] dark:text-[#8EA3C0] line-clamp-1">
                              {item.description}
                            </p>
                          )}
                          <div className="font-mono text-[11.5px] truncate">
                            {/^https?:\/\//i.test(item.url) ? (
                              <a
                                href={safeHref(item.url)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[#0A58CA] dark:text-[#7DD3FC] hover:underline max-w-full"
                              >
                                <span className="truncate">{item.url}</span>
                                <ExternalLink className="size-3 shrink-0" />
                              </a>
                            ) : (
                              <span className="text-[#6B6B6B] dark:text-[#8EA3C0]">{item.url}</span>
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
                            <Pencil className="size-4 text-[#3D3D3D] dark:text-[#C5D4E8]" />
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
                                  clearApiQueryCache();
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

      {/* Modal Form & Live Preview */}
      <Sheet
        open={drawer.kind !== 'closed'}
        onClose={closeDrawer}
        className={isCardDrawer ? 'max-w-3xl' : undefined}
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
            ? 'Atur judul, tata letak, dan gaya kartu sekaligus lihat pratinjau langsung.'
            : drawer.kind === 'edit-card'
              ? 'Sesuaikan judul, lebar, warna, tata letak tautan, ikon, dan urutan tampil.'
              : 'Perubahan langsung tersimpan ke database REST API.'
        }
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          {isCardDrawer && (
            <>
              {/* Live Preview */}
              <div className="rounded-2xl bg-[#F4F7FB] dark:bg-[#0E1626] border border-[#E6E6E6] dark:border-white/10 p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#0A58CA] dark:text-[#7DD3FC]">
                    Pratinjau Langsung
                  </p>
                  <span className="text-[11px] text-[#6B6B6B] dark:text-[#8EA3C0] tabular-nums">
                    {SPAN_TAG[cardSpan]} · {VARIANT_TAG[cardVariant]} · {STYLE_TAG[cardItemStyle]}
                  </span>
                </div>
                <div
                  className={cn(
                    'mx-auto w-full transition-[max-width] duration-200',
                    cardSpan === 'third' && 'max-w-sm',
                    cardSpan === 'half' && 'max-w-xl'
                  )}
                >
                  <DynamicTeamCardItem card={previewCard} preview />
                </div>
                {drawer.kind === 'edit-card' &&
                  (grouped[drawer.card.section]?.length ?? 0) === 0 && (
                    <p className="text-[11px] text-[#6B6B6B] dark:text-[#8EA3C0]">
                      Menampilkan 2 tautan contoh karena card ini belum memiliki tautan.
                    </p>
                  )}
              </div>

              {/* Identitas Kartu */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="sheet-card-title">Judul Card</Label>
                  <Input
                    id="sheet-card-title"
                    required
                    value={cardTitle}
                    onChange={(e) => setCardTitle(e.target.value)}
                    placeholder="Contoh: Materi Rapat 2026"
                  />
                  {drawer.kind === 'new-card' && cardTitle.trim() && (
                    <p className="text-[11px] font-mono text-slate-500 dark:text-[#8EA3C0]">
                      section: {toSectionSlug(cardTitle) || '-'}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="sheet-card-desc">Keterangan Card (Opsional)</Label>
                  <Input
                    id="sheet-card-desc"
                    value={cardDescription}
                    onChange={(e) => setCardDescription(e.target.value)}
                    placeholder="Deskripsi singkat isi card"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="sheet-card-kicker">Label Atas / Kicker (Opsional)</Label>
                  <Input
                    id="sheet-card-kicker"
                    maxLength={80}
                    value={cardKicker}
                    onChange={(e) => setCardKicker(e.target.value)}
                    placeholder="Contoh: Seksi 01 · Arsip"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="sheet-card-badge">Badge Pojok (Opsional)</Label>
                  <Input
                    id="sheet-card-badge"
                    maxLength={40}
                    value={cardBadgeText}
                    onChange={(e) => setCardBadgeText(e.target.value)}
                    placeholder="Contoh: UTAMA / BARU"
                  />
                </div>
              </div>

              {/* Preset Tata Letak & Gaya */}
              <div className="space-y-4 pt-3 border-t border-[#E6E6E6] dark:border-white/10">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#1C1C1C] dark:text-[#F0F6FC]">
                    Kustomisasi Tata Letak & Gaya
                  </p>
                  <button
                    type="button"
                    onClick={() => resetStyleFields(null)}
                    className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#0A58CA] dark:text-[#7DD3FC] hover:underline cursor-pointer"
                  >
                    <RotateCcw aria-hidden="true" className="size-3" />
                    <span>Reset ke Default</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Lebar Kartu */}
                  <div className="space-y-1.5">
                    <Label>Lebar Kartu (Desktop)</Label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {SPAN_CHOICES.map((opt) => {
                        const active = cardSpan === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setCardSpan(opt.value)}
                            className={cn(
                              'rounded-xl px-2.5 py-2 text-left transition-colors cursor-pointer ring-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]',
                              active
                                ? 'bg-[#E8F3FF] dark:bg-[#132945] text-[#0A58CA] dark:text-[#7DD3FC] ring-[#0B63CE]/40 dark:ring-[#2294F2]/45'
                                : 'bg-white dark:bg-[#111B2E] text-[#1C1C1C] dark:text-[#F0F6FC] ring-black/10 dark:ring-white/10 hover:bg-[#F5F5F5] dark:hover:bg-white/[0.06]'
                            )}
                          >
                            <span className="block text-[12px] font-semibold">{opt.label}</span>
                            <span className="block text-[10.5px] opacity-75">{opt.hint}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Gaya Kartu */}
                  <div className="space-y-1.5">
                    <Label>Warna / Gaya Kartu</Label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {VARIANT_CHOICES.map((opt) => {
                        const active = cardVariant === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setCardVariant(opt.value)}
                            className={cn(
                              'rounded-xl px-2 py-2 flex flex-col items-center gap-1.5 transition-colors cursor-pointer ring-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]',
                              active
                                ? 'bg-[#E8F3FF] dark:bg-[#132945] text-[#0A58CA] dark:text-[#7DD3FC] ring-[#0B63CE]/40 dark:ring-[#2294F2]/45'
                                : 'bg-white dark:bg-[#111B2E] text-[#1C1C1C] dark:text-[#F0F6FC] ring-black/10 dark:ring-white/10 hover:bg-[#F5F5F5] dark:hover:bg-white/[0.06]'
                            )}
                          >
                            <span
                              aria-hidden="true"
                              className={cn('size-4 rounded-full', opt.swatch)}
                            />
                            <span className="text-[11px] font-semibold">{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Tata Letak Tautan */}
                <div className="space-y-1.5">
                  <Label>Tata Letak Tautan</Label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {ITEM_STYLE_CHOICES.map((opt) => {
                      const active = cardItemStyle === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setCardItemStyle(opt.value)}
                          className={cn(
                            'rounded-xl px-3 py-2 text-left transition-colors cursor-pointer ring-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]',
                            active
                              ? 'bg-[#E8F3FF] dark:bg-[#132945] text-[#0A58CA] dark:text-[#7DD3FC] ring-[#0B63CE]/40 dark:ring-[#2294F2]/45'
                              : 'bg-white dark:bg-[#111B2E] text-[#1C1C1C] dark:text-[#F0F6FC] ring-black/10 dark:ring-white/10 hover:bg-[#F5F5F5] dark:hover:bg-white/[0.06]'
                          )}
                        >
                          <span className="block text-[12px] font-semibold">{opt.label}</span>
                          <span className="block text-[10.5px] opacity-75">{opt.hint}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Ikon Kartu */}
                <div className="space-y-1.5">
                  <Label>Ikon Header Kartu</Label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                    {ICON_CHOICES.map((key) => {
                      const meta = TEAM_CARD_ICON_META[key];
                      const IconComp = meta.Icon;
                      const active = cardIcon === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setCardIcon(key)}
                          className={cn(
                            'rounded-xl px-2 py-2 flex flex-col items-center gap-1 text-center transition-colors cursor-pointer ring-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]',
                            active
                              ? 'bg-[#E8F3FF] dark:bg-[#132945] text-[#0A58CA] dark:text-[#7DD3FC] ring-[#0B63CE]/40 dark:ring-[#2294F2]/45'
                              : 'bg-white dark:bg-[#111B2E] text-[#1C1C1C] dark:text-[#F0F6FC] ring-black/10 dark:ring-white/10 hover:bg-[#F5F5F5] dark:hover:bg-white/[0.06]'
                          )}
                        >
                          {IconComp ? (
                            <IconComp aria-hidden="true" className="size-4" />
                          ) : (
                            <span
                              aria-hidden="true"
                              className="size-4 rounded-full border border-dashed border-current opacity-50"
                            />
                          )}
                          <span className="text-[10.5px] font-medium leading-tight line-clamp-1">
                            {key === 'none' ? 'Kosong' : meta.label.split(' ')[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Warna Ikon */}
                {cardIcon !== 'none' && (
                  <div className="space-y-1.5">
                    <Label>Warna Ikon</Label>
                    <div className="flex flex-wrap gap-1.5">
                      {ICON_TONE_CHOICES.map((opt) => {
                        const active = cardIconTone === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setCardIconTone(opt.value)}
                            className={cn(
                              'rounded-full px-3 py-1.5 inline-flex items-center gap-2 text-[12px] font-medium transition-colors cursor-pointer ring-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]',
                              active
                                ? 'bg-[#E8F3FF] dark:bg-[#132945] text-[#0A58CA] dark:text-[#7DD3FC] ring-[#0B63CE]/40 dark:ring-[#2294F2]/45'
                                : 'bg-white dark:bg-[#111B2E] text-[#1C1C1C] dark:text-[#F0F6FC] ring-black/10 dark:ring-white/10 hover:bg-[#F5F5F5] dark:hover:bg-white/[0.06]'
                            )}
                          >
                            <span
                              aria-hidden="true"
                              className={cn('size-3 rounded-full', opt.swatch)}
                            />
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center pt-1">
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
                  <div className="sm:pt-5">
                    <Switch
                      checked={cardShowCount}
                      onCheckedChange={setCardShowCount}
                      label="Tampilkan jumlah tautan"
                    />
                  </div>
                  <div className="sm:pt-5">
                    <Switch
                      checked={cardIsActive}
                      onCheckedChange={setCardIsActive}
                      label="Tampilkan di Halaman"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {drawer.kind === 'new-card' && (
            <div className="pt-3 border-t border-[#E6E6E6] dark:border-white/10 space-y-3">
              <p className="text-xs font-semibold text-[#6B6B6B] dark:text-[#8EA3C0]">
                Tautan Pertama (Opsional)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="sheet-title">Nama / Judul Item</Label>
                  <Input
                    id="sheet-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Kosongkan jika card kosong dulu"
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
                <div className="space-y-1.5">
                  <Label htmlFor="sheet-badge">Badge Item (Opsional)</Label>
                  <Input
                    id="sheet-badge"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    placeholder="UTAMA / BARU / PDF"
                  />
                </div>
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

          <div className="pt-3 flex items-center justify-end gap-2 border-t border-[#E6E6E6] dark:border-white/10">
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
