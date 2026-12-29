import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CalendarDays,
  Download,
  MessageSquare,
  SquarePen as Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  Users,
} from 'lucide-react';
import { ApiErrorCard } from '../../components/common/ApiStateFeedback';
import { TableRowsSkeleton } from '../../components/common/PageSkeletons';
import { Badge, StatusBadge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { PaginationBar } from '../../components/ui/pagination';
import { SelectField } from '../../components/ui/select';
import { Sheet } from '../../components/ui/sheet';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { clearApiQueryCache, useApiQuery } from '../../hooks';
import { API_BASE_URL, api, extractErrorMessage } from '../../lib/api';
import { formatShortDateId, getInitials, getLocalIsoDate } from '../../lib/format';
import { PaginatedResponse } from '../../types';

interface EvaluationPeriodRow {
  id: number;
  name: string;
  year: number;
  opened_at: string;
  closed_at: string | null;
  is_open?: boolean;
  responses_count?: number;
  avg_access?: number | null;
  avg_display?: number | null;
  avg_ease?: number | null;
  avg_editing?: number | null;
  avg_features?: number | null;
}

interface EvaluationResponseRow {
  id: number;
  evaluation_period_id: number;
  period?: { id: number; name: string; year: number };
  user?: { id: number; email: string; employee?: { id: number; name: string } | null };
  access?: number;
  display?: number;
  ease?: number;
  editing?: number;
  features?: number;
  comment?: string | null;
  created_at: string;
}

interface AdminEvaluationsPanelProps {
  readOnly?: boolean;
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
  onRequestConfirm: (opts: {
    title: string;
    description: string;
    confirmLabel?: string;
    onConfirm: () => Promise<void> | void;
  }) => void;
}

function getPeriodOverall(p: EvaluationPeriodRow): number | null {
  const vals = [p.avg_access, p.avg_display, p.avg_ease, p.avg_editing, p.avg_features].filter(
    (v): v is number => v !== null && v !== undefined
  );
  if (vals.length === 0) return null;
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}

function isPeriodOpen(p: EvaluationPeriodRow): boolean {
  if (typeof p.is_open === 'boolean') return p.is_open;
  if (!p.closed_at) return true;
  return new Date(p.closed_at) >= new Date();
}

export function AdminEvaluationsPanel({
  readOnly = false,
  onNotify,
  onError,
  onRequestConfirm,
}: AdminEvaluationsPanelProps) {
  const [subTab, setSubTab] = useState<'periods' | 'responses'>('periods');
  const [filterPeriodId, setFilterPeriodId] = useState('');
  const [responseSearch, setResponseSearch] = useState('');
  const [responsesPage, setResponsesPage] = useState(1);

  const periodsRes = useApiQuery<{ data: EvaluationPeriodRow[] }>('/api/evaluations/periods');
  const trimmedResponseSearch = responseSearch.trim();
  const responsesPath =
    subTab === 'responses'
      ? `/api/evaluations/responses?page=${responsesPage}${filterPeriodId ? `&evaluation_period_id=${filterPeriodId}` : ''}${trimmedResponseSearch ? `&q=${encodeURIComponent(trimmedResponseSearch)}` : ''}`
      : null;
  const responsesRes = useApiQuery<PaginatedResponse<EvaluationResponseRow>>(responsesPath);

  const [drawer, setDrawer] = useState<
    { mode: 'create' } | { mode: 'edit'; period: EvaluationPeriodRow } | null
  >(null);
  const [name, setName] = useState('');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [openedAt, setOpenedAt] = useState(() => getLocalIsoDate());
  const [closedAt, setClosedAt] = useState('');
  const [saving, setSaving] = useState(false);

  const periods = periodsRes.data?.data ?? [];
  const responses = responsesRes.data?.data ?? [];

  const openCreate = () => {
    setName('');
    setYear(String(new Date().getFullYear()));
    setOpenedAt(getLocalIsoDate());
    setClosedAt('');
    setDrawer({ mode: 'create' });
  };

  const openEdit = (p: EvaluationPeriodRow) => {
    setName(p.name);
    setYear(String(p.year));
    setOpenedAt(p.opened_at.slice(0, 10));
    setClosedAt(p.closed_at ? p.closed_at.slice(0, 10) : '');
    setDrawer({ mode: 'edit', period: p });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!drawer) return;
    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        year: Number(year),
        opened_at: openedAt,
        closed_at: closedAt || null,
      };
      if (drawer.mode === 'create') {
        await api('/api/evaluations/periods', { method: 'POST', body: JSON.stringify(payload) });
        onNotify(`Periode evaluasi "${payload.name}" berhasil ditambahkan.`);
      } else {
        await api(`/api/evaluations/periods/${drawer.period.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        onNotify(`Periode evaluasi "${payload.name}" berhasil diperbarui.`);
      }
      clearApiQueryCache();
      setDrawer(null);
      periodsRes.refetch();
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (p: EvaluationPeriodRow) => {
    onRequestConfirm({
      title: `Hapus Periode "${p.name}"?`,
      description: 'Periode evaluasi beserta relasinya akan dihapus.',
      confirmLabel: 'Ya, Hapus',
      onConfirm: async () => {
        try {
          await api(`/api/evaluations/periods/${p.id}`, { method: 'DELETE' });
          clearApiQueryCache();
          onNotify(`Periode "${p.name}" berhasil dihapus.`);
          periodsRes.refetch();
        } catch (err) {
          onError(extractErrorMessage(err));
        }
      },
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <CardTitle>Evaluasi SMOFBAR: Periode &amp; Hasil Responden</CardTitle>
          <CardDescription>
            Atur jadwal buka/tutup periode angket evaluasi portal dan pantau jawaban responden.
          </CardDescription>
        </div>
        {subTab === 'periods' && !readOnly && (
          <Button onClick={openCreate}>
            <Plus className="size-4" />
            <span>Tambah Periode</span>
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Tabs
            value={subTab}
            onValueChange={(v) => setSubTab(v as 'periods' | 'responses')}
          >
            <TabsList>
              <TabsTrigger
                value="periods"
                className="relative overflow-hidden data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:ring-0"
              >
                {subTab === 'periods' && (
                  <motion.span
                    layoutId="admin-eval-subtab-pill"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-xs ring-1 ring-[#0B63CE]/15"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <CalendarDays className="size-3.5" aria-hidden="true" />
                  <span>Periode Evaluasi</span>
                  <span className="ml-0.5 rounded-full bg-black/6 px-1.5 py-0.5 text-[10.5px] font-semibold tabular-nums">
                    {periods.length}
                  </span>
                </span>
              </TabsTrigger>
              <TabsTrigger
                value="responses"
                className="relative overflow-hidden data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:ring-0"
              >
                {subTab === 'responses' && (
                  <motion.span
                    layoutId="admin-eval-subtab-pill"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-xs ring-1 ring-[#0B63CE]/15"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <Users className="size-3.5" aria-hidden="true" />
                  <span>Hasil Responden</span>
                </span>
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {subTab === 'responses' && (
            <div className="flex flex-wrap items-center gap-2">
              <SelectField
                aria-label="Filter periode evaluasi"
                value={filterPeriodId}
                onValueChange={(v) => {
                  setFilterPeriodId(v);
                  setResponsesPage(1);
                }}
                className="h-10 sm:h-9 w-full sm:w-52 text-xs font-medium"
                options={[
                  { value: '', label: 'Semua Periode' },
                  ...periods.map((p) => ({
                    value: String(p.id),
                    label: `${p.name} (${p.year})`,
                  })),
                ]}
              />
              <Button variant="outline" size="sm" asChild>
                <a
                  href={`${API_BASE_URL}/api/admin/exports/evaluations${filterPeriodId ? `?evaluation_period_id=${filterPeriodId}` : ''}`}
                >
                  <Download className="size-3.5" aria-hidden="true" />
                  <span>Ekspor CSV</span>
                </a>
              </Button>
            </div>
          )}
        </div>

        <div className="min-h-[420px] overflow-x-hidden">
        <AnimatePresence mode="wait" initial={false} custom={subTab === 'responses' ? 1 : -1}>
          {subTab === 'periods' ? (
            <motion.div
              key="ev-periods"
              custom={-1}
              variants={{
                enter: (dir: number) => ({ opacity: 0, x: dir * 12 }),
                center: { opacity: 1, x: 0 },
                exit: (dir: number) => ({ opacity: 0, x: dir * -12 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-[#E6E6E6] overflow-hidden"
            >
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama Periode</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Rentang Waktu</TableHead>
                    <TableHead>Skor Rata-rata</TableHead>
                    <TableHead>Responden</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {periodsRes.loading && !periodsRes.data ? (
                    <TableRowsSkeleton rows={4} cols={6} />
                  ) : periodsRes.error ? (
                    <TableRow>
                      <TableCell colSpan={6} className="p-4">
                        <ApiErrorCard message={periodsRes.error} onRetry={periodsRes.refetch} />
                      </TableCell>
                    </TableRow>
                  ) : periods.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-xs text-[#6B6B6B] py-8">
                        Belum ada periode evaluasi.
                      </TableCell>
                    </TableRow>
                  ) : (
                    periods.map((p) => {
                      const open = isPeriodOpen(p);
                      const overall = getPeriodOverall(p);
                      return (
                        <TableRow key={p.id}>
                          <TableCell>
                            <p className="font-semibold text-xs text-[#1C1C1C]">{p.name}</p>
                            <p className="font-mono text-[11px] text-[#6B6B6B] tabular-nums">
                              TA {p.year}
                            </p>
                          </TableCell>
                          <TableCell>
                            <StatusBadge status={open ? 'completed' : 'draft'}>
                              {open ? 'Terbuka' : 'Ditutup'}
                            </StatusBadge>
                          </TableCell>
                          <TableCell className="font-mono text-xs text-[#525252] tabular-nums whitespace-nowrap">
                            {p.opened_at.slice(0, 10)} → {p.closed_at ? p.closed_at.slice(0, 10) : 'Sekarang'}
                          </TableCell>
                          <TableCell>
                            {overall !== null ? (
                              <Badge
                                variant={overall >= 4 ? 'success' : overall >= 3 ? 'warning' : 'destructive'}
                                className="tabular-nums"
                              >
                                <Star className="size-3 fill-current" aria-hidden="true" />
                                {overall.toFixed(2)} / 5
                              </Badge>
                            ) : (
                              <span className="text-xs text-[#8C8C8C]">Belum ada skor</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <button
                              type="button"
                              onClick={() => {
                                setFilterPeriodId(String(p.id));
                                setResponsesPage(1);
                                setSubTab('responses');
                              }}
                              title="Lihat hasil responden periode ini"
                              className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 hover:bg-[#E8F3FF] text-slate-700 hover:text-[#0A58CA] px-2.5 py-1 text-[11.5px] font-semibold tabular-nums transition-colors cursor-pointer"
                            >
                              <Users className="size-3" aria-hidden="true" />
                              <span>{p.responses_count ?? 0} jawaban</span>
                            </button>
                          </TableCell>
                          <TableCell className="text-right">
                            {readOnly ? (
                              <span className="text-xs text-[#6B6B6B]">Monitoring</span>
                            ) : (
                              <div className="inline-flex items-center gap-1">
                                <Button size="sm" variant="ghost" onClick={() => openEdit(p)} aria-label={`Edit ${p.name}`}>
                                  <Pencil className="size-3.5" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleDelete(p)}
                                  aria-label={`Hapus ${p.name}`}
                                  className="text-red-600 hover:bg-red-50"
                                >
                                  <Trash2 className="size-3.5" />
                                </Button>
                              </div>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </motion.div>
          ) : (
            <motion.div
              key={`ev-responses-${filterPeriodId || 'all'}`}
              custom={1}
              variants={{
                enter: (dir: number) => ({ opacity: 0, x: dir * 12 }),
                center: { opacity: 1, x: 0 },
                exit: (dir: number) => ({ opacity: 0, x: dir * -12 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              {(() => {
                const targetPeriod = filterPeriodId
                  ? periods.find((p) => String(p.id) === filterPeriodId)
                  : periods.find((p) => (p.responses_count ?? 0) > 0) ?? periods[0];
                if (!targetPeriod) return null;
                const dims = [
                  { label: 'Akses', val: targetPeriod.avg_access },
                  { label: 'Tampilan', val: targetPeriod.avg_display },
                  { label: 'Kemudahan', val: targetPeriod.avg_ease },
                  { label: 'Pemutakhiran', val: targetPeriod.avg_editing },
                  { label: 'Fitur', val: targetPeriod.avg_features },
                ];
                const overallNum = getPeriodOverall(targetPeriod);
                const overall = overallNum !== null ? overallNum.toFixed(2) : '-';
                return (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 rounded-2xl bg-[#FAFAFA] p-4 sm:p-5 ring-1 ring-[#E6E6E6]">
                    <div className="lg:col-span-4 rounded-xl bg-white p-4 ring-1 ring-black/5 flex flex-col justify-between gap-3">
                      <div>
                        <p className="text-[11.5px] font-medium text-[#595959]">
                          Indeks Kepuasan · {targetPeriod.name} ({targetPeriod.year})
                        </p>
                        <div className="mt-2 flex items-baseline gap-1.5">
                          <span className="font-display text-3xl font-semibold text-[#1C1C1C] tabular-nums leading-none">
                            {overall}
                          </span>
                          <span className="text-sm font-medium text-[#6B6B6B]">/ 5.00</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#F0F0F0]">
                        <Badge variant="secondary" className="tabular-nums">
                          <Users className="size-3" aria-hidden="true" />
                          {targetPeriod.responses_count ?? 0} responden
                        </Badge>
                        <StatusBadge status={isPeriodOpen(targetPeriod) ? 'completed' : 'draft'}>
                          {isPeriodOpen(targetPeriod) ? 'Terbuka' : 'Ditutup'}
                        </StatusBadge>
                      </div>
                    </div>

                    <div className="lg:col-span-8 rounded-xl bg-white p-4 ring-1 ring-black/5 space-y-2.5">
                      <p className="text-[12px] font-semibold text-[#1C1C1C]">
                        Skor per Dimensi Evaluasi
                      </p>
                      <div className="space-y-2.5">
                        {dims.map((d) => {
                          const hasVal = d.val !== null && d.val !== undefined;
                          const pct = hasVal ? Math.max(0, Math.min(100, (d.val! / 5) * 100)) : 0;
                          return (
                            <div key={d.label} className="grid grid-cols-[110px_1fr_44px] items-center gap-3">
                              <span className="text-xs font-medium text-[#3D3D3D] truncate">
                                {d.label}
                              </span>
                              <div className="h-2 rounded-full bg-[#EDF2F0] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-[#0B63CE] transition-[width] duration-300"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <span className="text-right font-mono text-xs font-semibold text-[#1C1C1C] tabular-nums">
                                {hasVal ? d.val!.toFixed(2) : '-'}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })()}

              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[#525252]">
                  Daftar Responden
                </p>
                <div className="relative w-full sm:w-[260px]">
                  <Search
                    aria-hidden="true"
                    className="size-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                  <Input
                    type="search"
                    value={responseSearch}
                    onChange={(e) => {
                      setResponseSearch(e.target.value);
                      setResponsesPage(1);
                    }}
                    placeholder="Cari nama responden atau saran..."
                    aria-label="Cari hasil responden evaluasi"
                    className="h-9 pl-9 text-xs"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[#E6E6E6] overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Responden</TableHead>
                      <TableHead>Rata-rata</TableHead>
                      <TableHead>Rincian 5 Dimensi &amp; Saran</TableHead>
                      <TableHead className="text-right">Waktu</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {responsesRes.loading && !responsesRes.data ? (
                      <TableRowsSkeleton rows={5} cols={4} />
                    ) : responsesRes.error ? (
                      <TableRow>
                        <TableCell colSpan={4} className="p-4">
                          <ApiErrorCard message={responsesRes.error} onRetry={responsesRes.refetch} />
                        </TableCell>
                      </TableRow>
                    ) : (() => {
                      const q = responseSearch.trim().toLowerCase();
                      const filteredResponses = q
                        ? responses.filter((r) => {
                            const name = (r.user?.employee?.name || r.user?.email || '').toLowerCase();
                            const comment = (r.comment || '').toLowerCase();
                            const periodName = (r.period?.name || '').toLowerCase();
                            return name.includes(q) || comment.includes(q) || periodName.includes(q);
                          })
                        : responses;
                      if (filteredResponses.length === 0) {
                        return (
                          <TableRow>
                            <TableCell colSpan={4} className="text-center text-xs text-[#6B6B6B] py-8">
                              {q ? 'Tidak ada responden yang cocok dengan pencarian.' : 'Belum ada jawaban evaluasi untuk filter ini.'}
                            </TableCell>
                          </TableRow>
                        );
                      }
                      return filteredResponses.map((r) => {
                        const respondentName =
                          r.user?.employee?.name || r.user?.email || 'Pegawai';
                        const dimItems = [
                          { label: 'Akses', val: r.access },
                          { label: 'Tampilan', val: r.display },
                          { label: 'Kemudahan', val: r.ease },
                          { label: 'Editing', val: r.editing },
                          { label: 'Fitur', val: r.features },
                        ].filter((x): x is { label: string; val: number } => typeof x.val === 'number');
                        const rowAvg =
                          dimItems.length > 0
                            ? dimItems.reduce((acc, cur) => acc + cur.val, 0) / dimItems.length
                            : null;
                        return (
                          <TableRow key={r.id}>
                            <TableCell>
                              <div className="flex items-center gap-2.5 min-w-[170px]">
                                <span className="size-8 rounded-full bg-[#E8F3FF] text-[#0A58CA] font-semibold text-[11px] flex items-center justify-center shrink-0">
                                  {getInitials(respondentName)}
                                </span>
                                <div className="min-w-0">
                                  <p className="font-semibold text-xs text-[#1C1C1C] truncate">
                                    {respondentName}
                                  </p>
                                  <p className="text-[11px] text-[#6B6B6B] truncate">
                                    {r.period
                                      ? `${r.period.name} (${r.period.year})`
                                      : `Periode #${r.evaluation_period_id}`}
                                  </p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="whitespace-nowrap">
                              {rowAvg !== null ? (
                                <Badge
                                  variant={rowAvg >= 4 ? 'success' : rowAvg >= 3 ? 'warning' : 'destructive'}
                                  className="tabular-nums"
                                >
                                  <Star className="size-3 fill-current" aria-hidden="true" />
                                  {rowAvg.toFixed(1)}
                                </Badge>
                              ) : (
                                <span className="text-xs text-[#8C8C8C]">-</span>
                              )}
                            </TableCell>
                            <TableCell className="max-w-[420px] space-y-2">
                              {dimItems.length > 0 && (
                                <div className="flex flex-wrap gap-1.5">
                                  {dimItems.map((d) => (
                                    <span
                                      key={d.label}
                                      className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-700 tabular-nums"
                                    >
                                      <span>{d.label}</span>
                                      <strong className="font-semibold text-slate-900">{d.val}</strong>
                                    </span>
                                  ))}
                                </div>
                              )}
                              {r.comment && (
                                <div className="flex items-start gap-1.5 rounded-lg bg-[#FAFAFA] px-2.5 py-1.5 ring-1 ring-[#EAEAEA] text-xs text-[#3D3D3D]">
                                  <MessageSquare
                                    className="size-3.5 text-[#6B6B6B] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <p className="line-clamp-2 leading-relaxed">{r.comment}</p>
                                </div>
                              )}
                              {dimItems.length === 0 && !r.comment && (
                                <span className="text-xs text-[#8C8C8C]">-</span>
                              )}
                            </TableCell>
                            <TableCell className="text-right font-mono text-[12px] text-[#526075] whitespace-nowrap tabular-nums">
                              {formatShortDateId(r.created_at)}
                            </TableCell>
                          </TableRow>
                        );
                      });
                    })()}
                  </TableBody>
                </Table>
              </div>
              <PaginationBar
                currentPage={responsesRes.data?.meta?.current_page ?? responsesRes.data?.current_page ?? responsesPage}
                lastPage={responsesRes.data?.meta?.last_page ?? responsesRes.data?.last_page ?? 1}
                total={responsesRes.data?.meta?.total ?? responsesRes.data?.total}
                onPageChange={setResponsesPage}
              />
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </CardContent>

      <Sheet
        open={Boolean(drawer)}
        onClose={() => setDrawer(null)}
        title={drawer?.mode === 'edit' ? 'Edit Periode Evaluasi' : 'Tambah Periode Evaluasi'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="ev-name" className="text-xs font-semibold text-[#1C1C1C]">
              Nama Periode
            </label>
            <Input
              id="ev-name"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="mis. Evaluasi Semester I 2026"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="ev-yr" className="text-xs font-semibold text-[#1C1C1C]">
              Tahun
            </label>
            <Input
              id="ev-yr"
              type="number"
              required
              value={year}
              onChange={(e) => setYear(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="ev-open" className="text-xs font-semibold text-[#1C1C1C]">
                Tanggal Buka
              </label>
              <Input
                id="ev-open"
                type="date"
                required
                value={openedAt}
                onChange={(e) => setOpenedAt(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="ev-close" className="text-xs font-semibold text-[#1C1C1C]">
                Tanggal Tutup (opsional)
              </label>
              <Input
                id="ev-close"
                type="date"
                value={closedAt}
                onChange={(e) => setClosedAt(e.target.value)}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-[#E6E6E6]">
            <Button type="button" variant="outline" onClick={() => setDrawer(null)}>
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Periode'}
            </Button>
          </div>
        </form>
      </Sheet>
    </Card>
  );
}
