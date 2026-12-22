import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  BarChart3,
  Layers,
  PieChart,
  Users,
} from 'lucide-react';
import type { ApiSocialSurveyDetailResponse } from '../../types';

export type SocialStatusFilter = 'all' | 'done' | 'progress' | 'none';

export interface SocialSurveyChartsProps {
  detail: ApiSocialSurveyDetailResponse;
  activeStatusFilter: SocialStatusFilter;
  activeKecFilter: string;
  activeSearch: string;
  onSelectStatusFilter: (status: SocialStatusFilter) => void;
  onSelectKecFilter: (kecamatan: string) => void;
  onSearchMitra: (name: string) => void;
}

function progressBarClass(pct: number): string {
  if (pct >= 100) return 'bg-[#0A6E61] dark:bg-[#2DD4BF]';
  if (pct >= 50) return 'bg-[#D97706] dark:bg-[#F59E0B]';
  return 'bg-[#E11D48] dark:bg-[#FB7185]';
}

function abbreviateKecamatan(name: string): string {
  const upper = name.trim().toUpperCase();
  if (upper === 'SIMPANG TERITIP') return 'S. TERITIP';
  if (upper === 'PARIT TIGA') return 'PARITTIGA';
  if (upper.length > 11) return `${upper.slice(0, 10)}…`;
  return upper;
}

function computeNiceMax(rawMax: number): number {
  const safe = Math.max(4, Math.ceil(rawMax));
  const step = Math.ceil(safe / 3);
  if (step <= 5) return Math.ceil(safe / 3) * 3;
  const magnitude = Math.pow(10, Math.floor(Math.log10(step)));
  const niceStep = Math.ceil(step / magnitude) * magnitude;
  return niceStep * 3;
}

interface RankRow {
  key: string;
  name: string;
  subtitle: string;
  target: number;
  realisasi: number;
  approved: number;
  percent: number;
  percentApproved: number;
  searchable: boolean;
}

export function SocialSurveyCharts({
  detail,
  activeStatusFilter,
  activeKecFilter,
  activeSearch,
  onSelectStatusFilter,
  onSelectKecFilter,
  onSearchMitra,
}: SocialSurveyChartsProps) {
  const { survey, summary, assignments } = detail;
  const isFasih = survey.mode === 'fasih';

  const [hoveredStatus, setHoveredStatus] = useState<'done' | 'progress' | 'none' | null>(null);
  const [hoveredKec, setHoveredKec] = useState<string | null>(null);
  const [rankMode, setRankMode] = useState<'ppl' | 'pml'>('ppl');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // 1. Donut Status SLS
  const totalSls = summary.total_sls;
  const donutSegments = useMemo(() => {
    const raw: Array<{
      key: 'done' | 'progress' | 'none';
      label: string;
      count: number;
      dotClass: string;
      strokeClass: string;
    }> = [
      {
        key: 'done',
        label: 'Selesai 100%',
        count: summary.completed_count,
        dotClass: 'bg-[#0A6E61] dark:bg-[#2DD4BF]',
        strokeClass: 'text-[#0A6E61] dark:text-[#2DD4BF]',
      },
      {
        key: 'progress',
        label: 'Berjalan',
        count: summary.in_progress_count,
        dotClass: 'bg-[#D97706] dark:bg-[#F59E0B]',
        strokeClass: 'text-[#D97706] dark:text-[#F59E0B]',
      },
      {
        key: 'none',
        label: 'Belum Mulai',
        count: summary.not_started_count,
        dotClass: 'bg-[#E11D48] dark:bg-[#FB7185]',
        strokeClass: 'text-[#E11D48] dark:text-[#FB7185]',
      },
    ];
    const radius = 72;
    const circumference = 2 * Math.PI * radius;
    const denom = Math.max(1, totalSls);
    let offset = 0;

    return raw.map((seg) => {
      const fraction = seg.count / denom;
      const length = fraction * circumference;
      const currentOffset = offset;
      offset += length;
      return {
        ...seg,
        radius,
        circumference,
        length,
        offset: currentOffset,
        sharePct: totalSls > 0 ? fraction * 100 : 0,
      };
    });
  }, [summary.completed_count, summary.in_progress_count, summary.not_started_count, totalSls]);

  const activeDonutInfo = useMemo(() => {
    const key = hoveredStatus ?? (activeStatusFilter !== 'all' ? activeStatusFilter : null);
    if (!key) {
      return {
        value: `${summary.percent_realisasi.toFixed(1)}%`,
        label: 'Capaian Global',
      };
    }
    const found = donutSegments.find((s) => s.key === key);
    if (!found) {
      return {
        value: `${summary.percent_realisasi.toFixed(1)}%`,
        label: 'Capaian Global',
      };
    }
    return {
      value: `${found.count} SLS`,
      label: `${found.label} (${found.sharePct.toFixed(0)}%)`,
    };
  }, [hoveredStatus, activeStatusFilter, donutSegments, summary.percent_realisasi]);

  // 2. Grouped Vertical Bar Chart per Kecamatan
  const kecRows = useMemo(
    () =>
      [...summary.by_kecamatan].sort((a, b) =>
        a.kecamatan.localeCompare(b.kecamatan, 'id')
      ),
    [summary.by_kecamatan]
  );

  const kecMax = useMemo(() => {
    const maxVal = kecRows.reduce(
      (acc, r) => Math.max(acc, r.target, r.realisasi, isFasih ? r.approved : 0),
      0
    );
    return computeNiceMax(maxVal);
  }, [kecRows, isFasih]);

  const kecReadout = useMemo(() => {
    const targetKey = hoveredKec ?? (activeKecFilter || null);
    if (!targetKey) return null;
    return kecRows.find((r) => r.kecamatan.toUpperCase() === targetKey.toUpperCase()) ?? null;
  }, [hoveredKec, activeKecFilter, kecRows]);

  // 3. Pipeline Status FASIH
  const fasihPipeline = useMemo(() => {
    let open = 0;
    let draft = 0;
    let submitted = 0;
    let rejected = 0;
    let approved = 0;
    for (const a of assignments) {
      open += a.open_count ?? 0;
      draft += a.draft_count ?? 0;
      submitted += a.submitted_count ?? 0;
      rejected += a.rejected_count ?? 0;
      approved += a.approved_count ?? 0;
    }
    const total = open + draft + submitted + rejected + approved;
    const stages = [
      {
        key: 'open',
        label: 'Open',
        count: open,
        barClass: 'bg-slate-400 dark:bg-slate-500',
        dotClass: 'bg-slate-400 dark:bg-slate-500',
        cardClass: 'bg-white dark:bg-[#161F1D] border-[#E6E6E6] dark:border-[#273532]',
      },
      {
        key: 'draft',
        label: 'Draft',
        count: draft,
        barClass: 'bg-amber-500 dark:bg-amber-400',
        dotClass: 'bg-amber-500 dark:bg-amber-400',
        cardClass: 'bg-white dark:bg-[#161F1D] border-[#E6E6E6] dark:border-[#273532]',
      },
      {
        key: 'submitted',
        label: 'Submitted',
        count: submitted,
        barClass: 'bg-sky-500 dark:bg-sky-400',
        dotClass: 'bg-sky-500 dark:bg-sky-400',
        cardClass: 'bg-white dark:bg-[#161F1D] border-[#E6E6E6] dark:border-[#273532]',
      },
      {
        key: 'rejected',
        label: 'Rejected',
        count: rejected,
        barClass: 'bg-rose-600 dark:bg-rose-500',
        dotClass: 'bg-rose-600 dark:bg-rose-500',
        cardClass:
          rejected > 0
            ? 'bg-rose-50/70 dark:bg-rose-950/45 border-rose-200 dark:border-rose-500/35'
            : 'bg-white dark:bg-[#161F1D] border-[#E6E6E6] dark:border-[#273532]',
      },
      {
        key: 'approved',
        label: 'Approved',
        count: approved,
        barClass: 'bg-[#0A6E61] dark:bg-[#2DD4BF]',
        dotClass: 'bg-[#0A6E61] dark:bg-[#2DD4BF]',
        cardClass: 'bg-white dark:bg-[#161F1D] border-[#E6E6E6] dark:border-[#273532]',
      },
    ];
    return { total, rejected, approved, stages };
  }, [assignments]);

  // 4. Agregasi Ranking PPL & PML
  const pmlRows = useMemo<RankRow[]>(() => {
    const map = new Map<
      string,
      {
        name: string;
        hasName: boolean;
        pplSet: Set<string>;
        slsCount: number;
        target: number;
        realisasi: number;
        approved: number;
      }
    >();

    for (const a of assignments) {
      const rawName = (a.pml_name ?? '').trim();
      const label = rawName || 'Tanpa Pengawas (PML)';
      const key = label.toUpperCase();
      let entry = map.get(key);
      if (!entry) {
        entry = {
          name: label,
          hasName: rawName.length > 0,
          pplSet: new Set<string>(),
          slsCount: 0,
          target: 0,
          realisasi: 0,
          approved: 0,
        };
        map.set(key, entry);
      }
      if (a.ppl_name) entry.pplSet.add(a.ppl_name.trim().toUpperCase());
      entry.slsCount += 1;
      entry.target += a.target;
      entry.realisasi += a.realisasi;
      entry.approved += a.approved_count ?? 0;
    }

    return Array.from(map.entries()).map(([key, e]) => ({
      key,
      name: e.name,
      subtitle: `${e.pplSet.size} PPL · ${e.slsCount} SLS`,
      target: e.target,
      realisasi: e.realisasi,
      approved: e.approved,
      percent: e.target > 0 ? (e.realisasi / e.target) * 100 : 0,
      percentApproved: e.target > 0 ? (e.approved / e.target) * 100 : 0,
      searchable: e.hasName,
    }));
  }, [assignments]);

  const pplRows = useMemo<RankRow[]>(
    () =>
      summary.by_ppl.map((item) => ({
        key: item.ppl_name.toUpperCase(),
        name: item.ppl_name,
        subtitle: [item.kecamatan, item.pml_name ? `PML: ${item.pml_name}` : null]
          .filter(Boolean)
          .join(' · ') || `${item.sls_count} SLS`,
        target: item.target,
        realisasi: item.realisasi,
        approved: item.approved,
        percent: item.percent,
        percentApproved: item.percent_approved,
        searchable: true,
      })),
    [summary.by_ppl]
  );

  const sortedRankRows = useMemo(() => {
    const base = rankMode === 'ppl' ? pplRows : pmlRows;
    return [...base].sort((a, b) => {
      if (a.percent !== b.percent) {
        return sortOrder === 'asc' ? a.percent - b.percent : b.percent - a.percent;
      }
      return a.name.localeCompare(b.name, 'id');
    });
  }, [rankMode, pplRows, pmlRows, sortOrder]);

  const lowProgressCount = useMemo(
    () => sortedRankRows.filter((r) => r.percent < 50).length,
    [sortedRankRows]
  );

  // Koordinat SVG Grouped Bar Chart
  const svgW = 640;
  const svgH = 244;
  const padL = 42;
  const padR = 16;
  const padT = 26;
  const padB = 42;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const yTicks = [0, Math.round(kecMax / 3), Math.round((kecMax * 2) / 3), kecMax];
  const groupCount = Math.max(1, kecRows.length);
  const slotW = plotW / groupCount;
  const barCount = isFasih ? 3 : 2;
  const barGap = 4;
  const maxBarW = isFasih ? 18 : 24;
  const barW = Math.min(maxBarW, Math.max(8, (slotW * 0.68 - barGap * (barCount - 1)) / barCount));
  const groupBarsW = barW * barCount + barGap * (barCount - 1);

  return (
    <div className="space-y-4">
      {/* Row 1: Donut Status SLS + Grouped Bar Chart per Kecamatan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Chart 1: Donut Komposisi Status SLS */}
        <div className="lg:col-span-4 rounded-[22px] bg-[#FAFAFA] dark:bg-[#121A18] ring-1 ring-black/5 dark:ring-white/10 p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <PieChart aria-hidden="true" className="size-4 text-[#0A6E61] dark:text-[#5EEAD4]" />
                <h3 className="text-[14.5px] font-semibold text-[#1C1C1C] dark:text-[#EEF4F2]">
                  Komposisi Status SLS
                </h3>
              </div>
              <p className="text-[11.5px] text-[#6B6B6B] dark:text-[#8FA59F]">
                Klik segmen untuk memfilter tabel ({totalSls} SLS)
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center py-1">
            <svg
              viewBox="0 0 200 200"
              className="w-[184px] h-[184px] overflow-visible"
              role="img"
              aria-label={`Komposisi status ${totalSls} SLS: ${summary.completed_count} selesai, ${summary.in_progress_count} berjalan, ${summary.not_started_count} belum mulai`}
            >
              <circle
                cx="100"
                cy="100"
                r="72"
                fill="none"
                stroke="currentColor"
                strokeWidth="18"
                className="text-[#E6E6E6] dark:text-[#24322F]"
              />
              {totalSls > 0 &&
                donutSegments.map((seg) => {
                  if (seg.count <= 0) return null;
                  const isHighlighted =
                    hoveredStatus === seg.key || activeStatusFilter === seg.key;
                  const isDimmed =
                    (hoveredStatus !== null && hoveredStatus !== seg.key) ||
                    (hoveredStatus === null &&
                      activeStatusFilter !== 'all' &&
                      activeStatusFilter !== seg.key);
                  return (
                    <circle
                      key={seg.key}
                      cx="100"
                      cy="100"
                      r={seg.radius}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={isHighlighted ? 21 : 18}
                      strokeDasharray={`${seg.length} ${seg.circumference}`}
                      strokeDashoffset={-seg.offset}
                      transform="rotate(-90 100 100)"
                      className={`${seg.strokeClass} cursor-pointer transition-[stroke-width,opacity] duration-150 ${
                        isDimmed ? 'opacity-40' : 'opacity-100'
                      }`}
                      onMouseEnter={() => setHoveredStatus(seg.key)}
                      onMouseLeave={() => setHoveredStatus(null)}
                      onClick={() => onSelectStatusFilter(seg.key)}
                    >
                      <title>{`${seg.label}: ${seg.count} SLS (${seg.sharePct.toFixed(1)}%)`}</title>
                    </circle>
                  );
                })}
              <text
                x="100"
                y="97"
                textAnchor="middle"
                fill="currentColor"
                className="font-display font-bold text-[26px] text-[#1C1C1C] dark:text-[#EEF4F2]"
              >
                {activeDonutInfo.value}
              </text>
              <text
                x="100"
                y="117"
                textAnchor="middle"
                fill="currentColor"
                className="text-[11px] font-medium text-[#6B6B6B] dark:text-[#8FA59F]"
              >
                {activeDonutInfo.label}
              </text>
            </svg>
          </div>

          <div className="space-y-1.5">
            {donutSegments.map((seg) => {
              const isSelected = activeStatusFilter === seg.key;
              return (
                <button
                  key={seg.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectStatusFilter(seg.key)}
                  onMouseEnter={() => setHoveredStatus(seg.key)}
                  onMouseLeave={() => setHoveredStatus(null)}
                  className={`w-full min-h-9 px-3 py-1.5 rounded-xl flex items-center justify-between gap-2 text-[12px] transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white dark:bg-[#1A2623] ring-2 ring-[#0A6E61] dark:ring-[#2DD4BF]'
                      : 'hover:bg-white/80 dark:hover:bg-[#1A2623]/70 ring-1 ring-transparent'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className={`size-2.5 rounded-full shrink-0 ${seg.dotClass}`} aria-hidden="true" />
                    <span className="font-medium text-[#1C1C1C] dark:text-[#EEF4F2] truncate">
                      {seg.label}
                    </span>
                  </span>
                  <span className="tabular-nums font-semibold text-[#3D3D3D] dark:text-[#C2D1CD] shrink-0">
                    {seg.count}{' '}
                    <span className="font-normal text-[#6B6B6B] dark:text-[#8FA59F]">
                      ({seg.sharePct.toFixed(0)}%)
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chart 2: Grouped Vertical Bar Chart per Kecamatan */}
        <div className="lg:col-span-8 rounded-[22px] bg-[#FAFAFA] dark:bg-[#121A18] ring-1 ring-black/5 dark:ring-white/10 p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <BarChart3 aria-hidden="true" className="size-4 text-[#0A6E61] dark:text-[#5EEAD4]" />
                <h3 className="text-[14.5px] font-semibold text-[#1C1C1C] dark:text-[#EEF4F2]">
                  Capaian per Kecamatan ({kecRows.length} Wilayah)
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-[11.5px] text-[#6B6B6B] dark:text-[#8FA59F] pt-0.5">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-xs bg-[#D5DFDC] dark:bg-[#2D3D39]" aria-hidden="true" />
                  Target
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-xs bg-[#0A6E61] dark:bg-[#2DD4BF]" aria-hidden="true" />
                  Realisasi
                </span>
                {isFasih && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2.5 rounded-xs bg-[#10B981] dark:bg-[#6EE7B7]" aria-hidden="true" />
                    Approved PML
                  </span>
                )}
              </div>
            </div>

            {kecReadout ? (
              <div className="rounded-xl bg-[#DDF1EC] dark:bg-[#133530] px-3 py-1.5 text-[11.5px] font-semibold text-[#0A6E61] dark:text-[#5EEAD4] tabular-nums">
                {kecReadout.kecamatan}: {kecReadout.realisasi}/{kecReadout.target} ({kecReadout.percent.toFixed(1)}%)
                {isFasih ? ` · Appr ${kecReadout.approved}` : ''}
              </div>
            ) : (
              <span className="text-[11.5px] text-[#6B6B6B] dark:text-[#8FA59F]">
                Klik batang atau tombol kecamatan untuk filter
              </span>
            )}
          </div>

          {kecRows.length === 0 ? (
            <div className="h-[220px] flex items-center justify-center text-[13px] text-[#6B6B6B] dark:text-[#8FA59F]">
              Belum ada data kecamatan.
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full min-w-[460px] h-[230px]"
                role="img"
                aria-label="Grafik perbandingan target dan realisasi per kecamatan"
                onMouseLeave={() => setHoveredKec(null)}
              >
                {yTicks.map((tick) => {
                  const y = padT + plotH - (tick / kecMax) * plotH;
                  return (
                    <g key={tick}>
                      <line
                        x1={padL}
                        x2={svgW - padR}
                        y1={y}
                        y2={y}
                        stroke="currentColor"
                        strokeDasharray="3 3"
                        className="text-[#E6E6E6] dark:text-[#24322F]"
                      />
                      <text
                        x={padL - 8}
                        y={y + 4}
                        textAnchor="end"
                        fill="currentColor"
                        className="text-[10.5px] font-mono text-[#6B6B6B] dark:text-[#8FA59F]"
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}

                {kecRows.map((row, idx) => {
                  const slotX = padL + idx * slotW;
                  const centerX = slotX + slotW / 2;
                  const startX = centerX - groupBarsW / 2;
                  const keyUpper = row.kecamatan.toUpperCase();
                  const isActive = activeKecFilter === keyUpper;
                  const isHovered = hoveredKec === keyUpper;

                  const targetH = (row.target / kecMax) * plotH;
                  const realH = (row.realisasi / kecMax) * plotH;
                  const apprH = isFasih ? (row.approved / kecMax) * plotH : 0;
                  const tallestY = padT + plotH - Math.max(targetH, realH, apprH);

                  return (
                    <g
                      key={row.kecamatan}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredKec(keyUpper)}
                      onClick={() => onSelectKecFilter(keyUpper)}
                    >
                      {(isActive || isHovered) && (
                        <rect
                          x={slotX + 4}
                          y={padT - 12}
                          width={Math.max(10, slotW - 8)}
                          height={plotH + padB + 4}
                          rx="10"
                          fill="currentColor"
                          className={
                            isActive
                              ? 'text-[#DDF1EC]/75 dark:text-[#133530]/85'
                              : 'text-[#EFEFEF]/80 dark:text-[#1D2825]/80'
                          }
                        />
                      )}

                      <rect
                        x={startX}
                        y={padT + plotH - targetH}
                        width={barW}
                        height={Math.max(0, targetH)}
                        rx="4"
                        className="fill-[#D5DFDC] dark:fill-[#2D3D39]"
                      />
                      <rect
                        x={startX + barW + barGap}
                        y={padT + plotH - realH}
                        width={barW}
                        height={Math.max(0, realH)}
                        rx="4"
                        className="fill-[#0A6E61] dark:fill-[#2DD4BF]"
                      />
                      {isFasih && (
                        <rect
                          x={startX + (barW + barGap) * 2}
                          y={padT + plotH - apprH}
                          width={barW}
                          height={Math.max(0, apprH)}
                          rx="4"
                          className="fill-[#10B981] dark:fill-[#6EE7B7]"
                        />
                      )}

                      <text
                        x={centerX}
                        y={Math.max(13, tallestY - 6)}
                        textAnchor="middle"
                        fill="currentColor"
                        className="text-[10.5px] font-semibold tabular-nums text-[#0A6E61] dark:text-[#5EEAD4]"
                      >
                        {row.percent.toFixed(0)}%
                      </text>

                      <text
                        x={centerX}
                        y={padT + plotH + 17}
                        textAnchor="middle"
                        fill="currentColor"
                        className={`text-[10.5px] font-semibold ${
                          isActive
                            ? 'text-[#0A6E61] dark:text-[#5EEAD4]'
                            : 'text-[#1C1C1C] dark:text-[#EEF4F2]'
                        }`}
                      >
                        {abbreviateKecamatan(row.kecamatan)}
                      </text>
                      <text
                        x={centerX}
                        y={padT + plotH + 31}
                        textAnchor="middle"
                        fill="currentColor"
                        className="text-[9.5px] tabular-nums text-[#6B6B6B] dark:text-[#8FA59F]"
                      >
                        {row.sls_count} SLS
                      </text>

                      <rect
                        x={slotX}
                        y={padT - 12}
                        width={slotW}
                        height={plotH + padB + 4}
                        fill="transparent"
                      >
                        <title>{`${row.kecamatan}: Realisasi ${row.realisasi}/${row.target} (${row.percent.toFixed(1)}%)${isFasih ? `, Approved ${row.approved}` : ''}`}</title>
                      </rect>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}

          {kecRows.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {kecRows.map((row) => {
                const keyUpper = row.kecamatan.toUpperCase();
                const isSelected = activeKecFilter === keyUpper;
                return (
                  <button
                    key={row.kecamatan}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectKecFilter(keyUpper)}
                    className={`min-h-8 px-2.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#0A6E61] text-white dark:bg-[#2DD4BF] dark:text-[#0B100F]'
                        : 'bg-white dark:bg-[#192421] text-[#3D3D3D] dark:text-[#C2D1CD] ring-1 ring-black/6 dark:ring-white/10 hover:bg-[#DDF1EC] dark:hover:bg-[#133530] hover:text-[#0A6E61] dark:hover:text-[#5EEAD4]'
                    }`}
                  >
                    {abbreviateKecamatan(row.kecamatan)}{' '}
                    <span className="tabular-nums opacity-80">{row.percent.toFixed(0)}%</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Row 2: Pipeline Status FASIH (Khusus mode fasih atau jika ada hitungan status) */}
      {(isFasih || fasihPipeline.total > 0) && (
        <div className="rounded-[22px] bg-[#FAFAFA] dark:bg-[#121A18] ring-1 ring-black/5 dark:ring-white/10 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <Layers aria-hidden="true" className="size-4 text-[#0A6E61] dark:text-[#5EEAD4]" />
                <h3 className="text-[14.5px] font-semibold text-[#1C1C1C] dark:text-[#EEF4F2]">
                  Pipeline Status Dokumen FASIH
                </h3>
              </div>
              <p className="text-[11.5px] text-[#6B6B6B] dark:text-[#8FA59F] tabular-nums">
                Total {fasihPipeline.total} dokumen · Approved PML: {summary.percent_approved.toFixed(1)}%
              </p>
            </div>

            {fasihPipeline.rejected > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-500/35 px-3 py-1 text-[11.5px] font-semibold text-rose-700 dark:text-rose-300 tabular-nums">
                <AlertTriangle aria-hidden="true" className="size-3.5" />
                {fasihPipeline.rejected} Rejected perlu perbaikan
              </span>
            )}
          </div>

          <div
            className="h-4 w-full rounded-full overflow-hidden flex gap-0.5 bg-[#E8ECEB] dark:bg-[#1E2A27]"
            role="img"
            aria-label={`Distribusi status FASIH: ${fasihPipeline.stages.map((s) => `${s.label} ${s.count}`).join(', ')}`}
          >
            {fasihPipeline.total > 0 &&
              fasihPipeline.stages.map((stage) => {
                if (stage.count <= 0) return null;
                const pct = (stage.count / fasihPipeline.total) * 100;
                return (
                  <div
                    key={stage.key}
                    title={`${stage.label}: ${stage.count} (${pct.toFixed(1)}%)`}
                    className={`h-full transition-[width] duration-300 ${stage.barClass}`}
                    style={{ width: `${pct}%` }}
                  />
                );
              })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {fasihPipeline.stages.map((stage) => {
              const pct = fasihPipeline.total > 0 ? (stage.count / fasihPipeline.total) * 100 : 0;
              return (
                <div
                  key={stage.key}
                  className={`rounded-xl border px-3 py-2.5 ${stage.cardClass}`}
                >
                  <div className="flex items-center gap-1.5 text-[11.5px] text-[#6B6B6B] dark:text-[#8FA59F]">
                    <span className={`size-2 rounded-full shrink-0 ${stage.dotClass}`} aria-hidden="true" />
                    <span className="font-medium">{stage.label}</span>
                  </div>
                  <p className="mt-1 text-[16px] font-bold text-[#1C1C1C] dark:text-[#EEF4F2] tabular-nums leading-tight">
                    {stage.count}{' '}
                    <span className="text-[11px] font-normal text-[#6B6B6B] dark:text-[#8FA59F]">
                      ({pct.toFixed(0)}%)
                    </span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Row 3: Ranking Mitra (PPL) & Pengawas (PML) + Sortir Prioritas */}
      <div className="rounded-[22px] bg-[#FAFAFA] dark:bg-[#121A18] ring-1 ring-black/5 dark:ring-white/10 p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Users aria-hidden="true" className="size-4 text-[#0A6E61] dark:text-[#5EEAD4]" />
            <h3 className="text-[14.5px] font-semibold text-[#1C1C1C] dark:text-[#EEF4F2]">
              {rankMode === 'ppl'
                ? `Ranking Progres per Mitra (${pplRows.length} PPL/PCL)`
                : `Ranking Progres per Pengawas (${pmlRows.length} PML)`}
            </h3>
            {lowProgressCount > 0 && (
              <span className="rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-500/35 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300 tabular-nums">
                {lowProgressCount} di bawah 50%
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-full bg-[#EFEFEF] dark:bg-[#1D2825] p-1">
              <button
                type="button"
                aria-pressed={rankMode === 'ppl'}
                onClick={() => setRankMode('ppl')}
                className={`min-h-8 px-3 rounded-full text-[11.5px] font-semibold cursor-pointer transition-colors ${
                  rankMode === 'ppl'
                    ? 'bg-white dark:bg-[#273532] text-[#0A6E61] dark:text-[#5EEAD4] shadow-xs'
                    : 'text-[#525252] dark:text-[#9AB0AA]'
                }`}
              >
                Per Mitra
              </button>
              <button
                type="button"
                aria-pressed={rankMode === 'pml'}
                onClick={() => setRankMode('pml')}
                className={`min-h-8 px-3 rounded-full text-[11.5px] font-semibold cursor-pointer transition-colors ${
                  rankMode === 'pml'
                    ? 'bg-white dark:bg-[#273532] text-[#0A6E61] dark:text-[#5EEAD4] shadow-xs'
                    : 'text-[#525252] dark:text-[#9AB0AA]'
                }`}
              >
                Per PML
              </button>
            </div>

            <div className="inline-flex items-center rounded-full bg-[#EFEFEF] dark:bg-[#1D2825] p-1">
              <button
                type="button"
                aria-pressed={sortOrder === 'asc'}
                onClick={() => setSortOrder('asc')}
                className={`min-h-8 px-2.5 rounded-full text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                  sortOrder === 'asc'
                    ? 'bg-white dark:bg-[#273532] text-[#0A6E61] dark:text-[#5EEAD4] shadow-xs'
                    : 'text-[#525252] dark:text-[#9AB0AA]'
                }`}
              >
                <ArrowUpNarrowWide aria-hidden="true" className="size-3.5" />
                <span>Terendah</span>
              </button>
              <button
                type="button"
                aria-pressed={sortOrder === 'desc'}
                onClick={() => setSortOrder('desc')}
                className={`min-h-8 px-2.5 rounded-full text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                  sortOrder === 'desc'
                    ? 'bg-white dark:bg-[#273532] text-[#0A6E61] dark:text-[#5EEAD4] shadow-xs'
                    : 'text-[#525252] dark:text-[#9AB0AA]'
                }`}
              >
                <ArrowDownWideNarrow aria-hidden="true" className="size-3.5" />
                <span>Tertinggi</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[320px] overflow-y-auto pr-1">
          {sortedRankRows.map((item, idx) => {
            const isSelected =
              item.searchable &&
              activeSearch.trim().toLowerCase() === item.name.trim().toLowerCase();
            return (
              <button
                key={item.key}
                type="button"
                disabled={!item.searchable}
                onClick={() => item.searchable && onSearchMitra(item.name)}
                aria-pressed={item.searchable ? isSelected : undefined}
                className={`text-left rounded-xl p-3 space-y-2 border transition-colors ${
                  item.searchable ? 'cursor-pointer' : 'cursor-default opacity-80'
                } ${
                  isSelected
                    ? 'bg-white dark:bg-[#192825] border-[#0A6E61] dark:border-[#2DD4BF] ring-2 ring-[#0A6E61]/20 dark:ring-[#2DD4BF]/25'
                    : 'bg-white dark:bg-[#161F1D] border-[#E6E6E6] dark:border-[#273532] hover:border-[#0A6E61]/40 dark:hover:border-[#2DD4BF]/40'
                }`}
              >
                <div className="flex items-start justify-between gap-2 text-[12px]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="size-6 rounded-full bg-[#F0F0F0] dark:bg-[#1D2825] text-[#3D3D3D] dark:text-[#C2D1CD] text-[10.5px] font-bold tabular-nums inline-flex items-center justify-center shrink-0">
                      #{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-[#1C1C1C] dark:text-[#EEF4F2] truncate leading-tight">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#6B6B6B] dark:text-[#8FA59F] truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0 tabular-nums">
                    <p className="font-semibold text-[#1C1C1C] dark:text-[#EEF4F2]">
                      {item.realisasi}/{item.target} ({item.percent.toFixed(0)}%)
                    </p>
                    {isFasih && (
                      <p className="text-[10.5px] text-[#0A6E61] dark:text-[#5EEAD4]">
                        Appr {item.percentApproved.toFixed(0)}%
                      </p>
                    )}
                  </div>
                </div>

                <div className="relative h-2.5 w-full rounded-full bg-[#E8ECEB] dark:bg-[#1E2A27] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-[width] duration-300 ${progressBarClass(item.percent)}`}
                    style={{ width: `${Math.min(100, item.percent)}%` }}
                  />
                  {isFasih && item.approved > 0 && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 rounded-full bg-[#10B981]/55 dark:bg-[#6EE7B7]/45"
                      style={{ width: `${Math.min(100, item.percentApproved)}%` }}
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
