import React, { useMemo, useState } from 'react';
import {
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  ChevronDown,
  ChevronUp,
  Layers,
  ListOrdered,
  Search,
} from 'lucide-react';
import type { ApiSocialSurvey } from '../../types';
import { SelectField } from '../ui/select';

export interface SocialSurveyOverviewPanelProps {
  surveys: ApiSocialSurvey[];
  activeId: number | null;
  onSelectSurvey: (surveyId: number) => void;
}

function progressBarClass(pct: number): string {
  if (pct >= 100) return 'bg-[#0B63CE] dark:bg-[#60A5FA]';
  if (pct >= 50) return 'bg-[#D97706] dark:bg-[#F59E0B]';
  return 'bg-[#E11D48] dark:bg-[#FB7185]';
}

function isSurveyCompleted(survey: ApiSocialSurvey): boolean {
  const stats = survey.stats;
  return Boolean(stats && stats.total_target > 0 && stats.percent_realisasi >= 100);
}

export function SocialSurveyOverviewPanel({
  surveys,
  activeId,
  onSelectSurvey,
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
        .sort((a, b) => a.localeCompare(b, 'id'))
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
      return [...list].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
    }

    return [...list].sort((a, b) => {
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
    <div className="rounded-[22px] bg-[#F4F7FB] dark:bg-[#0E1626] ring-1 ring-slate-900/5 dark:ring-white/10 p-4 sm:p-5 space-y-4">
      {/* Header + Collapse */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="size-8 rounded-xl bg-[#E8F3FF] dark:bg-[#132945] text-[#0A58CA] dark:text-[#7DD3FC] inline-flex items-center justify-center shrink-0">
            <Layers aria-hidden="true" className="size-4" />
          </span>
          <div className="min-w-0">
            <h3 className="text-[14.5px] font-semibold text-[#0F172A] dark:text-[#F0F6FC] truncate">
              Perbandingan Semua Kegiatan ({totals.totalSurveys} Survei)
            </h3>
            <p className="text-[11.5px] text-[#526075] dark:text-[#8EA3C0]">
              Ringkasan lintas kegiatan. Klik salah satu kartu untuk membuka detail grafik &amp; tabel.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="min-h-9 px-3 rounded-full bg-white dark:bg-[#17233B] ring-1 ring-black/8 dark:ring-white/12 text-[12px] font-semibold text-[#334155] dark:text-[#C5D4E8] hover:text-[#0A58CA] dark:hover:text-[#7DD3FC] inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
        >
          <span>{expanded ? 'Sembunyikan' : 'Tampilkan'}</span>
          {expanded ? (
            <ChevronUp aria-hidden="true" className="size-3.5" />
          ) : (
            <ChevronDown aria-hidden="true" className="size-3.5" />
          )}
        </button>
      </div>

      {/* Aggregate KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl bg-white dark:bg-[#111B2E] border border-[#DCE5F0] dark:border-[#233350] px-3.5 py-3">
          <p className="text-[11px] font-medium text-[#526075] dark:text-[#8EA3C0]">
            Kegiatan Aktif
          </p>
          <p className="mt-1 text-[20px] font-bold text-[#0F172A] dark:text-[#F0F6FC] tabular-nums leading-tight">
            {totals.totalSurveys}{' '}
            <span className="text-[11px] font-normal text-[#526075] dark:text-[#8EA3C0]">
              ({totals.inProgress} berjalan)
            </span>
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#111B2E] border border-[#DCE5F0] dark:border-[#233350] px-3.5 py-3">
          <p className="text-[11px] font-medium text-[#526075] dark:text-[#8EA3C0]">
            Kegiatan Tuntas
          </p>
          <p className="mt-1 text-[20px] font-bold text-[#0F172A] dark:text-[#F0F6FC] tabular-nums leading-tight">
            {totals.completed}{' '}
            <span className="text-[11px] font-normal text-[#526075] dark:text-[#8EA3C0]">
              / {totals.totalSurveys} · Selesai 100%
            </span>
          </p>
        </div>

        <div className="rounded-2xl bg-[#E8F3FF]/80 dark:bg-[#132945]/85 border border-[#0B63CE]/20 dark:border-[#60A5FA]/32 px-3.5 py-3">
          <p className="text-[11px] font-medium text-[#0A58CA] dark:text-[#7DD3FC]">
            Capaian Gabungan
          </p>
          <p className="mt-1 text-[20px] font-bold text-[#0A58CA] dark:text-[#7DD3FC] tabular-nums leading-tight">
            {totals.combinedPct.toFixed(1)}%
          </p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#111B2E] border border-[#DCE5F0] dark:border-[#233350] px-3.5 py-3">
          <p className="text-[11px] font-medium text-[#526075] dark:text-[#8EA3C0]">
            Total Sampel
          </p>
          <p className="mt-1 text-[17px] sm:text-[18px] font-bold text-[#0F172A] dark:text-[#F0F6FC] tabular-nums leading-tight">
            {totals.totalRealisasi.toLocaleString('id-ID')}{' '}
            <span className="text-[11px] font-normal text-[#526075] dark:text-[#8EA3C0]">
              / {totals.totalTarget.toLocaleString('id-ID')}
            </span>
          </p>
          <p className="text-[10.5px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
            {totals.totalSls.toLocaleString('id-ID')} SLS gabungan
          </p>
        </div>
      </div>

      {expanded && (
        <>
          {/* Filter & Sort Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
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
                  className={`min-h-8 px-3 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer ${
                    stateFilter === opt.id
                      ? 'bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18]'
                      : 'bg-white dark:bg-[#17233B] text-[#334155] dark:text-[#C5D4E8] ring-1 ring-black/6 dark:ring-white/10 hover:bg-[#E8F3FF] dark:hover:bg-[#132945]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {periodOptions.length > 0 && (
                <div className="min-w-[148px]">
                  <SelectField
                    aria-label="Filter periode survei sosial"
                    value={periodFilter}
                    onValueChange={setPeriodFilter}
                    className="h-8 text-[12px]"
                    options={periodOptions}
                  />
                </div>
              )}

              {surveys.length > 4 && (
                <div className="relative w-full sm:w-48">
                  <Search
                    aria-hidden="true"
                    className="size-3.5 text-[#526075] dark:text-[#8EA3C0] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Cari nama kegiatan..."
                    aria-label="Cari kegiatan survei sosial"
                    className="w-full h-8 rounded-full bg-white dark:bg-[#17233B] ring-1 ring-black/8 dark:ring-white/12 focus-visible:ring-2 focus-visible:ring-[#0B63CE] dark:focus-visible:ring-[#60A5FA] focus-visible:outline-none pl-8 pr-3 text-[12px] text-[#0F172A] dark:text-[#F0F6FC]"
                  />
                </div>
              )}

              <div className="inline-flex items-center rounded-full bg-[#EDF3FA] dark:bg-[#17233B] p-0.5">
                <button
                  type="button"
                  aria-pressed={sortBy === 'asc'}
                  onClick={() => setSortBy('asc')}
                  className={`min-h-7 px-2.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                    sortBy === 'asc'
                      ? 'bg-white dark:bg-[#233350] text-[#0A58CA] dark:text-[#7DD3FC] shadow-xs'
                      : 'text-[#526075] dark:text-[#8EA3C0]'
                  }`}
                >
                  <ArrowUpNarrowWide aria-hidden="true" className="size-3" />
                  <span>Terendah</span>
                </button>
                <button
                  type="button"
                  aria-pressed={sortBy === 'desc'}
                  onClick={() => setSortBy('desc')}
                  className={`min-h-7 px-2.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                    sortBy === 'desc'
                      ? 'bg-white dark:bg-[#233350] text-[#0A58CA] dark:text-[#7DD3FC] shadow-xs'
                      : 'text-[#526075] dark:text-[#8EA3C0]'
                  }`}
                >
                  <ArrowDownWideNarrow aria-hidden="true" className="size-3" />
                  <span>Tertinggi</span>
                </button>
                <button
                  type="button"
                  aria-pressed={sortBy === 'order'}
                  onClick={() => setSortBy('order')}
                  className={`min-h-7 px-2.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                    sortBy === 'order'
                      ? 'bg-white dark:bg-[#233350] text-[#0A58CA] dark:text-[#7DD3FC] shadow-xs'
                      : 'text-[#526075] dark:text-[#8EA3C0]'
                  }`}
                >
                  <ListOrdered aria-hidden="true" className="size-3" />
                  <span>Urutan</span>
                </button>
              </div>
            </div>
          </div>

          {/* Comparison Bar Cards */}
          {filteredSurveys.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#DCE5F0] dark:border-[#233350] bg-white/60 dark:bg-[#111B2E]/60 py-6 px-4 text-center text-[12.5px] text-[#526075] dark:text-[#8EA3C0]">
              Tidak ada kegiatan survei yang cocok dengan filter perbandingan.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[320px] overflow-y-auto pr-1">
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
                    className={`text-left rounded-2xl p-3.5 border space-y-2.5 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-white dark:bg-[#132945] border-[#0B63CE] dark:border-[#60A5FA] ring-2 ring-[#0B63CE]/20 dark:ring-[#60A5FA]/25'
                        : 'bg-white dark:bg-[#111B2E] border-[#DCE5F0] dark:border-[#233350] hover:border-[#0B63CE]/40 dark:hover:border-[#60A5FA]/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex flex-wrap items-center gap-1.5">
                        <span className="text-[13px] font-semibold text-[#0F172A] dark:text-[#F0F6FC] truncate max-w-full">
                          {s.name}
                        </span>
                        {s.period && (
                          <span className="rounded-full bg-[#EDF3FA] dark:bg-[#17233B] px-2 py-0.5 text-[10px] font-medium text-[#526075] dark:text-[#8EA3C0] shrink-0">
                            {s.period}
                          </span>
                        )}
                        {isFasih && (
                          <span className="rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-500/35 px-2 py-0.5 text-[10px] font-semibold text-sky-700 dark:text-sky-300 shrink-0">
                            FASIH
                          </span>
                        )}
                      </div>
                      <span className="text-[13.5px] font-bold text-[#0F172A] dark:text-[#F0F6FC] tabular-nums shrink-0">
                        {pct.toFixed(1)}%
                      </span>
                    </div>

                    <div className="relative h-2.5 w-full rounded-full bg-[#E6EDF5] dark:bg-[#17233B] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-[width] duration-300 ${progressBarClass(pct)}`}
                        style={{ width: `${Math.min(100, pct)}%` }}
                      />
                      {isFasih && approved > 0 && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 rounded-full bg-[#10B981]/55 dark:bg-[#6EE7B7]/45"
                          style={{ width: `${Math.min(100, pctApproved)}%` }}
                        />
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
                      <span className="truncate">
                        {realisasi.toLocaleString('id-ID')}/{target.toLocaleString('id-ID')} sampel ·{' '}
                        {completedSls}/{totalSls} SLS
                        {isFasih ? ` · Appr ${pctApproved.toFixed(0)}%` : ''}
                      </span>
                      {isActive && (
                        <span className="rounded-full bg-[#E8F3FF] dark:bg-[#0D6EFD]/30 px-2 py-0.5 text-[10px] font-semibold text-[#0A58CA] dark:text-[#7DD3FC] shrink-0">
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
