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
import {
  SektoralMonitoringCharts,
  SektoralStepFilter,
} from './SektoralMonitoringCharts';

type QuickFilterKey =
  | 'all'
  | 'target2027'
  | 'priority'
  | 'urgent'
  | 'pemda'
  | 'vertikal'
  | 'rom_done'
  | 'rom_progress'
  | 'rom_none'
  | 'meta_done'
  | 'meta_progress'
  | 'meta_none'
  | 'meta_missing_link';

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

function CheckBoxCell({
  title,
  checked,
  interactive,
  disabled,
  onToggle,
}: {
  title: string;
  checked: boolean;
  interactive: boolean;
  disabled?: boolean;
  onToggle: () => void;
}) {
  const boxClass = `mx-auto size-6 rounded-[6px] inline-flex items-center justify-center transition-colors ${
    checked
      ? 'bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18] shadow-[0_1px_2px_rgba(11,99,206,0.3)]'
      : 'bg-white dark:bg-[#0D1628] ring-1 ring-[#CBD5E1] dark:ring-[#334155]'
  }`;

  if (!interactive) {
    return (
      <span
        className={boxClass}
        title={`${title}: ${checked ? 'Selesai' : 'Belum'}`}
        aria-label={`${title}: ${checked ? 'Selesai' : 'Belum'}`}
      >
        {checked && <Check aria-hidden="true" className="size-3.5 stroke-[3]" />}
      </span>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onToggle}
      aria-pressed={checked}
      aria-label={`${title}: ${checked ? 'Selesai' : 'Belum'}`}
      title={`Klik untuk ubah: ${title}`}
      className={`${boxClass} cursor-pointer hover:ring-2 hover:ring-[#0B63CE]/50 dark:hover:ring-[#7DD3FC]/60 disabled:opacity-55 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] dark:focus-visible:ring-[#60A5FA]`}
    >
      {checked && <Check aria-hidden="true" className="size-3.5 stroke-[3]" />}
    </button>
  );
}

function MobileStepPill({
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
      <span className={baseClass} title={`${num}. ${title}`}>
        <span
          className={`size-3.5 rounded-[4px] inline-flex items-center justify-center shrink-0 ${
            checked
              ? 'bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18]'
              : 'bg-white dark:bg-[#0D1628] ring-1 ring-black/15 dark:ring-white/20'
          }`}
        >
          {checked && <Check aria-hidden="true" className="size-2.5 stroke-[3]" />}
        </span>
        <span>{label}</span>
      </span>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onToggle}
      aria-pressed={checked}
      title={`Klik untuk ubah ${num}. ${title}`}
      className={`${baseClass} cursor-pointer disabled:opacity-60`}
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
      <span>{label}</span>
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

  // Clean minimal UI defaults: charts hidden on demand, 1 unified filter dropdown
  const [showCharts, setShowCharts] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('grouped');
  const [search, setSearch] = useState('');
  const [opdFilter, setOpdFilter] = useState('');
  const [quickFilter, setQuickFilter] = useState<QuickFilterKey>('all');
  const [opdPerPage, setOpdPerPage] = useState<'5' | '10' | '20' | 'all'>('5');
  const [currentPage, setCurrentPage] = useState(1);
  const [collapsedOpds, setCollapsedOpds] = useState<Record<string, boolean>>({});

  // Interactive states
  const [savingIds, setSavingIds] = useState<Record<number, boolean>>({});
  const [editingLinkId, setEditingLinkId] = useState<number | null>(null);
  const [linkDraft, setLinkDraft] = useState('');
  const [copiedOpd, setCopiedOpd] = useState<string | null>(null);

  // Modals & local notifications
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ApiSektoralActivity | null>(null);
  const [prefillOpd, setPrefillOpd] = useState<{ kl_pemda: string; producer_unit: string } | null>(
    null
  );
  const [formSaving, setFormSaving] = useState(false);
  const [detailItem, setDetailItem] = useState<ApiSektoralActivity | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [importing, setImporting] = useState(false);

  const [localToast, setLocalToast] = useState<{
    msg: string;
    variant: 'success' | 'destructive';
  } | null>(null);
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
    () =>
      Array.from(new Set(items.map((i) => i.producer_unit))).sort((a, b) =>
        a.localeCompare(b, 'id')
      ),
    [items]
  );

  const klSuggestions = useMemo(
    () =>
      Array.from(new Set(items.map((i) => i.kl_pemda))).sort((a, b) =>
        a.localeCompare(b, 'id')
      ),
    [items]
  );

  const hasActiveFilters = search.trim() !== '' || opdFilter !== '' || quickFilter !== 'all';

  const resetFilters = () => {
    setSearch('');
    setOpdFilter('');
    setQuickFilter('all');
  };

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      switch (quickFilter) {
        case 'target2027':
          if (item.planned_2027 !== true) return false;
          break;
        case 'priority':
          if (item.is_priority !== true) return false;
          break;
        case 'urgent':
          if (
            !(
              item.active_2026 !== 'Duplikat' &&
              item.is_priority === true &&
              (item.romantik_progress < 3 || item.metadata_progress < 3)
            )
          ) {
            return false;
          }
          break;
        case 'pemda':
          if (item.kl_category !== 'pemda') return false;
          break;
        case 'vertikal':
          if (item.kl_category !== 'vertikal') return false;
          break;
        case 'rom_done':
          if (item.romantik_progress !== 3) return false;
          break;
        case 'rom_progress':
          if (!(item.romantik_progress > 0 && item.romantik_progress < 3)) return false;
          break;
        case 'rom_none':
          if (item.romantik_progress !== 0) return false;
          break;
        case 'meta_done':
          if (item.metadata_progress !== 3) return false;
          break;
        case 'meta_progress':
          if (!(item.metadata_progress > 0 && item.metadata_progress < 3)) return false;
          break;
        case 'meta_none':
          if (item.metadata_progress !== 0) return false;
          break;
        case 'meta_missing_link':
          if (!(item.metadata_sirusa && !item.metadata_url)) return false;
          break;
        default:
          break;
      }

      if (opdFilter && item.producer_unit !== opdFilter) return false;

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
  }, [items, quickFilter, opdFilter, search]);

  const groupedByOpd = useMemo(() => {
    const map = new Map<
      string,
      { klPemda: string; klCategory: 'pemda' | 'vertikal'; rows: ApiSektoralActivity[] }
    >();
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
  }, [search, opdFilter, quickFilter, batchYear, opdPerPage]);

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

  // Bridge unified quickFilter to chart active props
  const activeRomFilter: SektoralStepFilter =
    quickFilter === 'rom_done'
      ? 'done'
      : quickFilter === 'rom_progress'
        ? 'progress'
        : quickFilter === 'rom_none'
          ? 'none'
          : 'all';

  const activeMetaFilter: SektoralStepFilter =
    quickFilter === 'meta_done'
      ? 'done'
      : quickFilter === 'meta_progress'
        ? 'progress'
        : quickFilter === 'meta_none'
          ? 'none'
          : quickFilter === 'meta_missing_link'
            ? 'missing_link'
            : 'all';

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
      const apiRes = await api<{ data: ApiSektoralActivity }>(
        `/api/sektoral/activities/${item.id}`,
        {
          method: 'PUT',
          body: JSON.stringify(patch),
        }
      );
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

  const targetPct =
    summary.effective_activities > 0
      ? Math.round((summary.planned_2027_yes / summary.effective_activities) * 100)
      : 0;

  return (
    <section
      aria-label="Monitoring dan Identifikasi Kegiatan Statistik Sektoral"
      className="card p-5 sm:p-6 flex flex-col gap-4 w-full min-w-0"
    >
      {/* LAYER 1: Compact Header + Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <LiquidGlassIcon tone="brand" size="md" className="shrink-0">
            <ListChecks aria-hidden="true" className="size-4" />
          </LiquidGlassIcon>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display font-bold text-[#0F172A] dark:text-[#F0F6FC] text-[19px] sm:text-[21px] tracking-tight leading-tight">
                Monitoring Kegiatan Sektoral
              </h2>
              <div className="w-[82px]">
                <SelectField
                  aria-label="Pilih tahun batch"
                  value={String(batchYear)}
                  onValueChange={(v) => setBatchYear(Number(v) || 2027)}
                  className="h-7 text-[11.5px] font-semibold tabular-nums px-2"
                  options={availableYears.map((y) => ({ value: String(y), label: `${y}` }))}
                />
              </div>
            </div>
            <p className="text-[12.5px] text-[#526075] dark:text-[#8EA3C0] truncate">
              {canManage
                ? 'Klik kotak ceklis untuk update progres Romantik & Metadata, atau klik judul untuk detail lengkap.'
                : 'Klik judul kegiatan untuk melihat detail lengkap 17 atribut dan Link INDAH BPS.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => setShowCharts((v) => !v)}
            aria-pressed={showCharts}
            className={`min-h-9 h-9 px-3 rounded-full text-[12px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50 ${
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
            className="btn-white min-h-9 h-9 px-3 text-[12px] gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Download aria-hidden="true" className="size-3.5 text-[#0A58CA] dark:text-[#7DD3FC]" />
            <span>Ekspor</span>
          </button>

          {canManage && (
            <>
              <button
                type="button"
                onClick={() => setImportOpen(true)}
                className="btn-white min-h-9 h-9 px-3 text-[12px] gap-1.5 cursor-pointer"
              >
                <Upload aria-hidden="true" className="size-3.5 text-[#0A58CA] dark:text-[#7DD3FC]" />
                <span>Impor</span>
              </button>
              <Button
                type="button"
                size="sm"
                className="h-9 rounded-full px-3.5 text-[12px]"
                onClick={() => {
                  setEditingItem(null);
                  setPrefillOpd(null);
                  setFormOpen(true);
                }}
              >
                <Plus aria-hidden="true" className="size-3.5" />
                <span>Tambah</span>
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Slim 1-Line Progress Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-[#F4F7FB] dark:bg-[#17233B]/75 ring-1 ring-black/6 dark:ring-white/10 px-3.5 py-2.5 space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span className="font-semibold text-[#334155] dark:text-[#C5D4E8]">
              Kegiatan &amp; Target {batchYear}
            </span>
            <span className="tabular-nums font-bold text-[#0F172A] dark:text-[#F0F6FC]">
              {summary.effective_activities}{' '}
              <span className="font-normal text-[#526075] dark:text-[#8EA3C0]">
                ({summary.total_opd} OPD)
              </span>
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-white dark:bg-[#0D1628] overflow-hidden">
            <div
              className={`h-full rounded-full transition-[width] duration-300 ${barToneClass(targetPct)}`}
              style={{ width: `${targetPct}%` }}
            />
          </div>
          <p className="text-[11px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
            ✓ {summary.planned_2027_yes} lanjut · × {summary.planned_2027_no} tidak · {summary.priority_count} prioritas
          </p>
        </div>

        <div className="rounded-xl bg-[#F4F7FB] dark:bg-[#17233B]/75 ring-1 ring-black/6 dark:ring-white/10 px-3.5 py-2.5 space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span className="font-semibold text-[#334155] dark:text-[#C5D4E8]">Romantik</span>
            <span className="tabular-nums font-bold text-[#0A58CA] dark:text-[#7DD3FC]">
              {summary.romantik_percent.toFixed(1)}%
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-white dark:bg-[#0D1628] overflow-hidden">
            <div
              className={`h-full rounded-full transition-[width] duration-300 ${barToneClass(summary.romantik_percent)}`}
              style={{ width: `${summary.romantik_percent}%` }}
            />
          </div>
          <p className="text-[11px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
            {summary.romantik_done}/{summary.effective_activities} selesai 3/3 · {summary.romantik_progress} proses
          </p>
        </div>

        <div className="rounded-xl bg-[#F4F7FB] dark:bg-[#17233B]/75 ring-1 ring-black/6 dark:ring-white/10 px-3.5 py-2.5 space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span className="font-semibold text-[#334155] dark:text-[#C5D4E8]">
              Metadata (INDAH)
            </span>
            <span className="tabular-nums font-bold text-[#0A58CA] dark:text-[#7DD3FC]">
              {summary.metadata_percent.toFixed(1)}%
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-white dark:bg-[#0D1628] overflow-hidden">
            <div
              className={`h-full rounded-full transition-[width] duration-300 ${barToneClass(summary.metadata_percent)}`}
              style={{ width: `${summary.metadata_percent}%` }}
            />
          </div>
          <p className="text-[11px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
            {summary.metadata_done}/{summary.effective_activities} terbit SIRUSA · {summary.metadata_with_link} Link
          </p>
        </div>
      </div>

      {/* Optional On-Demand Charts Panel */}
      {showCharts && items.length > 0 && (
        <SektoralMonitoringCharts
          items={items}
          batchYear={batchYear}
          activeOpdFilter={opdFilter}
          activeRomFilter={activeRomFilter}
          activeMetaFilter={activeMetaFilter}
          onSelectOpdFilter={(opd) => {
            setOpdFilter((curr) => (curr === opd ? '' : opd));
            setViewMode('grouped');
          }}
          onSelectRomFilter={(status) => {
            const mapped: QuickFilterKey =
              status === 'done'
                ? 'rom_done'
                : status === 'progress'
                  ? 'rom_progress'
                  : status === 'none'
                    ? 'rom_none'
                    : 'all';
            setQuickFilter((curr) => (curr === mapped ? 'all' : mapped));
          }}
          onSelectMetaFilter={(status) => {
            const mapped: QuickFilterKey =
              status === 'done'
                ? 'meta_done'
                : status === 'progress'
                  ? 'meta_progress'
                  : status === 'none'
                    ? 'meta_none'
                    : status === 'missing_link'
                      ? 'meta_missing_link'
                      : 'all';
            setQuickFilter((curr) => (curr === mapped ? 'all' : mapped));
          }}
        />
      )}

      {/* LAYER 2: Single Unified Toolbar Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(200px,1.4fr)_1.1fr_210px_auto] gap-2 items-center pt-1">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="size-4 text-[#526075] dark:text-[#8EA3C0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari OPD atau kegiatan..."
            className="pl-9 h-9 text-[12.5px]"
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
          aria-label="Filter status kegiatan"
          value={quickFilter}
          onValueChange={(v) => setQuickFilter(v as QuickFilterKey)}
          className="h-9 text-[12.5px]"
          options={[
            { value: 'all', label: `Filter: Semua (${summary.total_activities})` },
            { value: 'target2027', label: `Target ${batchYear} ✓ (${summary.planned_2027_yes})` },
            { value: 'priority', label: `Data Prioritas (${summary.priority_count})` },
            { value: 'urgent', label: `Prioritas Belum Lengkap (${summary.priority_incomplete_count})` },
            { value: 'pemda', label: `OPD Pemda Babar (${summary.pemda_count})` },
            { value: 'vertikal', label: `Vertikal & Provinsi (${summary.vertikal_count})` },
            { value: 'rom_done', label: `Romantik Selesai 3/3 (${summary.romantik_done})` },
            { value: 'rom_progress', label: `Romantik Proses 1-2/3 (${summary.romantik_progress})` },
            { value: 'rom_none', label: `Romantik Belum 0/3 (${summary.romantik_none})` },
            { value: 'meta_done', label: `Metadata Terbit 3/3 (${summary.metadata_done})` },
            { value: 'meta_progress', label: `Metadata Proses 1-2/3 (${summary.metadata_progress})` },
            { value: 'meta_none', label: `Metadata Belum 0/3 (${summary.metadata_none})` },
            { value: 'meta_missing_link', label: 'SIRUSA Tanpa Link INDAH' },
          ]}
        />

        <div className="flex items-center gap-2 justify-end">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 h-9 px-2.5 rounded-full text-[12px] font-semibold bg-[#EDF3FA] hover:bg-[#DCE5F0] text-[#334155] dark:bg-[#17233B] dark:hover:bg-[#1E2E4D] dark:text-[#C5D4E8] cursor-pointer whitespace-nowrap"
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              <span>Reset</span>
            </button>
          )}

          {viewMode === 'grouped' && paginatedGroups.length > 0 && (
            <button
              type="button"
              onClick={toggleAllVisibleOpds}
              title={allVisibleCollapsed ? 'Buka semua grup OPD' : 'Lipat semua grup OPD'}
              className="hidden sm:inline-flex items-center justify-center size-9 rounded-full bg-[#EDF3FA] hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA] dark:bg-[#17233B] dark:hover:bg-[#132945] dark:text-[#C5D4E8] dark:hover:text-[#7DD3FC] cursor-pointer transition-colors shrink-0"
            >
              {allVisibleCollapsed ? (
                <ChevronsUpDown aria-hidden="true" className="size-4" />
              ) : (
                <ChevronsDownUp aria-hidden="true" className="size-4" />
              )}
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
              Tabel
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

      {/* LAYER 3: Data Table / Rekap */}
      {res.loading && items.length === 0 ? (
        <TableRowsSkeleton rows={6} cols={6} />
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
          <ClipboardCheck
            aria-hidden="true"
            className="size-8 mx-auto text-[#526075] dark:text-[#8EA3C0]"
          />
          <p className="text-[14px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
            {items.length === 0
              ? `Belum ada data kegiatan untuk batch ${batchYear}.`
              : 'Tidak ada kegiatan yang cocok dengan filter.'}
          </p>
          {items.length === 0 && canManage && (
            <p className="text-[12.5px] text-[#526075] dark:text-[#8EA3C0]">
              Gunakan tombol Tambah atau Impor untuk memulai.
            </p>
          )}
        </div>
      ) : viewMode === 'rekap' ? (
        /* REKAP PER OPD VIEW */
        <div className="rounded-2xl ring-1 ring-black/8 dark:ring-white/10 overflow-x-auto bg-white dark:bg-[#0E1626]">
          <table className="w-full text-left border-collapse min-w-[740px]">
            <thead className="bg-[#EDF3FA] dark:bg-[#17233B] text-[12px] font-semibold text-[#334155] dark:text-[#C5D4E8]">
              <tr>
                <th className="px-4 py-2.5 w-11">No</th>
                <th className="px-4 py-2.5">OPD / Instansi</th>
                <th className="px-3 py-2.5 text-center">Kegiatan</th>
                <th className="px-3 py-2.5 text-center">Target {batchYear}</th>
                <th className="px-4 py-2.5 w-[165px]">Romantik</th>
                <th className="px-4 py-2.5 w-[165px]">Metadata</th>
                <th className="px-3 py-2.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/6 dark:divide-white/8 text-[13px]">
              {paginatedGroups.map((group) => (
                <tr
                  key={group.opd}
                  className="hover:bg-[#E8F3FF]/35 dark:hover:bg-[#132945]/45 transition-colors"
                >
                  <td className="px-4 py-2.5 tabular-nums text-[#526075] dark:text-[#8EA3C0] font-medium">
                    {group.opdNumber}
                  </td>
                  <td className="px-4 py-2.5">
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
                      <p className="text-[11px] text-[#526075] dark:text-[#8EA3C0]">
                        {group.klPemda}
                      </p>
                    </button>
                  </td>
                  <td className="px-3 py-2.5 text-center tabular-nums font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                    {group.effectiveCount}
                  </td>
                  <td className="px-3 py-2.5 text-center tabular-nums text-[#0A58CA] dark:text-[#7DD3FC] font-semibold">
                    {group.target2027}
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] tabular-nums">
                        <span className="font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                          {group.romDone}/{group.effectiveCount}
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
                  <td className="px-4 py-2.5">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] tabular-nums">
                        <span className="font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                          {group.metaDone}/{group.effectiveCount}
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
                  <td className="px-3 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleCopyWa(group.opd, group.rows)}
                      className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full text-[11px] font-semibold bg-[#EDF3FA] hover:bg-[#E8F3FF] text-[#334155] hover:text-[#0A58CA] dark:bg-[#17233B] dark:hover:bg-[#132945] dark:text-[#C5D4E8] dark:hover:text-[#7DD3FC] cursor-pointer whitespace-nowrap"
                    >
                      {copiedOpd === group.opd ? (
                        <Check aria-hidden="true" className="size-3" />
                      ) : (
                        <Copy aria-hidden="true" className="size-3" />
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
        /* CLEAN HORIZONTAL MATRIX TABLE (Full-width OPD Banner + 2-level grouped header) */
        <>
          <div className="hidden lg:block rounded-2xl ring-1 ring-black/8 dark:ring-white/10 overflow-x-auto bg-white dark:bg-[#0E1626]">
            <table className="w-full text-left border-collapse min-w-[920px]">
              <thead className="bg-[#EDF3FA] dark:bg-[#17233B] text-[#334155] dark:text-[#C5D4E8]">
                <tr className="border-b border-black/8 dark:border-white/10 text-[12px] font-semibold">
                  <th
                    rowSpan={2}
                    className="px-4 py-2.5 align-middle border-r border-black/6 dark:border-white/10"
                  >
                    Identifikasi Kegiatan
                  </th>
                  <th
                    rowSpan={2}
                    className="px-2 py-2.5 w-[58px] text-center align-middle border-r border-black/6 dark:border-white/10 tabular-nums"
                  >
                    {batchYear}
                  </th>
                  <th
                    colSpan={4}
                    className="px-2 py-1.5 text-center border-b border-r border-black/6 dark:border-white/10 text-[#0A58CA] dark:text-[#7DD3FC]"
                  >
                    Romantik
                  </th>
                  <th
                    colSpan={4}
                    className="px-2 py-1.5 text-center border-b border-black/6 dark:border-white/10 text-[#0A58CA] dark:text-[#7DD3FC]"
                  >
                    Metadata (INDAH)
                  </th>
                </tr>
                <tr className="border-b border-black/8 dark:border-white/10 text-[10.5px] font-semibold text-[#526075] dark:text-[#8EA3C0]">
                  <th className="px-1.5 py-1.5 w-[68px] text-center">Pengajuan</th>
                  <th className="px-1.5 py-1.5 w-[58px] text-center">Rekom</th>
                  <th className="px-1.5 py-1.5 w-[58px] text-center">Komit</th>
                  <th className="px-1.5 py-1.5 w-[52px] text-center border-r border-black/6 dark:border-white/10">
                    Prog
                  </th>
                  <th className="px-1.5 py-1.5 w-[52px] text-center">Input</th>
                  <th className="px-1.5 py-1.5 w-[58px] text-center">Perinda</th>
                  <th className="px-1.5 py-1.5 w-[58px] text-center">SIRUSA</th>
                  <th className="px-2 py-1.5 w-[112px] text-center">INDAH</th>
                </tr>
              </thead>

              {paginatedGroups.map((group) => {
                const isCollapsed = Boolean(collapsedOpds[group.opd]);

                return (
                  <tbody
                    key={group.opd}
                    className="border-b border-[#DCE5F0] dark:border-[#233350] last:border-b-0"
                  >
                    {/* Full-Width OPD Banner Row */}
                    <tr className="bg-[#F4F7FB] dark:bg-[#142036] border-b border-black/6 dark:border-white/8">
                      <td colSpan={10} className="px-3.5 py-2">
                        <div className="flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => toggleCollapseOpd(group.opd)}
                            aria-expanded={!isCollapsed}
                            className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer group/hdr"
                          >
                            <span className="size-5 rounded-md bg-white dark:bg-[#0D1628] ring-1 ring-black/8 dark:ring-white/10 inline-flex items-center justify-center text-[#526075] dark:text-[#8EA3C0] shrink-0">
                              {isCollapsed ? (
                                <ChevronRight aria-hidden="true" className="size-3.5" />
                              ) : (
                                <ChevronDown aria-hidden="true" className="size-3.5" />
                              )}
                            </span>
                            <span className="size-5 rounded-full bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18] text-[10.5px] font-bold tabular-nums inline-flex items-center justify-center shrink-0">
                              {group.opdNumber}
                            </span>
                            <span className="text-[13px] font-semibold text-[#0F172A] dark:text-[#F0F6FC] group-hover/hdr:text-[#0A58CA] dark:group-hover/hdr:text-[#7DD3FC] truncate">
                              {group.opd}
                            </span>
                            <span className="text-[11px] font-medium text-[#526075] dark:text-[#8EA3C0] tabular-nums shrink-0 whitespace-nowrap">
                              {group.effectiveCount} keg · R {group.romDone}/{group.effectiveCount} · M {group.metaDone}/{group.effectiveCount}
                            </span>
                          </button>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleCopyWa(group.opd, group.rows)}
                              className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full text-[11px] font-semibold text-[#526075] hover:text-[#0A58CA] hover:bg-white dark:text-[#8EA3C0] dark:hover:text-[#7DD3FC] dark:hover:bg-[#0D1628] cursor-pointer transition-colors"
                            >
                              {copiedOpd === group.opd ? (
                                <Check aria-hidden="true" className="size-3" />
                              ) : (
                                <Copy aria-hidden="true" className="size-3" />
                              )}
                              <span>{copiedOpd === group.opd ? 'Disalin' : 'Salin WA'}</span>
                            </button>

                            {canManage && (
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
                                className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full text-[11px] font-semibold bg-white hover:bg-[#E8F3FF] text-[#0A58CA] ring-1 ring-[#0B63CE]/25 dark:bg-[#0D1628] dark:hover:bg-[#132945] dark:text-[#7DD3FC] dark:ring-[#60A5FA]/35 cursor-pointer transition-colors"
                              >
                                <Plus aria-hidden="true" className="size-3" />
                                <span>Tambah</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>

                    {/* Compact Horizontal Activity Rows (~48px each) */}
                    {!isCollapsed &&
                      group.rows.map((item, rowIdx) => {
                        const isSaving = Boolean(savingIds[item.id]);
                        const missingLink = item.metadata_sirusa && !item.metadata_url;
                        const safeMetaUrl = item.metadata_url ? safeHref(item.metadata_url) : null;
                        const isEditingLink = editingLinkId === item.id;

                        return (
                          <React.Fragment key={item.id}>
                            <tr
                              className={`group/row border-b border-black/5 dark:border-white/6 last:border-b-0 transition-colors ${
                                item.active_2026 === 'Duplikat'
                                  ? 'bg-[#F8FAFC] dark:bg-[#10192A]/70 opacity-70'
                                  : 'hover:bg-[#E8F3FF]/30 dark:hover:bg-[#132945]/35'
                              }`}
                            >
                              {/* Identifikasi Kegiatan */}
                              <td className="px-4 py-2.5 border-r border-black/5 dark:border-white/5 align-middle">
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex items-baseline gap-2 min-w-0">
                                    <span className="text-[11.5px] font-mono font-semibold text-[#526075] dark:text-[#8EA3C0] shrink-0 w-4">
                                      {indexToAlpha(rowIdx)}.
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => setDetailItem(item)}
                                      className="text-left text-[13px] font-medium text-[#0F172A] dark:text-[#F0F6FC] hover:text-[#0A58CA] dark:hover:text-[#7DD3FC] leading-snug cursor-pointer line-clamp-2"
                                    >
                                      {item.title}
                                    </button>
                                    {item.is_priority === true && (
                                      <span
                                        title="Data Prioritas"
                                        className="shrink-0 rounded-full bg-amber-50 dark:bg-amber-950/60 ring-1 ring-amber-200 dark:ring-amber-700/60 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:text-amber-300 leading-none"
                                      >
                                        Prioritas
                                      </span>
                                    )}
                                    {item.is_new_romantik && (
                                      <span className="shrink-0 rounded-full bg-[#E0F2FE] dark:bg-[#0C2D4A] px-1.5 py-0.5 text-[10px] font-semibold text-[#075985] dark:text-[#7DD3FC] leading-none">
                                        Baru
                                      </span>
                                    )}
                                    {item.active_2026 === 'Duplikat' && (
                                      <span className="shrink-0 rounded-full bg-rose-50 dark:bg-rose-950/60 ring-1 ring-rose-200 dark:ring-rose-700/60 px-1.5 py-0.5 text-[10px] font-semibold text-rose-700 dark:text-rose-300 leading-none">
                                        Duplikat
                                      </span>
                                    )}
                                  </div>

                                  {canManage && (
                                    <div className="flex items-center gap-0.5 shrink-0 opacity-65 group-hover/row:opacity-100 transition-opacity">
                                      <button
                                        type="button"
                                        title="Edit kegiatan"
                                        aria-label={`Edit ${item.title}`}
                                        onClick={() => {
                                          setEditingItem(item);
                                          setPrefillOpd(null);
                                          setFormOpen(true);
                                        }}
                                        className="size-7 rounded-md text-[#526075] hover:text-[#0A58CA] hover:bg-[#E8F3FF] dark:text-[#8EA3C0] dark:hover:text-[#7DD3FC] dark:hover:bg-[#132945] flex items-center justify-center cursor-pointer"
                                      >
                                        <Pencil aria-hidden="true" className="size-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        title="Hapus kegiatan"
                                        aria-label={`Hapus ${item.title}`}
                                        onClick={() => handleDelete(item)}
                                        className="size-7 rounded-md text-[#526075] hover:text-[#B91C1C] hover:bg-red-50 dark:text-[#8EA3C0] dark:hover:text-red-300 dark:hover:bg-red-950/50 flex items-center justify-center cursor-pointer"
                                      >
                                        <Trash2 aria-hidden="true" className="size-3.5" />
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </td>

                              {/* Tahun 2027 */}
                              <td className="px-2 py-2 text-center border-r border-black/5 dark:border-white/5 align-middle">
                                {canManage ? (
                                  <button
                                    type="button"
                                    disabled={isSaving}
                                    onClick={() => cyclePlanned2027(item)}
                                    title="Klik untuk ubah status (Ya / Tidak / Belum)"
                                    aria-label={`Status tahun ${batchYear} untuk ${item.title}`}
                                    className={`mx-auto size-7 rounded-full inline-flex items-center justify-center font-bold text-[12px] cursor-pointer transition-colors disabled:opacity-60 ${
                                      item.planned_2027 === true
                                        ? 'bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18]'
                                        : item.planned_2027 === false
                                          ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-700/60'
                                          : 'bg-[#EDF3FA] text-[#526075] hover:bg-[#DCE5F0] dark:bg-[#17233B] dark:text-[#8EA3C0]'
                                    }`}
                                  >
                                    {item.planned_2027 === true ? (
                                      <Check aria-hidden="true" className="size-3.5 stroke-[2.5]" />
                                    ) : item.planned_2027 === false ? (
                                      <X aria-hidden="true" className="size-3.5 stroke-[2.5]" />
                                    ) : (
                                      '-'
                                    )}
                                  </button>
                                ) : (
                                  <span
                                    className={`mx-auto size-6 rounded-full inline-flex items-center justify-center font-bold text-[11px] ${
                                      item.planned_2027 === true
                                        ? 'bg-[#E8F3FF] text-[#0A58CA] dark:bg-[#132945] dark:text-[#7DD3FC]'
                                        : item.planned_2027 === false
                                          ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                                          : 'bg-[#EDF3FA] text-[#526075] dark:bg-[#17233B] dark:text-[#8EA3C0]'
                                    }`}
                                  >
                                    {item.planned_2027 === true ? (
                                      <Check aria-hidden="true" className="size-3 stroke-[2.5]" />
                                    ) : item.planned_2027 === false ? (
                                      <X aria-hidden="true" className="size-3 stroke-[2.5]" />
                                    ) : (
                                      '-'
                                    )}
                                  </span>
                                )}
                              </td>

                              {/* Romantik 3 Checkboxes + Progress */}
                              {ROMANTIK_STEPS.map((step) => (
                                <td key={step.key} className="px-1 py-2 text-center align-middle">
                                  <CheckBoxCell
                                    title={`Romantik ${step.num}. ${step.label}`}
                                    checked={item[step.key]}
                                    interactive={canManage}
                                    disabled={isSaving}
                                    onToggle={() =>
                                      patchActivityOptimistic(item, {
                                        [step.key]: !item[step.key],
                                      })
                                    }
                                  />
                                </td>
                              ))}
                              <td className="px-1.5 py-2 text-center border-r border-black/5 dark:border-white/5 align-middle">
                                <span
                                  className={`inline-block rounded-full px-1.5 py-0.5 text-[10.5px] font-bold tabular-nums leading-none ${progressBadgeClass(item.romantik_progress)}`}
                                >
                                  {item.romantik_progress}/3
                                </span>
                              </td>

                              {/* Metadata 3 Checkboxes + INDAH */}
                              {METADATA_STEPS.map((step) => (
                                <td key={step.key} className="px-1 py-2 text-center align-middle">
                                  <CheckBoxCell
                                    title={`Metadata ${step.num}. ${step.label}`}
                                    checked={item[step.key]}
                                    interactive={canManage}
                                    disabled={isSaving}
                                    onToggle={() =>
                                      patchActivityOptimistic(item, {
                                        [step.key]: !item[step.key],
                                      })
                                    }
                                  />
                                </td>
                              ))}
                              <td className="px-2 py-2 align-middle">
                                <div className="flex items-center justify-center gap-1">
                                  <span
                                    className={`inline-block rounded-full px-1.5 py-0.5 text-[10.5px] font-bold tabular-nums leading-none shrink-0 ${progressBadgeClass(item.metadata_progress)}`}
                                  >
                                    {item.metadata_progress}/3
                                  </span>

                                  {safeMetaUrl ? (
                                    <a
                                      href={safeMetaUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      title="Buka Link INDAH BPS"
                                      className="inline-flex items-center justify-center size-6 rounded-md bg-[#E8F3FF] hover:bg-[#D6EBFF] text-[#0A58CA] dark:bg-[#132945] dark:hover:bg-[#1B3A63] dark:text-[#7DD3FC] shrink-0"
                                    >
                                      <ExternalLink aria-hidden="true" className="size-3" />
                                    </a>
                                  ) : missingLink ? (
                                    <span
                                      title="Terbit SIRUSA dicentang, tetapi Link INDAH belum diisi"
                                      className="inline-flex items-center justify-center size-6 rounded-md bg-amber-50 dark:bg-amber-950/60 ring-1 ring-amber-200 dark:ring-amber-700/60 text-amber-700 dark:text-amber-300 shrink-0"
                                    >
                                      <AlertCircle aria-hidden="true" className="size-3" />
                                    </span>
                                  ) : null}

                                  {canManage && (
                                    <button
                                      type="button"
                                      title={safeMetaUrl ? 'Ubah Link INDAH' : 'Tambah Link INDAH'}
                                      aria-label={
                                        safeMetaUrl
                                          ? `Ubah Link INDAH ${item.title}`
                                          : `Tambah Link INDAH ${item.title}`
                                      }
                                      onClick={() => {
                                        if (isEditingLink) {
                                          setEditingLinkId(null);
                                          setLinkDraft('');
                                        } else {
                                          setEditingLinkId(item.id);
                                          setLinkDraft(item.metadata_url ?? '');
                                        }
                                      }}
                                      className={`inline-flex items-center justify-center size-6 rounded-md cursor-pointer shrink-0 transition-colors ${
                                        isEditingLink
                                          ? 'bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18]'
                                          : 'text-[#526075] hover:text-[#0A58CA] hover:bg-[#E8F3FF] dark:text-[#8EA3C0] dark:hover:text-[#7DD3FC] dark:hover:bg-[#132945]'
                                      }`}
                                    >
                                      <Link2 aria-hidden="true" className="size-3" />
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>

                            {/* Dedicated inline row for Link INDAH editor (keeps table column widths steady) */}
                            {isEditingLink && canManage && (
                              <tr className="bg-[#F4F9FF] dark:bg-[#10203A] border-b border-[#93C5FD]/35 dark:border-[#3B82F6]/30">
                                <td colSpan={10} className="px-4 py-2">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-[11.5px] font-semibold text-[#0A58CA] dark:text-[#7DD3FC] shrink-0">
                                      Link INDAH BPS:
                                    </span>
                                    <Input
                                      type="url"
                                      autoFocus
                                      value={linkDraft}
                                      onChange={(e) => setLinkDraft(e.target.value)}
                                      placeholder="https://indah.bps.go.id/..."
                                      className="h-8 text-[12px] flex-1 min-w-[220px] max-w-lg"
                                      onKeyDown={(e) => {
                                        if (e.key === 'Escape') {
                                          setEditingLinkId(null);
                                          setLinkDraft('');
                                        } else if (e.key === 'Enter') {
                                          e.preventDefault();
                                          handleSaveLink(item);
                                        }
                                      }}
                                    />
                                    <Button
                                      type="button"
                                      size="sm"
                                      className="h-8 px-3 text-[11.5px] rounded-full"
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
                                      className="h-8 px-2 text-[11.5px] font-medium text-[#526075] hover:text-[#0F172A] dark:text-[#8EA3C0] dark:hover:text-[#F0F6FC] cursor-pointer"
                                    >
                                      Batal
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })}
                  </tbody>
                );
              })}
            </table>
          </div>

          {/* Mobile / Tablet Responsive Cards */}
          <div className="lg:hidden space-y-3">
            {paginatedGroups.map((group) => {
              const isCollapsed = Boolean(collapsedOpds[group.opd]);
              return (
                <div
                  key={group.opd}
                  className="rounded-2xl ring-1 ring-black/8 dark:ring-white/10 overflow-hidden bg-white dark:bg-[#0E1626]"
                >
                  <div className="px-3.5 py-2.5 bg-[#EDF3FA] dark:bg-[#17233B] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleCollapseOpd(group.opd)}
                      aria-expanded={!isCollapsed}
                      className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <span className="size-6 rounded-full bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18] text-[11px] font-bold tabular-nums flex items-center justify-center shrink-0">
                        {group.opdNumber}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-[#0F172A] dark:text-[#F0F6FC] leading-snug inline-flex items-center gap-1">
                          <span className="truncate">{group.opd}</span>
                          {isCollapsed ? (
                            <ChevronRight aria-hidden="true" className="size-3.5 shrink-0" />
                          ) : (
                            <ChevronDown aria-hidden="true" className="size-3.5 shrink-0" />
                          )}
                        </p>
                        <p className="text-[11px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
                          {group.effectiveCount} keg · R {group.romDone}/{group.effectiveCount} · M {group.metaDone}/{group.effectiveCount}
                        </p>
                      </div>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopyWa(group.opd, group.rows)}
                        className="size-8 rounded-full bg-white dark:bg-[#0D1628] text-[#0A58CA] dark:text-[#7DD3FC] flex items-center justify-center cursor-pointer"
                        aria-label={`Salin rekap WA ${group.opd}`}
                      >
                        {copiedOpd === group.opd ? (
                          <Check aria-hidden="true" className="size-3.5" />
                        ) : (
                          <Copy aria-hidden="true" className="size-3.5" />
                        )}
                      </button>
                      {canManage && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingItem(null);
                            setPrefillOpd({ kl_pemda: group.klPemda, producer_unit: group.opd });
                            setFormOpen(true);
                          }}
                          className="size-8 rounded-full bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18] flex items-center justify-center cursor-pointer"
                          aria-label={`Tambah kegiatan ${group.opd}`}
                        >
                          <Plus aria-hidden="true" className="size-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {!isCollapsed && (
                    <div className="divide-y divide-black/6 dark:divide-white/8">
                      {group.rows.map((item, rowIdx) => {
                        const isSaving = Boolean(savingIds[item.id]);
                        const safeMetaUrl = item.metadata_url ? safeHref(item.metadata_url) : null;
                        return (
                          <div key={item.id} className="p-3.5 space-y-2.5">
                            <div className="flex items-start justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => setDetailItem(item)}
                                className="text-left text-[13px] font-semibold text-[#0F172A] dark:text-[#F0F6FC] leading-snug cursor-pointer"
                              >
                                {indexToAlpha(rowIdx)}. {item.title}
                              </button>
                              <span className="shrink-0 rounded-full bg-[#E8F3FF] dark:bg-[#132945] px-2 py-0.5 text-[10.5px] font-semibold text-[#0A58CA] dark:text-[#7DD3FC]">
                                {item.planned_2027 === true ? '✓' : item.planned_2027 === false ? '×' : '-'}
                              </span>
                            </div>

                            <div className="space-y-1.5">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[11px] font-semibold text-[#526075] dark:text-[#8EA3C0] w-16 shrink-0 tabular-nums">
                                  Rom {item.romantik_progress}/3
                                </span>
                                {ROMANTIK_STEPS.map((s) => (
                                  <MobileStepPill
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

                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[11px] font-semibold text-[#526075] dark:text-[#8EA3C0] w-16 shrink-0 tabular-nums">
                                  Meta {item.metadata_progress}/3
                                </span>
                                {METADATA_STEPS.map((s) => (
                                  <MobileStepPill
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
                                {safeMetaUrl && (
                                  <a
                                    href={safeMetaUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0A58CA] dark:text-[#7DD3FC]"
                                  >
                                    <ExternalLink aria-hidden="true" className="size-3" />
                                    <span>INDAH</span>
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Single Bottom Footer Bar: Range + Per-Page + Pagination */}
      {groupedByOpd.length > 0 && (
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#526075] dark:text-[#8EA3C0] tabular-nums">
            <span>
              OPD{' '}
              <span className="font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                {startOpdIndex}-{endOpdIndex}
              </span>{' '}
              dari {groupedByOpd.length} OPD ({visibleActivityCount} dari {filteredItems.length} kegiatan)
            </span>
            <div className="w-[120px]">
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

          <PaginationBar
            currentPage={safePage}
            lastPage={totalPages}
            total={groupedByOpd.length}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </div>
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
