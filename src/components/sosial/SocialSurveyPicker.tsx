import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Archive,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Search,
  X,
} from 'lucide-react';
import { formatPercentId } from '../../lib/format';
import { cn } from '../../lib/utils';
import type { ApiSocialSurvey } from '../../types';
import { Input } from '../ui/input';
import { SelectField } from '../ui/select';

export type SurveyScopeTab = 'active' | 'archived';

const YEAR_PATTERN = /\b((?:19|20)\d{2})\b/;

export function extractSurveyYear(survey: ApiSocialSurvey): string | null {
  const candidates = [survey.period, survey.name, survey.code];
  for (const text of candidates) {
    if (!text) continue;
    const match = text.match(YEAR_PATTERN);
    if (match?.[1]) return match[1];
  }
  return null;
}

export function collectSurveyYears(surveys: ApiSocialSurvey[]): string[] {
  const unique = new Set<string>();
  for (const survey of surveys) {
    const year = extractSurveyYear(survey);
    if (year) unique.add(year);
  }
  return Array.from(unique).toSorted((a, b) => b.localeCompare(a));
}

export interface SocialSurveyScopeBarProps {
  scope: SurveyScopeTab;
  onScopeChange: (scope: SurveyScopeTab) => void;
  activeCount: number;
  archivedCount: number;
  showScopeTabs: boolean;
  years: string[];
  selectedYear: string;
  onYearChange: (year: string) => void;
  className?: string;
}

export function SocialSurveyScopeBar({
  scope,
  onScopeChange,
  activeCount,
  archivedCount,
  showScopeTabs,
  years,
  selectedYear,
  onYearChange,
  className,
}: SocialSurveyScopeBarProps) {
  const scopeId = useId();
  const showYearFilter = years.length >= 2;
  if (!showScopeTabs && !showYearFilter) {
    return null;
  }

  return (
    <div className={cn('flex flex-wrap items-center justify-between gap-2.5', className)}>
      {showScopeTabs ? (
        <div
          role="tablist"
          aria-label="Filter status kegiatan survei"
          className="inline-flex items-center gap-1 rounded-xl bg-[#EDF3FA] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={scope === 'active'}
            onClick={() => onScopeChange('active')}
            className={cn(
              'relative overflow-hidden min-h-11 sm:min-h-9 px-3 rounded-lg text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA]',
              scope === 'active'
                ? 'text-white'
                : 'text-[#334155] hover:bg-white/70 hover:text-[#0A58CA]'
            )}
          >
            {scope === 'active' && (
              <motion.span
                layoutId={`survey-scope-pill-${scopeId}`}
                aria-hidden="true"
                transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                className="absolute inset-0 rounded-lg bg-[#0B63CE] shadow-xs"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <span>Aktif</span>
              <span
                className={cn(
                  'px-1.5 py-0.5 rounded-full text-[11px] tabular-nums',
                  scope === 'active' ? 'bg-[#084FB0] text-white' : 'bg-white text-[#334155]'
                )}
              >
                {activeCount}
              </span>
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={scope === 'archived'}
            onClick={() => onScopeChange('archived')}
            className={cn(
              'relative overflow-hidden min-h-11 sm:min-h-9 px-3 rounded-lg text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA]',
              scope === 'archived'
                ? 'text-white'
                : 'text-[#334155] hover:bg-white/70 hover:text-[#0F172A]'
            )}
          >
            {scope === 'archived' && (
              <motion.span
                layoutId={`survey-scope-pill-${scopeId}`}
                aria-hidden="true"
                transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                className="absolute inset-0 rounded-lg bg-[#334155] shadow-xs"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <Archive aria-hidden="true" className="size-3.5 shrink-0" />
              <span>Arsip</span>
              <span
                className={cn(
                  'px-1.5 py-0.5 rounded-full text-[11px] tabular-nums',
                  scope === 'archived' ? 'bg-white/20 text-white' : 'bg-white text-[#526075]'
                )}
              >
                {archivedCount}
              </span>
            </span>
          </button>
        </div>
      ) : (
        <div />
      )}

      {showYearFilter && (
        <div className="w-[152px] shrink-0">
          <SelectField
            aria-label="Filter tahun kegiatan survei"
            value={selectedYear}
            onValueChange={onYearChange}
            className="h-11 sm:h-9 text-[12.5px] font-semibold"
            options={[
              { value: '', label: 'Semua Tahun' },
              ...years.map((year) => ({ value: year, label: `Tahun ${year}` })),
            ]}
          />
        </div>
      )}
    </div>
  );
}

export interface SocialSurveyComboboxProps {
  surveys: ApiSocialSurvey[];
  activeId: number | null;
  onSelectSurvey: (surveyId: number) => void;
  pillThreshold?: number;
  ariaLabel?: string;
  className?: string;
}

export function SocialSurveyCombobox({
  surveys,
  activeId,
  onSelectSurvey,
  pillThreshold = 4,
  ariaLabel = 'Pilih kegiatan survei sosial',
  className,
}: SocialSurveyComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const listboxId = useId();

  const activeIdx = useMemo(
    () => surveys.findIndex((s) => s.id === activeId),
    [surveys, activeId]
  );
  const activeSurvey = activeIdx >= 0 ? surveys[activeIdx] : surveys[0] ?? null;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return surveys;
    return surveys.filter((s) => {
      const hay = `${s.name} ${s.code} ${s.period ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [surveys, query]);

  useEffect(() => {
    if (!open) return;
    setHighlightedIndex(0);
    const frame = window.requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
    const onPointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node | null)) {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setHighlightedIndex((prev) => {
      if (filtered.length === 0) return 0;
      return Math.min(prev, filtered.length - 1);
    });
  }, [open, filtered.length]);

  useEffect(() => {
    if (!open || filtered.length === 0) return;
    optionRefs.current[highlightedIndex]?.scrollIntoView({ block: 'nearest' });
  }, [open, highlightedIndex, filtered.length]);

  if (surveys.length === 0) {
    return null;
  }

  if (surveys.length <= pillThreshold) {
    return (
      <div
        className={cn('flex flex-wrap gap-2', className)}
        role="tablist"
        aria-label={ariaLabel}
      >
        {surveys.map((s) => {
          const active = s.id === activeId;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectSurvey(s.id)}
              className={cn(
                'min-h-11 sm:min-h-10 px-4 py-1.5 rounded-xl text-[13px] font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA]',
                active
                  ? 'bg-[#0B63CE] text-white'
                  : 'bg-[#EDF3FA] hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA]'
              )}
            >
              <span>{s.name}</span>
              {!s.is_active && (
                <span
                  className={cn(
                    'px-1.5 py-0.5 rounded-full text-[11px] font-medium',
                    active ? 'bg-white/20 text-white' : 'bg-white text-[#526075]'
                  )}
                >
                  Arsip
                </span>
              )}
              {s.stats && (
                <span
                  className={cn(
                    'px-2 py-0.5 rounded-full text-[12px] tabular-nums',
                    active ? 'bg-[#084FB0] text-white' : 'bg-white text-[#0A58CA]'
                  )}
                >
                  {formatPercentId(s.stats.percent_realisasi, 1)}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  const safeIdx = activeIdx >= 0 ? activeIdx : 0;

  const closePopover = (restoreFocus = false) => {
    setOpen(false);
    setQuery('');
    if (restoreFocus) {
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    }
  };

  const handleChoose = (surveyId: number) => {
    onSelectSurvey(surveyId);
    closePopover(true);
  };

  const handlePopoverKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closePopover(true);
      return;
    }
    if (filtered.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setHighlightedIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setHighlightedIndex(filtered.length - 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filtered[highlightedIndex];
      if (target) handleChoose(target.id);
    }
  };

  return (
    <div className={cn('flex flex-wrap items-center gap-2.5', className)}>
      <div ref={containerRef} className="relative flex-1 min-w-[240px] max-w-md">
        <button
          ref={triggerRef}
          type="button"
          role="combobox"
          aria-label={ariaLabel}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls={listboxId}
          onClick={() => setOpen((prev) => !prev)}
          onKeyDown={(e) => {
            if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
              e.preventDefault();
              setOpen(true);
            }
          }}
          className="flex h-11 sm:h-10 w-full items-center justify-between gap-2 rounded-[12px] border border-[#7A8CA3] bg-[#F4F7FB] px-3.5 text-[13px] font-semibold text-[#0F172A] transition-[background-color,border-color,box-shadow] hover:bg-[#EAF1F9] focus-visible:outline-none focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF] focus-visible:bg-white cursor-pointer"
        >
          <span className="flex items-center gap-2 min-w-0 flex-1 text-left">
            <span className="truncate">{activeSurvey?.name ?? 'Pilih survei'}</span>
            {activeSurvey?.period && (
              <span className="hidden sm:inline-flex rounded-full bg-white border border-[#DCE5F0] px-2 py-0.5 text-[11px] font-medium text-[#526075] shrink-0">
                {activeSurvey.period}
              </span>
            )}
            {activeSurvey && !activeSurvey.is_active && (
              <span className="inline-flex rounded-full bg-[#E2E8F0] px-2 py-0.5 text-[11px] font-medium text-[#334155] shrink-0">
                Arsip
              </span>
            )}
          </span>
          <span className="flex items-center gap-2 shrink-0">
            {activeSurvey?.stats && (
              <span className="rounded-full bg-[#E8F3FF] px-2 py-0.5 text-[12px] font-semibold text-[#0A58CA] tabular-nums">
                {formatPercentId(activeSurvey.stats.percent_realisasi, 1)}
              </span>
            )}
            <ChevronsUpDown aria-hidden="true" className="size-4 text-[#526075]" />
          </span>
        </button>

        {open && (
          <div
            onKeyDown={handlePopoverKeyDown}
            className="absolute left-0 top-full mt-1.5 z-50 w-full min-w-[280px] sm:min-w-[360px] max-w-[92vw] rounded-[14px] border border-[#DCE5F0] bg-white text-[#0F172A] shadow-[0_12px_32px_-8px_rgba(15,23,42,0.16)] overflow-hidden"
          >
            <div className="p-2 border-b border-[#DCE5F0] bg-[#F8FAFC]">
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="size-4 text-[#526075] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <Input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setHighlightedIndex(0);
                  }}
                  placeholder="Cari nama, kode, atau periode survei..."
                  aria-label="Cari kegiatan survei"
                  className="h-10 sm:h-9 pl-9 pr-8 text-[14px] sm:text-[13px] bg-white"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Bersihkan pencarian survei"
                    onClick={() => {
                      setQuery('');
                      setHighlightedIndex(0);
                      searchInputRef.current?.focus();
                    }}
                    className="size-7 rounded-md text-[#526075] hover:text-[#0F172A] hover:bg-[#EDF3FA] inline-flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    <X aria-hidden="true" className="size-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div
              id={listboxId}
              role="listbox"
              aria-label={ariaLabel}
              className="max-h-72 overflow-y-auto p-1.5 space-y-0.5"
            >
              {filtered.length === 0 ? (
                <p className="py-6 px-3 text-center text-[13px] text-[#526075]">
                  Tidak ada survei yang cocok dengan &ldquo;{query.trim()}&rdquo;.
                </p>
              ) : (
                filtered.map((s, idx) => {
                  const selected = s.id === activeId;
                  const highlighted = idx === highlightedIndex;
                  const meta = [
                    s.period,
                    s.mode === 'fasih' ? 'FASIH' : null,
                    !s.is_active ? 'Arsip' : null,
                  ]
                    .filter(Boolean)
                    .join(' · ');

                  return (
                    <button
                      key={s.id}
                      ref={(el) => {
                        optionRefs.current[idx] = el;
                      }}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onMouseEnter={() => setHighlightedIndex(idx)}
                      onClick={() => handleChoose(s.id)}
                      className={cn(
                        'w-full rounded-[8px] px-2.5 py-2 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer',
                        highlighted
                          ? 'bg-[#E8F3FF] text-[#0A58CA]'
                          : 'text-[#0F172A] hover:bg-[#F4F7FB]'
                      )}
                    >
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            'block text-[13px] truncate',
                            selected ? 'font-semibold text-[#0A58CA]' : 'font-medium'
                          )}
                        >
                          {s.name}
                        </span>
                        {meta && (
                          <span className="block text-[11.5px] text-[#526075] truncate">
                            {meta}
                          </span>
                        )}
                      </span>
                      <span className="flex items-center gap-2 shrink-0">
                        {s.stats && (
                          <span className="text-[12px] font-semibold tabular-nums text-[#0A58CA]">
                            {formatPercentId(s.stats.percent_realisasi, 1)}
                          </span>
                        )}
                        <Check
                          aria-hidden="true"
                          className={cn(
                            'size-4 text-[#0A58CA]',
                            selected ? 'opacity-100' : 'opacity-0'
                          )}
                        />
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {query.trim() !== '' && (
              <div className="px-3 py-1.5 border-t border-[#DCE5F0] bg-[#F8FAFC] text-[11.5px] text-[#526075] tabular-nums">
                Menampilkan {filtered.length} dari {surveys.length} survei
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          aria-label="Kegiatan sebelumnya"
          onClick={() => {
            const prevIdx = (safeIdx - 1 + surveys.length) % surveys.length;
            onSelectSurvey(surveys[prevIdx].id);
          }}
          className="btn-white size-11 sm:size-9 p-0"
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
        </button>
        <span className="px-2 text-[12px] font-semibold text-[#526075] tabular-nums">
          {safeIdx + 1} / {surveys.length}
        </span>
        <button
          type="button"
          aria-label="Kegiatan berikutnya"
          onClick={() => {
            const nextIdx = (safeIdx + 1) % surveys.length;
            onSelectSurvey(surveys[nextIdx].id);
          }}
          className="btn-white size-11 sm:size-9 p-0"
        >
          <ChevronRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  );
}
