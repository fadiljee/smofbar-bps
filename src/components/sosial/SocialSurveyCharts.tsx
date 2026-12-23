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
import { formatNumberId, formatPercentId } from '../../lib/format';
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
  if (pct >= 100) return 'bg-[#0B63CE]';
  if (pct >= 50) return 'bg-[#B45309]';
  return 'bg-[#B91C1C]';
}

function formatKecamatanShort(name: string): string {
  const cleaned = name.trim().toLowerCase();
  if (cleaned === 'simpang teritip') return 'S. Teritip';
  if (cleaned === 'parit tiga' || cleaned === 'parittiga') return 'Parit Tiga';
  if (cleaned === 'kelapa') return 'Kelapa';
  if (cleaned === 'mentok' || cleaned === 'muntok') return 'Mentok';
  if (cleaned === 'tempilang') return 'Tempilang';
  if (cleaned === 'jebus') return 'Jebus';
  const titled = cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase());
  if (titled.length > 13) return `${titled.slice(0, 12)}...`;
  return titled;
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
        dotClass: 'bg-[#0B63CE]',
        strokeClass: 'text-[#0B63CE]',
      },
      {
        key: 'progress',
        label: 'Berjalan',
        count: summary.in_progress_count,
        dotClass: 'bg-[#B45309]',
        strokeClass: 'text-[#B45309]',
      },
      {
        key: 'none',
        label: 'Belum mulai',
        count: summary.not_started_count,
        dotClass: 'bg-[#B91C1C]',
        strokeClass: 'text-[#B91C1C]',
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
        value: formatPercentId(summary.percent_realisasi, 1),
        label: 'Capaian global',
      };
    }
    const found = donutSegments.find((s) => s.key === key);
    if (!found) {
      return {
        value: formatPercentId(summary.percent_realisasi, 1),
        label: 'Capaian global',
      };
    }
    return {
      value: `${formatNumberId(found.count)} SLS`,
      label: `${found.label} (${formatPercentId(found.sharePct, 0)})`,
    };
  }, [hoveredStatus, activeStatusFilter, donutSegments, summary.percent_realisasi]);

  const kecRows = useMemo(
    () =>
      summary.by_kecamatan.toSorted((a, b) =>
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
        barClass: 'bg-[#64748B]',
        dotClass: 'bg-[#64748B]',
        cardClass: 'bg-white border-[#CBD5E1]',
      },
      {
        key: 'draft',
        label: 'Draft',
        count: draft,
        barClass: 'bg-[#B45309]',
        dotClass: 'bg-[#B45309]',
        cardClass: 'bg-white border-[#CBD5E1]',
      },
      {
        key: 'submitted',
        label: 'Submitted',
        count: submitted,
        barClass: 'bg-[#0369A1]',
        dotClass: 'bg-[#0369A1]',
        cardClass: 'bg-white border-[#CBD5E1]',
      },
      {
        key: 'rejected',
        label: 'Rejected',
        count: rejected,
        barClass: 'bg-[#B91C1C]',
        dotClass: 'bg-[#B91C1C]',
        cardClass:
          rejected > 0
            ? 'bg-[#FEF2F2] border-[#FECACA]'
            : 'bg-white border-[#CBD5E1]',
      },
      {
        key: 'approved',
        label: 'Approved',
        count: approved,
        barClass: 'bg-[#0F766E]',
        dotClass: 'bg-[#0F766E]',
        cardClass: 'bg-white border-[#CBD5E1]',
      },
    ];
    return { total, rejected, approved, stages };
  }, [assignments]);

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
      subtitle: `${formatNumberId(e.pplSet.size)} PPL · ${formatNumberId(e.slsCount)} SLS`,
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
        subtitle:
          [item.kecamatan, item.pml_name ? `PML: ${item.pml_name}` : null]
            .filter(Boolean)
            .join(' · ') || `${formatNumberId(item.sls_count)} SLS`,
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
    return base.toSorted((a, b) => {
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

  const svgW = 640;
  const svgH = 252;
  const padL = 46;
  const padR = 16;
  const padT = 28;
  const padB = 46;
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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 rounded-[22px] bg-[#F4F7FB] ring-1 ring-black/6 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <PieChart aria-hidden="true" className="size-4 text-[#0A58CA]" />
              <h3 className="text-[15px] font-semibold text-[#0F172A]">
                Bagaimana status penyelesaian SLS?
              </h3>
            </div>
            <p className="text-[12px] text-[#526075]">
              Pilih status untuk memfilter tabel ({formatNumberId(totalSls)} SLS)
            </p>
          </div>

          <div className="flex items-center justify-center py-1">
            <svg
              viewBox="0 0 200 200"
              className="w-[184px] h-[184px] overflow-visible"
              role="img"
              aria-label={`Status ${formatNumberId(totalSls)} SLS: ${formatNumberId(summary.completed_count)} selesai, ${formatNumberId(summary.in_progress_count)} berjalan, ${formatNumberId(summary.not_started_count)} belum mulai`}
            >
              <circle
                cx="100"
                cy="100"
                r="72"
                fill="none"
                stroke="currentColor"
                strokeWidth="18"
                className="text-[#CBD5E1]"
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
                      <title>{`${seg.label}: ${formatNumberId(seg.count)} SLS (${formatPercentId(seg.sharePct, 1)})`}</title>
                    </circle>
                  );
                })}
              <text
                x="100"
                y="96"
                textAnchor="middle"
                fill="currentColor"
                className="font-display font-bold text-[24px] tabular-nums text-[#0F172A]"
              >
                {activeDonutInfo.value}
              </text>
              <text
                x="100"
                y="118"
                textAnchor="middle"
                fill="currentColor"
                className="text-[12px] font-medium text-[#526075]"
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
                  className={`w-full min-h-11 sm:min-h-10 px-3 py-1.5 rounded-xl flex items-center justify-between gap-2 text-[12.5px] transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white ring-2 ring-[#0B63CE]'
                      : 'hover:bg-white ring-1 ring-transparent'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className={`size-2.5 rounded-full shrink-0 ${seg.dotClass}`} aria-hidden="true" />
                    <span className="font-medium text-[#0F172A] truncate">
                      {seg.label}
                    </span>
                  </span>
                  <span className="tabular-nums font-semibold text-[#1E293B] shrink-0">
                    {formatNumberId(seg.count)}{' '}
                    <span className="font-normal text-[#526075]">
                      ({formatPercentId(seg.sharePct, 0)})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-8 rounded-[22px] bg-[#F4F7FB] ring-1 ring-black/6 p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <BarChart3 aria-hidden="true" className="size-4 text-[#0A58CA]" />
                <h3 className="text-[15px] font-semibold text-[#0F172A]">
                  Bagaimana capaian tiap kecamatan?
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-[12px] text-[#526075]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-xs bg-[#CBDDF5]" aria-hidden="true" />
                  Target
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-xs bg-[#0B63CE]" aria-hidden="true" />
                  Realisasi
                </span>
                {isFasih && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2.5 rounded-xs bg-[#0F766E]" aria-hidden="true" />
                    Approved PML
                  </span>
                )}
              </div>
            </div>

            {kecReadout ? (
              <div className="rounded-xl bg-[#E8F3FF] px-3 py-1.5 text-[12px] font-semibold text-[#0A58CA] tabular-nums">
                {formatKecamatanShort(kecReadout.kecamatan)}: {formatNumberId(kecReadout.realisasi)}/
                {formatNumberId(kecReadout.target)} ({formatPercentId(kecReadout.percent, 1)})
                {isFasih ? ` · Appr ${formatNumberId(kecReadout.approved)}` : ''}
              </div>
            ) : (
              <span className="text-[12px] text-[#526075]">
                {formatNumberId(kecRows.length)} wilayah, pilih untuk memfilter
              </span>
            )}
          </div>

          {kecRows.length === 0 ? (
            <div className="h-[220px] flex items-center justify-center text-[13px] text-[#526075]">
              Belum ada data kecamatan.
            </div>
          ) : (
            <div className="w-full overflow-x-auto" tabIndex={0} role="region" aria-label="Grafik capaian per kecamatan">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full min-w-[480px] h-[238px]"
                role="img"
                aria-label="Perbandingan target dan realisasi per kecamatan"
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
                        className="text-[#CBD5E1]"
                      />
                      <text
                        x={padL - 8}
                        y={y + 4}
                        textAnchor="end"
                        fill="currentColor"
                        className="text-[12px] font-mono tabular-nums text-[#526075]"
                      >
                        {formatNumberId(tick)}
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
                          className={isActive ? 'text-[#E8F3FF]' : 'text-white'}
                        />
                      )}

                      <rect
                        x={startX}
                        y={padT + plotH - targetH}
                        width={barW}
                        height={Math.max(0, targetH)}
                        rx="4"
                        className="fill-[#CBDDF5]"
                      />
                      <rect
                        x={startX + barW + barGap}
                        y={padT + plotH - realH}
                        width={barW}
                        height={Math.max(0, realH)}
                        rx="4"
                        className="fill-[#0B63CE]"
                      />
                      {isFasih && (
                        <rect
                          x={startX + (barW + barGap) * 2}
                          y={padT + plotH - apprH}
                          width={barW}
                          height={Math.max(0, apprH)}
                          rx="4"
                          className="fill-[#0F766E]"
                        />
                      )}

                      <text
                        x={centerX}
                        y={Math.max(15, tallestY - 6)}
                        textAnchor="middle"
                        fill="currentColor"
                        className="text-[12px] font-semibold tabular-nums text-[#0A58CA]"
                      >
                        {formatPercentId(row.percent, 0)}
                      </text>

                      <text
                        x={centerX}
                        y={padT + plotH + 19}
                        textAnchor="middle"
                        fill="currentColor"
                        className={`text-[12px] font-semibold ${
                          isActive ? 'text-[#0A58CA]' : 'text-[#0F172A]'
                        }`}
                      >
                        {formatKecamatanShort(row.kecamatan)}
                      </text>
                      <text
                        x={centerX}
                        y={padT + plotH + 35}
                        textAnchor="middle"
                        fill="currentColor"
                        className="text-[12px] tabular-nums text-[#526075]"
                      >
                        {formatNumberId(row.sls_count)} SLS
                      </text>

                      <rect
                        x={slotX}
                        y={padT - 12}
                        width={slotW}
                        height={plotH + padB + 4}
                        fill="transparent"
                      >
                        <title>{`${formatKecamatanShort(row.kecamatan)}: Realisasi ${formatNumberId(row.realisasi)}/${formatNumberId(row.target)} (${formatPercentId(row.percent, 1)})${isFasih ? `, Approved ${formatNumberId(row.approved)}` : ''}`}</title>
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
                    className={`min-h-11 sm:min-h-9 px-3 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#0B63CE] text-white'
                        : 'bg-white text-[#1E293B] ring-1 ring-black/8 hover:bg-[#E8F3FF] hover:text-[#0A58CA]'
                    }`}
                  >
                    {formatKecamatanShort(row.kecamatan)}{' '}
                    <span className="tabular-nums opacity-85">{formatPercentId(row.percent, 0)}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {(isFasih || fasihPipeline.total > 0) && (
        <div className="rounded-[22px] bg-[#F4F7FB] ring-1 ring-black/6 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <Layers aria-hidden="true" className="size-4 text-[#0A58CA]" />
                <h3 className="text-[15px] font-semibold text-[#0F172A]">
                  Di mana posisi dokumen FASIH?
                </h3>
              </div>
              <p className="text-[12px] text-[#526075] tabular-nums">
                Total {formatNumberId(fasihPipeline.total)} dokumen · Approved PML{' '}
                {formatPercentId(summary.percent_approved, 1)}
              </p>
            </div>

            {fasihPipeline.rejected > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF2F2] border border-[#FECACA] px-3 py-1 text-[12px] font-semibold text-[#B91C1C] tabular-nums">
                <AlertTriangle aria-hidden="true" className="size-3.5" />
                {formatNumberId(fasihPipeline.rejected)} Rejected perlu perbaikan
              </span>
            )}
          </div>

          <div
            className="h-4 w-full rounded-full overflow-hidden flex gap-0.5 bg-[#E2E8F0]"
            role="img"
            aria-label={`Distribusi status FASIH: ${fasihPipeline.stages.map((s) => `${s.label} ${formatNumberId(s.count)}`).join(', ')}`}
          >
            {fasihPipeline.total > 0 &&
              fasihPipeline.stages.map((stage) => {
                if (stage.count <= 0) return null;
                const pct = (stage.count / fasihPipeline.total) * 100;
                return (
                  <div
                    key={stage.key}
                    title={`${stage.label}: ${formatNumberId(stage.count)} (${formatPercentId(pct, 1)})`}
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
                  <div className="flex items-center gap-1.5 text-[12px] text-[#526075]">
                    <span className={`size-2.5 rounded-full shrink-0 ${stage.dotClass}`} aria-hidden="true" />
                    <span className="font-medium">{stage.label}</span>
                  </div>
                  <p className="mt-1 text-[16px] font-bold text-[#0F172A] tabular-nums leading-tight">
                    {formatNumberId(stage.count)}{' '}
                    <span className="text-[12px] font-normal text-[#526075]">
                      ({formatPercentId(pct, 0)})
                    </span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="rounded-[22px] bg-[#F4F7FB] ring-1 ring-black/6 p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Users aria-hidden="true" className="size-4 text-[#0A58CA]" />
            <h3 className="text-[15px] font-semibold text-[#0F172A]">
              {rankMode === 'ppl'
                ? `Siapa mitra yang perlu didorong dulu? (${formatNumberId(pplRows.length)} PPL)`
                : `Bagaimana capaian tiap pengawas? (${formatNumberId(pmlRows.length)} PML)`}
            </h3>
            {lowProgressCount > 0 && (
              <span className="rounded-full bg-[#FEF2F2] border border-[#FECACA] px-2.5 py-0.5 text-[12px] font-semibold text-[#B91C1C] tabular-nums">
                {formatNumberId(lowProgressCount)} di bawah 50%
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-full bg-[#E2E8F0] p-1">
              <button
                type="button"
                aria-pressed={rankMode === 'ppl'}
                onClick={() => setRankMode('ppl')}
                className={`min-h-10 sm:min-h-8 px-3 rounded-full text-[12px] font-semibold cursor-pointer transition-colors ${
                  rankMode === 'ppl'
                    ? 'bg-white text-[#0A58CA] shadow-xs'
                    : 'text-[#334155]'
                }`}
              >
                Per Mitra
              </button>
              <button
                type="button"
                aria-pressed={rankMode === 'pml'}
                onClick={() => setRankMode('pml')}
                className={`min-h-10 sm:min-h-8 px-3 rounded-full text-[12px] font-semibold cursor-pointer transition-colors ${
                  rankMode === 'pml'
                    ? 'bg-white text-[#0A58CA] shadow-xs'
                    : 'text-[#334155]'
                }`}
              >
                Per PML
              </button>
            </div>

            <div className="inline-flex items-center rounded-full bg-[#E2E8F0] p-1">
              <button
                type="button"
                aria-pressed={sortOrder === 'asc'}
                onClick={() => setSortOrder('asc')}
                className={`min-h-10 sm:min-h-8 px-2.5 rounded-full text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                  sortOrder === 'asc'
                    ? 'bg-white text-[#0A58CA] shadow-xs'
                    : 'text-[#334155]'
                }`}
              >
                <ArrowUpNarrowWide aria-hidden="true" className="size-3.5" />
                <span>Terendah</span>
              </button>
              <button
                type="button"
                aria-pressed={sortOrder === 'desc'}
                onClick={() => setSortOrder('desc')}
                className={`min-h-10 sm:min-h-8 px-2.5 rounded-full text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                  sortOrder === 'desc'
                    ? 'bg-white text-[#0A58CA] shadow-xs'
                    : 'text-[#334155]'
                }`}
              >
                <ArrowDownWideNarrow aria-hidden="true" className="size-3.5" />
                <span>Tertinggi</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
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
                    ? 'bg-white border-[#0B63CE] ring-2 ring-[#0B63CE]/20'
                    : 'bg-white border-[#CBD5E1] hover:border-[#0B63CE]/60'
                }`}
              >
                <div className="flex items-start justify-between gap-2 text-[12.5px]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="size-6 rounded-full bg-[#EDF3FA] text-[#1E293B] text-[12px] font-bold tabular-nums inline-flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-[#0F172A] truncate leading-tight">
                        {item.name}
                      </p>
                      <p className="text-[12px] text-[#526075] truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0 tabular-nums">
                    <p className="font-semibold text-[#0F172A]">
                      {formatNumberId(item.realisasi)}/{formatNumberId(item.target)} (
                      {formatPercentId(item.percent, 0)})
                    </p>
                    {isFasih && (
                      <p className="text-[12px] text-[#0F766E]">
                        Appr {formatPercentId(item.percentApproved, 0)}
                      </p>
                    )}
                  </div>
                </div>

                <div className="relative h-2.5 w-full rounded-full bg-[#E2E8F0] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-[width] duration-300 ${progressBarClass(item.percent)}`}
                    style={{ width: `${Math.min(100, item.percent)}%` }}
                  />
                  {isFasih && item.approved > 0 && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 rounded-full bg-[#0F766E]/60"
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
