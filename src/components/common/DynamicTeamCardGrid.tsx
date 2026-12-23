import React from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Building2,
  ClipboardList,
  FileSpreadsheet,
  FolderOpen,
  Globe,
  Map,
  Megaphone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { formatSectionTitle, ResolvedTeamCard } from '../../lib/pageCards';
import { cn, safeHref } from '../../lib/utils';
import {
  ApiLink,
  TeamCardIconKey,
  TeamCardItemStyle,
  TeamCardSpan,
  TeamCardVariant,
} from '../../types';
import { LiquidGlassIcon } from '../ui/liquid-glass-icon';
import { ApiLinkButton } from './ApiStateFeedback';

export const TEAM_CARD_ICON_META: Record<
  TeamCardIconKey,
  {
    label: string;
    Icon?: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;
  }
> = {
  none: { label: 'Tanpa Ikon' },
  folder: { label: 'Folder', Icon: FolderOpen },
  spreadsheet: { label: 'Tabel', Icon: FileSpreadsheet },
  chart: { label: 'Grafik', Icon: BarChart3 },
  users: { label: 'Tim / SDM', Icon: Users },
  map: { label: 'Peta / Wilayah', Icon: Map },
  shield: { label: 'Kepatuhan / ZI', Icon: ShieldCheck },
  globe: { label: 'Portal / Web', Icon: Globe },
  megaphone: { label: 'Humas / Publikasi', Icon: Megaphone },
  clipboard: { label: 'Arsip / Daftar', Icon: ClipboardList },
  book: { label: 'Panduan / Materi', Icon: BookOpen },
  building: { label: 'Organisasi', Icon: Building2 },
};

const SPAN_CLASS: Record<TeamCardSpan, string> = {
  full: 'md:col-span-2 lg:col-span-6',
  half: 'md:col-span-1 lg:col-span-3',
  third: 'md:col-span-1 lg:col-span-2',
};

const VARIANT_CLASS: Record<TeamCardVariant, string> = {
  default:
    'bg-white text-[#0F172A] shadow-sm ring-1 ring-slate-900/6 hover:shadow-[0_12px_32px_-8px_rgba(15,23,42,0.10),0_2px_6px_rgba(15,23,42,0.04)]',
  mint:
    'bg-[#EEF6FF] text-[#0F172A] shadow-sm ring-1 ring-[#0B63CE]/20 hover:shadow-[0_12px_32px_-8px_rgba(11,99,206,0.14),0_2px_6px_rgba(15,23,42,0.04)]',
  dark:
    'bg-[#0F1E36] text-white shadow-md ring-1 ring-white/12 hover:shadow-[0_14px_34px_-10px_rgba(8,13,24,0.48)]',
  outline:
    'bg-transparent text-[#0F172A] border border-dashed border-[#0B63CE]/40 hover:border-[#0B63CE]/70 hover:bg-white/70',
};

function renderLinkItem({
  link,
  card,
  variant,
  itemStyle,
  getLinkVariant,
  preview,
}: {
  link: ApiLink;
  card: ResolvedTeamCard;
  variant: TeamCardVariant;
  itemStyle: TeamCardItemStyle;
  getLinkVariant?: (link: ApiLink, card: ResolvedTeamCard) => 'primary' | 'sunken' | 'gold';
  preview?: boolean;
}) {
  const isDark = variant === 'dark';
  const href = preview ? '#' : safeHref(link.url);
  const isExternal = !preview && /^https?:\/\//i.test(href);
  const handlePreviewClick = preview
    ? (e: React.MouseEvent<HTMLAnchorElement>) => e.preventDefault()
    : !isExternal && href.startsWith('#')
      ? (e: React.MouseEvent<HTMLAnchorElement>) => e.preventDefault()
      : undefined;

  if (itemStyle === 'pills') {
    if (isDark) {
      return (
        <a
          key={link.id}
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          title={link.description || link.title}
          tabIndex={preview ? -1 : undefined}
          onClick={handlePreviewClick}
          className="group inline-flex items-center gap-2 rounded-full min-h-11 px-4 py-2 text-[13px] font-semibold bg-white/12 hover:bg-[#38BDF8] text-white hover:text-[#08101F] ring-1 ring-white/22 hover:ring-[#7DD3FC]/60 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1E36]"
        >
          <span className="flex flex-col text-left leading-snug min-w-0">
            <span>{link.title}</span>
            {link.description && (
              <span className="text-[12px] font-normal mt-0.5 line-clamp-1 text-white/80 group-hover:text-[#08101F]/80">
                {link.description}
              </span>
            )}
          </span>
          {link.badge && (
            <span className="text-[12px] font-semibold px-2 py-0.5 rounded-full bg-white/15 group-hover:bg-black/10 tabular-nums shrink-0">
              {link.badge}
            </span>
          )}
          <ArrowUpRight aria-hidden="true" className="size-3.5 opacity-85 shrink-0" />
        </a>
      );
    }

    const buttonVariant = getLinkVariant
      ? getLinkVariant(link, card)
      : variant === 'mint'
        ? 'primary'
        : 'sunken';

    if (preview) {
      return (
        <span key={link.id} className="pointer-events-none inline-flex">
          <ApiLinkButton link={link} variant={buttonVariant} />
        </span>
      );
    }

    return <ApiLinkButton key={link.id} link={link} variant={buttonVariant} />;
  }

  if (itemStyle === 'grid') {
    return (
      <a
        key={link.id}
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        tabIndex={preview ? -1 : undefined}
        onClick={handlePreviewClick}
        className={cn(
          'group rounded-2xl px-4 py-3.5 flex flex-col gap-2 min-h-[76px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA]',
          isDark
            ? 'bg-white/[0.08] hover:bg-white/[0.14] ring-1 ring-white/14 text-white'
            : 'bg-[#F4F7FB] hover:bg-[#E8F3FF] ring-1 ring-slate-900/5 hover:ring-[#0B63CE]/30 text-[#0F172A]'
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <span
            className={cn(
              'text-[13.5px] font-semibold leading-snug break-words',
              isDark
                ? 'text-white group-hover:text-[#7DD3FC]'
                : 'text-[#0F172A] group-hover:text-[#0A58CA]'
            )}
          >
            {link.title}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className={cn(
              'size-4 shrink-0 mt-0.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
              isDark ? 'text-[#7DD3FC]' : 'text-[#0A58CA]'
            )}
          />
        </div>
        {(link.description || link.badge) && (
          <div className="mt-auto flex flex-wrap items-center gap-2">
            {link.badge && (
              <span
                className={cn(
                  'text-[12px] font-semibold px-2 py-0.5 rounded-full tabular-nums shrink-0',
                  isDark
                    ? 'bg-white/15 text-[#BAE6FD]'
                    : 'bg-white text-[#0A58CA] ring-1 ring-black/6'
                )}
              >
                {link.badge}
              </span>
            )}
            {link.description && (
              <p
                className={cn(
                  'text-[12px] leading-relaxed line-clamp-2',
                  isDark ? 'text-white/80' : 'text-[#526075]'
                )}
              >
                {link.description}
              </p>
            )}
          </div>
        )}
      </a>
    );
  }

  if (itemStyle === 'compact') {
    return (
      <a
        key={link.id}
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        tabIndex={preview ? -1 : undefined}
        onClick={handlePreviewClick}
        className={cn(
          'group px-2.5 py-2.5 rounded-xl flex items-center justify-between gap-3 min-h-[44px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA]',
          isDark ? 'hover:bg-white/[0.08] text-white' : 'hover:bg-[#F4F7FB] text-[#0F172A]'
        )}
      >
        <div className="min-w-0 flex items-center gap-2">
          <span
            className={cn(
              'text-[13.5px] font-medium truncate',
              isDark
                ? 'text-white group-hover:text-[#7DD3FC]'
                : 'text-[#0F172A] group-hover:text-[#0A58CA]'
            )}
          >
            {link.title}
          </span>
          {link.badge && (
            <span
              className={cn(
                'text-[12px] font-semibold px-2 py-0.5 rounded-full tabular-nums shrink-0',
                isDark ? 'bg-white/15 text-[#BAE6FD]' : 'bg-[#E8F3FF] text-[#0A58CA]'
              )}
            >
              {link.badge}
            </span>
          )}
        </div>
        <ArrowUpRight
          aria-hidden="true"
          className={cn(
            'size-3.5 shrink-0 opacity-80 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
            isDark ? 'text-[#7DD3FC]' : 'text-[#0A58CA]'
          )}
        />
      </a>
    );
  }

  return (
    <a
      key={link.id}
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      tabIndex={preview ? -1 : undefined}
      onClick={handlePreviewClick}
      className={cn(
        'group rounded-2xl px-4 py-3 flex items-center justify-between gap-3 min-h-[44px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA]',
        isDark
          ? 'bg-white/[0.08] hover:bg-white/[0.14] ring-1 ring-white/14 text-white'
          : 'bg-[#F4F7FB] hover:bg-[#E8F3FF] ring-1 ring-slate-900/5 hover:ring-[#0B63CE]/30 text-[#0F172A]'
      )}
    >
      <div className="min-w-0 space-y-0.5">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={cn(
              'text-[14px] font-semibold break-words',
              isDark
                ? 'text-white group-hover:text-[#7DD3FC]'
                : 'text-[#0F172A] group-hover:text-[#0A58CA]'
            )}
          >
            {link.title}
          </span>
          {link.badge && (
            <span
              className={cn(
                'text-[12px] font-semibold px-2 py-0.5 rounded-full tabular-nums shrink-0',
                isDark
                  ? 'bg-white/15 text-[#BAE6FD]'
                  : 'bg-white text-[#0A58CA] ring-1 ring-black/6'
              )}
            >
              {link.badge}
            </span>
          )}
        </div>
        {link.description && (
          <p
            className={cn(
              'text-[12.5px] leading-relaxed break-words',
              isDark ? 'text-white/80' : 'text-[#526075]'
            )}
          >
            {link.description}
          </p>
        )}
      </div>
      <ArrowUpRight
        aria-hidden="true"
        className={cn(
          'size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
          isDark ? 'text-[#7DD3FC]' : 'text-[#0A58CA]'
        )}
      />
    </a>
  );
}

export function DynamicTeamCardItem({
  card,
  isLoneCard = false,
  getLinkVariant,
  preview = false,
}: {
  card: ResolvedTeamCard;
  isLoneCard?: boolean;
  getLinkVariant?: (link: ApiLink, card: ResolvedTeamCard) => 'primary' | 'sunken' | 'gold';
  preview?: boolean;
}) {
  const cfg = card.displayConfig ?? {};
  const span: TeamCardSpan = cfg.span ?? 'half';
  const variant: TeamCardVariant = cfg.variant ?? 'default';
  const itemStyle: TeamCardItemStyle = cfg.item_style ?? 'pills';
  const iconKey: TeamCardIconKey = cfg.icon ?? 'none';
  const IconComp = iconKey !== 'none' ? TEAM_CARD_ICON_META[iconKey]?.Icon : undefined;
  const iconTone = cfg.icon_tone ?? (variant === 'dark' ? 'teal' : 'mint');
  const showCount = cfg.show_count !== false;
  const isDark = variant === 'dark';

  const kicker = cfg.kicker || formatSectionTitle(card.section);
  const spanClass = preview
    ? 'w-full'
    : isLoneCard && !card.hasExplicitSpan
      ? 'md:col-span-2 lg:col-span-6'
      : SPAN_CLASS[span];

  return (
    <article
      className={cn(
        'rounded-[28px] p-6 sm:p-7 flex flex-col gap-4 h-full min-w-0 transition-[box-shadow,border-color,background-color] duration-200',
        VARIANT_CLASS[variant],
        spanClass
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {IconComp && (
            <LiquidGlassIcon tone={iconTone} size="md">
              <IconComp aria-hidden="true" className="size-4.5" />
            </LiquidGlassIcon>
          )}
          <div className="min-w-0">
            <p
              className={cn(
                isDark ? 'text-[12px] font-semibold text-[#BAE6FD]' : 'label-kartu'
              )}
            >
              {kicker}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-1.5 shrink-0">
          {cfg.badge_text && (
            <span
              className={cn(
                'rounded-full px-2.5 py-0.5 text-[12px] font-semibold shrink-0',
                isDark
                  ? 'bg-[#38BDF8]/20 text-[#BAE6FD] ring-1 ring-[#38BDF8]/35'
                  : 'bg-[#E8F3FF] text-[#0A58CA] ring-1 ring-[#0B63CE]/20'
              )}
            >
              {cfg.badge_text}
            </span>
          )}
          {showCount && (
            <span
              className={cn(
                isDark
                  ? 'rounded-full px-2.5 py-1 text-[12px] font-semibold tabular-nums shrink-0 bg-white/10 text-white ring-1 ring-white/15'
                  : 'chip tabular-nums shrink-0'
              )}
            >
              {card.links.length} {card.countLabel || 'tautan'}
            </span>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <h2
          className={cn(
            'text-[20px] font-semibold tracking-tight leading-snug',
            isDark ? 'text-white' : 'text-[#0F172A]'
          )}
        >
          {card.title}
        </h2>
        {card.description && (
          <p
            className={cn(
              'text-[14px] leading-relaxed',
              isDark ? 'text-white/80' : 'text-[#334155]'
            )}
          >
            {card.description}
          </p>
        )}
      </div>

      <div
        className={cn(
          'mt-auto pt-2 w-full',
          itemStyle === 'pills' && 'flex flex-wrap gap-2.5 items-start',
          itemStyle === 'list' && 'flex flex-col gap-2.5',
          itemStyle === 'grid' && 'grid grid-cols-1 sm:grid-cols-2 gap-2.5',
          itemStyle === 'compact' &&
            (isDark
              ? 'flex flex-col divide-y divide-white/12'
              : 'flex flex-col divide-y divide-[#DCE5F0]')
        )}
      >
        {card.links.length > 0 ? (
          card.links.map((link) =>
            renderLinkItem({
              link,
              card,
              variant,
              itemStyle,
              getLinkVariant,
              preview,
            })
          )
        ) : (
          <p
            className={cn(
              'text-[13px]',
              isDark ? 'text-white/75' : 'text-[#526075]'
            )}
          >
            Belum ada tautan pada kartu ini.
          </p>
        )}
      </div>
    </article>
  );
}

export function DynamicTeamCardGrid({
  cards,
  getLinkVariant,
  className,
}: {
  cards: ResolvedTeamCard[];
  getLinkVariant?: (link: ApiLink, card: ResolvedTeamCard) => 'primary' | 'sunken' | 'gold';
  className?: string;
}) {
  if (cards.length === 0) return null;
  const isLoneCard = cards.length === 1;

  return (
    <div className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 w-full', className)}>
      {cards.map((card) => (
        <DynamicTeamCardItem
          key={card.section}
          card={card}
          isLoneCard={isLoneCard}
          getLinkVariant={getLinkVariant}
        />
      ))}
    </div>
  );
}
