import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Download,
  MapPin,
  RotateCcw,
  Search,
} from 'lucide-react';
import { useApiQuery } from '../../hooks';
import { formatNumberId, formatPercentId } from '../../lib/format';
import { exportSocialSurveyToExcel } from '../../lib/socialSurveyExcel';
import {
  ApiSocialSurvey,
  ApiSocialSurveyAssignment,
  ApiSocialSurveyDetailResponse,
} from '../../types';
import { ApiErrorCard } from '../common/ApiStateFeedback';
import { StatusBadge } from '../ui/badge';
import { Input } from '../ui/input';
import { LiquidGlassIcon } from '../ui/liquid-glass-icon';
import { PaginationBar } from '../ui/pagination';
import { SelectField } from '../ui/select';
import { Skeleton } from '../ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { SocialSurveyCharts } from './SocialSurveyCharts';
import { SocialSurveyOverviewPanel } from './SocialSurveyOverviewPanel';
import {
  SocialSurveyCombobox,
  SocialSurveyScopeBar,
  SurveyScopeTab,
  collectSurveyYears,
  extractSurveyYear,
} from './SocialSurveyPicker';

type SortField = 'wilayah' | 'ppl' | 'pml' | 'realisasi' | 'approved' | 'percent' | 'status';
type SortDirection = 'asc' | 'desc';
type RowsPerPage = '10' | '25' | '50' | 'all';

const NUMERIC_SORT_FIELDS = new Set<SortField>(['realisasi', 'approved', 'percent']);

function getStatusRank(a: ApiSocialSurveyAssignment): number {
  if (a.percent >= 100) return 2;
  if (a.realisasi > 0) return 1;
  return 0;
}

function compareAssignments(
  a: ApiSocialSurveyAssignment,
  b: ApiSocialSurveyAssignment,
  field: SortField
): number {
  switch (field) {
    case 'wilayah': {
      const wa = `${a.kecamatan} ${a.desa ?? ''} ${a.sls_name ?? ''} ${a.sls_code ?? ''}`.trim();
      const wb = `${b.kecamatan} ${b.desa ?? ''} ${b.sls_name ?? ''} ${b.sls_code ?? ''}`.trim();
      return wa.localeCompare(wb, 'id', { numeric: true });
    }
    case 'ppl':
      return a.ppl_name.localeCompare(b.ppl_name, 'id');
    case 'pml':
      return (a.pml_name ?? '').localeCompare(b.pml_name ?? '', 'id');
    case 'realisasi':
      return a.realisasi - b.realisasi || a.target - b.target;
    case 'approved':
      return a.approved_count - b.approved_count || a.percent_approved - b.percent_approved;
    case 'percent':
      return a.percent - b.percent || a.realisasi - b.realisasi;
    case 'status':
      return getStatusRank(a) - getStatusRank(b) || a.percent - b.percent;
  }
}

function progressBarColor(pct: number): string {
  if (pct >= 100) return 'bg-[#0B63CE]';
  if (pct >= 50) return 'bg-[#B45309]';
  return 'bg-[#B91C1C]';
}

export function SocialSurveyMonitoringSection() {
  const surveysRes = useApiQuery<{ data: ApiSocialSurvey[] }>('/api/sosial/surveys?all=1');
  const surveys = surveysRes.data?.data ?? [];

  const [scope, setScope] = useState<SurveyScopeTab>('active');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const activeSurveys = useMemo(
    () => surveys.filter((s) => s.is_active !== false),
    [surveys]
  );
  const archivedSurveys = useMemo(
    () => surveys.filter((s) => s.is_active === false),
    [surveys]
  );

  const effectiveScope: SurveyScopeTab =
    activeSurveys.length === 0 && archivedSurveys.length > 0 ? 'archived' : scope;
  const scopedSurveys = effectiveScope === 'archived' ? archivedSurveys : activeSurveys;
  const availableYears = useMemo(
    () => collectSurveyYears(scopedSurveys),
    [scopedSurveys]
  );
  const safeYear =
    selectedYear && availableYears.includes(selectedYear) ? selectedYear : '';
  const visibleSurveys = useMemo(() => {
    if (!safeYear) return scopedSurveys;
    return scopedSurveys.filter((s) => extractSurveyYear(s) === safeYear);
  }, [scopedSurveys, safeYear]);

  const activeId =
    selectedId !== null && visibleSurveys.some((s) => s.id === selectedId)
      ? selectedId
      : visibleSurveys[0]?.id ?? null;
  const activeSurvey = useMemo(
    () => visibleSurveys.find((s) => s.id === activeId) ?? visibleSurveys[0] ?? null,
    [visibleSurveys, activeId]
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
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortDir, setSortDir] = useState<SortDirection>('asc');
  const [rowsPerPage, setRowsPerPage] = useState<RowsPerPage>('10');
  const [currentPage, setCurrentPage] = useState(1);
  const hasActiveFilters =
    statusFilter !== 'all' || kecFilter !== '' || search.trim() !== '';

  const handleSelectSurvey = (id: number) => {
    setSelectedId(id);
    setKecFilter('');
    setStatusFilter('all');
    setSearch('');
    setSortField(null);
    setSortDir('asc');
    setCurrentPage(1);
  };

  const handleScopeChange = (nextScope: SurveyScopeTab) => {
    setScope(nextScope);
    setSelectedYear('');
    setSelectedId(null);
    setKecFilter('');
    setStatusFilter('all');
    setSearch('');
    setSortField(null);
    setSortDir('asc');
    setCurrentPage(1);
  };

  const handleYearChange = (nextYear: string) => {
    setSelectedYear(nextYear);
    setSelectedId(null);
    setKecFilter('');
    setStatusFilter('all');
    setSearch('');
    setSortField(null);
    setSortDir('asc');
    setCurrentPage(1);
  };

  const toggleSort = (field: SortField) => {
    const initialDir: SortDirection = NUMERIC_SORT_FIELDS.has(field) ? 'desc' : 'asc';
    if (sortField !== field) {
      setSortField(field);
      setSortDir(initialDir);
      return;
    }
    if (sortDir === initialDir) {
      setSortDir(initialDir === 'asc' ? 'desc' : 'asc');
      return;
    }
    setSortField(null);
    setSortDir('asc');
  };

  const getAriaSort = (field: SortField): 'ascending' | 'descending' | 'none' => {
    if (sortField !== field) return 'none';
    return sortDir === 'asc' ? 'ascending' : 'descending';
  };

  const renderSortButton = (
    field: SortField,
    label: string,
    align: 'left' | 'right' = 'left'
  ) => {
    const active = sortField === field;
    const Icon = !active ? ArrowUpDown : sortDir === 'asc' ? ArrowUp : ArrowDown;
    return (
      <button
        type="button"
        onClick={() => toggleSort(field)}
        className={`inline-flex items-center gap-1.5 rounded-md font-semibold text-[#526075] hover:text-[#0A58CA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] ${
          align === 'right' ? 'justify-end ml-auto' : 'justify-start'
        }`}
      >
        <span>{label}</span>
        <Icon
          aria-hidden="true"
          className={`size-3.5 shrink-0 ${active ? 'text-[#0A58CA]' : 'text-[#7A8CA3]'}`}
        />
      </button>
    );
  };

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

  const [exportError, setExportError] = useState<string | null>(null);
  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return assignments.filter((a) => {
      if (kecFilter && a.kecamatan.toUpperCase() !== kecFilter) return false;
      if (statusFilter === 'done' && !(a.target > 0 && a.realisasi >= a.target)) return false;
      if (statusFilter === 'progress' && !(a.realisasi > 0 && !(a.target > 0 && a.realisasi >= a.target))) return false;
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

  useEffect(() => {
    setCurrentPage(1);
  }, [activeId, search, kecFilter, statusFilter, rowsPerPage, sortField, sortDir]);

  const sortedRows = useMemo(() => {
    if (!sortField || (sortField === 'approved' && !isFasih)) return filteredRows;
    const factor = sortDir === 'asc' ? 1 : -1;
    return filteredRows.toSorted((a, b) => compareAssignments(a, b, sortField) * factor);
  }, [filteredRows, sortField, sortDir, isFasih]);

  const pageSize =
    rowsPerPage === 'all' ? Math.max(1, sortedRows.length) : Number(rowsPerPage);
  const totalPages = Math.max(1, Math.ceil(sortedRows.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedRows = useMemo(() => {
    if (rowsPerPage === 'all') return sortedRows;
    const start = (safePage - 1) * pageSize;
    return sortedRows.slice(start, start + pageSize);
  }, [sortedRows, rowsPerPage, safePage, pageSize]);

  const startRowIndex = sortedRows.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endRowIndex = Math.min(sortedRows.length, startRowIndex + paginatedRows.length - 1);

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
          <div className="flex flex-col items-start lg:items-end gap-1 shrink-0">
            <button
              type="button"
              onClick={async () => {
                setExportError(null);
                try {
                  await exportSocialSurveyToExcel(detail);
                } catch (err) {
                  setExportError(
                    err instanceof Error
                      ? err.message
                      : 'Gagal mengekspor data survei ke Excel.'
                  );
                }
              }}
              className="btn-white min-h-11 sm:min-h-10 px-4 text-[13px] shrink-0 gap-2 self-start lg:self-auto"
            >
              <Download aria-hidden="true" className="size-4 text-[#0A58CA]" />
              <span>Ekspor Excel (.xlsx)</span>
            </button>
            {exportError && (
              <p role="alert" className="text-[12px] text-[#B91C1C]">
                {exportError}
              </p>
            )}
          </div>
        )}
      </div>

      <SocialSurveyScopeBar
        scope={effectiveScope}
        onScopeChange={handleScopeChange}
        activeCount={activeSurveys.length}
        archivedCount={archivedSurveys.length}
        showScopeTabs={archivedSurveys.length > 0}
        years={availableYears}
        selectedYear={safeYear}
        onYearChange={handleYearChange}
      />

      {visibleSurveys.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#C5D1E0] bg-[#F4F7FB] p-6 text-center space-y-2.5">
          <p className="text-[14px] font-semibold text-[#0F172A]">
            Tidak ada kegiatan survei pada filter saat ini
          </p>
          <p className="text-[13px] text-[#526075]">
            Ubah pilihan tahun atau status kegiatan untuk melihat survei lainnya.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            {safeYear && (
              <button
                type="button"
                onClick={() => handleYearChange('')}
                className="btn-white min-h-11 sm:min-h-9 px-3.5 text-[12.5px]"
              >
                Semua Tahun
              </button>
            )}
            {effectiveScope === 'archived' && activeSurveys.length > 0 && (
              <button
                type="button"
                onClick={() => handleScopeChange('active')}
                className="btn-brand min-h-11 sm:min-h-9 px-3.5 text-[12.5px]"
              >
                Lihat Survei Aktif
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <SocialSurveyOverviewPanel
            surveys={visibleSurveys}
            activeId={activeId}
            onSelectSurvey={handleSelectSurvey}
            isArchiveView={effectiveScope === 'archived'}
          />

          <div className="space-y-2.5">
            <SocialSurveyCombobox
              surveys={visibleSurveys}
              activeId={activeId}
              onSelectSurvey={handleSelectSurvey}
            />

            {visibleSurveys.length > 1 && activeSurvey && (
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
                {!activeSurvey.is_active && (
                  <span className="rounded-full bg-[#E2E8F0] px-2.5 py-0.5 text-[12px] font-medium text-[#334155]">
                    Arsip
                  </span>
                )}
                <span className="rounded-full bg-[#E8F3FF] px-2.5 py-0.5 text-[12px] font-semibold text-[#0A58CA]">
                  {activeSurvey.mode === 'fasih' ? 'Mode FASIH' : 'Mode Sederhana'}
                </span>
              </div>
            )}
          </div>
        </>
      )}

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
                <Input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari PPL, PML, atau desa"
                  aria-label="Cari mitra atau wilayah"
                  className="h-11 sm:h-9 pl-9 pr-3 text-[16px] sm:text-[13px]"
                />
              </div>
            </div>
          </div>

          <div className="md:hidden space-y-2.5">
            {paginatedRows.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#C5D1E0] bg-[#F4F7FB] py-8 px-4 text-center text-[13px] text-[#526075]">
                Tidak ada data mitra yang cocok dengan filter saat ini.
              </div>
            ) : (
              paginatedRows.map((a) => (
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

          <div className="hidden md:block rounded-2xl border border-[#DCE5F0] overflow-hidden bg-white">
            <Table
              ariaLabel="Tabel progres pencacahan mitra statistik sosial"
              className="min-w-[700px] text-[13px]"
            >
              <TableHeader>
                <TableRow>
                  <TableHead aria-sort={getAriaSort('wilayah')}>
                    {renderSortButton('wilayah', 'Wilayah (Kecamatan / Desa / SLS)')}
                  </TableHead>
                  <TableHead aria-sort={getAriaSort('ppl')}>
                    {renderSortButton('ppl', 'Mitra (PPL/PCL)')}
                  </TableHead>
                  <TableHead aria-sort={getAriaSort('pml')}>
                    {renderSortButton('pml', 'Pengawas (PML)')}
                  </TableHead>
                  <TableHead aria-sort={getAriaSort('realisasi')} className="text-right">
                    {renderSortButton('realisasi', 'Realisasi / Target', 'right')}
                  </TableHead>
                  {isFasih && (
                    <TableHead aria-sort={getAriaSort('approved')} className="text-right">
                      {renderSortButton('approved', 'Approved PML', 'right')}
                    </TableHead>
                  )}
                  <TableHead aria-sort={getAriaSort('percent')} className="w-40">
                    {renderSortButton('percent', 'Progres')}
                  </TableHead>
                  <TableHead aria-sort={getAriaSort('status')} className="text-right">
                    {renderSortButton('status', 'Status', 'right')}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedRows.length === 0 ? (
                  <TableRow className="hover:bg-transparent">
                    <TableCell
                      colSpan={isFasih ? 7 : 6}
                      className="py-12 px-4 text-center text-[#526075]"
                    >
                      Tidak ada data mitra yang cocok dengan filter saat ini.
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedRows.map((a) => (
                    <TableRow key={a.id}>
                      <TableCell>
                        <p className="font-semibold text-[#0F172A] leading-snug">
                          {a.kecamatan}
                          {a.desa ? ` · ${a.desa}` : ''}
                        </p>
                        <p className="text-[12px] text-[#526075]">
                          {[a.sls_name, a.nks ? `NKS ${a.nks}` : null].filter(Boolean).join(' · ') ||
                            a.sls_code ||
                            '-'}
                        </p>
                      </TableCell>
                      <TableCell className="font-semibold text-[#0F172A]">{a.ppl_name}</TableCell>
                      <TableCell className="text-[#334155]">{a.pml_name || '-'}</TableCell>
                      <TableCell className="text-right font-semibold tabular-nums text-[#0F172A]">
                        {a.realisasi}{' '}
                        <span className="font-normal text-[#526075]">/ {a.target}</span>
                      </TableCell>
                      {isFasih && (
                        <TableCell className="text-right tabular-nums text-[#334155]">
                          {a.approved_count} ({formatPercentId(a.percent_approved, 0)})
                        </TableCell>
                      )}
                      <TableCell>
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
                      </TableCell>
                      <TableCell className="text-right">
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
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#526075] tabular-nums">
              <span>
                Menampilkan{' '}
                <span className="font-semibold text-[#0F172A]">
                  {startRowIndex}-{endRowIndex}
                </span>{' '}
                dari {formatNumberId(sortedRows.length)} wilayah
                {sortedRows.length !== assignments.length
                  ? ` (difilter dari ${formatNumberId(assignments.length)})`
                  : ''}
              </span>
              <div className="w-[144px]">
                <SelectField
                  aria-label="Jumlah baris per halaman"
                  value={rowsPerPage}
                  onValueChange={(v) => setRowsPerPage(v as RowsPerPage)}
                  className="h-10 sm:h-8 text-[12px] font-medium"
                  options={[
                    { value: '10', label: '10 baris / hal' },
                    { value: '25', label: '25 baris / hal' },
                    { value: '50', label: '50 baris / hal' },
                    { value: 'all', label: 'Semua baris' },
                  ]}
                />
              </div>
            </div>

            {totalPages > 1 && (
              <PaginationBar
                currentPage={safePage}
                lastPage={totalPages}
                total={sortedRows.length}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        </>
      )}
    </section>
  );
}
