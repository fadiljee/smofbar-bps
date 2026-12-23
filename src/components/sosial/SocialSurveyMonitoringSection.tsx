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
import { exportSocialSurveyToExcel } from '../../lib/socialSurveyExcel';
import { ApiSocialSurvey, ApiSocialSurveyDetailResponse } from '../../types';
import { StatusBadge } from '../ui/badge';
import { LiquidGlassIcon } from '../ui/liquid-glass-icon';
import { SelectField } from '../ui/select';
import { SocialSurveyCharts } from './SocialSurveyCharts';
import { SocialSurveyOverviewPanel } from './SocialSurveyOverviewPanel';

function progressBarColor(pct: number): string {
  if (pct >= 100) return 'bg-[#0B63CE]';
  if (pct >= 50) return 'bg-[#D97706]';
  return 'bg-[#E11D48]';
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
          label: `${s.name}${periodPart} · ${pct.toFixed(1)}%`,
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
        .sort()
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

  if (surveys.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Monitoring Progres Mitra Statistik Sosial"
      className="card p-6 sm:p-7 flex flex-col gap-5 w-full"
    >
      {/* Header + Export */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E6E6E6] pb-4">
        <div className="flex items-start gap-3.5">
          <LiquidGlassIcon tone="brand" size="lg" className="mt-0.5">
            <BarChart3 aria-hidden="true" className="size-5" />
          </LiquidGlassIcon>
          <div className="space-y-1">
            <p className="label-kartu">Monitoring Lapangan · Statistik Sosial</p>
            <h2 className="font-display font-bold text-[#1C1C1C] text-[22px] sm:text-[24px] tracking-tight">
              Progres Pencacahan &amp; Mitra Survei
            </h2>
            <p className="text-[13px] text-[#6B6B6B]">
              Pantauan realisasi target sampel per mitra (PPL/PCL) dan kecamatan secara real-time.
            </p>
          </div>
        </div>

        {detail && assignments.length > 0 && (
          <button
            type="button"
            onClick={() => exportSocialSurveyToExcel(detail)}
            className="btn-white min-h-10 h-10 px-4 text-[12.5px] shrink-0 cursor-pointer gap-2 self-start lg:self-auto"
          >
            <Download aria-hidden="true" className="size-4 text-[#0A58CA]" />
            <span>Ekspor Excel (.xlsx)</span>
          </button>
        )}
      </div>

      {/* Ringkasan Lintas Kegiatan (otomatis tampil saat > 1 survei aktif) */}
      <SocialSurveyOverviewPanel
        surveys={surveys}
        activeId={activeId}
        onSelectSurvey={handleSelectSurvey}
      />

      {/* Scalable Survey Switcher: tab pills (<=4) atau dropdown + stepper (>4) */}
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
                  className={`min-h-10 sm:min-h-9 px-4 py-1.5 rounded-full text-[12.5px] font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B63CE] text-white'
                      : 'bg-[#EDF3FA] hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA]'
                  }`}
                >
                  <span>{s.name}</span>
                  {s.stats && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] tabular-nums ${
                        active ? 'bg-[#084FB0]/80 text-white' : 'bg-white text-[#0A58CA]'
                      }`}
                    >
                      {s.stats.percent_realisasi.toFixed(1)}%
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
                className="h-10 text-[13px] font-semibold"
                options={surveyPickerOptions}
              />
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label="Kegiatan sebelumnya"
                onClick={() => {
                  const prevIdx = (activeIdx - 1 + surveys.length) % surveys.length;
                  handleSelectSurvey(surveys[prevIdx].id);
                }}
                className="btn-white size-9 min-h-9 p-0 rounded-full cursor-pointer"
              >
                <ChevronLeft aria-hidden="true" className="size-4" />
              </button>
              <span className="px-2 text-[12px] font-semibold text-[#6B6B6B] tabular-nums">
                {activeIdx + 1} / {surveys.length}
              </span>
              <button
                type="button"
                aria-label="Kegiatan berikutnya"
                onClick={() => {
                  const nextIdx = (activeIdx + 1) % surveys.length;
                  handleSelectSurvey(surveys[nextIdx].id);
                }}
                className="btn-white size-9 min-h-9 p-0 rounded-full cursor-pointer"
              >
                <ChevronRight aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>
        )}

        {surveys.length > 1 && activeSurvey && (
          <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#525252]">
            <span>
              Detail Kegiatan:{' '}
              <strong className="text-[#1C1C1C] font-semibold">{activeSurvey.name}</strong>
            </span>
            {activeSurvey.period && (
              <span className="rounded-full bg-[#F0F0F0] px-2.5 py-0.5 text-[11px] font-medium text-[#3D3D3D]">
                {activeSurvey.period}
              </span>
            )}
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                activeSurvey.mode === 'fasih'
                  ? 'bg-sky-50 text-sky-700 border border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-500/35'
                  : 'bg-[#F0F0F0] text-[#3D3D3D]'
              }`}
            >
              {activeSurvey.mode === 'fasih' ? 'Mode FASIH' : 'Mode Sederhana'}
            </span>
          </div>
        )}
      </div>

      {isDetailLoading && (
        <div
          aria-busy="true"
          aria-label="Memuat detail kegiatan survei"
          className="space-y-4 animate-pulse"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-[88px] rounded-[20px] bg-[#EDF3FA] dark:bg-[#17233B]"
              />
            ))}
          </div>
          <div className="h-[240px] rounded-[22px] bg-[#EDF3FA] dark:bg-[#17233B]" />
        </div>
      )}

      {summary && (
        <>
          {/* 4 KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-[20px] bg-[#F4F7FB] ring-1 ring-slate-900/5 p-4 flex items-center gap-3">
              <LiquidGlassIcon tone="mint" size="md">
                <MapPin aria-hidden="true" className="size-4.5" />
              </LiquidGlassIcon>
              <div>
                <p className="text-[11.5px] font-medium text-[#526075]">Wilayah Sampel</p>
                <p className="text-[22px] font-bold text-[#0F172A] tabular-nums leading-tight">
                  {summary.total_sls} <span className="text-xs font-medium text-[#526075]">SLS</span>
                </p>
              </div>
            </div>

            <div className="rounded-[20px] bg-[#F4F7FB] ring-1 ring-slate-900/5 p-4 flex items-center gap-3">
              <LiquidGlassIcon tone="neutral" size="md">
                <ClipboardList aria-hidden="true" className="size-4.5" />
              </LiquidGlassIcon>
              <div>
                <p className="text-[11.5px] font-medium text-[#526075]">Realisasi / Target</p>
                <p className="text-[22px] font-bold text-[#0F172A] tabular-nums leading-tight">
                  {summary.total_realisasi}{' '}
                  <span className="text-xs font-medium text-[#526075]">/ {summary.total_target}</span>
                </p>
              </div>
            </div>

            <div className="rounded-[20px] bg-[#E8F3FF]/80 ring-1 ring-[#0B63CE]/18 p-4 flex items-center gap-3">
              <LiquidGlassIcon tone="brand" size="md">
                <BarChart3 aria-hidden="true" className="size-4.5" />
              </LiquidGlassIcon>
              <div>
                <p className="text-[11.5px] font-medium text-[#0A58CA]">Capaian Global</p>
                <p className="text-[22px] font-bold text-[#0A58CA] tabular-nums leading-tight">
                  {summary.percent_realisasi.toFixed(1)}%
                </p>
              </div>
            </div>

            <div className="rounded-[20px] bg-[#F4F7FB] ring-1 ring-slate-900/5 p-4 flex items-center gap-3">
              <LiquidGlassIcon tone="teal" size="md">
                <CheckCircle2 aria-hidden="true" className="size-4.5" />
              </LiquidGlassIcon>
              <div>
                <p className="text-[11.5px] font-medium text-[#6B6B6B]">Selesai 100%</p>
                <p className="text-[22px] font-bold text-[#1C1C1C] tabular-nums leading-tight">
                  {summary.completed_count}{' '}
                  <span className="text-xs font-medium text-[#6B6B6B]">
                    / {summary.total_sls} SLS
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* 4 Interactive SVG Charts: Status SLS, Kecamatan, Pipeline FASIH & Ranking PPL/PML */}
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

          {/* Filter & Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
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
                  onClick={() => setStatusFilter(st.id)}
                  className={`min-h-9 px-3 rounded-full text-[12px] font-semibold cursor-pointer transition-colors ${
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
                  className="min-h-9 px-3 rounded-full text-[12px] font-semibold inline-flex items-center gap-1.5 bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/35 hover:bg-rose-100 dark:hover:bg-rose-950/80 cursor-pointer transition-colors"
                >
                  <RotateCcw aria-hidden="true" className="size-3.5" />
                  <span>Reset Filter</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="min-w-[165px]">
                <SelectField
                  aria-label="Filter kecamatan monitoring"
                  value={kecFilter}
                  onValueChange={setKecFilter}
                  className="h-9 text-[12.5px]"
                  options={kecamatanOptions}
                />
              </div>
              <div className="relative w-full sm:w-56">
                <Search
                  aria-hidden="true"
                  className="size-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari PPL, PML, desa..."
                  aria-label="Cari mitra atau wilayah"
                  className="w-full h-9 bg-[#F4F7FB] ring-1 ring-[#DCE5F0] focus-visible:ring-2 focus-visible:ring-[#0B63CE] focus-visible:bg-white focus-visible:outline-none rounded-xl pl-9 pr-3 text-[12.5px] text-[#0F172A]"
                />
              </div>
            </div>
          </div>

          {/* Detail Progress Table */}
          <div className="rounded-[20px] ring-1 ring-black/6 overflow-x-auto bg-white">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#F4F7FB] border-b border-[#DCE5F0] text-[11.5px] font-semibold text-[#526075]">
                  <th className="py-3 px-4">Wilayah (Kecamatan / Desa / SLS)</th>
                  <th className="py-3 px-4">Mitra (PPL/PCL)</th>
                  <th className="py-3 px-4">Pengawas (PML)</th>
                  <th className="py-3 px-4 text-right">Realisasi / Target</th>
                  {isFasih && <th className="py-3 px-4 text-right">Approved PML</th>}
                  <th className="py-3 px-4 w-40">Progres</th>
                  <th className="py-3 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0] text-[13px]">
                {filteredRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={isFasih ? 7 : 6}
                      className="py-8 px-4 text-center text-[#6B6B6B]"
                    >
                      Tidak ada data mitra yang cocok dengan filter saat ini.
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((a) => (
                    <tr key={a.id} className="hover:bg-[#FAFAFA] transition-colors">
                      <td className="py-3 px-4">
                        <p className="font-semibold text-[#1C1C1C] leading-snug">
                          {a.kecamatan}
                          {a.desa ? ` · ${a.desa}` : ''}
                        </p>
                        <p className="text-[11.5px] text-[#6B6B6B]">
                          {[a.sls_name, a.nks ? `NKS ${a.nks}` : null].filter(Boolean).join(' · ') ||
                            a.sls_code ||
                            '-'}
                        </p>
                      </td>
                      <td className="py-3 px-4 font-semibold text-[#1C1C1C]">{a.ppl_name}</td>
                      <td className="py-3 px-4 text-[#525252]">{a.pml_name || '-'}</td>
                      <td className="py-3 px-4 text-right font-semibold tabular-nums text-[#1C1C1C]">
                        {a.realisasi}{' '}
                        <span className="font-normal text-[#6B6B6B]">/ {a.target}</span>
                      </td>
                      {isFasih && (
                        <td className="py-3 px-4 text-right tabular-nums text-[#525252]">
                          {a.approved_count} ({a.percent_approved.toFixed(0)}%)
                        </td>
                      )}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="h-2 flex-1 rounded-full bg-[#E6EDF5] overflow-hidden">
                            <div
                              className={`h-full rounded-full ${progressBarColor(a.percent)}`}
                              style={{ width: `${Math.min(100, a.percent)}%` }}
                            />
                          </div>
                          <span className="text-[11.5px] font-semibold tabular-nums w-10 text-right">
                            {a.percent.toFixed(0)}%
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
