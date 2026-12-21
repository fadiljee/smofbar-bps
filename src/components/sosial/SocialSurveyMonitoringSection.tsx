import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Download,
  MapPin,
  Search,
  Users,
} from 'lucide-react';
import { useApiQuery } from '../../hooks';
import { exportSocialSurveyToExcel } from '../../lib/socialSurveyExcel';
import { ApiSocialSurvey, ApiSocialSurveyDetailResponse } from '../../types';
import { StatusBadge } from '../ui/badge';
import { LiquidGlassIcon } from '../ui/liquid-glass-icon';
import { SelectField } from '../ui/select';

function progressBarColor(pct: number): string {
  if (pct >= 100) return 'bg-[#0A6E61]';
  if (pct >= 50) return 'bg-[#D97706]';
  return 'bg-[#E11D48]';
}

export function SocialSurveyMonitoringSection() {
  const surveysRes = useApiQuery<{ data: ApiSocialSurvey[] }>('/api/sosial/surveys');
  const surveys = surveysRes.data?.data ?? [];

  const [selectedId, setSelectedId] = useState<number | null>(null);
  const activeId = selectedId ?? surveys[0]?.id ?? null;

  const detailRes = useApiQuery<{ data: ApiSocialSurveyDetailResponse }>(
    activeId ? `/api/sosial/surveys/${activeId}` : null
  );
  const detail = detailRes.data?.data ?? null;

  const [chartMode, setChartMode] = useState<'ppl' | 'kecamatan'>('ppl');
  const [search, setSearch] = useState('');
  const [kecFilter, setKecFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'done' | 'progress' | 'none'>('all');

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
            <Download aria-hidden="true" className="size-4 text-[#0A6E61]" />
            <span>Ekspor Excel (.xlsx)</span>
          </button>
        )}
      </div>

      {/* Survey Switcher Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih kegiatan survei sosial">
        {surveys.map((s) => {
          const active = s.id === activeId;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedId(s.id);
                setKecFilter('');
                setStatusFilter('all');
                setSearch('');
              }}
              className={`min-h-10 sm:min-h-9 px-4 py-1.5 rounded-full text-[12.5px] font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0A6E61] text-white'
                  : 'bg-[#F0F0F0] hover:bg-[#DDF1EC] text-[#3D3D3D] hover:text-[#0A6E61]'
              }`}
            >
              <span>{s.name}</span>
              {s.stats && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] tabular-nums ${
                    active ? 'bg-white/20 text-white' : 'bg-white text-[#0A6E61]'
                  }`}
                >
                  {s.stats.percent_realisasi.toFixed(1)}%
                </span>
              )}
            </button>
          );
        })}
      </div>

      {summary && (
        <>
          {/* 4 KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-[20px] bg-[#F7F9F8] ring-1 ring-black/5 p-4 flex items-center gap-3">
              <LiquidGlassIcon tone="mint" size="md">
                <MapPin aria-hidden="true" className="size-4.5" />
              </LiquidGlassIcon>
              <div>
                <p className="text-[11.5px] font-medium text-[#6B6B6B]">Wilayah Sampel</p>
                <p className="text-[22px] font-bold text-[#1C1C1C] tabular-nums leading-tight">
                  {summary.total_sls} <span className="text-xs font-medium text-[#6B6B6B]">SLS</span>
                </p>
              </div>
            </div>

            <div className="rounded-[20px] bg-[#F7F9F8] ring-1 ring-black/5 p-4 flex items-center gap-3">
              <LiquidGlassIcon tone="neutral" size="md">
                <ClipboardList aria-hidden="true" className="size-4.5" />
              </LiquidGlassIcon>
              <div>
                <p className="text-[11.5px] font-medium text-[#6B6B6B]">Realisasi / Target</p>
                <p className="text-[22px] font-bold text-[#1C1C1C] tabular-nums leading-tight">
                  {summary.total_realisasi}{' '}
                  <span className="text-xs font-medium text-[#6B6B6B]">/ {summary.total_target}</span>
                </p>
              </div>
            </div>

            <div className="rounded-[20px] bg-[#DDF1EC]/65 ring-1 ring-[#0A6E61]/15 p-4 flex items-center gap-3">
              <LiquidGlassIcon tone="brand" size="md">
                <BarChart3 aria-hidden="true" className="size-4.5" />
              </LiquidGlassIcon>
              <div>
                <p className="text-[11.5px] font-medium text-[#0A6E61]">Capaian Global</p>
                <p className="text-[22px] font-bold text-[#0A6E61] tabular-nums leading-tight">
                  {summary.percent_realisasi.toFixed(1)}%
                </p>
              </div>
            </div>

            <div className="rounded-[20px] bg-[#F7F9F8] ring-1 ring-black/5 p-4 flex items-center gap-3">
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

          {/* Visual Bar Chart: Per Mitra / Per Kecamatan */}
          <div className="rounded-[22px] bg-[#FAFAFA] ring-1 ring-black/5 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Users aria-hidden="true" className="size-4 text-[#0A6E61]" />
                <h3 className="text-[14.5px] font-semibold text-[#1C1C1C]">
                  {chartMode === 'ppl'
                    ? `Grafik Progres per Mitra (${summary.by_ppl.length} PPL/PCL)`
                    : `Grafik Progres per Kecamatan (${summary.by_kecamatan.length} Wilayah)`}
                </h3>
              </div>
              <div className="inline-flex items-center rounded-full bg-[#EFEFEF] p-1">
                <button
                  type="button"
                  onClick={() => setChartMode('ppl')}
                  className={`px-3 py-1 rounded-full text-[11.5px] font-semibold cursor-pointer transition-colors ${
                    chartMode === 'ppl' ? 'bg-white text-[#0A6E61] shadow-xs' : 'text-[#525252]'
                  }`}
                >
                  Per Mitra
                </button>
                <button
                  type="button"
                  onClick={() => setChartMode('kecamatan')}
                  className={`px-3 py-1 rounded-full text-[11.5px] font-semibold cursor-pointer transition-colors ${
                    chartMode === 'kecamatan' ? 'bg-white text-[#0A6E61] shadow-xs' : 'text-[#525252]'
                  }`}
                >
                  Per Kecamatan
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 max-h-[300px] overflow-y-auto pr-1">
              {chartMode === 'ppl'
                ? summary.by_ppl.map((item) => (
                    <div key={item.ppl_name} className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-[12px]">
                        <span className="font-semibold text-[#1C1C1C] truncate">
                          {item.ppl_name}
                          {item.kecamatan ? (
                            <span className="font-normal text-[#6B6B6B]"> · {item.kecamatan}</span>
                          ) : null}
                        </span>
                        <span className="font-semibold text-[#1C1C1C] tabular-nums shrink-0">
                          {item.realisasi}/{item.target} ({item.percent.toFixed(0)}%)
                        </span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-[#E8ECEB] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-[width] duration-300 ${progressBarColor(item.percent)}`}
                          style={{ width: `${Math.min(100, item.percent)}%` }}
                        />
                      </div>
                    </div>
                  ))
                : summary.by_kecamatan.map((item) => (
                    <div key={item.kecamatan} className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-[12px]">
                        <span className="font-semibold text-[#1C1C1C] truncate">
                          {item.kecamatan}{' '}
                          <span className="font-normal text-[#6B6B6B]">({item.sls_count} SLS)</span>
                        </span>
                        <span className="font-semibold text-[#1C1C1C] tabular-nums shrink-0">
                          {item.realisasi}/{item.target} ({item.percent.toFixed(1)}%)
                        </span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-[#E8ECEB] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-[width] duration-300 ${progressBarColor(item.percent)}`}
                          style={{ width: `${Math.min(100, item.percent)}%` }}
                        />
                      </div>
                    </div>
                  ))}
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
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
                      ? 'bg-[#0A6E61] text-white'
                      : 'bg-[#F0F0F0] hover:bg-[#DDF1EC] text-[#3D3D3D]'
                  }`}
                >
                  {st.label}
                </button>
              ))}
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
                  className="w-full h-9 bg-[#F5F5F5] ring-1 ring-[#E6E6E6] focus-visible:ring-2 focus-visible:ring-[#0A6E61] focus-visible:bg-white focus-visible:outline-none rounded-xl pl-9 pr-3 text-[12.5px] text-[#1C1C1C]"
                />
              </div>
            </div>
          </div>

          {/* Detail Progress Table */}
          <div className="rounded-[20px] ring-1 ring-black/6 overflow-x-auto bg-white">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#F7F9F8] border-b border-[#E6E6E6] text-[11.5px] font-semibold text-[#525252]">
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
                          <div className="h-2 flex-1 rounded-full bg-[#ECEFEF] overflow-hidden">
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
