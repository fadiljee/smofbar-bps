import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Building2,
  Layers,
  PieChart,
} from 'lucide-react';
import { formatNumberId, formatPercentId } from '../../lib/format';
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
      dotClass: 'bg-[#0B63CE]',
    },
    {
      key: 'progress',
      label: 'Proses 1-2/3',
      count: progress,
      dotClass: 'bg-[#B45309]',
    },
    {
      key: 'none',
      label: 'Belum 0/3',
      count: none,
      dotClass: 'bg-[#64748B]',
    },
  ];

  return (
    <div className="rounded-2xl bg-white ring-1 ring-black/6 p-3.5 flex flex-col items-center gap-3">
      <p className="text-[13px] font-semibold text-[#0F172A] text-center">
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
            className="stroke-[#E2E8F0]"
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
              className="stroke-[#64748B] transition-[stroke-dashoffset] duration-300"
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
              className="stroke-[#B45309] transition-[stroke-dashoffset] duration-300"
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
              className="stroke-[#0B63CE] transition-[stroke-dashoffset] duration-300"
            />
          )}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="font-display text-[20px] font-bold tabular-nums text-[#0F172A] leading-none">
            {formatPercentId(stepPercent, 0)}
          </span>
          <span className="text-[12px] font-medium text-[#526075] tabular-nums mt-0.5">
            {formatNumberId(done)} selesai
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
              className={`w-full min-h-10 sm:min-h-9 px-2.5 py-1.5 rounded-xl flex items-center justify-between gap-2 text-[12px] cursor-pointer transition-colors ${
                isActive
                  ? 'bg-[#E8F3FF] text-[#0A58CA] ring-1 ring-[#0B63CE]/40 font-semibold'
                  : 'hover:bg-[#F4F7FB] text-[#1E293B]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <span className={`size-2.5 rounded-full shrink-0 ${seg.dotClass}`} aria-hidden="true" />
                <span className="truncate">{seg.label}</span>
              </span>
              <span className="font-semibold tabular-nums shrink-0">{formatNumberId(seg.count)}</span>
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
        label: 'Link INDAH terisi',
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
    const methodRows = Array.from(methodCounts.values()).toSorted((a, b) => b.count - a.count);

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
      return list.toSorted((a, b) => b.combinedPct - a.combinedPct || b.count - a.count);
    }
    if (opdSort === 'followup') {
      return list.toSorted(
        (a, b) => a.combinedPct - b.combinedPct || b.priority - a.priority || b.count - a.count
      );
    }
    return list.toSorted((a, b) => b.count - a.count || b.combinedPct - a.combinedPct);
  }, [effective, opdSort]);

  if (effective.length === 0) {
    return null;
  }

  const visibleOpds = showAllOpd ? opdRows : opdRows.slice(0, 8);
  const maxOpdCount = Math.max(1, ...opdRows.map((o) => o.count));

  return (
    <div
      aria-label="Grafik Monitoring Statistik Sektoral"
      className="grid grid-cols-1 xl:grid-cols-12 gap-4"
    >
      <div className="xl:col-span-5 rounded-2xl bg-[#F4F7FB] ring-1 ring-black/6 p-4 space-y-3.5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <PieChart aria-hidden="true" className="size-4 text-[#0A58CA]" />
            <h3 className="text-[14px] font-semibold text-[#0F172A]">
              Seberapa patuh Romantik dan Metadata?
            </h3>
          </div>
          <span className="text-[12px] font-medium text-[#526075] tabular-nums shrink-0">
            {formatNumberId(stats.total)} kegiatan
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

      <div className="xl:col-span-7 rounded-2xl bg-[#F4F7FB] ring-1 ring-black/6 p-4 space-y-3.5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers aria-hidden="true" className="size-4 text-[#0A58CA]" />
            <h3 className="text-[14px] font-semibold text-[#0F172A]">
              Di tahap mana kegiatan tertahan?
            </h3>
          </div>
          {stats.sirusaWithoutLink > 0 && (
            <button
              type="button"
              onClick={() => onSelectMetaFilter('missing_link')}
              className={`inline-flex items-center gap-1 rounded-full px-3 min-h-9 sm:min-h-7 text-[12px] font-semibold cursor-pointer transition-colors shrink-0 ${
                activeMetaFilter === 'missing_link'
                  ? 'bg-[#B45309] text-white'
                  : 'bg-[#FEF5D2] text-[#92400E] ring-1 ring-[#F59E0B]/40 hover:bg-[#FDE68A]'
              }`}
            >
              <AlertCircle aria-hidden="true" className="size-3.5" />
              <span>{formatNumberId(stats.sirusaWithoutLink)} SIRUSA tanpa link</span>
            </button>
          )}
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-[12px] font-semibold text-[#0A58CA]">
              Tahapan Romantik
            </p>
            {stats.romFunnel.map((step) => {
              const pct = (step.count / stats.safeTotal) * 100;
              return (
                <div key={step.label} className="space-y-1">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="font-medium text-[#1E293B]">
                      {step.label}
                    </span>
                    <span className="font-semibold tabular-nums text-[#0F172A]">
                      {formatNumberId(step.count)}{' '}
                      <span className="font-normal text-[#526075]">
                        ({formatPercentId(pct, 1)})
                      </span>
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white overflow-hidden ring-1 ring-black/6">
                    <div
                      className="h-full rounded-full bg-[#0B63CE] transition-[width] duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="h-px bg-black/8" />

          <div className="space-y-2">
            <p className="text-[12px] font-semibold text-[#0369A1]">
              Tahapan Metadata (INDAH &amp; SIRUSA)
            </p>
            {stats.metaFunnel.map((step) => {
              const pct = (step.count / stats.safeTotal) * 100;
              const isLinkRow = step.label === 'Link INDAH terisi';
              return (
                <div key={step.label} className="space-y-1">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="font-medium text-[#1E293B]">
                      {step.label}
                    </span>
                    <span className="font-semibold tabular-nums text-[#0F172A]">
                      {formatNumberId(step.count)}{' '}
                      <span className="font-normal text-[#526075]">
                        ({formatPercentId(pct, 1)})
                      </span>
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white overflow-hidden ring-1 ring-black/6">
                    <div
                      className={`h-full rounded-full transition-[width] duration-300 ${
                        isLinkRow ? 'bg-[#0F766E]' : 'bg-[#0369A1]'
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

      <div className="xl:col-span-7 rounded-2xl bg-[#F4F7FB] ring-1 ring-black/6 p-4 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <Building2 aria-hidden="true" className="size-4 text-[#0A58CA]" />
            <h3 className="text-[14px] font-semibold text-[#0F172A]">
              OPD mana paling butuh follow-up? ({formatNumberId(opdRows.length)} instansi)
            </h3>
          </div>

          <div className="inline-flex flex-wrap rounded-full bg-white p-0.5 ring-1 ring-black/8 self-start sm:self-auto">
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
                aria-pressed={opdSort === opt.key}
                onClick={() => setOpdSort(opt.key)}
                className={`min-h-9 sm:min-h-7 px-3 rounded-full text-[12px] font-semibold cursor-pointer transition-colors ${
                  opdSort === opt.key
                    ? 'bg-[#0B63CE] text-white'
                    : 'text-[#526075] hover:text-[#0F172A]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 text-[12px] text-[#526075]">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#0B63CE]" aria-hidden="true" />
            <span>Romantik %</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#0369A1]" aria-hidden="true" />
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
                aria-pressed={isActive}
                title={`${row.opd} (${formatNumberId(row.count)} kegiatan, Romantik ${row.romPct}%, Metadata ${row.metaPct}%)`}
                onClick={() => onSelectOpdFilter(row.opd)}
                className={`w-full text-left rounded-xl p-2.5 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#E8F3FF] ring-1 ring-[#0B63CE]/40'
                    : 'bg-white hover:bg-[#E8F3FF]/50 ring-1 ring-black/6'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] mb-1.5">
                  <span className="font-semibold text-[#0F172A] leading-snug">
                    {row.shortName}
                  </span>
                  <span className="text-[12px] text-[#526075] tabular-nums shrink-0 whitespace-nowrap">
                    {formatNumberId(row.count)} keg · R {row.romPct}% · M {row.metaPct}%
                  </span>
                </div>

                {opdSort === 'count' ? (
                  <div className="h-2 rounded-full bg-[#E2E8F0] overflow-hidden mb-1">
                    <div
                      className="h-full rounded-full bg-[#94A3B8] transition-[width] duration-300"
                      style={{ width: `${loadPct}%` }}
                    />
                  </div>
                ) : null}

                <div className="grid grid-cols-2 gap-1.5">
                  <div className="h-1.5 rounded-full bg-[#E2E8F0] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0B63CE] transition-[width] duration-300"
                      style={{ width: `${row.romPct}%` }}
                    />
                  </div>
                  <div className="h-1.5 rounded-full bg-[#E2E8F0] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0369A1] transition-[width] duration-300"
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
            className="min-h-10 sm:min-h-8 text-[12.5px] font-semibold text-[#0A58CA] hover:underline cursor-pointer"
          >
            {showAllOpd
              ? 'Tampilkan ringkas (8 OPD)'
              : `Lihat semua (${formatNumberId(opdRows.length)} OPD)`}
          </button>
        )}
      </div>

      <div className="xl:col-span-5 rounded-2xl bg-[#F4F7FB] ring-1 ring-black/6 p-4 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <BarChart3 aria-hidden="true" className="size-4 text-[#0A58CA]" />
            <h3 className="text-[14px] font-semibold text-[#0F172A]">
              Bagaimana metode dan rencana {batchYear}?
            </h3>
          </div>

          <div className="space-y-2.5">
            {stats.methodRows.map((m) => {
              const pct = (m.count / stats.safeTotal) * 100;
              return (
                <div key={m.label} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[12.5px]">
                    <span className="font-medium text-[#1E293B] truncate">
                      {m.label}
                    </span>
                    <span className="font-semibold tabular-nums text-[#0F172A] shrink-0">
                      {formatNumberId(m.count)}{' '}
                      <span className="font-normal text-[#526075]">
                        ({formatPercentId(pct, 1)})
                      </span>
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white overflow-hidden ring-1 ring-black/6">
                    <div
                      className="h-full rounded-full bg-[#0B63CE] transition-[width] duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 pt-3 border-t border-black/8">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="font-semibold text-[#0F172A]">
                Rencana tahun {batchYear}
              </span>
              <span className="text-[12px] text-[#526075] tabular-nums">
                {formatNumberId(stats.total)} kegiatan
              </span>
            </div>
            <div className="h-3 rounded-full overflow-hidden flex bg-[#E2E8F0]">
              {stats.plannedYes > 0 && (
                <div
                  className="h-full bg-[#0B63CE]"
                  style={{ width: `${(stats.plannedYes / stats.safeTotal) * 100}%` }}
                  title={`Ya: ${formatNumberId(stats.plannedYes)}`}
                />
              )}
              {stats.plannedNo > 0 && (
                <div
                  className="h-full bg-[#B91C1C]"
                  style={{ width: `${(stats.plannedNo / stats.safeTotal) * 100}%` }}
                  title={`Tidak: ${formatNumberId(stats.plannedNo)}`}
                />
              )}
              {stats.plannedUnset > 0 && (
                <div
                  className="h-full bg-[#94A3B8]"
                  style={{ width: `${(stats.plannedUnset / stats.safeTotal) * 100}%` }}
                  title={`Belum diisi: ${formatNumberId(stats.plannedUnset)}`}
                />
              )}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[#526075] tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#0B63CE]" aria-hidden="true" />
                <span>Ya: {formatNumberId(stats.plannedYes)}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#B91C1C]" aria-hidden="true" />
                <span>Tidak: {formatNumberId(stats.plannedNo)}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#94A3B8]" aria-hidden="true" />
                <span>Belum: {formatNumberId(stats.plannedUnset)}</span>
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="font-semibold text-[#0F172A]">
                Komposisi data prioritas
              </span>
              <span className="text-[12px] text-[#526075] tabular-nums">
                {formatPercentId((stats.priorityYes / stats.safeTotal) * 100, 1)} prioritas
              </span>
            </div>
            <div className="h-3 rounded-full overflow-hidden flex bg-[#E2E8F0]">
              {stats.priorityYes > 0 && (
                <div
                  className="h-full bg-[#B45309]"
                  style={{ width: `${(stats.priorityYes / stats.safeTotal) * 100}%` }}
                  title={`Prioritas: ${formatNumberId(stats.priorityYes)}`}
                />
              )}
              {stats.priorityNo > 0 && (
                <div
                  className="h-full bg-[#64748B]"
                  style={{ width: `${(stats.priorityNo / stats.safeTotal) * 100}%` }}
                  title={`Non-prioritas: ${formatNumberId(stats.priorityNo)}`}
                />
              )}
              {stats.priorityUnset > 0 && (
                <div
                  className="h-full bg-[#94A3B8]"
                  style={{ width: `${(stats.priorityUnset / stats.safeTotal) * 100}%` }}
                  title={`Belum diisi: ${formatNumberId(stats.priorityUnset)}`}
                />
              )}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[#526075] tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#B45309]" aria-hidden="true" />
                <span>Prioritas: {formatNumberId(stats.priorityYes)}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#64748B]" aria-hidden="true" />
                <span>Non-prioritas: {formatNumberId(stats.priorityNo)}</span>
              </span>
              {stats.priorityUnset > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#94A3B8]" aria-hidden="true" />
                  <span>Belum: {formatNumberId(stats.priorityUnset)}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
