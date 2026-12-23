import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Download,
  MapPin,
  RotateCcw,
  Search,
} from 'lucide-react';
import { useApiQuery } from '../../hooks';
import { formatNumberId, formatPercentId } from '../../lib/format';
import { exportSocialSurveyToExcel } from '../../lib/socialSurveyExcel';
import { ApiSocialSurvey, ApiSocialSurveyDetailResponse } from '../../types';
import { ApiErrorCard } from '../common/ApiStateFeedback';
import { StatusBadge } from '../ui/badge';
import { LiquidGlassIcon } from '../ui/liquid-glass-icon';
import { SelectField } from '../ui/select';
import { Skeleton } from '../ui/skeleton';
import { SocialSurveyCharts } from './SocialSurveyCharts';
import { SocialSurveyOverviewPanel } from './SocialSurveyOverviewPanel';

function progressBarColor(pct: number): string {
  if (pct >= 100) return 'bg-[#0B63CE]';
  if (pct >= 50) return 'bg-[#B45309]';
  return 'bg-[#B91C1C]';
}

export function SocialSurveyMonitoringSection() {
  const surveysRes = useApiQuery<{ data: ApiSocialSurvey[] }>('/api/sosial/surveys');
  const surveys = surveysRes.data?.data ?? [];

  const [selectedId, setSelectedId] = useState<number | null>(null);
  const activeId = selectedId ?? surveys[0]?.id ?? null;
  const activeSurvey = useMemo(
    () => surveys.find((s) => s.id === activeId) ?? surveys[0] ?? null,
    [surveys, activeId]
  );
  const activeIdx = useMemo(
    () => surveys.findIndex((s) => s.id === activeId),
    [surveys, activeId]
  );

  const detailRes = useApiQuery<{ data: ApiSocialSurveyDetailResponse }>(
    activeId ? `/api/sosial/surveys/${activeId}` : null
  );
  const rawDetail = detailRes.data?.data ?? null;
  const detail = rawDetail && rawDetail.survey.id === activeId ? rawDetail : null;
  const isDetailLoading = detailRes.loading && !detail;

  const [search, setSearch] = useState('');
  const [kecFilter, setKecFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'done' | 'progress' | 'none'>('all');
  const hasActiveFilters =
    statusFilter !== 'all' || kecFilter !== '' || search.trim() !== '';

  const handleSelectSurvey = (id: number) => {
    setSelectedId(id);
    setKecFilter('');
    setStatusFilter('all');
    setSearch('');
  };

  const surveyPickerOptions = useMemo(
    () =>
      surveys.map((s) => {
        const pct = s.stats?.percent_realisasi ?? 0;
        const periodPart = s.period ? ` (${s.period})` : '';
        return {
          value: String(s.id),
          label: `${s.name}${periodPart} · ${formatPercentId(pct, 1)}`,
        };
      }),
    [surveys]
  );

  const assignments = detail?.assignments ?? [];
  const summary = detail?.summary;
  const isFasih = detail?.survey.mode === 'fasih';

  const kecamatanOptions = useMemo(() => {
    const set = new Set<string>();
    for (const a of assignments) {
      if (a.kecamatan) set.add(a.kecamatan.toUpperCase());
    }
    return [
      { value: '', label: 'Semua Kecamatan' },
      ...Array.from(set)
        .toSorted((a, b) => a.localeCompare(b, 'id'))
        .map((k) => ({ value: k, label: k })),
    ];
  }, [assignments]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return assignments.filter((a) => {
      if (kecFilter && a.kecamatan.toUpperCase() !== kecFilter) return false;
      if (statusFilter === 'done' && !(a.target > 0 && a.realisasi >= a.target)) return false;
      if (statusFilter === 'progress' && !(a.realisasi > 0 && a.realisasi < a.target)) return false;
      if (statusFilter === 'none' && a.realisasi > 0) return false;
      if (!q) return true;
      return (
        a.ppl_name.toLowerCase().includes(q) ||
        (a.pml_name ?? '').toLowerCase().includes(q) ||
        a.kecamatan.toLowerCase().includes(q) ||
        (a.desa ?? '').toLowerCase().includes(q) ||
        (a.sls_name ?? '').toLowerCase().includes(q) ||
        (a.nks ?? '').toLowerCase().includes(q)
      );
    });
  }, [assignments, kecFilter, statusFilter, search]);

  if (surveysRes.error) {
    return (
      <ApiErrorCard
        message="Gagal memuat daftar kegiatan monitoring Statistik Sosial."
        onRetry={surveysRes.refetch}
      />
    );
  }

  if (surveysRes.loading && !surveysRes.data) {
    return (
      <section className="card p-5 sm:p-6 space-y-4" role="status" aria-label="Memuat monitoring progres mitra">
        <p className="text-[13px] text-[#526075]">Memuat data monitoring progres mitra...</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-[80px] rounded-xl" />
          ))}
        </div>
      </section>
    );
  }

  if (surveys.length === 0) {
    return (
      <section className="card p-6 text-center space-y-1">
        <h2 className="text-[18px] font-semibold text-[#0F172A]">
          Monitoring Progres Mitra
        </h2>
        <p className="text-[14px] text-[#526075]">
          Belum ada kegiatan survei sosial aktif. Ketua Tim Sosial dapat mengimpor data Excel melalui panel Admin.
        </p>
      </section>
    );
  }

  return (
    <section
      aria-label="Monitoring Progres Mitra Statistik Sosial"
      className="card p-4 sm:p-6 flex flex-col gap-5 w-full"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#DCE5F0] pb-4">
        <div className="flex items-start gap-3">
          <LiquidGlassIcon tone="brand" size="md" className="mt-0.5">
            <BarChart3 aria-hidden="true" className="size-5" />
          </LiquidGlassIcon>
          <div className="space-y-1 min-w-0">
            <p className="label-kartu">Monitoring lapangan · Statistik Sosial</p>
            <h2 className="font-display font-semibold text-[#0F172A] text-[20px] sm:text-[22px]">
              Progres Pencacahan &amp; Mitra Survei
            </h2>
            <p className="text-[13px] text-[#526075]">
              Pantauan realisasi target sampel per mitra (PPL/PCL) dan kecamatan berdasarkan pembaruan tim
            </p>
          </div>
        </div>

        {detail && assignments.length > 0 && (
          <button
            type="button"
            onClick={() => exportSocialSurveyToExcel(detail)}
            className="btn-white min-h-11 sm:min-h-10 px-4 text-[13px] shrink-0 gap-2 self-start lg:self-auto"
          >
            <Download aria-hidden="true" className="size-4 text-[#0A58CA]" />
            <span>Ekspor Excel (.xlsx)</span>
          </button>
        )}
      </div>

      <SocialSurveyOverviewPanel
        surveys={surveys}
        activeId={activeId}
        onSelectSurvey={handleSelectSurvey}
      />

      <div className="space-y-2.5">
        {surveys.length <= 4 ? (
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih kegiatan survei sosial">
            {surveys.map((s) => {
              const active = s.id === activeId;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectSurvey(s.id)}
                  className={`min-h-11 sm:min-h-10 px-4 py-1.5 rounded-xl text-[13px] font-semibold inline-flex items-center gap-2 transition-colors ${
                    active
                      ? 'bg-[#0B63CE] text-white'
                      : 'bg-[#EDF3FA] hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA]'
                  }`}
                >
                  <span>{s.name}</span>
                  {s.stats && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[12px] tabular-nums ${
                        active ? 'bg-[#084FB0] text-white' : 'bg-white text-[#0A58CA]'
                      }`}
                    >
                      {formatPercentId(s.stats.percent_realisasi, 1)}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex-1 min-w-[220px] max-w-md">
              <SelectField
                aria-label="Pilih kegiatan survei sosial"
                value={activeId !== null ? String(activeId) : ''}
                onValueChange={(val) => {
                  const nextId = Number(val);
                  if (Number.isFinite(nextId) && nextId > 0) {
                    handleSelectSurvey(nextId);
                  }
                }}
                className="h-11 sm:h-10 text-[13px] font-semibold"
                options={surveyPickerOptions}
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Kegiatan sebelumnya"
                onClick={() => {
                  const prevIdx = (activeIdx - 1 + surveys.length) % surveys.length;
                  handleSelectSurvey(surveys[prevIdx].id);
                }}
                className="btn-white size-11 sm:size-9 p-0 rounded-xl"
              >
                <ChevronLeft aria-hidden="true" className="size-4" />
              </button>
              <span className="px-2 text-[12px] font-semibold text-[#526075] tabular-nums">
                {activeIdx + 1} / {surveys.length}
              </span>
              <button
                type="button"
                aria-label="Kegiatan berikutnya"
                onClick={() => {
                  const nextIdx = (activeIdx + 1) % surveys.length;
                  handleSelectSurvey(surveys[nextIdx].id);
                }}
                className="btn-white size-11 sm:size-9 p-0 rounded-xl"
              >
                <ChevronRight aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>
        )}

        {surveys.length > 1 && activeSurvey && (
          <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#526075]">
            <span>
              Detail kegiatan:{' '}
              <strong className="text-[#0F172A] font-semibold">{activeSurvey.name}</strong>
            </span>
            {activeSurvey.period && (
              <span className="rounded-full bg-[#EDF3FA] px-2.5 py-0.5 text-[12px] font-medium text-[#334155]">
                {activeSurvey.period}
              </span>
            )}
            <span className="rounded-full bg-[#E8F3FF] px-2.5 py-0.5 text-[12px] font-semibold text-[#0A58CA]">
              {activeSurvey.mode === 'fasih' ? 'Mode FASIH' : 'Mode Sederhana'}
            </span>
          </div>
        )}
      </div>

      {detailRes.error && (
        <ApiErrorCard
          message="Gagal memuat rincian progres mitra untuk survei ini."
          onRetry={detailRes.refetch}
        />
      )}

      {isDetailLoading && (
        <div role="status" aria-busy="true" className="space-y-4">
          <p className="text-[13px] text-[#526075]">Memuat rincian kegiatan survei...</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-[88px] rounded-[16px]" />
            ))}
          </div>
          <Skeleton className="h-[240px] rounded-[16px]" />
        </div>
      )}

      {summary && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-[#F4F7FB] border border-[#DCE5F0] p-4 flex items-center gap-3">
              <span className="size-10 rounded-xl bg-white border border-[#DCE5F0] text-[#0A58CA] inline-flex items-center justify-center shrink-0">
                <MapPin aria-hidden="true" className="size-4.5" />
              </span>
              <div>
                <p className="text-[12px] font-medium text-[#526075]">Wilayah sampel</p>
                <p className="text-[22px] font-semibold text-[#0F172A] tabular-nums leading-tight">
                  {formatNumberId(summary.total_sls)}{' '}
                  <span className="text-[12px] font-normal text-[#526075]">SLS</span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F4F7FB] border border-[#DCE5F0] p-4 flex items-center gap-3">
              <span className="size-10 rounded-xl bg-white border border-[#DCE5F0] text-[#0A58CA] inline-flex items-center justify-center shrink-0">
                <ClipboardList aria-hidden="true" className="size-4.5" />
              </span>
              <div>
                <p className="text-[12px] font-medium text-[#526075]">Realisasi / target</p>
                <p className="text-[22px] font-semibold text-[#0F172A] tabular-nums leading-tight">
                  {formatNumberId(summary.total_realisasi)}{' '}
                  <span className="text-[12px] font-normal text-[#526075]">
                    / {formatNumberId(summary.total_target)}
                  </span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#E8F3FF] border border-[#93C5FD] p-4 flex items-center gap-3">
              <span className="size-10 rounded-xl bg-[#0B63CE] text-white inline-flex items-center justify-center shrink-0">
                <BarChart3 aria-hidden="true" className="size-4.5" />
              </span>
              <div>
                <p className="text-[12px] font-medium text-[#0A58CA]">Capaian global</p>
                <p className="text-[22px] font-semibold text-[#0A58CA] tabular-nums leading-tight">
                  {formatPercentId(summary.percent_realisasi, 1)}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F4F7FB] border border-[#DCE5F0] p-4 flex items-center gap-3">
              <span className="size-10 rounded-xl bg-[#D6F5DC] text-[#166534] inline-flex items-center justify-center shrink-0">
                <CheckCircle2 aria-hidden="true" className="size-4.5" />
              </span>
              <div>
                <p className="text-[12px] font-medium text-[#526075]">Selesai 100%</p>
                <p className="text-[22px] font-semibold text-[#0F172A] tabular-nums leading-tight">
                  {summary.completed_count}{' '}
                  <span className="text-[12px] font-normal text-[#526075]">
                    / {summary.total_sls} SLS
                  </span>
                </p>
              </div>
            </div>
          </div>

          {detail && (
            <SocialSurveyCharts
              detail={detail}
              activeStatusFilter={statusFilter}
              activeKecFilter={kecFilter}
              activeSearch={search}
              onSelectStatusFilter={(st) =>
                setStatusFilter((prev) => (prev === st ? 'all' : st))
              }
              onSelectKecFilter={(kec) =>
                setKecFilter((prev) => (prev === kec ? '' : kec))
              }
              onSearchMitra={(name) =>
                setSearch((prev) =>
                  prev.toLowerCase() === name.toLowerCase() ? '' : name
                )
              }
            />
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: `Semua (${assignments.length})` },
                  { id: 'done', label: `Selesai 100% (${summary.completed_count})` },
                  { id: 'progress', label: `Berjalan (${summary.in_progress_count})` },
                  { id: 'none', label: `Belum Mulai (${summary.not_started_count})` },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  aria-pressed={statusFilter === st.id}
                  onClick={() => setStatusFilter(st.id)}
                  className={`min-h-11 sm:min-h-9 px-3 rounded-xl text-[12px] font-semibold transition-colors ${
                    statusFilter === st.id
                      ? 'bg-[#0B63CE] text-white'
                      : 'bg-[#EDF3FA] hover:bg-[#E8F3FF] text-[#334155]'
                  }`}
                >
                  {st.label}
                </button>
              ))}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter('all');
                    setKecFilter('');
                    setSearch('');
                  }}
                  className="min-h-11 sm:min-h-9 px-3 rounded-xl text-[12px] font-semibold inline-flex items-center gap-1.5 bg-[#FDE8E8] text-[#B91C1C] border border-[#B91C1C]/25 hover:bg-[#FECACA] transition-colors"
                >
                  <RotateCcw aria-hidden="true" className="size-3.5" />
                  <span>Reset Filter</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="w-full sm:w-[180px]">
                <SelectField
                  aria-label="Filter kecamatan monitoring"
                  value={kecFilter}
                  onValueChange={setKecFilter}
                  className="h-11 sm:h-9 text-[12.5px]"
                  options={kecamatanOptions}
                />
              </div>
              <div className="relative w-full sm:w-56">
                <Search
                  aria-hidden="true"
                  className="size-4 text-[#526075] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari PPL, PML, atau desa"
                  aria-label="Cari mitra atau wilayah"
                  className="w-full h-11 sm:h-9 bg-[#F4F7FB] border border-[#7A8CA3] focus-visible:border-[#0B63CE] focus-visible:ring-2 focus-visible:ring-[#E8F3FF] focus-visible:bg-white focus-visible:outline-none rounded-xl pl-9 pr-3 text-[16px] sm:text-[13px] text-[#0F172A] placeholder:text-[#526075]"
                />
              </div>
            </div>
          </div>

          <div className="md:hidden space-y-2.5">
            {filteredRows.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#C5D1E0] bg-[#F4F7FB] py-8 px-4 text-center text-[13px] text-[#526075]">
                Tidak ada data mitra yang cocok dengan filter saat ini.
              </div>
            ) : (
              filteredRows.map((a) => (
                <div
                  key={a.id}
                  className="rounded-xl border border-[#DCE5F0] bg-white p-3.5 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-[14px] text-[#0F172A] leading-snug">
                        {a.ppl_name}
                      </p>
                      <p className="text-[12px] text-[#526075]">
                        {a.kecamatan}
                        {a.desa ? ` · ${a.desa}` : ''}
                      </p>
                      <p className="text-[12px] text-[#526075]">
                        {[a.sls_name, a.nks ? `NKS ${a.nks}` : null].filter(Boolean).join(' · ') ||
                          a.sls_code ||
                          '-'}
                      </p>
                    </div>
                    <StatusBadge
                      status={
                        a.percent >= 100
                          ? 'completed'
                          : a.realisasi > 0
                            ? 'in_progress'
                            : 'draft'
                      }
                    >
                      {a.percent >= 100 ? 'Selesai' : a.realisasi > 0 ? 'Berjalan' : 'Belum'}
                    </StatusBadge>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="h-2 flex-1 rounded-full bg-[#DCE5F0] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${progressBarColor(a.percent)}`}
                        style={{ width: `${Math.min(100, a.percent)}%` }}
                      />
                    </div>
                    <span className="text-[12px] font-semibold tabular-nums text-[#0F172A]">
                      {formatPercentId(a.percent, 0)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#526075] tabular-nums">
                    <span>
                      Realisasi: <strong className="text-[#0F172A]">{a.realisasi}</strong> / {a.target}
                      {isFasih ? ` · Approved ${a.approved_count}` : ''}
                    </span>
                    {a.pml_name && <span>PML: {a.pml_name}</span>}
                  </div>
                </div>
              ))
            )}
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-label="Tabel progres pencacahan mitra statistik sosial"
            className="hidden md:block rounded-2xl border border-[#DCE5F0] overflow-x-auto bg-white focus-visible:outline-2 focus-visible:outline-[#0A58CA]"
          >
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#F4F7FB] border-b border-[#DCE5F0] text-[12px] font-semibold text-[#526075]">
                  <th scope="col" className="py-3 px-4">Wilayah (Kecamatan / Desa / SLS)</th>
                  <th scope="col" className="py-3 px-4">Mitra (PPL/PCL)</th>
                  <th scope="col" className="py-3 px-4">Pengawas (PML)</th>
                  <th scope="col" className="py-3 px-4 text-right">Realisasi / Target</th>
                  {isFasih && (
                    <th scope="col" className="py-3 px-4 text-right">Approved PML</th>
                  )}
                  <th scope="col" className="py-3 px-4 w-40">Progres</th>
                  <th scope="col" className="py-3 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE5F0] text-[13px]">
                {filteredRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={isFasih ? 7 : 6}
                      className="py-8 px-4 text-center text-[#526075]"
                    >
                      Tidak ada data mitra yang cocok dengan filter saat ini.
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((a) => (
                    <tr key={a.id} className="hover:bg-[#F4F7FB] transition-colors">
                      <td className="py-3 px-4">
                        <p className="font-semibold text-[#0F172A] leading-snug">
                          {a.kecamatan}
                          {a.desa ? ` · ${a.desa}` : ''}
                        </p>
                        <p className="text-[12px] text-[#526075]">
                          {[a.sls_name, a.nks ? `NKS ${a.nks}` : null].filter(Boolean).join(' · ') ||
                            a.sls_code ||
                            '-'}
                        </p>
                      </td>
                      <td className="py-3 px-4 font-semibold text-[#0F172A]">{a.ppl_name}</td>
                      <td className="py-3 px-4 text-[#334155]">{a.pml_name || '-'}</td>
                      <td className="py-3 px-4 text-right font-semibold tabular-nums text-[#0F172A]">
                        {a.realisasi}{' '}
                        <span className="font-normal text-[#526075]">/ {a.target}</span>
                      </td>
                      {isFasih && (
                        <td className="py-3 px-4 text-right tabular-nums text-[#334155]">
                          {a.approved_count} ({formatPercentId(a.percent_approved, 0)})
                        </td>
                      )}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="h-2 flex-1 rounded-full bg-[#DCE5F0] overflow-hidden">
                            <div
                              className={`h-full rounded-full ${progressBarColor(a.percent)}`}
                              style={{ width: `${Math.min(100, a.percent)}%` }}
                            />
                          </div>
                          <span className="text-[12px] font-semibold tabular-nums w-11 text-right">
                            {formatPercentId(a.percent, 0)}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <StatusBadge
                          status={
                            a.percent >= 100
                              ? 'completed'
                              : a.realisasi > 0
                                ? 'in_progress'
                                : 'draft'
                          }
                        >
                          {a.percent >= 100 ? 'Selesai' : a.realisasi > 0 ? 'Berjalan' : 'Belum'}
                        </StatusBadge>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
