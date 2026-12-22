import { ApiLink, ApiPageDetail, ApiTeamCard, TeamCardDisplayConfig } from '../types';

export interface CardFallbackMeta {
  title?: string;
  description?: string | null;
  kicker?: string;
  countLabel?: string;
  displayConfig?: TeamCardDisplayConfig;
}

export interface ResolvedTeamCard {
  section: string;
  title: string;
  description: string | null;
  sortOrder: number;
  links: ApiLink[];
  fromDbCard: boolean;
  displayConfig: TeamCardDisplayConfig;
  hasExplicitSpan: boolean;
  countLabel?: string;
}

export function formatSectionTitle(section: string | null | undefined): string {
  return String(section ?? '')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function mergeDisplayConfig(
  dbConfig?: TeamCardDisplayConfig | null,
  fallback?: CardFallbackMeta
): { displayConfig: TeamCardDisplayConfig; hasExplicitSpan: boolean } {
  const safeDb = dbConfig ?? {};
  const safeFb = fallback?.displayConfig ?? {};
  const merged: TeamCardDisplayConfig = { ...safeFb, ...safeDb };
  const kicker = safeDb.kicker ?? fallback?.kicker ?? safeFb.kicker;
  if (kicker) {
    merged.kicker = kicker;
  }
  return {
    displayConfig: merged,
    hasExplicitSpan: Boolean(safeDb.span || safeFb.span),
  };
}

/**
 * Resolve metadata (judul & deskripsi) untuk satu section dari `data.cards` DB
 * dengan fallback bila card belum terdaftar di DB.
 */
export function getCardMeta(
  data: ApiPageDetail | null | undefined,
  section: string,
  fallbackTitle?: string,
  fallbackDescription?: string | null
): { title: string; description: string | null; card: ApiTeamCard | null } {
  const card =
    (Array.isArray(data?.cards) ? data.cards : []).find((c) => c?.section === section) ?? null;
  return {
    title: card?.title || fallbackTitle || formatSectionTitle(section),
    description: card ? card.description : (fallbackDescription ?? null),
    card,
  };
}

/**
 * Gabungkan `data.cards` (urutan, judul, deskripsi, display_config, card kosong)
 * dan `data.links` menjadi daftar kartu yang siap dirender.
 *
 * - Kartu yang ada di `data.cards` selalu tampil sesuai `sort_order` meski 0 tautan.
 * - Section tautan yang belum punya entri `team_cards` tetap tampil di akhir agar
 * tidak ada tautan yang hilang.
 * - `excludeSections` dipakai subpage kustom untuk menyaring section yang sudah
 * dirender di blok tata letak khusus.
 */
export function resolvePageCards(
  data: ApiPageDetail | null | undefined,
  options?: {
    excludeSections?: Set<string> | string[];
    fallbackMeta?: Record<string, CardFallbackMeta>;
  }
): ResolvedTeamCard[] {
  const exclude = options?.excludeSections
    ? options.excludeSections instanceof Set
      ? options.excludeSections
      : new Set(options.excludeSections)
    : null;
  const fallbackMeta = options?.fallbackMeta ?? {};

  const linksBySection = data?.links ?? {};
  const dbCards = (Array.isArray(data?.cards) ? data.cards : []).filter(
    (c) => c && typeof c.section === 'string' && c.section !== '' && c.is_active !== false
  );

  const result: ResolvedTeamCard[] = [];
  const seen = new Set<string>();

  for (const card of dbCards) {
    if (exclude?.has(card.section)) continue;
    seen.add(card.section);
    const fb = fallbackMeta[card.section];
    const { displayConfig, hasExplicitSpan } = mergeDisplayConfig(card.display_config, fb);
    result.push({
      section: card.section,
      title: card.title || fb?.title || formatSectionTitle(card.section),
      description: card.description ?? fb?.description ?? null,
      sortOrder: card.sort_order ?? 0,
      links: linksBySection[card.section] ?? [],
      fromDbCard: true,
      displayConfig,
      hasExplicitSpan,
      countLabel: fb?.countLabel,
    });
  }

  let extraOrder = result.length + 1000;
  for (const [section, links] of Object.entries(linksBySection)) {
    if (exclude?.has(section) || seen.has(section)) continue;
    if (!Array.isArray(links) || links.length === 0) continue;
    seen.add(section);
    const fb = fallbackMeta[section];
    const { displayConfig, hasExplicitSpan } = mergeDisplayConfig(null, fb);
    result.push({
      section,
      title: fb?.title || formatSectionTitle(section),
      description: fb?.description ?? null,
      sortOrder: extraOrder++,
      links,
      fromDbCard: false,
      displayConfig,
      hasExplicitSpan,
      countLabel: fb?.countLabel,
    });
  }

  return result;
}
