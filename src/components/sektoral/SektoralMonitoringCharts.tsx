import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Building2,
  Layers,
  PieChart,
} from 'lucide-react';
import { COLLECTION_METHOD_LABELS } from '../../lib/sektoralActivityExcel';
import type { ApiSektoralActivity } from '../../types';

export type SektoralStepFilter = 'all' | 'done' | 'progress' | 'none' | 'missing_link';

export interface SektoralMonitoringChartsProps {
  items: ApiSektoralActivity[];
  batchYear: number;
  activeOpdFilter: string;
  activeRomFilter: SektoralStepFilter;
  activeMetaFilter: SektoralStepFilter;
  onSelectOpdFilter: (opd: string) => void;
  onSelectRomFilter: (status: SektoralStepFilter) => void;
  onSelectMetaFilter: (status: SektoralStepFilter) => void;
}

type OpdSortKey = 'count' | 'highest' | 'followup';

function shortenOpdName(name: string): string {
  return name
    .replace(/\s+Kabupaten Bangka Barat$/i, '')
    .replace(/^Badan Kepegawaian dan Pengembangan Sumber Daya Manusia Daerah/i, 'BKPSDM')
    .replace(/^Badan Perencanaan Pembangunan, Riset dan Inovasi Daerah/i, 'Bapperida')
    .replace(/^Badan Kesatuan Bangsa dan Politik/i, 'Kesbangpol')
    .replace(/^Badan Penanggulangan Bencana Daerah/i, 'BPBD')
    .replace(/^Badan Pengelolaan Pajak dan Retribusi Daerah/i, 'BPPRD')
    .replace(/^Dinas Pemberdayaan Perempuan dan Perlindungan Anak, Pengendalian Penduduk dan Keluarga Berencana/i, 'DP3AP2KB')
    .replace(/^Dinas Koperasi, Usaha Kecil Menengah, dan Perdagangan/i, 'DKUP')
    .replace(/^Dinas Ketahanan Pangan dan Pertanian/i, 'DKPP')
    .replace(/^Dinas Pekerjaan Umum dan Penataan Ruang/i, 'PUPR')
    .replace(/^Dinas Perhubungan, Perumahan dan Kawasan Permukiman/i, 'Dishubperkim')
    .replace(/^Dinas Penanaman Modal, Pelayanan Terpadu Satu Pintu/i, 'DPMPTSP')
    .replace(/^Dinas Sosial, Pemberdayaan Masyarakat dan Desa/i, 'Dinsos PMD')
    .replace(/^Dinas Kependudukan dan Pencatatan Sipil/i, 'Dukcapil')
    .replace(/^Dinas Kearsipan dan Perpustakaan/i, 'Disarpus')
    .replace(/^Dinas Komunikasi dan Informatika/i, 'Diskominfo')
    .replace(/^Dinas Pendidikan Pemuda dan Olahraga/i, 'Disdikpora')
    .replace(/^Dinas Kebudayaan dan Pariwisata/i, 'Disbudpar')
    .replace(/^Dinas Lingkungan Hidup/i, 'DLH')
    .replace(/^Dinas Kesehatan/i, 'Dinkes')
    .replace(/^Dinas Perikanan/i, 'Dinas Perikanan')
    .replace(/^Satuan Polisi Pamong Praja dan Pemadam Kebakaran/i, 'Satpol PP & Damkar')
    .replace(/^Sekretariat Dewan Perwakilan Rakyat Daerah/i, 'Setwan DPRD');
}

interface ComplianceDonutProps {
  title: string;
  done: number;
  progress: number;
  none: number;
  total: number;
  stepPercent: number;
  activeFilter: SektoralStepFilter;
  onSelect: (status: SektoralStepFilter) => void;
}

function ComplianceDonut({
  title,
  done,
  progress,
  none,
  total,
  stepPercent,
  activeFilter,
  onSelect,
}: ComplianceDonutProps) {
  const r = 44;
  const c = 2 * Math.PI * r;
  const safeTotal = Math.max(1, total);
  const doneLen = (done / safeTotal) * c;
  const progLen = (progress / safeTotal) * c;
  const noneLen = (none / safeTotal) * c;

  const legendItems: {
    key: Exclude<SektoralStepFilter, 'all' | 'missing_link'>;
    label: string;
    count: number;
    dotClass: string;
  }[] = [
    {
      key: 'done',
      label: 'Selesai 3/3',
      count: done,
      dotClass: 'bg-[#0B63CE] dark:bg-[#60A5FA]',
    },
    {
      key: 'progress',
      label: 'Proses 1-2/3',
      count: progress,
      dotClass: 'bg-[#D97706] dark:bg-[#F59E0B]',
    },
    {
      key: 'none',
      label: 'Belum 0/3',
      count: none,
      dotClass: 'bg-[#94A3B8] dark:bg-[#475569]',
    },
  ];

  return (
    <div className="rounded-2xl bg-white/80 dark:bg-[#111B2E]/90 ring-1 ring-black/6 dark:ring-white/10 p-3.5 flex flex-col items-center gap-3">
      <p className="text-[12.5px] font-semibold text-[#0F172A] dark:text-[#F0F6FC] text-center">
        {title}
      </p>

      <div className="relative size-[120px] shrink-0">
        <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
          <circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            strokeWidth="13"
            className="stroke-[#E2E8F0] dark:stroke-[#1E293B]"
          />
          {none > 0 && (
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="none"
              strokeWidth="13"
              strokeDasharray={`${noneLen} ${c}`}
              strokeDashoffset={-(doneLen + progLen)}
              className="stroke-[#CBD5E1] dark:stroke-[#334155] transition-all duration-300"
            />
          )}
          {progress > 0 && (
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="none"
              strokeWidth="13"
              strokeDasharray={`${progLen} ${c}`}
              strokeDashoffset={-doneLen}
              className="stroke-[#D97706] dark:stroke-[#F59E0B] transition-all duration-300"
            />
          )}
          {done > 0 && (
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="none"
              strokeWidth="13"
              strokeDasharray={`${doneLen} ${c}`}
              strokeDashoffset={0}
              strokeLinecap={done === total ? 'butt' : 'round'}
              className="stroke-[#0B63CE] dark:stroke-[#60A5FA] transition-all duration-300"
            />
          )}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="font-display text-[20px] font-bold tabular-nums text-[#0F172A] dark:text-[#F0F6FC] leading-none">
            {stepPercent.toFixed(0)}%
          </span>
          <span className="text-[10.5px] font-medium text-[#526075] dark:text-[#8EA3C0] tabular-nums mt-0.5">
            3/3: {done}
          </span>
        </div>
      </div>

      <div className="w-full space-y-1">
        {legendItems.map((seg) => {
          const isActive = activeFilter === seg.key;
          return (
            <button
              key={seg.key}
              type="button"
              onClick={() => onSelect(seg.key)}
              aria-pressed={isActive}
              className={`w-full px-2.5 py-1.5 rounded-xl flex items-center justify-between gap-2 text-[11.5px] cursor-pointer transition-colors ${
                isActive
                  ? 'bg-[#E8F3FF] text-[#0A58CA] ring-1 ring-[#0B63CE]/35 dark:bg-[#13315C] dark:text-[#7DD3FC] dark:ring-[#60A5FA]/45 font-semibold'
                  : 'hover:bg-[#F4F7FB] dark:hover:bg-[#17233B] text-[#334155] dark:text-[#C5D4E8]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <span className={`size-2.5 rounded-full shrink-0 ${seg.dotClass}`} />
                <span className="truncate">{seg.label}</span>
              </span>
              <span className="font-semibold tabular-nums shrink-0">{seg.count}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function SektoralMonitoringCharts({
  items,
  batchYear,
  activeOpdFilter,
  activeRomFilter,
  activeMetaFilter,
  onSelectOpdFilter,
  onSelectRomFilter,
  onSelectMetaFilter,
}: SektoralMonitoringChartsProps) {
  const [opdSort, setOpdSort] = useState<OpdSortKey>('count');
  const [showAllOpd, setShowAllOpd] = useState(false);

  const effective = useMemo(
    () => items.filter((i) => i.active_2026 !== 'Duplikat'),
    [items]
  );

  const stats = useMemo(() => {
    const total = effective.length;
    const safeTotal = Math.max(1, total);

    const romDone = effective.filter((i) => i.romantik_progress === 3).length;
    const romProgress = effective.filter(
      (i) => i.romantik_progress > 0 && i.romantik_progress < 3
    ).length;
    const romNone = effective.filter((i) => i.romantik_progress === 0).length;
    const romSteps = effective.reduce((s, i) => s + i.romantik_progress, 0);
    const romPct = total > 0 ? (romSteps / (total * 3)) * 100 : 0;

    const metaDone = effective.filter((i) => i.metadata_progress === 3).length;
    const metaProgress = effective.filter(
      (i) => i.metadata_progress > 0 && i.metadata_progress < 3
    ).length;
    const metaNone = effective.filter((i) => i.metadata_progress === 0).length;
    const metaSteps = effective.reduce((s, i) => s + i.metadata_progress, 0);
    const metaPct = total > 0 ? (metaSteps / (total * 3)) * 100 : 0;

    const romFunnel = [
      {
        label: '1. Pengajuan Romantik',
        count: effective.filter((i) => i.romantik_pengajuan).length,
      },
      {
        label: '2. Surat Rekomendasi',
        count: effective.filter((i) => i.romantik_rekomendasi).length,
      },
      {
        label: '3. Surat Komitmen',
        count: effective.filter((i) => i.romantik_komitmen).length,
      },
    ];

    const sirusaCount = effective.filter((i) => i.metadata_sirusa).length;
    const linkCount = effective.filter((i) => Boolean(i.metadata_url)).length;
    const sirusaWithoutLink = effective.filter((i) => i.metadata_sirusa && !i.metadata_url).length;

    const metaFunnel = [
      {
        label: '1. Input',
        count: effective.filter((i) => i.metadata_input).length,
      },
      {
        label: '2. Perinda',
        count: effective.filter((i) => i.metadata_perinda).length,
      },
      {
        label: '3. Terbit SIRUSA',
        count: sirusaCount,
      },
      {
        label: 'Link INDAH Terisi',
        count: linkCount,
      },
    ];

    const methodCounts = new Map<string, { label: string; count: number }>();
    for (const item of effective) {
      if (item.collection_method && COLLECTION_METHOD_LABELS[item.collection_method]) {
        const key = String(item.collection_method);
        const prev = methodCounts.get(key);
        methodCounts.set(key, {
          label: `${key}. ${COLLECTION_METHOD_LABELS[item.collection_method]}`,
          count: (prev?.count ?? 0) + 1,
        });
      } else {
        const prev = methodCounts.get('unset');
        methodCounts.set('unset', {
          label: 'Belum diisi',
          count: (prev?.count ?? 0) + 1,
        });
      }
    }
    const methodRows = Array.from(methodCounts.values()).sort((a, b) => b.count - a.count);

    const plannedYes = effective.filter((i) => i.planned_2027 === true).length;
    const plannedNo = effective.filter((i) => i.planned_2027 === false).length;
    const plannedUnset = effective.filter((i) => i.planned_2027 === null).length;

    const priorityYes = effective.filter((i) => i.is_priority === true).length;
    const priorityNo = effective.filter((i) => i.is_priority === false).length;
    const priorityUnset = effective.filter((i) => i.is_priority === null).length;

    return {
      total,
      safeTotal,
      romDone,
      romProgress,
      romNone,
      romPct,
      metaDone,
      metaProgress,
      metaNone,
      metaPct,
      romFunnel,
      metaFunnel,
      sirusaWithoutLink,
      methodRows,
      plannedYes,
      plannedNo,
      plannedUnset,
      priorityYes,
      priorityNo,
      priorityUnset,
    };
  }, [effective]);

  const opdRows = useMemo(() => {
    const map = new Map<
      string,
      { count: number; priority: number; romSteps: number; metaSteps: number }
    >();
    for (const item of effective) {
      const prev = map.get(item.producer_unit) ?? {
        count: 0,
        priority: 0,
        romSteps: 0,
        metaSteps: 0,
      };
      map.set(item.producer_unit, {
        count: prev.count + 1,
        priority: prev.priority + (item.is_priority === true ? 1 : 0),
        romSteps: prev.romSteps + item.romantik_progress,
        metaSteps: prev.metaSteps + item.metadata_progress,
      });
    }

    const list = Array.from(map.entries()).map(([opd, v]) => {
      const totalSteps = Math.max(1, v.count * 3);
      const romPct = Math.round((v.romSteps / totalSteps) * 100);
      const metaPct = Math.round((v.metaSteps / totalSteps) * 100);
      return {
        opd,
        shortName: shortenOpdName(opd),
        count: v.count,
        priority: v.priority,
        romPct,
        metaPct,
        combinedPct: (romPct + metaPct) / 2,
      };
    });

    if (opdSort === 'highest') {
      return list.sort((a, b) => b.combinedPct - a.combinedPct || b.count - a.count);
    }
    if (opdSort === 'followup') {
      return list.sort(
        (a, b) => a.combinedPct - b.combinedPct || b.priority - a.priority || b.count - a.count
      );
    }
    return list.sort((a, b) => b.count - a.count || b.combinedPct - a.combinedPct);
  }, [effective, opdSort]);

  if (effective.length === 0) {
    return null;
  }

  const visibleOpds = showAllOpd ? opdRows : opdRows.slice(0, 8);
  const maxOpdCount = Math.max(1, ...opdRows.map((o) => o.count));

  return (
    <div
      aria-label="Grafik Monitoring Statistik Sektoral"
      className="grid grid-cols-1 xl:grid-cols-2 gap-4"
    >
      {/* Card 1: Dual Donut Kepatuhan Romantik & Metadata */}
      <div className="rounded-2xl bg-[#F4F7FB] dark:bg-[#17233B]/70 ring-1 ring-black/6 dark:ring-white/10 p-4 space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <PieChart aria-hidden="true" className="size-4 text-[#0A58CA] dark:text-[#7DD3FC]" />
            <h3 className="text-[13.5px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
              Distribusi Kepatuhan (Klik untuk Filter)
            </h3>
          </div>
          <span className="text-[11px] font-medium text-[#526075] dark:text-[#8EA3C0] tabular-nums shrink-0">
            {stats.total} kegiatan efektif
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ComplianceDonut
            title="Romantik"
            done={stats.romDone}
            progress={stats.romProgress}
            none={stats.romNone}
            total={stats.total}
            stepPercent={stats.romPct}
            activeFilter={activeRomFilter}
            onSelect={onSelectRomFilter}
          />
          <ComplianceDonut
            title="Metadata (INDAH)"
            done={stats.metaDone}
            progress={stats.metaProgress}
            none={stats.metaNone}
            total={stats.total}
            stepPercent={stats.metaPct}
            activeFilter={activeMetaFilter}
            onSelect={onSelectMetaFilter}
          />
        </div>
      </div>

      {/* Card 2: Funnel 3 Langkah Romantik & Metadata */}
      <div className="rounded-2xl bg-[#F4F7FB] dark:bg-[#17233B]/70 ring-1 ring-black/6 dark:ring-white/10 p-4 space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers aria-hidden="true" className="size-4 text-[#0A58CA] dark:text-[#7DD3FC]" />
            <h3 className="text-[13.5px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
              Funnel Tahapan Romantik &amp; Metadata
            </h3>
          </div>
          {stats.sirusaWithoutLink > 0 && (
            <button
              type="button"
              onClick={() => onSelectMetaFilter('missing_link')}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold cursor-pointer transition-colors shrink-0 ${
                activeMetaFilter === 'missing_link'
                  ? 'bg-amber-600 text-white'
                  : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200 hover:bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-700/60'
              }`}
            >
              <AlertCircle aria-hidden="true" className="size-3" />
              <span>{stats.sirusaWithoutLink} SIRUSA tanpa link</span>
            </button>
          )}
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-[11.5px] font-semibold uppercase tracking-wide text-[#0A58CA] dark:text-[#7DD3FC]">
              Tahapan Romantik
            </p>
            {stats.romFunnel.map((step) => {
              const pct = (step.count / stats.safeTotal) * 100;
              return (
                <div key={step.label} className="space-y-1">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-medium text-[#334155] dark:text-[#C5D4E8]">
                      {step.label}
                    </span>
                    <span className="font-semibold tabular-nums text-[#0F172A] dark:text-[#F0F6FC]">
                      {step.count}{' '}
                      <span className="font-normal text-[#526075] dark:text-[#8EA3C0]">
                        ({pct.toFixed(1)}%)
                      </span>
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white dark:bg-[#0D1628] overflow-hidden ring-1 ring-black/6 dark:ring-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#084FB0] via-[#0D6EFD] to-[#38BDF8] dark:from-[#2563EB] dark:via-[#60A5FA] dark:to-[#7DD3FC] transition-[width] duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="h-px bg-black/8 dark:bg-white/10" />

          <div className="space-y-2">
            <p className="text-[11.5px] font-semibold uppercase tracking-wide text-[#0A58CA] dark:text-[#7DD3FC]">
              Tahapan Metadata (INDAH &amp; SIRUSA)
            </p>
            {stats.metaFunnel.map((step) => {
              const pct = (step.count / stats.safeTotal) * 100;
              const isLinkRow = step.label === 'Link INDAH Terisi';
              return (
                <div key={step.label} className="space-y-1">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-medium text-[#334155] dark:text-[#C5D4E8]">
                      {step.label}
                    </span>
                    <span className="font-semibold tabular-nums text-[#0F172A] dark:text-[#F0F6FC]">
                      {step.count}{' '}
                      <span className="font-normal text-[#526075] dark:text-[#8EA3C0]">
                        ({pct.toFixed(1)}%)
                      </span>
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white dark:bg-[#0D1628] overflow-hidden ring-1 ring-black/6 dark:ring-white/10">
                    <div
                      className={`h-full rounded-full transition-[width] duration-300 ${
                        isLinkRow
                          ? 'bg-gradient-to-r from-[#0284C7] to-[#38BDF8] dark:from-[#38BDF8] dark:to-[#BAE6FD]'
                          : 'bg-gradient-to-r from-[#0B63CE] via-[#0EA5E9] to-[#7DD3FC] dark:from-[#0EA5E9] dark:via-[#60A5FA] dark:to-[#BAE6FD]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Card 3: Peringkat OPD */}
      <div className="rounded-2xl bg-[#F4F7FB] dark:bg-[#17233B]/70 ring-1 ring-black/6 dark:ring-white/10 p-4 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <Building2 aria-hidden="true" className="size-4 text-[#0A58CA] dark:text-[#7DD3FC]" />
            <h3 className="text-[13.5px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
              Peringkat OPD ({opdRows.length} Instansi)
            </h3>
          </div>

          <div className="inline-flex flex-wrap rounded-full bg-white dark:bg-[#0D1628] p-0.5 ring-1 ring-black/8 dark:ring-white/10 self-start sm:self-auto">
            {(
              [
                { key: 'count', label: 'Terbanyak' },
                { key: 'highest', label: 'Tertinggi' },
                { key: 'followup', label: 'Follow-up' },
              ] as { key: OpdSortKey; label: string }[]
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setOpdSort(opt.key)}
                className={`h-7 px-2.5 rounded-full text-[11px] font-semibold cursor-pointer transition-colors ${
                  opdSort === opt.key
                    ? 'bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18]'
                    : 'text-[#526075] hover:text-[#0F172A] dark:text-[#8EA3C0] dark:hover:text-[#F0F6FC]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-[#526075] dark:text-[#8EA3C0]">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#0B63CE] dark:bg-[#60A5FA]" />
            <span>Romantik %</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#0EA5E9] dark:bg-[#7DD3FC]" />
            <span>Metadata %</span>
          </span>
        </div>

        <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
          {visibleOpds.map((row) => {
            const isActive = activeOpdFilter === row.opd;
            const loadPct = opdSort === 'count' ? (row.count / maxOpdCount) * 100 : 100;
            return (
              <button
                key={row.opd}
                type="button"
                title={`${row.opd} (${row.count} kegiatan, Romantik ${row.romPct}%, Metadata ${row.metaPct}%)`}
                onClick={() => onSelectOpdFilter(row.opd)}
                className={`w-full text-left rounded-xl p-2.5 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#E8F3FF] ring-1 ring-[#0B63CE]/40 dark:bg-[#13315C] dark:ring-[#60A5FA]/50'
                    : 'bg-white/80 hover:bg-[#E8F3FF]/50 ring-1 ring-black/6 dark:bg-[#111B2E]/90 dark:hover:bg-[#132945]/80 dark:ring-white/10'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[12px] mb-1.5">
                  <span className="font-semibold text-[#0F172A] dark:text-[#F0F6FC] truncate">
                    {row.shortName}
                  </span>
                  <span className="text-[11px] text-[#526075] dark:text-[#8EA3C0] tabular-nums shrink-0 whitespace-nowrap">
                    {row.count} keg · R {row.romPct}% · M {row.metaPct}%
                  </span>
                </div>

                {opdSort === 'count' ? (
                  <div className="h-2 rounded-full bg-[#EDF3FA] dark:bg-[#0D1628] overflow-hidden mb-1">
                    <div
                      className="h-full rounded-full bg-[#93C5FD] dark:bg-[#3B82F6]/60 transition-[width] duration-300"
                      style={{ width: `${loadPct}%` }}
                    />
                  </div>
                ) : null}

                <div className="grid grid-cols-2 gap-1.5">
                  <div className="h-1.5 rounded-full bg-[#EDF3FA] dark:bg-[#0D1628] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0B63CE] dark:bg-[#60A5FA] transition-[width] duration-300"
                      style={{ width: `${row.romPct}%` }}
                    />
                  </div>
                  <div className="h-1.5 rounded-full bg-[#EDF3FA] dark:bg-[#0D1628] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0EA5E9] dark:bg-[#7DD3FC] transition-[width] duration-300"
                      style={{ width: `${row.metaPct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {opdRows.length > 8 && (
          <button
            type="button"
            onClick={() => setShowAllOpd((v) => !v)}
            className="text-[12px] font-semibold text-[#0A58CA] dark:text-[#7DD3FC] hover:underline cursor-pointer"
          >
            {showAllOpd ? 'Tampilkan ringkas (8 OPD)' : `Lihat semua (${opdRows.length} OPD)`}
          </button>
        )}
      </div>

      {/* Card 4: Komposisi Metodologi & Target Batch Year */}
      <div className="rounded-2xl bg-[#F4F7FB] dark:bg-[#17233B]/70 ring-1 ring-black/6 dark:ring-white/10 p-4 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <BarChart3 aria-hidden="true" className="size-4 text-[#0A58CA] dark:text-[#7DD3FC]" />
            <h3 className="text-[13.5px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
              Komposisi Cara Pengumpulan Data
            </h3>
          </div>

          <div className="space-y-2.5">
            {stats.methodRows.map((m) => {
              const pct = (m.count / stats.safeTotal) * 100;
              return (
                <div key={m.label} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="font-medium text-[#334155] dark:text-[#C5D4E8] truncate">
                      {m.label}
                    </span>
                    <span className="font-semibold tabular-nums text-[#0F172A] dark:text-[#F0F6FC] shrink-0">
                      {m.count}{' '}
                      <span className="font-normal text-[#526075] dark:text-[#8EA3C0]">
                        ({pct.toFixed(1)}%)
                      </span>
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white dark:bg-[#0D1628] overflow-hidden ring-1 ring-black/6 dark:ring-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0B63CE] to-[#38BDF8] dark:from-[#3B82F6] dark:to-[#7DD3FC] transition-[width] duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 pt-3 border-t border-black/8 dark:border-white/10">
          {/* Rencana Tahun */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                Rencana Tahun {batchYear}
              </span>
              <span className="text-[11px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
                {stats.total} kegiatan
              </span>
            </div>
            <div className="h-3 rounded-full overflow-hidden flex bg-white dark:bg-[#0D1628] ring-1 ring-black/6 dark:ring-white/10">
              {stats.plannedYes > 0 && (
                <div
                  className="h-full bg-[#0B63CE] dark:bg-[#60A5FA]"
                  style={{ width: `${(stats.plannedYes / stats.safeTotal) * 100}%` }}
                  title={`Ya: ${stats.plannedYes}`}
                />
              )}
              {stats.plannedNo > 0 && (
                <div
                  className="h-full bg-rose-500 dark:bg-rose-400"
                  style={{ width: `${(stats.plannedNo / stats.safeTotal) * 100}%` }}
                  title={`Tidak: ${stats.plannedNo}`}
                />
              )}
              {stats.plannedUnset > 0 && (
                <div
                  className="h-full bg-[#CBD5E1] dark:bg-[#334155]"
                  style={{ width: `${(stats.plannedUnset / stats.safeTotal) * 100}%` }}
                  title={`Belum diisi: ${stats.plannedUnset}`}
                />
              )}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#0B63CE] dark:bg-[#60A5FA]" />
                <span>Ya: {stats.plannedYes}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-rose-500 dark:bg-rose-400" />
                <span>Tidak: {stats.plannedNo}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
                <span>Belum: {stats.plannedUnset}</span>
              </span>
            </div>
          </div>

          {/* Data Prioritas */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                Komposisi Data Prioritas
              </span>
              <span className="text-[11px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
                {((stats.priorityYes / stats.safeTotal) * 100).toFixed(1)}% prioritas
              </span>
            </div>
            <div className="h-3 rounded-full overflow-hidden flex bg-white dark:bg-[#0D1628] ring-1 ring-black/6 dark:ring-white/10">
              {stats.priorityYes > 0 && (
                <div
                  className="h-full bg-amber-500 dark:bg-amber-400"
                  style={{ width: `${(stats.priorityYes / stats.safeTotal) * 100}%` }}
                  title={`Prioritas: ${stats.priorityYes}`}
                />
              )}
              {stats.priorityNo > 0 && (
                <div
                  className="h-full bg-[#94A3B8] dark:bg-[#475569]"
                  style={{ width: `${(stats.priorityNo / stats.safeTotal) * 100}%` }}
                  title={`Non-Prioritas: ${stats.priorityNo}`}
                />
              )}
              {stats.priorityUnset > 0 && (
                <div
                  className="h-full bg-[#CBD5E1] dark:bg-[#334155]"
                  style={{ width: `${(stats.priorityUnset / stats.safeTotal) * 100}%` }}
                  title={`Belum diisi: ${stats.priorityUnset}`}
                />
              )}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-amber-500 dark:bg-amber-400" />
                <span>Prioritas: {stats.priorityYes}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#94A3B8] dark:bg-[#475569]" />
                <span>Non-Prioritas: {stats.priorityNo}</span>
              </span>
              {stats.priorityUnset > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
                  <span>Belum: {stats.priorityUnset}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
