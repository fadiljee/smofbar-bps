import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  ClipboardCheck,
  Copy,
  Download,
  ExternalLink,
  Link2,
  ListChecks,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { clearApiQueryCache, useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import {
  computeSummaryFromItems,
  exportSektoralActivitiesToExcel,
  indexToAlpha,
  METADATA_STEPS,
  ROMANTIK_STEPS,
} from '../../lib/sektoralActivityExcel';
import { safeHref } from '../../lib/utils';
import {
  ApiSektoralActivitiesResponse,
  ApiSektoralActivity,
  SektoralActivityPayload,
} from '../../types';
import { TableRowsSkeleton } from '../common/PageSkeletons';
import { Button } from '../ui/button';
import { ConfirmDialog } from '../ui/confirm-dialog';
import { Input } from '../ui/input';
import { LiquidGlassIcon } from '../ui/liquid-glass-icon';
import { PaginationBar } from '../ui/pagination';
import { SelectField } from '../ui/select';
import { FloatingToast } from '../ui/toast';
import { SektoralActivityDetailModal } from './SektoralActivityDetailModal';
import { SektoralActivityFormModal } from './SektoralActivityFormModal';
import { SektoralImportModal } from './SektoralImportModal';
import { SektoralMonitoringCharts } from './SektoralMonitoringCharts';

type SegmentKey = 'all' | 'pemda' | 'vertikal' | 'target2027' | 'priority' | 'urgent';
type StepFilterKey = 'all' | 'done' | 'progress' | 'none' | 'missing_link';
type PlannedFilterKey = 'all' | 'yes' | 'no' | 'unset';
type ViewMode = 'grouped' | 'rekap';

interface SektoralMonitoringSectionProps {
  mode?: 'subpage' | 'admin';
  onNotify?: (msg: string) => void;
  onError?: (msg: string) => void;
  onRequestConfirm?: (opts: {
    title: string;
    description: string;
    confirmLabel: string;
    onConfirm: () => Promise<void>;
  }) => void;
}

function barToneClass(pct: number): string {
  if (pct >= 100) return 'bg-[#084FB0] dark:bg-[#7DD3FC]';
  if (pct >= 50) return 'bg-[#0D6EFD] dark:bg-[#60A5FA]';
  if (pct > 0) return 'bg-[#38BDF8] dark:bg-[#38BDF8]';
  return 'bg-[#CBD5E1] dark:bg-[#334155]';
}

function progressBadgeClass(count: number): string {
  if (count === 3) {
    return 'bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18]';
  }
  if (count > 0) {
    return 'bg-[#E8F3FF] text-[#0A58CA] ring-1 ring-[#0B63CE]/25 dark:bg-[#132945] dark:text-[#7DD3FC] dark:ring-[#60A5FA]/35';
  }
  return 'bg-[#EDF3FA] text-[#526075] dark:bg-[#17233B] dark:text-[#8EA3C0]';
}

function buildWhatsappSummary(
  opd: string,
  list: ApiSektoralActivity[],
  batchYear: number
): string {
  const effective = list.filter((i) => i.active_2026 !== 'Duplikat');
  const romDone = effective.filter((i) => i.romantik_progress === 3).length;
  const metaDone = effective.filter((i) => i.metadata_progress === 3).length;
  const lines = [
    `*Rekap Identifikasi Statistik Sektoral ${batchYear}*`,
    `OPD: ${opd}`,
    `Total kegiatan: ${effective.length} (Romantik selesai ${romDone}/${effective.length}, Metadata terbit ${metaDone}/${effective.length})`,
    '',
  ];
  effective.forEach((item, idx) => {
    const missingRom = item.romantik_progress < 3 ? `Romantik ${item.romantik_progress}/3` : 'Romantik OK';
    const missingMeta =
      item.metadata_progress < 3
        ? `Metadata ${item.metadata_progress}/3`
        : item.metadata_url
          ? 'Metadata OK'
          : 'Metadata OK (link belum diisi)';
    lines.push(`${idx + 1}. ${item.title} [${missingRom} | ${missingMeta}]`);
  });
  return lines.join('\n');
}

function StepPill({
  num,
  label,
  title,
  checked,
  interactive,
  disabled,
  onToggle,
}: {
  num: number;
  label: string;
  title: string;
  checked: boolean;
  interactive: boolean;
  disabled?: boolean;
  onToggle: () => void;
}) {
  const baseClass = `inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
    checked
      ? 'bg-[#E8F3FF] text-[#0A58CA] ring-1 ring-[#0B63CE]/30 dark:bg-[#13315C] dark:text-[#7DD3FC] dark:ring-[#60A5FA]/40'
      : 'bg-[#F4F7FB] text-[#526075] ring-1 ring-black/8 dark:bg-[#17233B] dark:text-[#8EA3C0] dark:ring-white/10'
  }`;

  if (!interactive) {
    return (
      <span className={baseClass} title={`${num}. ${title}: ${checked ? 'Selesai' : 'Belum'}`}>
        <span
          className={`size-3.5 rounded-[4px] inline-flex items-center justify-center shrink-0 ${
            checked
              ? 'bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18]'
              : 'bg-white dark:bg-[#0D1628] ring-1 ring-black/15 dark:ring-white/20'
          }`}
        >
          {checked && <Check aria-hidden="true" className="size-2.5 stroke-[3]" />}
        </span>
        <span>
          {num}. {label}
        </span>
      </span>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onToggle}
      aria-pressed={checked}
      title={`Klik untuk ubah tahap ${num}. ${title}`}
      className={`${baseClass} cursor-pointer hover:ring-[#0B63CE]/55 dark:hover:ring-[#7DD3FC]/60 disabled:opacity-60 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] dark:focus-visible:ring-[#60A5FA]`}
    >
      <span
        className={`size-3.5 rounded-[4px] inline-flex items-center justify-center shrink-0 ${
          checked
            ? 'bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18]'
            : 'bg-white dark:bg-[#0D1628] ring-1 ring-black/20 dark:ring-white/25'
        }`}
      >
        {checked && <Check aria-hidden="true" className="size-2.5 stroke-[3]" />}
      </span>
      <span>
        {num}. {label}
      </span>
    </button>
  );
}

export function SektoralMonitoringSection({
  mode = 'subpage',
  onNotify,
  onError,
  onRequestConfirm,
}: SektoralMonitoringSectionProps) {
  const { isTeamAdmin } = useAuth();
  const canManage = isTeamAdmin('pss');

  const [batchYear, setBatchYear] = useState(2027);
  const queryUrl = `/api/sektoral/activities?batch_year=${batchYear}`;
  const res = useApiQuery<{ data: ApiSektoralActivitiesResponse }>(queryUrl);

  const [items, setItems] = useState<ApiSektoralActivity[]>([]);
  const [availableYears, setAvailableYears] = useState<number[]>([2027]);

  useEffect(() => {
    if (!res.data?.data) return;
    setItems(res.data.data.items);
    setAvailableYears(res.data.data.available_years);
  }, [res.data]);

  const summary = useMemo(() => computeSummaryFromItems(items), [items]);

  // Filters & view state
  const [segment, setSegment] = useState<SegmentKey>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grouped');
  const [showCharts, setShowCharts] = useState(true);
  const [search, setSearch] = useState('');
  const [opdFilter, setOpdFilter] = useState('');
  const [plannedFilter, setPlannedFilter] = useState<PlannedFilterKey>('all');
  const [romFilter, setRomFilter] = useState<StepFilterKey>('all');
  const [metaFilter, setMetaFilter] = useState<StepFilterKey>('all');
  const [opdPerPage, setOpdPerPage] = useState<'5' | '10' | '20' | 'all'>('5');
  const [currentPage, setCurrentPage] = useState(1);
  const [collapsedOpds, setCollapsedOpds] = useState<Record<string, boolean>>({});

  // Interactive states
  const [savingIds, setSavingIds] = useState<Record<number, boolean>>({});
  const [editingLinkId, setEditingLinkId] = useState<number | null>(null);
  const [linkDraft, setLinkDraft] = useState('');
  const [copiedOpd, setCopiedOpd] = useState<string | null>(null);

  // Modals & local notifications (for subpage mode)
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ApiSektoralActivity | null>(null);
  const [prefillOpd, setPrefillOpd] = useState<{ kl_pemda: string; producer_unit: string } | null>(
    null
  );
  const [formSaving, setFormSaving] = useState(false);
  const [detailItem, setDetailItem] = useState<ApiSektoralActivity | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [importing, setImporting] = useState(false);

  const [localToast, setLocalToast] = useState<{ msg: string; variant: 'success' | 'destructive' } | null>(null);
  const [localConfirm, setLocalConfirm] = useState<{
    open: boolean;
    title: string;
    description: string;
    confirmLabel: string;
    loading: boolean;
    onConfirm: () => Promise<void>;
  } | null>(null);

  const notify = (msg: string) => {
    if (onNotify) onNotify(msg);
    else setLocalToast({ msg, variant: 'success' });
  };

  const notifyError = (msg: string) => {
    if (onError) onError(msg);
    else setLocalToast({ msg, variant: 'destructive' });
  };

  const askConfirm = (opts: {
    title: string;
    description: string;
    confirmLabel: string;
    onConfirm: () => Promise<void>;
  }) => {
    if (onRequestConfirm) {
      onRequestConfirm(opts);
    } else {
      setLocalConfirm({ open: true, loading: false, ...opts });
    }
  };

  const refreshData = () => {
    clearApiQueryCache();
    res.refetch();
  };

  const opdSuggestions = useMemo(
    () => Array.from(new Set(items.map((i) => i.producer_unit))).sort((a, b) => a.localeCompare(b, 'id')),
    [items]
  );

  const klSuggestions = useMemo(
    () => Array.from(new Set(items.map((i) => i.kl_pemda))).sort((a, b) => a.localeCompare(b, 'id')),
    [items]
  );

  const hasActiveFilters =
    segment !== 'all' ||
    search.trim() !== '' ||
    opdFilter !== '' ||
    plannedFilter !== 'all' ||
    romFilter !== 'all' ||
    metaFilter !== 'all';

  const resetFilters = () => {
    setSegment('all');
    setSearch('');
    setOpdFilter('');
    setPlannedFilter('all');
    setRomFilter('all');
    setMetaFilter('all');
  };

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (segment === 'pemda' && item.kl_category !== 'pemda') return false;
      if (segment === 'vertikal' && item.kl_category !== 'vertikal') return false;
      if (segment === 'target2027' && item.planned_2027 !== true) return false;
      if (segment === 'priority' && item.is_priority !== true) return false;
      if (
        segment === 'urgent' &&
        !(
          item.active_2026 !== 'Duplikat' &&
          item.is_priority === true &&
          (item.romantik_progress < 3 || item.metadata_progress < 3)
        )
      ) {
        return false;
      }

      if (opdFilter && item.producer_unit !== opdFilter) return false;

      if (plannedFilter === 'yes' && item.planned_2027 !== true) return false;
      if (plannedFilter === 'no' && item.planned_2027 !== false) return false;
      if (plannedFilter === 'unset' && item.planned_2027 !== null) return false;

      if (romFilter === 'done' && item.romantik_progress !== 3) return false;
      if (romFilter === 'progress' && !(item.romantik_progress > 0 && item.romantik_progress < 3)) {
        return false;
      }
      if (romFilter === 'none' && item.romantik_progress !== 0) return false;

      if (metaFilter === 'done' && item.metadata_progress !== 3) return false;
      if (
        metaFilter === 'progress' &&
        !(item.metadata_progress > 0 && item.metadata_progress < 3)
      ) {
        return false;
      }
      if (metaFilter === 'none' && item.metadata_progress !== 0) return false;
      if (metaFilter === 'missing_link' && !(item.metadata_sirusa && !item.metadata_url)) {
        return false;
      }

      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.producer_unit.toLowerCase().includes(q) ||
        item.kl_pemda.toLowerCase().includes(q) ||
        (item.division ?? '').toLowerCase().includes(q) ||
        (item.main_indicator ?? '').toLowerCase().includes(q) ||
        (item.notes ?? '').toLowerCase().includes(q)
      );
    });
  }, [items, segment, opdFilter, plannedFilter, romFilter, metaFilter, search]);

  const groupedByOpd = useMemo(() => {
    const map = new Map<string, { klPemda: string; klCategory: 'pemda' | 'vertikal'; rows: ApiSektoralActivity[] }>();
    for (const item of filteredItems) {
      const existing = map.get(item.producer_unit);
      if (existing) {
        existing.rows.push(item);
      } else {
        map.set(item.producer_unit, {
          klPemda: item.kl_pemda,
          klCategory: item.kl_category,
          rows: [item],
        });
      }
    }
    return Array.from(map.entries()).map(([opd, val], idx) => {
      const effective = val.rows.filter((r) => r.active_2026 !== 'Duplikat');
      const romSteps = effective.reduce((s, r) => s + r.romantik_progress, 0);
      const romDone = effective.filter((r) => r.romantik_progress === 3).length;
      const metaSteps = effective.reduce((s, r) => s + r.metadata_progress, 0);
      const metaDone = effective.filter((r) => r.metadata_progress === 3).length;
      const totalSteps = effective.length * 3;
      const target2027 = effective.filter((r) => r.planned_2027 === true).length;
      const priorityCount = effective.filter((r) => r.is_priority === true).length;
      const linkCount = effective.filter((r) => Boolean(r.metadata_url)).length;
      return {
        opdNumber: idx + 1,
        opd,
        klPemda: val.klPemda,
        klCategory: val.klCategory,
        rows: val.rows,
        effectiveCount: effective.length,
        priorityCount,
        target2027,
        romDone,
        romPct: totalSteps > 0 ? Math.round((romSteps / totalSteps) * 100) : 0,
        metaDone,
        metaPct: totalSteps > 0 ? Math.round((metaSteps / totalSteps) * 100) : 0,
        linkCount,
      };
    });
  }, [filteredItems]);

  useEffect(() => {
    setCurrentPage(1);
  }, [segment, search, opdFilter, plannedFilter, romFilter, metaFilter, batchYear, opdPerPage]);

  const pageSize =
    opdPerPage === 'all' ? Math.max(1, groupedByOpd.length) : Number(opdPerPage);
  const totalPages = Math.max(1, Math.ceil(groupedByOpd.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedGroups = useMemo(() => {
    if (opdPerPage === 'all') return groupedByOpd;
    const start = (safePage - 1) * pageSize;
    return groupedByOpd.slice(start, start + pageSize);
  }, [groupedByOpd, opdPerPage, safePage, pageSize]);

  const startOpdIndex = groupedByOpd.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endOpdIndex = Math.min(groupedByOpd.length, startOpdIndex + paginatedGroups.length - 1);
  const visibleActivityCount = paginatedGroups.reduce((acc, g) => acc + g.rows.length, 0);
  const allVisibleCollapsed =
    paginatedGroups.length > 0 && paginatedGroups.every((g) => Boolean(collapsedOpds[g.opd]));

  const toggleCollapseOpd = (opd: string) => {
    setCollapsedOpds((curr) => ({ ...curr, [opd]: !curr[opd] }));
  };

  const toggleAllVisibleOpds = () => {
    setCollapsedOpds((curr) => {
      const next = { ...curr };
      const shouldCollapse = !allVisibleCollapsed;
      for (const g of paginatedGroups) {
        next[g.opd] = shouldCollapse;
      }
      return next;
    });
  };

  const patchActivityOptimistic = async (
    item: ApiSektoralActivity,
    patch: Partial<SektoralActivityPayload>,
    successMsg?: string
  ) => {
    const previous = items;
    const optimistic: ApiSektoralActivity = {
      ...item,
      ...patch,
      romantik_progress:
        Number(patch.romantik_pengajuan ?? item.romantik_pengajuan) +
        Number(patch.romantik_rekomendasi ?? item.romantik_rekomendasi) +
        Number(patch.romantik_komitmen ?? item.romantik_komitmen),
      metadata_progress:
        Number(patch.metadata_input ?? item.metadata_input) +
        Number(patch.metadata_perinda ?? item.metadata_perinda) +
        Number(patch.metadata_sirusa ?? item.metadata_sirusa),
    };

    setItems((curr) => curr.map((row) => (row.id === item.id ? optimistic : row)));
    setSavingIds((curr) => ({ ...curr, [item.id]: true }));

    try {
      const apiRes = await api<{ data: ApiSektoralActivity }>(`/api/sektoral/activities/${item.id}`, {
        method: 'PUT',
        body: JSON.stringify(patch),
      });
      setItems((curr) => curr.map((row) => (row.id === item.id ? apiRes.data : row)));
      clearApiQueryCache();
      if (successMsg) notify(successMsg);
    } catch (err) {
      setItems(previous);
      notifyError(extractErrorMessage(err));
    } finally {
      setSavingIds((curr) => {
        const next = { ...curr };
        delete next[item.id];
        return next;
      });
    }
  };

  const handleSaveForm = async (payload: SektoralActivityPayload, existingId?: number) => {
    setFormSaving(true);
    try {
      if (existingId) {
        const apiRes = await api<{ data: ApiSektoralActivity }>(
          `/api/sektoral/activities/${existingId}`,
          { method: 'PUT', body: JSON.stringify(payload) }
        );
        setItems((curr) => curr.map((row) => (row.id === existingId ? apiRes.data : row)));
        clearApiQueryCache();
        notify('Kegiatan sektoral diperbarui.');
      } else {
        const apiRes = await api<{ data: ApiSektoralActivity }>('/api/sektoral/activities', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setItems((curr) => [...curr, apiRes.data]);
        clearApiQueryCache();
        notify('Kegiatan sektoral baru ditambahkan.');
      }
      setFormOpen(false);
      setEditingItem(null);
      setPrefillOpd(null);
    } catch (err) {
      throw new Error(extractErrorMessage(err));
    } finally {
      setFormSaving(false);
    }
  };

  const handleDelete = (item: ApiSektoralActivity) => {
    askConfirm({
      title: 'Hapus Kegiatan Sektoral?',
      description: `Kegiatan "${item.title}" dari ${item.producer_unit} akan dihapus permanen.`,
      confirmLabel: 'Ya, Hapus',
      onConfirm: async () => {
        try {
          await api(`/api/sektoral/activities/${item.id}`, { method: 'DELETE' });
          setItems((curr) => curr.filter((row) => row.id !== item.id));
          clearApiQueryCache();
          notify('Kegiatan berhasil dihapus.');
        } catch (err) {
          notifyError(extractErrorMessage(err));
        }
      },
    });
  };

  const handleImport = async (opts: {
    batch_year: number;
    strategy: 'replace' | 'append';
    rows: SektoralActivityPayload[];
  }) => {
    setImporting(true);
    try {
      const apiRes = await api<{ imported: number; batch_year: number }>(
        '/api/sektoral/activities/import',
        { method: 'POST', body: JSON.stringify(opts) }
      );
      if (opts.batch_year !== batchYear) {
        setBatchYear(opts.batch_year);
      }
      refreshData();
      notify(`${apiRes.imported} kegiatan berhasil diimpor ke batch ${apiRes.batch_year}.`);
    } catch (err) {
      notifyError(extractErrorMessage(err));
      throw err;
    } finally {
      setImporting(false);
    }
  };

  const handleSaveLink = async (item: ApiSektoralActivity) => {
    const clean = linkDraft.trim();
    if (clean) {
      try {
        const parsed = new URL(clean);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          notifyError('Link INDAH BPS harus diawali http:// atau https://.');
          return;
        }
      } catch {
        notifyError('Format Link INDAH BPS tidak valid.');
        return;
      }
    }
    await patchActivityOptimistic(
      item,
      { metadata_url: clean || null },
      clean ? 'Link INDAH BPS disimpan.' : 'Link INDAH BPS dihapus.'
    );
    setEditingLinkId(null);
    setLinkDraft('');
  };

  const handleCopyWa = async (opd: string, rows: ApiSektoralActivity[]) => {
    const text = buildWhatsappSummary(opd, rows, batchYear);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedOpd(opd);
      notify(`Rekap WA untuk ${opd} disalin.`);
      window.setTimeout(() => setCopiedOpd((curr) => (curr === opd ? null : curr)), 2000);
    } catch {
      notifyError('Gagal menyalin ke clipboard.');
    }
  };

  const cyclePlanned2027 = (item: ApiSektoralActivity) => {
    const next: boolean | null =
      item.planned_2027 === null ? true : item.planned_2027 === true ? false : null;
    patchActivityOptimistic(item, { planned_2027: next });
  };

  const segmentTabs: { key: SegmentKey; label: string; count: number }[] = [
    { key: 'all', label: 'Semua', count: summary.total_activities },
    { key: 'pemda', label: 'OPD Pemda Babar', count: summary.pemda_count },
    { key: 'vertikal', label: 'Vertikal & Provinsi', count: summary.vertikal_count },
    { key: 'target2027', label: `Target ${batchYear} ✓`, count: summary.planned_2027_yes },
    { key: 'priority', label: 'Data Prioritas', count: summary.priority_count },
    { key: 'urgent', label: 'Prioritas Belum Lengkap', count: summary.priority_incomplete_count },
  ];

  const targetPct =
    summary.effective_activities > 0
      ? Math.round((summary.planned_2027_yes / summary.effective_activities) * 100)
      : 0;

  return (
    <section
      aria-label="Monitoring dan Identifikasi Kegiatan Statistik Sektoral"
      className="card p-5 sm:p-7 flex flex-col gap-5 w-full min-w-0"
    >
      {/* Header + Toolbar */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 border-b border-black/8 dark:border-white/10 pb-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <LiquidGlassIcon tone="brand" size="lg" className="mt-0.5 shrink-0">
            <ListChecks aria-hidden="true" className="size-5" />
          </LiquidGlassIcon>
          <div className="space-y-1 min-w-0">
            <p className="label-kartu">
              Identifikasi &amp; Monitoring · Tim PSS ({batchYear})
            </p>
            <h2 className="font-display font-bold text-[#0F172A] dark:text-[#F0F6FC] text-[21px] sm:text-[24px] tracking-tight leading-snug">
              Monitoring Kegiatan Statistik Sektoral
            </h2>
            <p className="text-[13px] text-[#526075] dark:text-[#8EA3C0]">
              {canManage
                ? 'Mode kelola aktif: centang tahap Romantik & Metadata, tautkan Link INDAH BPS, atau tambah kegiatan langsung per OPD.'
                : 'Pantauan progres identifikasi kegiatan, rekomendasi Romantik, dan publikasi Metadata INDAH BPS per OPD.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="w-[104px]">
            <SelectField
              aria-label="Pilih tahun batch"
              value={String(batchYear)}
              onValueChange={(v) => setBatchYear(Number(v) || 2027)}
              className="h-9 text-[12.5px] font-semibold tabular-nums"
              options={availableYears.map((y) => ({ value: String(y), label: `${y}` }))}
            />
          </div>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => setShowCharts((v) => !v)}
            aria-pressed={showCharts}
            className={`min-h-9 h-9 px-3.5 rounded-full text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50 ${
              showCharts
                ? 'bg-[#E8F3FF] text-[#0A58CA] ring-1 ring-[#0B63CE]/30 dark:bg-[#13315C] dark:text-[#7DD3FC] dark:ring-[#60A5FA]/40'
                : 'btn-white'
            }`}
          >
            <BarChart3 aria-hidden="true" className="size-3.5" />
            <span>Grafik</span>
          </button>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => exportSektoralActivitiesToExcel(items, batchYear)}
            className="btn-white min-h-9 h-9 px-3.5 text-[12.5px] gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Download aria-hidden="true" className="size-3.5 text-[#0A58CA] dark:text-[#7DD3FC]" />
            <span>Ekspor Excel</span>
          </button>

          {canManage && (
            <>
              <button
                type="button"
                onClick={() => setImportOpen(true)}
                className="btn-white min-h-9 h-9 px-3.5 text-[12.5px] gap-1.5 cursor-pointer"
              >
                <Upload aria-hidden="true" className="size-3.5 text-[#0A58CA] dark:text-[#7DD3FC]" />
                <span>Impor CSV/Excel</span>
              </button>
              <Button
                type="button"
                size="sm"
                className="h-9 rounded-full px-4 text-[12.5px]"
                onClick={() => {
                  setEditingItem(null);
                  setPrefillOpd(null);
                  setFormOpen(true);
                }}
              >
                <Plus aria-hidden="true" className="size-3.5" />
                <span>Tambah Kegiatan</span>
              </Button>
            </>
          )}
        </div>
      </div>

      {/* 3 Global Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-[#F4F7FB] dark:bg-[#17233B]/80 ring-1 ring-black/6 dark:ring-white/10 p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12px] font-semibold text-[#526075] dark:text-[#8EA3C0]">
              Identifikasi &amp; Target {batchYear}
            </span>
            <BarChart3 aria-hidden="true" className="size-4 text-[#0A58CA] dark:text-[#7DD3FC]" />
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-display text-[26px] font-bold tabular-nums text-[#0F172A] dark:text-[#F0F6FC] leading-none">
              {summary.effective_activities}
            </span>
            <span className="text-[12px] font-medium text-[#526075] dark:text-[#8EA3C0] tabular-nums">
              {summary.total_opd} OPD
              {summary.duplicate_count > 0 ? ` · ${summary.duplicate_count} duplikat` : ''}
            </span>
          </div>
          <div className="h-2 rounded-full bg-white dark:bg-[#0D1628] overflow-hidden ring-1 ring-black/6 dark:ring-white/10">
            <div
              className={`h-full rounded-full transition-[width] duration-300 ${barToneClass(targetPct)}`}
              style={{ width: `${targetPct}%` }}
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
            <span className="font-semibold text-[#0A58CA] dark:text-[#7DD3FC]">
              ✓ Ya: {summary.planned_2027_yes}
            </span>
            <span>× Tidak: {summary.planned_2027_no}</span>
            <span>Belum: {summary.planned_2027_unset}</span>
          </div>
        </div>

        <div className="rounded-2xl bg-[#F4F7FB] dark:bg-[#17233B]/80 ring-1 ring-black/6 dark:ring-white/10 p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12px] font-semibold text-[#526075] dark:text-[#8EA3C0]">
              Progres Romantik (3 Tahap)
            </span>
            <span className="rounded-full bg-[#E8F3FF] dark:bg-[#132945] px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[#0A58CA] dark:text-[#7DD3FC]">
              {summary.romantik_percent.toFixed(1)}%
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-display text-[26px] font-bold tabular-nums text-[#0F172A] dark:text-[#F0F6FC] leading-none">
              {summary.romantik_done}
              <span className="text-[14px] font-medium text-[#526075] dark:text-[#8EA3C0]">
                /{summary.effective_activities}
              </span>
            </span>
            <span className="text-[12px] font-medium text-[#526075] dark:text-[#8EA3C0]">
              selesai 3/3
            </span>
          </div>
          <div className="h-2 rounded-full bg-white dark:bg-[#0D1628] overflow-hidden ring-1 ring-black/6 dark:ring-white/10">
            <div
              className={`h-full rounded-full transition-[width] duration-300 ${barToneClass(summary.romantik_percent)}`}
              style={{ width: `${summary.romantik_percent}%` }}
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
            <span className="font-semibold text-[#0A58CA] dark:text-[#7DD3FC]">
              3/3: {summary.romantik_done}
            </span>
            <span>Proses: {summary.romantik_progress}</span>
            <span>Belum: {summary.romantik_none}</span>
          </div>
        </div>

        <div className="rounded-2xl bg-[#F4F7FB] dark:bg-[#17233B]/80 ring-1 ring-black/6 dark:ring-white/10 p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12px] font-semibold text-[#526075] dark:text-[#8EA3C0]">
              Progres Metadata (INDAH &amp; SIRUSA)
            </span>
            <span className="rounded-full bg-[#E8F3FF] dark:bg-[#132945] px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[#0A58CA] dark:text-[#7DD3FC]">
              {summary.metadata_percent.toFixed(1)}%
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-display text-[26px] font-bold tabular-nums text-[#0F172A] dark:text-[#F0F6FC] leading-none">
              {summary.metadata_done}
              <span className="text-[14px] font-medium text-[#526075] dark:text-[#8EA3C0]">
                /{summary.effective_activities}
              </span>
            </span>
            <span className="text-[12px] font-medium text-[#526075] dark:text-[#8EA3C0] tabular-nums">
              {summary.metadata_with_link} Link INDAH
            </span>
          </div>
          <div className="h-2 rounded-full bg-white dark:bg-[#0D1628] overflow-hidden ring-1 ring-black/6 dark:ring-white/10">
            <div
              className={`h-full rounded-full transition-[width] duration-300 ${barToneClass(summary.metadata_percent)}`}
              style={{ width: `${summary.metadata_percent}%` }}
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
            <span className="font-semibold text-[#0A58CA] dark:text-[#7DD3FC]">
              3/3: {summary.metadata_done}
            </span>
            <span>Proses: {summary.metadata_progress}</span>
            <span>Belum: {summary.metadata_none}</span>
          </div>
        </div>
      </div>

      {/* Interactive Charts Panel */}
      {showCharts && items.length > 0 && (
        <SektoralMonitoringCharts
          items={items}
          batchYear={batchYear}
          activeOpdFilter={opdFilter}
          activeRomFilter={romFilter}
          activeMetaFilter={metaFilter}
          onSelectOpdFilter={(opd) => {
            setOpdFilter((curr) => (curr === opd ? '' : opd));
            setViewMode('grouped');
          }}
          onSelectRomFilter={(status) =>
            setRomFilter((curr) => (curr === status ? 'all' : status))
          }
          onSelectMetaFilter={(status) =>
            setMetaFilter((curr) => (curr === status ? 'all' : status))
          }
        />
      )}

      {/* Legend Strip */}
      <div className="rounded-2xl bg-[#E8F3FF]/60 dark:bg-[#10233F]/75 ring-1 ring-[#93C5FD]/40 dark:ring-[#3B82F6]/30 px-4 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2 text-[12px] text-[#0F172A] dark:text-[#E2ECF8]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-semibold text-[#0A58CA] dark:text-[#7DD3FC]">Romantik:</span>
          <span>1. Pengajuan Romantik</span>
          <span className="opacity-45">·</span>
          <span>2. Surat Rekomendasi</span>
          <span className="opacity-45">·</span>
          <span>3. Surat Komitmen</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-semibold text-[#0A58CA] dark:text-[#7DD3FC]">Metadata (INDAH BPS):</span>
          <span>1. Input</span>
          <span className="opacity-45">·</span>
          <span>2. Perinda</span>
          <span className="opacity-45">·</span>
          <span>3. Terbit SIRUSA</span>
        </div>
      </div>

      {/* Segmentation Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pembagian kegiatan sektoral">
        {segmentTabs.map((tab) => {
          const active = segment === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSegment(tab.key)}
              className={`min-h-9 px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18]'
                  : 'bg-[#EDF3FA] hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA] dark:bg-[#17233B] dark:hover:bg-[#132945] dark:text-[#C5D4E8] dark:hover:text-[#7DD3FC]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[11px] tabular-nums leading-none ${
                  active
                    ? 'bg-white/25 text-white dark:bg-[#080D18]/20 dark:text-[#080D18]'
                    : 'bg-white text-[#0A58CA] dark:bg-[#0D1628] dark:text-[#7DD3FC]'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter Bar + View Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1.4fr)_1.2fr_150px_150px_170px_auto] gap-2.5 items-center">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="size-4 text-[#526075] dark:text-[#8EA3C0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari OPD, kegiatan, indikator..."
            className="pl-9 h-9 text-[13px]"
          />
        </div>

        <SelectField
          aria-label="Filter OPD"
          value={opdFilter}
          onValueChange={setOpdFilter}
          className="h-9 text-[12.5px]"
          options={[
            { value: '', label: 'Semua OPD / Instansi' },
            ...opdSuggestions.map((o) => ({ value: o, label: o })),
          ]}
        />

        <SelectField
          aria-label="Filter status tahun 2027"
          value={plannedFilter}
          onValueChange={(v) => setPlannedFilter(v as PlannedFilterKey)}
          className="h-9 text-[12.5px]"
          options={[
            { value: 'all', label: `Tahun ${batchYear}: Semua` },
            { value: 'yes', label: '✓ Ya' },
            { value: 'no', label: '× Tidak' },
            { value: 'unset', label: 'Belum diisi' },
          ]}
        />

        <SelectField
          aria-label="Filter tahap Romantik"
          value={romFilter}
          onValueChange={(v) => setRomFilter(v as StepFilterKey)}
          className="h-9 text-[12.5px]"
          options={[
            { value: 'all', label: 'Romantik: Semua' },
            { value: 'done', label: 'Selesai (3/3)' },
            { value: 'progress', label: 'Proses (1-2/3)' },
            { value: 'none', label: 'Belum (0/3)' },
          ]}
        />

        <SelectField
          aria-label="Filter tahap Metadata"
          value={metaFilter}
          onValueChange={(v) => setMetaFilter(v as StepFilterKey)}
          className="h-9 text-[12.5px]"
          options={[
            { value: 'all', label: 'Metadata: Semua' },
            { value: 'done', label: 'Terbit SIRUSA (3/3)' },
            { value: 'progress', label: 'Proses (1-2/3)' },
            { value: 'none', label: 'Belum (0/3)' },
            { value: 'missing_link', label: 'SIRUSA tanpa Link' },
          ]}
        />

        <div className="flex items-center gap-2 justify-end">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 h-9 px-3 rounded-full text-[12px] font-semibold bg-[#EDF3FA] hover:bg-[#DCE5F0] text-[#334155] dark:bg-[#17233B] dark:hover:bg-[#1E2E4D] dark:text-[#C5D4E8] cursor-pointer whitespace-nowrap"
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              <span>Reset</span>
            </button>
          )}
          <div className="inline-flex rounded-full bg-[#EDF3FA] dark:bg-[#17233B] p-0.5 ring-1 ring-black/6 dark:ring-white/10 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('grouped')}
              className={`h-8 px-3 rounded-full text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'grouped'
                  ? 'bg-white text-[#0A58CA] shadow-xs dark:bg-[#0B63CE] dark:text-white'
                  : 'text-[#526075] hover:text-[#0F172A] dark:text-[#8EA3C0] dark:hover:text-[#F0F6FC]'
              }`}
            >
              Grup OPD
            </button>
            <button
              type="button"
              onClick={() => setViewMode('rekap')}
              className={`h-8 px-3 rounded-full text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'rekap'
                  ? 'bg-white text-[#0A58CA] shadow-xs dark:bg-[#0B63CE] dark:text-white'
                  : 'text-[#526075] hover:text-[#0F172A] dark:text-[#8EA3C0] dark:hover:text-[#F0F6FC]'
              }`}
            >
              Rekap OPD
            </button>
          </div>
        </div>
      </div>

      {/* Loading / Error / Empty */}
      {groupedByOpd.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
          <p className="text-[12px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
            Menampilkan OPD{' '}
            <span className="font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
              {startOpdIndex}-{endOpdIndex}
            </span>{' '}
            dari {groupedByOpd.length} OPD ({visibleActivityCount} dari {filteredItems.length} kegiatan)
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {viewMode === 'grouped' && (
              <button
                type="button"
                onClick={toggleAllVisibleOpds}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-[12px] font-semibold bg-[#EDF3FA] hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA] dark:bg-[#17233B] dark:hover:bg-[#132945] dark:text-[#C5D4E8] dark:hover:text-[#7DD3FC] cursor-pointer transition-colors whitespace-nowrap"
              >
                {allVisibleCollapsed ? (
                  <>
                    <ChevronsUpDown aria-hidden="true" className="size-3.5" />
                    <span>Buka Semua</span>
                  </>
                ) : (
                  <>
                    <ChevronsDownUp aria-hidden="true" className="size-3.5" />
                    <span>Lipat Semua</span>
                  </>
                )}
              </button>
            )}

            <div className="w-[126px]">
              <SelectField
                aria-label="Jumlah OPD per halaman"
                value={opdPerPage}
                onValueChange={(v) => setOpdPerPage(v as '5' | '10' | '20' | 'all')}
                className="h-8 text-[12px] font-medium"
                options={[
                  { value: '5', label: '5 OPD / hal' },
                  { value: '10', label: '10 OPD / hal' },
                  { value: '20', label: '20 OPD / hal' },
                  { value: 'all', label: 'Semua OPD' },
                ]}
              />
            </div>
          </div>
        </div>
      )}

      {res.loading && items.length === 0 ? (
        <TableRowsSkeleton rows={6} cols={5} />
      ) : res.error && items.length === 0 ? (
        <div className="rounded-2xl bg-red-50 dark:bg-red-950/40 ring-1 ring-red-200 dark:ring-red-800/60 p-6 text-center space-y-2">
          <p className="text-[13.5px] font-semibold text-red-700 dark:text-red-300">
            {res.error}
          </p>
          <Button type="button" variant="outline" size="sm" onClick={res.refetch}>
            Coba Lagi
          </Button>
        </div>
      ) : groupedByOpd.length === 0 ? (
        <div className="rounded-2xl bg-[#F4F7FB] dark:bg-[#17233B]/70 ring-1 ring-black/6 dark:ring-white/10 p-8 text-center space-y-2">
          <ClipboardCheck aria-hidden="true" className="size-8 mx-auto text-[#526075] dark:text-[#8EA3C0]" />
          <p className="text-[14px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
            {items.length === 0
              ? `Belum ada data kegiatan untuk batch ${batchYear}.`
              : 'Tidak ada kegiatan yang cocok dengan filter.'}
          </p>
          {items.length === 0 && canManage && (
            <p className="text-[12.5px] text-[#526075] dark:text-[#8EA3C0]">
              Gunakan tombol Tambah Kegiatan atau Impor CSV/Excel untuk memulai.
            </p>
          )}
        </div>
      ) : viewMode === 'rekap' ? (
        /* REKAP PER OPD VIEW */
        <div className="rounded-2xl ring-1 ring-black/8 dark:ring-white/10 overflow-x-auto bg-white dark:bg-[#0E1626]">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead className="bg-[#EDF3FA] dark:bg-[#17233B] text-[12px] font-semibold text-[#334155] dark:text-[#C5D4E8]">
              <tr>
                <th className="px-4 py-3 w-12">No</th>
                <th className="px-4 py-3">OPD / Instansi</th>
                <th className="px-3 py-3 text-center">Kegiatan</th>
                <th className="px-3 py-3 text-center">Prioritas</th>
                <th className="px-3 py-3 text-center">Target {batchYear}</th>
                <th className="px-4 py-3 w-[170px]">Progres Romantik</th>
                <th className="px-4 py-3 w-[170px]">Progres Metadata</th>
                <th className="px-3 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/6 dark:divide-white/8 text-[13px]">
              {paginatedGroups.map((group) => (
                <tr
                  key={group.opd}
                  className="hover:bg-[#E8F3FF]/35 dark:hover:bg-[#132945]/45 transition-colors"
                >
                  <td className="px-4 py-3 tabular-nums text-[#526075] dark:text-[#8EA3C0] font-medium">
                    {group.opdNumber}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => {
                        setOpdFilter(group.opd);
                        setViewMode('grouped');
                      }}
                      className="text-left group/opd cursor-pointer"
                    >
                      <p className="font-semibold text-[#0F172A] dark:text-[#F0F6FC] group-hover/opd:text-[#0A58CA] dark:group-hover/opd:text-[#7DD3FC]">
                        {group.opd}
                      </p>
                      <p className="text-[11.5px] text-[#526075] dark:text-[#8EA3C0]">
                        {group.klPemda}
                      </p>
                    </button>
                  </td>
                  <td className="px-3 py-3 text-center tabular-nums font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                    {group.effectiveCount}
                  </td>
                  <td className="px-3 py-3 text-center tabular-nums text-[#334155] dark:text-[#C5D4E8]">
                    {group.priorityCount}
                  </td>
                  <td className="px-3 py-3 text-center tabular-nums text-[#0A58CA] dark:text-[#7DD3FC] font-semibold">
                    {group.target2027}
                  </td>
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11.5px] tabular-nums">
                        <span className="font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                          {group.romDone}/{group.effectiveCount} selesai
                        </span>
                        <span className="text-[#526075] dark:text-[#8EA3C0]">{group.romPct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#EDF3FA] dark:bg-[#17233B] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${barToneClass(group.romPct)}`}
                          style={{ width: `${group.romPct}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11.5px] tabular-nums">
                        <span className="font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                          {group.metaDone}/{group.effectiveCount} terbit
                        </span>
                        <span className="text-[#526075] dark:text-[#8EA3C0]">{group.metaPct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#EDF3FA] dark:bg-[#17233B] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${barToneClass(group.metaPct)}`}
                          style={{ width: `${group.metaPct}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleCopyWa(group.opd, group.rows)}
                      title="Salin rekap WA untuk OPD ini"
                      className="inline-flex items-center gap-1 h-8 px-2.5 rounded-full text-[11.5px] font-semibold bg-[#EDF3FA] hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA] dark:bg-[#17233B] dark:hover:bg-[#132945] dark:text-[#C5D4E8] dark:hover:text-[#7DD3FC] cursor-pointer whitespace-nowrap"
                    >
                      {copiedOpd === group.opd ? (
                        <Check aria-hidden="true" className="size-3.5" />
                      ) : (
                        <Copy aria-hidden="true" className="size-3.5" />
                      )}
                      <span>{copiedOpd === group.opd ? 'Disalin' : 'Salin WA'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        /* TABEL GRUP OPD VIEW (Matches user sketch 1:1) */
        <>
          <div className="hidden lg:block rounded-2xl ring-1 ring-black/8 dark:ring-white/10 overflow-x-auto bg-white dark:bg-[#0E1626]">
            <table className="w-full text-left border-collapse min-w-[1040px]">
              <thead className="bg-[#EDF3FA] dark:bg-[#17233B] text-[12px] font-semibold text-[#334155] dark:text-[#C5D4E8]">
                <tr className="border-b border-black/8 dark:border-white/10">
                  <th className="px-4 py-3 w-[23%] min-w-[230px]">OPD</th>
                  <th className="px-4 py-3 w-[30%] min-w-[260px]">Identifikasi Kegiatan</th>
                  <th className="px-3 py-3 w-[88px] text-center whitespace-nowrap">
                    Tahun {batchYear}
                  </th>
                  <th className="px-3 py-3 w-[20%] min-w-[205px]">Romantik (0/3 - 3/3)</th>
                  <th className="px-3 py-3 w-[22%] min-w-[225px]">
                    Metadata (Link INDAH)
                  </th>
                </tr>
              </thead>

              {paginatedGroups.map((group) => {
                const isCollapsed = Boolean(collapsedOpds[group.opd]);
                const spanCount = group.rows.length + (canManage ? 1 : 0);

                if (isCollapsed) {
                  return (
                    <tbody
                      key={group.opd}
                      className="border-b-2 border-[#DCE5F0] dark:border-[#233350] last:border-b-0"
                    >
                      <tr className="bg-[#F8FAFC]/80 dark:bg-[#111B2E]/85 hover:bg-[#E8F3FF]/45 dark:hover:bg-[#132945]/50 transition-colors">
                        <td className="px-4 py-3 border-r border-black/6 dark:border-white/8">
                          <div className="flex items-start gap-2">
                            <span className="mt-0.5 inline-flex items-center justify-center size-6 rounded-full bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18] text-[11.5px] font-bold tabular-nums shrink-0">
                              {group.opdNumber}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleCollapseOpd(group.opd)}
                              aria-expanded={false}
                              className="min-w-0 flex-1 text-left group/exp cursor-pointer"
                            >
                              <p className="text-[13px] font-semibold text-[#0F172A] dark:text-[#F0F6FC] group-hover/exp:text-[#0A58CA] dark:group-hover/exp:text-[#7DD3FC] leading-snug inline-flex items-center gap-1">
                                <span>{group.opd}</span>
                                <ChevronRight aria-hidden="true" className="size-3.5 shrink-0" />
                              </p>
                              <p className="text-[11px] text-[#526075] dark:text-[#8EA3C0] mt-0.5">
                                {group.klPemda}
                              </p>
                            </button>
                          </div>
                        </td>
                        <td className="px-4 py-3 border-r border-black/5 dark:border-white/5">
                          <button
                            type="button"
                            onClick={() => toggleCollapseOpd(group.opd)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3FF] hover:bg-[#D6EBFF] text-[#0A58CA] dark:bg-[#132945] dark:hover:bg-[#1B3A63] dark:text-[#7DD3FC] px-3 py-1 text-[12px] font-semibold cursor-pointer tabular-nums"
                          >
                            <ChevronRight aria-hidden="true" className="size-3.5" />
                            <span>
                              Lihat {group.rows.length} kegiatan
                              {group.priorityCount > 0 ? ` (${group.priorityCount} prioritas)` : ''}
                            </span>
                          </button>
                        </td>
                        <td className="px-3 py-3 text-center border-r border-black/5 dark:border-white/5 tabular-nums text-[12px] font-semibold text-[#0A58CA] dark:text-[#7DD3FC]">
                          ✓ {group.target2027}/{group.effectiveCount}
                        </td>
                        <td className="px-3 py-3 border-r border-black/5 dark:border-white/5">
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[11.5px] tabular-nums">
                              <span className="font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                                {group.romDone}/{group.effectiveCount} selesai
                              </span>
                              <span className="text-[#526075] dark:text-[#8EA3C0]">
                                {group.romPct}%
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-[#EDF3FA] dark:bg-[#17233B] overflow-hidden">
                              <div
                                className={`h-full rounded-full ${barToneClass(group.romPct)}`}
                                style={{ width: `${group.romPct}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3">
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[11.5px] tabular-nums">
                              <span className="font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                                {group.metaDone}/{group.effectiveCount} terbit
                              </span>
                              <span className="text-[#526075] dark:text-[#8EA3C0]">
                                {group.metaPct}% · {group.linkCount} Link
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-[#EDF3FA] dark:bg-[#17233B] overflow-hidden">
                              <div
                                className={`h-full rounded-full ${barToneClass(group.metaPct)}`}
                                style={{ width: `${group.metaPct}%` }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  );
                }

                return (
                  <tbody
                    key={group.opd}
                    className="border-b-2 border-[#DCE5F0] dark:border-[#233350] last:border-b-0"
                  >
                    {group.rows.map((item, rowIdx) => {
                      const isSaving = Boolean(savingIds[item.id]);
                      const missingLink = item.metadata_sirusa && !item.metadata_url;
                      const safeMetaUrl = item.metadata_url ? safeHref(item.metadata_url) : null;
                      const isEditingLink = editingLinkId === item.id;

                      return (
                        <tr
                          key={item.id}
                          className={`border-b border-black/6 dark:border-white/8 last:border-b-0 align-top transition-colors ${
                            item.active_2026 === 'Duplikat'
                              ? 'bg-[#F8FAFC] dark:bg-[#10192A]/70 opacity-75'
                              : 'hover:bg-[#E8F3FF]/30 dark:hover:bg-[#132945]/35'
                          }`}
                        >
                          {rowIdx === 0 && (
                            <td
                              rowSpan={spanCount}
                              className="px-4 py-3.5 align-top bg-[#F8FAFC]/80 dark:bg-[#111B2E]/85 border-r border-black/6 dark:border-white/8"
                            >
                              <div className="space-y-2.5 sticky top-20">
                                <div className="flex items-start gap-2">
                                  <span className="mt-0.5 inline-flex items-center justify-center size-6 rounded-full bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18] text-[11.5px] font-bold tabular-nums shrink-0">
                                    {group.opdNumber}
                                  </span>
                                  <div className="min-w-0">
                                    <p className="text-[13px] font-semibold text-[#0F172A] dark:text-[#F0F6FC] leading-snug">
                                      {group.opd}
                                    </p>
                                    <p className="text-[11px] text-[#526075] dark:text-[#8EA3C0] mt-0.5">
                                      {group.klPemda}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex flex-wrap gap-1.5 text-[10.5px] font-semibold tabular-nums">
                                  <span className="rounded-full bg-[#E8F3FF] text-[#0A58CA] dark:bg-[#132945] dark:text-[#7DD3FC] px-2 py-0.5">
                                    Romantik {group.romDone}/{group.effectiveCount}
                                  </span>
                                  <span className="rounded-full bg-[#E8F3FF] text-[#0A58CA] dark:bg-[#132945] dark:text-[#7DD3FC] px-2 py-0.5">
                                    Metadata {group.metaDone}/{group.effectiveCount}
                                  </span>
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => toggleCollapseOpd(group.opd)}
                                    aria-expanded={true}
                                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold bg-white hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA] ring-1 ring-black/8 dark:bg-[#17233B] dark:hover:bg-[#132945] dark:text-[#C5D4E8] dark:hover:text-[#7DD3FC] dark:ring-white/10 cursor-pointer transition-colors"
                                  >
                                    <ChevronDown aria-hidden="true" className="size-3" />
                                    <span>Lipat</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleCopyWa(group.opd, group.rows)}
                                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold bg-white hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA] ring-1 ring-black/8 dark:bg-[#17233B] dark:hover:bg-[#132945] dark:text-[#C5D4E8] dark:hover:text-[#7DD3FC] dark:ring-white/10 cursor-pointer transition-colors"
                                  >
                                    {copiedOpd === group.opd ? (
                                      <Check aria-hidden="true" className="size-3" />
                                    ) : (
                                      <Copy aria-hidden="true" className="size-3" />
                                    )}
                                    <span>{copiedOpd === group.opd ? 'Tersalin' : 'Salin WA'}</span>
                                  </button>
                                </div>
                              </div>
                            </td>
                          )}

                          {/* Identifikasi Kegiatan */}
                          <td className="px-4 py-3 border-r border-black/5 dark:border-white/5">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-start gap-2 min-w-0">
                                <span className="text-[12.5px] font-mono font-semibold text-[#526075] dark:text-[#8EA3C0] shrink-0 mt-0.5 w-5">
                                  {indexToAlpha(rowIdx)}.
                                </span>
                                <div className="min-w-0 space-y-1.5">
                                  <button
                                    type="button"
                                    onClick={() => setDetailItem(item)}
                                    className="text-left text-[13px] font-medium text-[#0F172A] dark:text-[#F0F6FC] hover:text-[#0A58CA] dark:hover:text-[#7DD3FC] leading-snug cursor-pointer"
                                  >
                                    {item.title}
                                  </button>
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    {item.is_priority === true && (
                                      <span className="rounded-full bg-amber-50 dark:bg-amber-950/50 ring-1 ring-amber-200 dark:ring-amber-700/60 px-2 py-0.5 text-[10.5px] font-semibold text-amber-800 dark:text-amber-300">
                                        Prioritas
                                      </span>
                                    )}
                                    {item.is_new_romantik && (
                                      <span className="rounded-full bg-[#E0F2FE] dark:bg-[#0C2D4A] px-2 py-0.5 text-[10.5px] font-semibold text-[#075985] dark:text-[#7DD3FC]">
                                        Baru
                                      </span>
                                    )}
                                    {item.active_2026 === 'Duplikat' && (
                                      <span className="rounded-full bg-rose-50 dark:bg-rose-950/50 ring-1 ring-rose-200 dark:ring-rose-700/60 px-2 py-0.5 text-[10.5px] font-semibold text-rose-700 dark:text-rose-300">
                                        Duplikat
                                      </span>
                                    )}
                                    {item.period && (
                                      <span className="rounded-full bg-[#EDF3FA] dark:bg-[#17233B] px-2 py-0.5 text-[10.5px] font-medium text-[#526075] dark:text-[#8EA3C0]">
                                        {item.period}
                                      </span>
                                    )}
                                    {item.division && (
                                      <span className="rounded-full bg-[#EDF3FA] dark:bg-[#17233B] px-2 py-0.5 text-[10.5px] font-medium text-[#526075] dark:text-[#8EA3C0] max-w-[180px] truncate">
                                        {item.division}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {canManage && (
                                <div className="flex items-center gap-0.5 shrink-0">
                                  <button
                                    type="button"
                                    title="Edit kegiatan"
                                    aria-label={`Edit ${item.title}`}
                                    onClick={() => {
                                      setEditingItem(item);
                                      setPrefillOpd(null);
                                      setFormOpen(true);
                                    }}
                                    className="size-7 rounded-lg text-[#526075] hover:text-[#0A58CA] hover:bg-[#E8F3FF] dark:text-[#8EA3C0] dark:hover:text-[#7DD3FC] dark:hover:bg-[#132945] flex items-center justify-center cursor-pointer"
                                  >
                                    <Pencil aria-hidden="true" className="size-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    title="Hapus kegiatan"
                                    aria-label={`Hapus ${item.title}`}
                                    onClick={() => handleDelete(item)}
                                    className="size-7 rounded-lg text-[#526075] hover:text-[#B91C1C] hover:bg-red-50 dark:text-[#8EA3C0] dark:hover:text-red-300 dark:hover:bg-red-950/50 flex items-center justify-center cursor-pointer"
                                  >
                                    <Trash2 aria-hidden="true" className="size-3.5" />
                                  </button>
                                </div>
                              )}
                            </div>
                          </td>

                          {/* Tahun 2027 */}
                          <td className="px-3 py-3 text-center border-r border-black/5 dark:border-white/5">
                            {canManage ? (
                              <button
                                type="button"
                                disabled={isSaving}
                                onClick={() => cyclePlanned2027(item)}
                                title="Klik untuk ubah status (Ya / Tidak / Belum diisi)"
                                aria-label={`Status tahun ${batchYear} untuk ${item.title}`}
                                className={`mx-auto size-8 rounded-full inline-flex items-center justify-center font-bold text-[14px] cursor-pointer transition-colors disabled:opacity-60 ${
                                  item.planned_2027 === true
                                    ? 'bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18]'
                                    : item.planned_2027 === false
                                      ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-700/60'
                                      : 'bg-[#EDF3FA] text-[#526075] hover:bg-[#DCE5F0] dark:bg-[#17233B] dark:text-[#8EA3C0] dark:hover:bg-[#1E2E4D]'
                                }`}
                              >
                                {item.planned_2027 === true ? (
                                  <Check aria-hidden="true" className="size-4 stroke-[2.5]" />
                                ) : item.planned_2027 === false ? (
                                  <X aria-hidden="true" className="size-4 stroke-[2.5]" />
                                ) : (
                                  <span className="text-[12px]">-</span>
                                )}
                              </button>
                            ) : (
                              <span
                                className={`mx-auto size-7 rounded-full inline-flex items-center justify-center font-bold ${
                                  item.planned_2027 === true
                                    ? 'bg-[#E8F3FF] text-[#0A58CA] dark:bg-[#132945] dark:text-[#7DD3FC]'
                                    : item.planned_2027 === false
                                      ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                                      : 'bg-[#EDF3FA] text-[#526075] dark:bg-[#17233B] dark:text-[#8EA3C0]'
                                }`}
                              >
                                {item.planned_2027 === true ? (
                                  <Check aria-hidden="true" className="size-3.5 stroke-[2.5]" />
                                ) : item.planned_2027 === false ? (
                                  <X aria-hidden="true" className="size-3.5 stroke-[2.5]" />
                                ) : (
                                  '-'
                                )}
                              </span>
                            )}
                          </td>

                          {/* Romantik (3 steps) */}
                          <td className="px-3 py-3 border-r border-black/5 dark:border-white/5">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums shrink-0 ${progressBadgeClass(item.romantik_progress)}`}
                                >
                                  {item.romantik_progress}/3
                                </span>
                                <div className="flex-1 h-1.5 rounded-full bg-[#EDF3FA] dark:bg-[#17233B] overflow-hidden">
                                  <div
                                    className={`h-full rounded-full transition-[width] duration-200 ${barToneClass((item.romantik_progress / 3) * 100)}`}
                                    style={{ width: `${(item.romantik_progress / 3) * 100}%` }}
                                  />
                                </div>
                              </div>
                              <div className="flex flex-col items-start gap-1">
                                {ROMANTIK_STEPS.map((step) => (
                                  <StepPill
                                    key={step.key}
                                    num={step.num}
                                    label={step.shortLabel}
                                    title={step.label}
                                    checked={item[step.key]}
                                    interactive={canManage}
                                    disabled={isSaving}
                                    onToggle={() =>
                                      patchActivityOptimistic(item, {
                                        [step.key]: !item[step.key],
                                      })
                                    }
                                  />
                                ))}
                              </div>
                            </div>
                          </td>

                          {/* Metadata (3 steps + Link INDAH BPS) */}
                          <td className="px-3 py-3">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums shrink-0 ${progressBadgeClass(item.metadata_progress)}`}
                                >
                                  {item.metadata_progress}/3
                                </span>
                                <div className="flex-1 h-1.5 rounded-full bg-[#EDF3FA] dark:bg-[#17233B] overflow-hidden">
                                  <div
                                    className={`h-full rounded-full transition-[width] duration-200 ${barToneClass((item.metadata_progress / 3) * 100)}`}
                                    style={{ width: `${(item.metadata_progress / 3) * 100}%` }}
                                  />
                                </div>
                              </div>

                              <div className="flex flex-col items-start gap-1">
                                {METADATA_STEPS.map((step) => (
                                  <StepPill
                                    key={step.key}
                                    num={step.num}
                                    label={step.shortLabel}
                                    title={step.label}
                                    checked={item[step.key]}
                                    interactive={canManage}
                                    disabled={isSaving}
                                    onToggle={() =>
                                      patchActivityOptimistic(item, {
                                        [step.key]: !item[step.key],
                                      })
                                    }
                                  />
                                ))}
                              </div>

                              {/* Link INDAH BPS */}
                              {isEditingLink ? (
                                <div className="pt-1 space-y-1.5">
                                  <Input
                                    type="url"
                                    value={linkDraft}
                                    onChange={(e) => setLinkDraft(e.target.value)}
                                    placeholder="https://indah.bps.go.id/..."
                                    className="h-8 text-[11.5px]"
                                  />
                                  <div className="flex items-center gap-1.5">
                                    <Button
                                      type="button"
                                      size="sm"
                                      className="h-7 px-2.5 text-[11px] rounded-full"
                                      disabled={isSaving}
                                      onClick={() => handleSaveLink(item)}
                                    >
                                      Simpan
                                    </Button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingLinkId(null);
                                        setLinkDraft('');
                                      }}
                                      className="h-7 px-2 text-[11px] font-medium text-[#526075] hover:text-[#0F172A] dark:text-[#8EA3C0] dark:hover:text-[#F0F6FC] cursor-pointer"
                                    >
                                      Batal
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <div className="pt-0.5 flex flex-wrap items-center gap-1.5">
                                  {safeMetaUrl ? (
                                    <a
                                      href={safeMetaUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 rounded-full bg-[#E8F3FF] hover:bg-[#D6EBFF] text-[#0A58CA] dark:bg-[#132945] dark:hover:bg-[#1B3A63] dark:text-[#7DD3FC] px-2.5 py-0.5 text-[11px] font-semibold"
                                    >
                                      <ExternalLink aria-hidden="true" className="size-3" />
                                      <span>INDAH</span>
                                    </a>
                                  ) : missingLink ? (
                                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 dark:bg-amber-950/50 ring-1 ring-amber-200 dark:ring-amber-700/60 px-2 py-0.5 text-[10.5px] font-semibold text-amber-800 dark:text-amber-300">
                                      <AlertCircle aria-hidden="true" className="size-3" />
                                      <span>Link belum diisi</span>
                                    </span>
                                  ) : null}

                                  {canManage && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingLinkId(item.id);
                                        setLinkDraft(item.metadata_url ?? '');
                                      }}
                                      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold text-[#526075] hover:text-[#0A58CA] hover:bg-[#E8F3FF] dark:text-[#8EA3C0] dark:hover:text-[#7DD3FC] dark:hover:bg-[#132945] cursor-pointer"
                                    >
                                      <Link2 aria-hidden="true" className="size-3" />
                                      <span>{safeMetaUrl ? 'Ubah Link' : 'Tambah Link'}</span>
                                    </button>
                                  )}
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}

                    {/* Per-OPD "+ Tambah Kegiatan" row matching [ Add ] in sketch */}
                    {canManage && (
                      <tr className="bg-[#F8FAFC]/50 dark:bg-[#0D1628]/50">
                        <td colSpan={4} className="px-4 py-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingItem(null);
                              setPrefillOpd({
                                kl_pemda: group.klPemda,
                                producer_unit: group.opd,
                              });
                              setFormOpen(true);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold text-[#0A58CA] hover:bg-[#E8F3FF] dark:text-[#7DD3FC] dark:hover:bg-[#132945] ring-1 ring-dashed ring-[#0B63CE]/35 dark:ring-[#60A5FA]/40 cursor-pointer transition-colors"
                          >
                            <Plus aria-hidden="true" className="size-3.5" />
                            <span>Tambah kegiatan di {group.opd}</span>
                          </button>
                        </td>
                      </tr>
                    )}
                  </tbody>
                );
              })}
            </table>
          </div>

          {/* Mobile / Tablet Responsive Cards */}
          <div className="lg:hidden space-y-4">
            {paginatedGroups.map((group) => {
              const isCollapsed = Boolean(collapsedOpds[group.opd]);
              return (
              <div
                key={group.opd}
                className="rounded-2xl ring-1 ring-black/8 dark:ring-white/10 overflow-hidden bg-white dark:bg-[#0E1626]"
              >
                <div className="px-4 py-3 bg-[#EDF3FA] dark:bg-[#17233B] flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => toggleCollapseOpd(group.opd)}
                    aria-expanded={!isCollapsed}
                    className="flex items-start gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
                  >
                    <span className="mt-0.5 size-6 rounded-full bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18] text-[11.5px] font-bold tabular-nums flex items-center justify-center shrink-0">
                      {group.opdNumber}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold text-[#0F172A] dark:text-[#F0F6FC] leading-snug inline-flex items-center gap-1">
                        <span>{group.opd}</span>
                        {isCollapsed ? (
                          <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
                        ) : (
                          <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
                        )}
                      </p>
                      <p className="text-[11px] text-[#526075] dark:text-[#8EA3C0] tabular-nums mt-0.5">
                        {group.effectiveCount} kegiatan · Romantik {group.romDone}/{group.effectiveCount} · Metadata {group.metaDone}/{group.effectiveCount}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyWa(group.opd, group.rows)}
                    className="size-8 rounded-full bg-white dark:bg-[#0D1628] text-[#0A58CA] dark:text-[#7DD3FC] flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label={`Salin rekap WA ${group.opd}`}
                  >
                    {copiedOpd === group.opd ? (
                      <Check aria-hidden="true" className="size-3.5" />
                    ) : (
                      <Copy aria-hidden="true" className="size-3.5" />
                    )}
                  </button>
                </div>

                {!isCollapsed && (
                <div className="divide-y divide-black/6 dark:divide-white/8">
                  {group.rows.map((item, rowIdx) => {
                    const isSaving = Boolean(savingIds[item.id]);
                    const safeMetaUrl = item.metadata_url ? safeHref(item.metadata_url) : null;
                    return (
                      <div key={item.id} className="p-4 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 space-y-1">
                            <button
                              type="button"
                              onClick={() => setDetailItem(item)}
                              className="text-left text-[13.5px] font-semibold text-[#0F172A] dark:text-[#F0F6FC] leading-snug cursor-pointer"
                            >
                              {indexToAlpha(rowIdx)}. {item.title}
                            </button>
                            <div className="flex flex-wrap gap-1.5">
                              {item.is_priority === true && (
                                <span className="rounded-full bg-amber-50 dark:bg-amber-950/50 px-2 py-0.5 text-[10.5px] font-semibold text-amber-800 dark:text-amber-300">
                                  Prioritas
                                </span>
                              )}
                              <span className="rounded-full bg-[#E8F3FF] dark:bg-[#132945] px-2 py-0.5 text-[10.5px] font-semibold text-[#0A58CA] dark:text-[#7DD3FC]">
                                {batchYear}: {item.planned_2027 === true ? '✓ Ya' : item.planned_2027 === false ? '× Tidak' : 'Belum'}
                              </span>
                            </div>
                          </div>
                          {canManage && (
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingItem(item);
                                  setPrefillOpd(null);
                                  setFormOpen(true);
                                }}
                                className="size-8 rounded-lg bg-[#F4F7FB] dark:bg-[#17233B] text-[#334155] dark:text-[#C5D4E8] flex items-center justify-center cursor-pointer"
                              >
                                <Pencil aria-hidden="true" className="size-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(item)}
                                className="size-8 rounded-lg bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 flex items-center justify-center cursor-pointer"
                              >
                                <Trash2 aria-hidden="true" className="size-3.5" />
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <p className="text-[11.5px] font-semibold text-[#526075] dark:text-[#8EA3C0] tabular-nums">
                              Romantik ({item.romantik_progress}/3)
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {ROMANTIK_STEPS.map((s) => (
                                <StepPill
                                  key={s.key}
                                  num={s.num}
                                  label={s.shortLabel}
                                  title={s.label}
                                  checked={item[s.key]}
                                  interactive={canManage}
                                  disabled={isSaving}
                                  onToggle={() =>
                                    patchActivityOptimistic(item, { [s.key]: !item[s.key] })
                                  }
                                />
                              ))}
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <p className="text-[11.5px] font-semibold text-[#526075] dark:text-[#8EA3C0] tabular-nums">
                              Metadata ({item.metadata_progress}/3)
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {METADATA_STEPS.map((s) => (
                                <StepPill
                                  key={s.key}
                                  num={s.num}
                                  label={s.shortLabel}
                                  title={s.label}
                                  checked={item[s.key]}
                                  interactive={canManage}
                                  disabled={isSaving}
                                  onToggle={() =>
                                    patchActivityOptimistic(item, { [s.key]: !item[s.key] })
                                  }
                                />
                              ))}
                            </div>
                            {safeMetaUrl && (
                              <a
                                href={safeMetaUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#0A58CA] dark:text-[#7DD3FC]"
                              >
                                <ExternalLink aria-hidden="true" className="size-3" />
                                <span>Buka Link INDAH</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                )}

                {!isCollapsed && canManage && (
                  <div className="px-4 py-2.5 bg-[#F8FAFC] dark:bg-[#0D1628]/70 border-t border-black/6 dark:border-white/8">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingItem(null);
                        setPrefillOpd({ kl_pemda: group.klPemda, producer_unit: group.opd });
                        setFormOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0A58CA] dark:text-[#7DD3FC] cursor-pointer"
                    >
                      <Plus aria-hidden="true" className="size-3.5" />
                      <span>Tambah kegiatan di OPD ini</span>
                    </button>
                  </div>
                )}
              </div>
              );
            })}
          </div>
        </>
      )}

      {/* Pagination & Footer */}
      {groupedByOpd.length > 0 && (
        <PaginationBar
          currentPage={safePage}
          lastPage={totalPages}
          total={groupedByOpd.length}
          onPageChange={(page) => setCurrentPage(page)}
        />
      )}

      {/* Modals */}
      <SektoralActivityFormModal
        open={formOpen}
        batchYear={batchYear}
        editing={editingItem}
        prefillOpd={prefillOpd}
        opdSuggestions={opdSuggestions}
        klSuggestions={klSuggestions}
        saving={formSaving}
        onClose={() => {
          setFormOpen(false);
          setEditingItem(null);
          setPrefillOpd(null);
        }}
        onSubmit={handleSaveForm}
      />

      <SektoralActivityDetailModal
        item={detailItem}
        canManage={canManage}
        onClose={() => setDetailItem(null)}
        onEdit={(item) => {
          setEditingItem(item);
          setPrefillOpd(null);
          setFormOpen(true);
        }}
      />

      <SektoralImportModal
        open={importOpen}
        defaultBatchYear={batchYear}
        importing={importing}
        onClose={() => setImportOpen(false)}
        onConfirmImport={handleImport}
      />

      {/* Local toast & confirm when rendered directly in subpage */}
      {mode === 'subpage' && (
        <>
          <FloatingToast
            message={localToast?.msg ?? null}
            variant={localToast?.variant ?? 'success'}
            onClose={() => setLocalToast(null)}
          />
          <ConfirmDialog
            open={Boolean(localConfirm?.open)}
            title={localConfirm?.title ?? ''}
            description={localConfirm?.description ?? ''}
            confirmLabel={localConfirm?.confirmLabel ?? 'Ya, Hapus'}
            cancelLabel="Batal"
            variant="destructive"
            loading={Boolean(localConfirm?.loading)}
            onCancel={() => setLocalConfirm(null)}
            onConfirm={async () => {
              if (!localConfirm) return;
              setLocalConfirm((prev) => (prev ? { ...prev, loading: true } : null));
              try {
                await localConfirm.onConfirm();
              } finally {
                setLocalConfirm(null);
              }
            }}
          />
        </>
      )}
    </section>
  );
}
