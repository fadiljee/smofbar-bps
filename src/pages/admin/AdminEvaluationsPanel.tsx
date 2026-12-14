import React, { useState } from 'react';
import {
  ArrowDownTrayIcon as Download,
  PencilSquareIcon as Pencil,
  PlusIcon as Plus,
  TrashIcon as Trash2,
} from '@heroicons/react/24/outline';
import { TableRowsSkeleton } from '../../components/common/PageSkeletons';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Sheet } from '../../components/ui/sheet';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { clearApiQueryCache, useApiQuery } from '../../hooks';
import { API_BASE_URL, api, extractErrorMessage } from '../../lib/api';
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

export function AdminEvaluationsPanel({
  readOnly = false,
  onNotify,
  onError,
  onRequestConfirm,
}: AdminEvaluationsPanelProps) {
  const [subTab, setSubTab] = useState<'periods' | 'responses'>('periods');
  const [filterPeriodId, setFilterPeriodId] = useState('');

  const periodsRes = useApiQuery<{ data: EvaluationPeriodRow[] }>('/api/evaluations/periods');
  const responsesPath =
    subTab === 'responses'
      ? `/api/evaluations/responses${filterPeriodId ? `?evaluation_period_id=${filterPeriodId}` : ''}`
      : null;
  const responsesRes = useApiQuery<PaginatedResponse<EvaluationResponseRow>>(responsesPath);

  const [drawer, setDrawer] = useState<
    { mode: 'create' } | { mode: 'edit'; period: EvaluationPeriodRow } | null
  >(null);
  const [name, setName] = useState('');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [openedAt, setOpenedAt] = useState(() => new Date().toISOString().slice(0, 10));
  const [closedAt, setClosedAt] = useState('');
  const [saving, setSaving] = useState(false);

  const periods = periodsRes.data?.data ?? [];
  const responses = responsesRes.data?.data ?? [];

  const openCreate = () => {
    setName('');
    setYear(String(new Date().getFullYear()));
    setOpenedAt(new Date().toISOString().slice(0, 10));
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
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center rounded-full bg-[#F0F0F0] p-1">
            {(
              [
                { id: 'periods', label: 'Periode Evaluasi' },
                { id: 'responses', label: 'Hasil Responden' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`min-h-9 px-4 rounded-full text-xs font-semibold transition-colors ${
                  subTab === t.id
                    ? 'bg-white text-[#0A6E61] shadow-xs'
                    : 'text-[#3D3D3D] hover:text-[#1C1C1C]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {subTab === 'responses' && (
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Filter periode evaluasi"
                value={filterPeriodId}
                onChange={(e) => setFilterPeriodId(e.target.value)}
                className="h-9 rounded-xl border border-[#E6E6E6] bg-[#F5F5F5] px-3 text-xs font-medium text-[#1C1C1C]"
              >
                <option value="">Semua Periode</option>
                {periods.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.year})
                  </option>
                ))}
              </select>
              <a
                href={`${API_BASE_URL}/api/admin/exports/evaluations${filterPeriodId ? `?evaluation_period_id=${filterPeriodId}` : ''}`}
                className="inline-flex items-center gap-1.5 min-h-9 px-3 rounded-lg border border-[#E6E6E6] bg-white hover:bg-[#DDF1EC] text-xs font-semibold text-[#1C1C1C] hover:text-[#0A6E61] transition-colors"
              >
                <Download className="size-3.5" aria-hidden="true" />
                <span>Ekspor CSV</span>
              </a>
            </div>
          )}
        </div>

        {subTab === 'periods' && (
          <div className="rounded-2xl border border-[#E6E6E6] overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Periode</TableHead>
                  <TableHead>Tahun</TableHead>
                  <TableHead>Dibuka</TableHead>
                  <TableHead>Ditutup</TableHead>
                  <TableHead>Responden</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {periodsRes.loading && !periodsRes.data ? (
                  <TableRowsSkeleton rows={4} cols={5} />
                ) : periods.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-xs text-[#6B6B6B] py-6">
                      Belum ada periode evaluasi.
                    </TableCell>
                  </TableRow>
                ) : (
                  periods.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-semibold text-xs text-[#1C1C1C]">{p.name}</TableCell>
                      <TableCell className="font-mono text-xs">{p.year}</TableCell>
                      <TableCell className="font-mono text-xs">{p.opened_at.slice(0, 10)}</TableCell>
                      <TableCell className="font-mono text-xs">
                        {p.closed_at ? p.closed_at.slice(0, 10) : 'Terbuka'}
                      </TableCell>
                      <TableCell>
                        <Badge variant="default">{p.responses_count ?? 0} jawaban</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {readOnly ? (
                          <span className="text-xs text-[#6B6B6B]">Monitoring</span>
                        ) : (
                        <div className="inline-flex items-center gap-1">
                          <Button size="sm" variant="ghost" onClick={() => openEdit(p)}>
                            <Pencil className="size-3.5" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDelete(p)}
                            className="text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="size-3.5" />
                          </Button>
                        </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        )}

        {subTab === 'responses' && (
          <div className="space-y-4">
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
              const validNums = dims.map((d) => d.val).filter((v): v is number => v !== null && v !== undefined);
              const overall =
                validNums.length > 0
                  ? (validNums.reduce((a, b) => a + b, 0) / validNums.length).toFixed(2)
                  : '-';
              return (
                <div className="rounded-2xl bg-[#F5F5F5] p-4 space-y-3 ring-1 ring-black/5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#1C1C1C]">
                      Ringkasan Skor Rata-rata · {targetPeriod.name} ({targetPeriod.year})
                    </p>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="tabular-nums">
                        {targetPeriod.responses_count ?? 0} responden
                      </Badge>
                      <Badge variant="success" className="tabular-nums">
                        Rata-rata: {overall} / 5
                      </Badge>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {dims.map((d) => (
                      <div key={d.label} className="rounded-xl bg-white px-3 py-2.5 ring-1 ring-black/5">
                        <p className="text-[11px] text-[#6B6B6B]">{d.label}</p>
                        <p className="mt-1 text-lg font-bold text-[#1C1C1C] tabular-nums">
                          {d.val !== null && d.val !== undefined ? d.val.toFixed(2) : '-'}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

          <div className="rounded-2xl border border-[#E6E6E6] overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Responden</TableHead>
                  <TableHead>Periode</TableHead>
                  <TableHead>Skor 5 Dimensi &amp; Saran</TableHead>
                  <TableHead className="text-right">Waktu</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {responsesRes.loading && !responsesRes.data ? (
                  <TableRowsSkeleton rows={5} cols={4} />
                ) : responses.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-xs text-[#6B6B6B] py-6">
                      Belum ada jawaban evaluasi untuk filter ini.
                    </TableCell>
                  </TableRow>
                ) : (
                  responses.map((r) => {
                    const scores = [
                      r.access !== undefined ? `Akses ${r.access}` : null,
                      r.display !== undefined ? `Tampilan ${r.display}` : null,
                      r.ease !== undefined ? `Kemudahan ${r.ease}` : null,
                      r.editing !== undefined ? `Editing ${r.editing}` : null,
                      r.features !== undefined ? `Fitur ${r.features}` : null,
                    ].filter(Boolean);
                    return (
                      <TableRow key={r.id}>
                        <TableCell className="font-medium text-xs">
                          {r.user?.employee?.name || r.user?.email || 'Pegawai'}
                        </TableCell>
                        <TableCell className="text-xs">
                          <Badge variant="secondary">
                            {r.period ? `${r.period.name} (${r.period.year})` : `#${r.evaluation_period_id}`}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs text-[#3D3D3D] max-w-[380px] space-y-1">
                          {scores.length > 0 && (
                            <p className="font-mono text-[11px] text-[#0A6E61] tabular-nums">
                              {scores.join(' · ')}
                            </p>
                          )}
                          {r.comment && (
                            <p className="text-xs text-[#3D3D3D] line-clamp-2">{r.comment}</p>
                          )}
                          {scores.length === 0 && !r.comment && <span>-</span>}
                        </TableCell>
                        <TableCell className="text-right font-mono text-[11px] text-[#6B6B6B] whitespace-nowrap">
                          {new Date(r.created_at).toLocaleString('id-ID', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
          </div>
        )}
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
          <div className="grid grid-cols-2 gap-3">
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
