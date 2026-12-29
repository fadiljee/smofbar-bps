import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  ChevronDown,
  ChevronUp,
  Layers,
  ListOrdered,
  Search,
} from 'lucide-react';
import { formatNumberId, formatPercentId } from '../../lib/format';
import type { ApiSocialSurvey } from '../../types';
import { Input } from '../ui/input';
import { SelectField } from '../ui/select';

export interface SocialSurveyOverviewPanelProps {
  surveys: ApiSocialSurvey[];
  activeId: number | null;
  onSelectSurvey: (surveyId: number) => void;
  isArchiveView?: boolean;
}

function progressBarClass(pct: number): string {
  if (pct >= 100) return 'bg-[#0B63CE]';
  if (pct >= 50) return 'bg-[#B45309]';
  return 'bg-[#B91C1C]';
}

function isSurveyCompleted(survey: ApiSocialSurvey): boolean {
  const stats = survey.stats;
  return Boolean(stats && stats.total_target > 0 && stats.percent_realisasi >= 100);
}

export function SocialSurveyOverviewPanel({
  surveys,
  activeId,
  onSelectSurvey,
  isArchiveView = false,
}: SocialSurveyOverviewPanelProps) {
  const [expanded, setExpanded] = useState(true);
  const [stateFilter, setStateFilter] = useState<'all' | 'progress' | 'done'>('all');
  const [sortBy, setSortBy] = useState<'asc' | 'desc' | 'order'>('asc');
  const [periodFilter, setPeriodFilter] = useState('');
  const [query, setQuery] = useState('');

  const totals = useMemo(() => {
    let completed = 0;
    let totalSls = 0;
    let totalTarget = 0;
    let totalRealisasi = 0;

    for (const s of surveys) {
      const st = s.stats;
      if (isSurveyCompleted(s)) completed += 1;
      totalSls += st?.total_sls ?? 0;
      totalTarget += st?.total_target ?? 0;
      totalRealisasi += st?.total_realisasi ?? 0;
    }

    const totalSurveys = surveys.length;
    const inProgress = totalSurveys - completed;
    const combinedPct = totalTarget > 0 ? (totalRealisasi / totalTarget) * 100 : 0;

    return {
      totalSurveys,
      completed,
      inProgress,
      totalSls,
      totalTarget,
      totalRealisasi,
      combinedPct,
    };
  }, [surveys]);

  const surveyIdsKey = useMemo(() => surveys.map((s) => s.id).join(','), [surveys]);

  useEffect(() => {
    setPeriodFilter('');
    setQuery('');
  }, [surveyIdsKey, isArchiveView]);

  const periodOptions = useMemo(() => {
    const unique = new Set<string>();
    for (const s of surveys) {
      const p = (s.period ?? '').trim();
      if (p) unique.add(p);
    }
    if (unique.size < 2) return [];
    return [
      { value: '', label: 'Semua Periode' },
      ...Array.from(unique)
        .toSorted((a, b) => a.localeCompare(b, 'id'))
        .map((p) => ({ value: p, label: p })),
    ];
  }, [surveys]);

  const filteredSurveys = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = surveys.filter((s) => {
      const done = isSurveyCompleted(s);
      if (stateFilter === 'done' && !done) return false;
      if (stateFilter === 'progress' && done) return false;
      if (periodFilter && (s.period ?? '').trim() !== periodFilter) return false;
      if (q) {
        const hay = `${s.name} ${s.code} ${s.period ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'order') {
      return list.toSorted((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
    }

    return list.toSorted((a, b) => {
      const pa = a.stats?.percent_realisasi ?? 0;
      const pb = b.stats?.percent_realisasi ?? 0;
      if (pa !== pb) {
        return sortBy === 'asc' ? pa - pb : pb - pa;
      }
      return a.name.localeCompare(b.name, 'id');
    });
  }, [surveys, stateFilter, periodFilter, query, sortBy]);

  if (surveys.length <= 1) {
    return null;
  }

  return (
    <div className="rounded-[20px] bg-[#F4F7FB] border border-[#DCE5F0] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="size-8 rounded-xl bg-[#E8F3FF] text-[#0A58CA] inline-flex items-center justify-center shrink-0">
            <Layers aria-hidden="true" className="size-4" />
          </span>
          <div className="min-w-0">
            <h3 className="text-[15px] font-semibold text-[#0F172A] truncate">
              {isArchiveView
                ? `Perbandingan ${totals.totalSurveys} kegiatan arsip`
                : `Perbandingan ${totals.totalSurveys} kegiatan survei`}
            </h3>
            <p className="text-[12px] text-[#526075]">
              Pilih salah satu kartu untuk membuka detail grafik dan tabel
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="min-h-11 sm:min-h-9 px-3.5 rounded-xl bg-white border border-[#DCE5F0] text-[12px] font-semibold text-[#334155] hover:text-[#0A58CA] inline-flex items-center gap-1.5 transition-colors shrink-0"
        >
          <span>{expanded ? 'Sembunyikan' : 'Tampilkan'}</span>
          {expanded ? (
            <ChevronUp aria-hidden="true" className="size-3.5" />
          ) : (
            <ChevronDown aria-hidden="true" className="size-3.5" />
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl bg-white border border-[#DCE5F0] px-3.5 py-3">
          <p className="text-[12px] font-medium text-[#526075]">
            {isArchiveView ? 'Kegiatan arsip' : 'Kegiatan aktif'}
          </p>
          <p className="mt-1 text-[20px] font-semibold text-[#0F172A] tabular-nums leading-tight">
            {totals.totalSurveys}{' '}
            <span className="text-[12px] font-normal text-[#526075]">
              ({totals.inProgress} berjalan)
            </span>
          </p>
        </div>

        <div className="rounded-xl bg-white border border-[#DCE5F0] px-3.5 py-3">
          <p className="text-[12px] font-medium text-[#526075]">Kegiatan tuntas</p>
          <p className="mt-1 text-[20px] font-semibold text-[#0F172A] tabular-nums leading-tight">
            {totals.completed}{' '}
            <span className="text-[12px] font-normal text-[#526075]">
              / {totals.totalSurveys} selesai
            </span>
          </p>
        </div>

        <div className="rounded-xl bg-[#E8F3FF] border border-[#93C5FD] px-3.5 py-3">
          <p className="text-[12px] font-medium text-[#0A58CA]">Capaian gabungan</p>
          <p className="mt-1 text-[20px] font-semibold text-[#0A58CA] tabular-nums leading-tight">
            {formatPercentId(totals.combinedPct, 1)}
          </p>
        </div>

        <div className="rounded-xl bg-white border border-[#DCE5F0] px-3.5 py-3">
          <p className="text-[12px] font-medium text-[#526075]">Total sampel</p>
          <p className="mt-1 text-[18px] font-semibold text-[#0F172A] tabular-nums leading-tight">
            {formatNumberId(totals.totalRealisasi)}{' '}
            <span className="text-[12px] font-normal text-[#526075]">
              / {formatNumberId(totals.totalTarget)}
            </span>
          </p>
          <p className="text-[12px] text-[#526075] tabular-nums">
            {formatNumberId(totals.totalSls)} SLS gabungan
          </p>
        </div>
      </div>

      {expanded && (
        <>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: `Semua (${totals.totalSurveys})` },
                  { id: 'progress', label: `Berjalan (${totals.inProgress})` },
                  { id: 'done', label: `Selesai 100% (${totals.completed})` },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={stateFilter === opt.id}
                  onClick={() => setStateFilter(opt.id)}
                  className={`min-h-11 sm:min-h-9 px-3 rounded-xl text-[12px] font-semibold transition-colors ${
                    stateFilter === opt.id
                      ? 'bg-[#0B63CE] text-white'
                      : 'bg-white text-[#334155] border border-[#DCE5F0] hover:bg-[#E8F3FF]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {periodOptions.length > 0 && (
                <div className="w-full sm:w-[160px]">
                  <SelectField
                    aria-label="Filter periode survei sosial"
                    value={periodFilter}
                    onValueChange={setPeriodFilter}
                    className="h-11 sm:h-9 text-[12px]"
                    options={periodOptions}
                  />
                </div>
              )}

              {surveys.length > 4 && (
                <div className="relative w-full sm:w-48">
                  <Search
                    aria-hidden="true"
                    className="size-3.5 text-[#526075] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                  <Input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Cari nama kegiatan"
                    aria-label="Cari kegiatan survei sosial"
                    className="h-11 sm:h-9 bg-white pl-8 pr-3 text-[16px] sm:text-[12px]"
                  />
                </div>
              )}

              <div className="inline-flex items-center rounded-xl bg-[#EDF3FA] p-1 gap-1">
                <button
                  type="button"
                  aria-pressed={sortBy === 'asc'}
                  onClick={() => setSortBy('asc')}
                  className={`min-h-11 sm:min-h-8 px-2.5 rounded-lg text-[12px] font-semibold inline-flex items-center gap-1 transition-colors ${
                    sortBy === 'asc'
                      ? 'bg-white text-[#0A58CA] shadow-xs'
                      : 'text-[#526075]'
                  }`}
                >
                  <ArrowUpNarrowWide aria-hidden="true" className="size-3.5" />
                  <span>Terendah</span>
                </button>
                <button
                  type="button"
                  aria-pressed={sortBy === 'desc'}
                  onClick={() => setSortBy('desc')}
                  className={`min-h-11 sm:min-h-8 px-2.5 rounded-lg text-[12px] font-semibold inline-flex items-center gap-1 transition-colors ${
                    sortBy === 'desc'
                      ? 'bg-white text-[#0A58CA] shadow-xs'
                      : 'text-[#526075]'
                  }`}
                >
                  <ArrowDownWideNarrow aria-hidden="true" className="size-3.5" />
                  <span>Tertinggi</span>
                </button>
                <button
                  type="button"
                  aria-pressed={sortBy === 'order'}
                  onClick={() => setSortBy('order')}
                  className={`min-h-11 sm:min-h-8 px-2.5 rounded-lg text-[12px] font-semibold inline-flex items-center gap-1 transition-colors ${
                    sortBy === 'order'
                      ? 'bg-white text-[#0A58CA] shadow-xs'
                      : 'text-[#526075]'
                  }`}
                >
                  <ListOrdered aria-hidden="true" className="size-3.5" />
                  <span>Urutan</span>
                </button>
              </div>
            </div>
          </div>

          {filteredSurveys.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#C5D1E0] bg-white py-6 px-4 text-center text-[13px] text-[#526075] space-y-2.5">
              <p>Tidak ada kegiatan survei yang cocok dengan filter perbandingan.</p>
              {(stateFilter !== 'all' || periodFilter || query) && (
                <button
                  type="button"
                  onClick={() => {
                    setStateFilter('all');
                    setPeriodFilter('');
                    setQuery('');
                  }}
                  className="btn-white min-h-9 px-3.5 text-[12px] mx-auto"
                >
                  Reset Filter
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
              {filteredSurveys.map((s) => {
                const isActive = s.id === activeId;
                const st = s.stats;
                const pct = st?.percent_realisasi ?? 0;
                const pctApproved = st?.percent_approved ?? 0;
                const realisasi = st?.total_realisasi ?? 0;
                const target = st?.total_target ?? 0;
                const completedSls = st?.completed_sls ?? 0;
                const totalSls = st?.total_sls ?? 0;
                const approved = st?.total_approved ?? 0;
                const isFasih = s.mode === 'fasih';

                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onSelectSurvey(s.id)}
                    className={`text-left rounded-xl p-3.5 border space-y-2.5 transition-colors ${
                      isActive
                        ? 'bg-white border-[#0B63CE] ring-2 ring-[#0B63CE]/20'
                        : 'bg-white border-[#DCE5F0] hover:border-[#7A8CA3]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex flex-wrap items-center gap-1.5">
                        <span className="text-[13px] font-semibold text-[#0F172A] truncate max-w-full">
                          {s.name}
                        </span>
                        {s.period && (
                          <span className="rounded-full bg-[#EDF3FA] px-2 py-0.5 text-[12px] font-medium text-[#526075] shrink-0">
                            {s.period}
                          </span>
                        )}
                        {isFasih && (
                          <span className="rounded-full bg-[#E8F3FF] px-2 py-0.5 text-[12px] font-semibold text-[#0A58CA] shrink-0">
                            FASIH
                          </span>
                        )}
                      </div>
                      <span className="text-[14px] font-semibold text-[#0F172A] tabular-nums shrink-0">
                        {formatPercentId(pct, 1)}
                      </span>
                    </div>

                    <div className="relative h-2.5 w-full rounded-full bg-[#DCE5F0] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${progressBarClass(pct)}`}
                        style={{ width: `${Math.min(100, pct)}%` }}
                      />
                      {isFasih && approved > 0 && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 rounded-full bg-[#0F766E]"
                          style={{ width: `${Math.min(100, pctApproved)}%` }}
                        />
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[12px] text-[#526075] tabular-nums">
                      <span className="truncate">
                        {formatNumberId(realisasi)}/{formatNumberId(target)} sampel ·{' '}
                        {completedSls}/{totalSls} SLS
                        {isFasih ? ` · Approved ${formatPercentId(pctApproved, 0)}` : ''}
                      </span>
                      {isActive && (
                        <span className="rounded-full bg-[#E8F3FF] px-2 py-0.5 text-[12px] font-semibold text-[#0A58CA] shrink-0">
                          Aktif
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
