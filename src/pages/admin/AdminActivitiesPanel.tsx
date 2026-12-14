import React, { useMemo, useState } from 'react';
import {
  CalendarDaysIcon,
  CheckCircleIcon,
  ClockIcon,
  PencilSquareIcon,
  PlusIcon,
  TrashIcon,
  UserGroupIcon,
  UserIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';
import { CardGridSkeleton } from '../../components/common/PageSkeletons';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Dialog } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import {
  ActivityPriority,
  ActivityStatus,
  ActivityTargetType,
  ApiActivity,
} from '../../types';

interface ActivitiesResponse {
  data: ApiActivity[];
  meta: {
    my_active_count: number;
    can_manage: boolean;
  };
}

interface AssigneesResponse {
  teams: { id: number; code: string; name: string }[];
  users: { id: number; name: string; nip: string; position: string }[];
}

interface AdminActivitiesPanelProps {
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
  onRequestConfirm: (opts: {
    title: string;
    description: string;
    confirmLabel?: string;
    onConfirm: () => Promise<void> | void;
  }) => void;
}

const PRIORITY_STYLE: Record<ActivityPriority, { label: string; cls: string }> = {
  normal: { label: 'Normal', cls: 'bg-[#F0F0F0] text-[#3D3D3D]' },
  tinggi: { label: 'Tinggi', cls: 'bg-amber-100 text-amber-900' },
  mendesak: { label: 'Mendesak', cls: 'bg-[#B91C1C] text-white' },
};

const STATUS_STYLE: Record<ActivityStatus, { label: string; cls: string }> = {
  open: { label: 'Baru', cls: 'bg-[#DDF1EC] text-[#0A6E61]' },
  in_progress: { label: 'Dikerjakan', cls: 'bg-sky-100 text-sky-900' },
  done: { label: 'Selesai', cls: 'bg-[#1C1C1C] text-white' },
};

function formatShortDate(iso: string | null): string {
  if (!iso) return 'Tanpa tenggat';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

export function AdminActivitiesPanel({
  onNotify,
  onError,
  onRequestConfirm,
}: AdminActivitiesPanelProps) {
  const activitiesRes = useApiQuery<ActivitiesResponse>('/api/activities');
  const assigneesRes = useApiQuery<AssigneesResponse>('/api/activities/assignees');

  const [statusFilter, setStatusFilter] = useState<'all' | ActivityStatus>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | ActivityPriority>('all');
  const [targetFilter, setTargetFilter] = useState<'any' | ActivityTargetType>('any');
  const [search, setSearch] = useState('');

  const [modal, setModal] = useState<{ mode: 'create' } | { mode: 'edit'; item: ApiActivity } | null>(
    null
  );
  const [statusModal, setStatusModal] = useState<ApiActivity | null>(null);

  // Create / Edit state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [targetType, setTargetType] = useState<ActivityTargetType>('all');
  const [targetTeamId, setTargetTeamId] = useState('');
  const [targetUserId, setTargetUserId] = useState('');
  const [priority, setPriority] = useState<ActivityPriority>('normal');
  const [dueDate, setDueDate] = useState('');
  const [saving, setSaving] = useState(false);

  // Status modal state
  const [nextStatus, setNextStatus] = useState<ActivityStatus>('done');
  const [progressNote, setProgressNote] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const allItems = activitiesRes.data?.data ?? [];

  const counts = useMemo(() => {
    const active = allItems.filter((i) => i.status !== 'done').length;
    const done = allItems.filter((i) => i.status === 'done').length;
    const urgent = allItems.filter((i) => i.status !== 'done' && i.priority === 'mendesak').length;
    return { total: allItems.length, active, done, urgent };
  }, [allItems]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allItems.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (priorityFilter !== 'all' && item.priority !== priorityFilter) return false;
      if (targetFilter !== 'any' && item.target_type !== targetFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.description ?? '').toLowerCase().includes(q) ||
        (item.target_team?.name ?? '').toLowerCase().includes(q) ||
        (item.target_user?.name ?? '').toLowerCase().includes(q) ||
        (item.completed_by_name ?? '').toLowerCase().includes(q)
      );
    });
  }, [allItems, statusFilter, priorityFilter, targetFilter, search]);

  const openCreate = () => {
    setTitle('');
    setDescription('');
    setTargetType('all');
    setTargetTeamId('');
    setTargetUserId('');
    setPriority('normal');
    setDueDate('');
    setModal({ mode: 'create' });
  };

  const openEdit = (item: ApiActivity) => {
    setTitle(item.title);
    setDescription(item.description ?? '');
    setTargetType(item.target_type);
    setTargetTeamId(item.target_team_id ? String(item.target_team_id) : '');
    setTargetUserId(item.target_user_id ? String(item.target_user_id) : '');
    setPriority(item.priority);
    setDueDate(item.due_date ?? '');
    setModal({ mode: 'edit', item });
  };

  const openStatusModal = (item: ApiActivity, preferred?: ActivityStatus) => {
    setStatusModal(item);
    setNextStatus(preferred ?? (item.status === 'open' ? 'in_progress' : 'done'));
    setProgressNote(item.progress_note ?? '');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modal) return;
    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        description: description.trim() || null,
        target_type: targetType,
        target_team_id: targetType === 'team' ? Number(targetTeamId) : null,
        target_user_id: targetType === 'user' ? Number(targetUserId) : null,
        priority,
        due_date: dueDate || null,
      };
      if (modal.mode === 'create') {
        await api('/api/activities', { method: 'POST', body: JSON.stringify(payload) });
        onNotify(`Penugasan "${payload.title}" berhasil dikirim.`);
      } else {
        await api(`/api/activities/${modal.item.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        onNotify(`Penugasan "${payload.title}" berhasil diperbarui.`);
      }
      setModal(null);
      activitiesRes.refetch();
    } catch (err) {
      onError(extractErrorMessage(err, 'Gagal menyimpan penugasan.'));
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!statusModal) return;
    setUpdatingStatus(true);
    try {
      await api(`/api/activities/${statusModal.id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({
          status: nextStatus,
          progress_note: progressNote.trim() || null,
        }),
      });
      onNotify('Status tindak lanjut berhasil diperbarui.');
      setStatusModal(null);
      activitiesRes.refetch();
    } catch (err) {
      onError(extractErrorMessage(err, 'Gagal memperbarui status.'));
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDelete = (item: ApiActivity) => {
    onRequestConfirm({
      title: `Hapus Penugasan "${item.title}"?`,
      description: 'Penugasan ini akan dihapus permanen dari daftar monitoring aktivitas.',
      confirmLabel: 'Ya, Hapus',
      onConfirm: async () => {
        try {
          await api(`/api/activities/${item.id}`, { method: 'DELETE' });
          onNotify(`Penugasan "${item.title}" berhasil dihapus.`);
          activitiesRes.refetch();
        } catch (err) {
          onError(extractErrorMessage(err, 'Gagal menghapus penugasan.'));
        }
      },
    });
  };

  const renderTargetBadge = (item: ApiActivity) => {
    if (item.target_type === 'all') {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F5] px-2.5 py-0.5 text-[11px] font-medium text-[#3D3D3D] ring-1 ring-black/6">
          <UsersIcon aria-hidden="true" className="size-3.5 text-[#0A6E61]" />
          Semua Tim &amp; Pegawai
        </span>
      );
    }
    if (item.target_type === 'team') {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#DDF1EC]/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#0A6E61]">
          <UserGroupIcon aria-hidden="true" className="size-3.5" />
          Tim {item.target_team?.name ?? '-'}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F5] px-2.5 py-0.5 text-[11px] font-medium text-[#1C1C1C] ring-1 ring-black/6">
        <UserIcon aria-hidden="true" className="size-3.5 text-[#0A6E61]" />
        {item.target_user?.name ?? 'Pegawai'}
      </span>
    );
  };

  return (
    <div className="space-y-5">
      {/* KPI Ringkasan */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Penugasan</CardDescription>
            <CardTitle className="text-3xl font-bold tabular-nums">{counts.total}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-[#6B6B6B]">
            Seluruh arahan &amp; penugasan aktif maupun selesai
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Sedang Berjalan</CardDescription>
            <CardTitle className="text-3xl font-bold tabular-nums text-[#0A6E61]">
              {counts.active}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-[#6B6B6B]">
            {counts.urgent > 0
              ? `${counts.urgent} berprioritas mendesak`
              : 'Tidak ada tugas mendesak yang tertunda'}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Selesai Ditindaklanjuti</CardDescription>
            <CardTitle className="text-3xl font-bold tabular-nums">{counts.done}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-[#6B6B6B]">
            Tercatat otomatis pada Log Penyelesaian Tugas
          </CardContent>
        </Card>
      </div>

      {/* Daftar & Kontrol Penugasan */}
      <Card>
        <CardHeader className="gap-4 border-b border-[#E6E6E6]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle>Aktivitas &amp; Penugasan Kepala BPS</CardTitle>
              <CardDescription>
                Buat penugasan ke seluruh tim, satu tim kerja, atau pegawai tertentu, serta pantau progres penyelesaiannya.
              </CardDescription>
            </div>
            <Button onClick={openCreate} className="min-h-10 shrink-0">
              <PlusIcon className="size-4" aria-hidden="true" />
              <span>Buat Penugasan</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
            <div className="md:col-span-5">
              <Input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari judul tugas, tim, atau pegawai..."
                className="h-10"
              />
            </div>
            <div className="md:col-span-2">
              <select
                aria-label="Filter status tugas"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'all' | ActivityStatus)}
                className="w-full h-10 rounded-xl bg-[#F5F5F5] px-3 text-[13px] text-[#1C1C1C] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0A6E61] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="all">Semua Status</option>
                <option value="open">Baru</option>
                <option value="in_progress">Dikerjakan</option>
                <option value="done">Selesai</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <select
                aria-label="Filter prioritas tugas"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value as 'all' | ActivityPriority)}
                className="w-full h-10 rounded-xl bg-[#F5F5F5] px-3 text-[13px] text-[#1C1C1C] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0A6E61] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="all">Semua Prioritas</option>
                <option value="mendesak">Mendesak</option>
                <option value="tinggi">Tinggi</option>
                <option value="normal">Normal</option>
              </select>
            </div>
            <div className="md:col-span-3">
              <select
                aria-label="Filter tujuan penugasan"
                value={targetFilter}
                onChange={(e) => setTargetFilter(e.target.value as 'any' | ActivityTargetType)}
                className="w-full h-10 rounded-xl bg-[#F5F5F5] px-3 text-[13px] text-[#1C1C1C] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0A6E61] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="any">Semua Tujuan</option>
                <option value="all">Seluruh Tim / Pegawai</option>
                <option value="team">Satu Tim Kerja</option>
                <option value="user">Pegawai Tertentu</option>
              </select>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {activitiesRes.loading ? (
            <div className="p-5">
              <CardGridSkeleton count={3} cols={1} pills={3} />
            </div>
          ) : activitiesRes.error ? (
            <p className="p-6 text-center text-sm text-red-700">{activitiesRes.error}</p>
          ) : filteredItems.length === 0 ? (
            <div className="py-12 px-4 text-center space-y-3">
              <p className="text-sm font-medium text-[#1C1C1C]">
                Belum ada penugasan yang cocok dengan filter.
              </p>
              <Button size="sm" variant="outline" onClick={openCreate}>
                <PlusIcon className="size-4" aria-hidden="true" />
                <span>Buat Penugasan Baru</span>
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E6E6E6]">
              {filteredItems.map((item) => {
                const pBadge = PRIORITY_STYLE[item.priority];
                const sBadge = STATUS_STYLE[item.status];
                return (
                  <li
                    key={item.id}
                    className="px-5 py-4 hover:bg-[#F5F9F8] transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${sBadge.cls}`}
                        >
                          {sBadge.label}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${pBadge.cls}`}
                        >
                          {pBadge.label}
                        </span>
                        {renderTargetBadge(item)}
                        <span className="inline-flex items-center gap-1 text-[11.5px] text-[#6B6B6B] tabular-nums">
                          <CalendarDaysIcon aria-hidden="true" className="size-3.5" />
                          {formatShortDate(item.due_date)}
                        </span>
                      </div>

                      <div className="space-y-0.5">
                        <h3
                          className={`text-[15px] font-semibold leading-snug break-words ${
                            item.status === 'done'
                              ? 'text-[#6B6B6B] line-through decoration-[#9B9B9B]'
                              : 'text-[#1C1C1C]'
                          }`}
                        >
                          {item.title}
                        </h3>
                        {item.description && (
                          <p className="text-[12.5px] text-[#3D3D3D] line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#6B6B6B]">
                        <span className="inline-flex items-center gap-1">
                          <ClockIcon aria-hidden="true" className="size-3.5" />
                          Pemberi: <strong className="font-medium text-[#3D3D3D]">{item.creator_name}</strong>
                        </span>
                        {item.status === 'done' && item.completed_by_name && (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0A6E61]">
                            <CheckCircleIcon aria-hidden="true" className="size-3.5" />
                            Diselesaikan oleh {item.completed_by_name}
                            {item.completed_at ? ` (${formatShortDate(item.completed_at)})` : ''}
                          </span>
                        )}
                        {item.progress_note && (
                          <span className="text-[#3D3D3D] truncate max-w-xl" title={item.progress_note}>
                            Catatan: <em>{item.progress_note}</em>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openStatusModal(item)}
                        className="h-9 text-xs"
                      >
                        <CheckCircleIcon className="size-3.5" aria-hidden="true" />
                        <span>Status</span>
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Edit ${item.title}`}
                        onClick={() => openEdit(item)}
                      >
                        <PencilSquareIcon className="size-4 text-[#3D3D3D]" aria-hidden="true" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Hapus ${item.title}`}
                        onClick={() => handleDelete(item)}
                        className="text-red-700 hover:bg-red-50"
                      >
                        <TrashIcon className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>

      {/* Dialog Buat / Edit Penugasan */}
      <Dialog
        open={modal !== null}
        onClose={() => setModal(null)}
        title={modal?.mode === 'edit' ? 'Edit Penugasan' : 'Buat Penugasan Baru'}
        description="Kirim arahan atau penugasan ke seluruh tim, satu tim kerja, atau pegawai tertentu."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="adm-act-title">Judul Penugasan</Label>
            <Input
              id="adm-act-title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Finalisasi Dokumen LKE ZI Triwulan IV"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="adm-act-desc">Instruksi / Keterangan (Opsional)</Label>
            <textarea
              id="adm-act-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tuliskan detail target, dokumen, atau arahan pelaksanaan..."
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="adm-act-target">Tujuan Penugasan</Label>
              <select
                id="adm-act-target"
                value={targetType}
                onChange={(e) => setTargetType(e.target.value as ActivityTargetType)}
                className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm cursor-pointer"
              >
                <option value="all">Semua Tim &amp; Pegawai</option>
                <option value="team">Satu Tim Kerja</option>
                <option value="user">Pegawai Tertentu</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="adm-act-priority">Prioritas</Label>
              <select
                id="adm-act-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as ActivityPriority)}
                className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm cursor-pointer"
              >
                <option value="normal">Normal</option>
                <option value="tinggi">Tinggi</option>
                <option value="mendesak">Mendesak</option>
              </select>
            </div>
          </div>

          {targetType === 'team' && (
            <div className="space-y-1.5">
              <Label htmlFor="adm-act-team">Pilih Tim Kerja</Label>
              <select
                id="adm-act-team"
                required
                value={targetTeamId}
                onChange={(e) => setTargetTeamId(e.target.value)}
                className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm cursor-pointer"
              >
                <option value="">-- Pilih Tim Kerja --</option>
                {(assigneesRes.data?.teams ?? []).map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {targetType === 'user' && (
            <div className="space-y-1.5">
              <Label htmlFor="adm-act-user">Pilih Pegawai</Label>
              <select
                id="adm-act-user"
                required
                value={targetUserId}
                onChange={(e) => setTargetUserId(e.target.value)}
                className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm cursor-pointer"
              >
                <option value="">-- Pilih Pegawai --</option>
                {(assigneesRes.data?.users ?? []).map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} {u.position ? `(${u.position})` : ''}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="adm-act-due">Tenggat Waktu (Opsional)</Label>
            <Input
              id="adm-act-due"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="h-11"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#E6E6E6]">
            <Button type="button" variant="outline" onClick={() => setModal(null)}>
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Penugasan'}
            </Button>
          </div>
        </form>
      </Dialog>

      {/* Dialog Update Status */}
      <Dialog
        open={statusModal !== null}
        onClose={() => setStatusModal(null)}
        title="Perbarui Status Penugasan"
        description={statusModal?.title || ''}
      >
        <form onSubmit={handleUpdateStatus} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="adm-act-status">Status Pengerjaan</Label>
            <select
              id="adm-act-status"
              value={nextStatus}
              onChange={(e) => setNextStatus(e.target.value as ActivityStatus)}
              className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm cursor-pointer"
            >
              <option value="open">Baru (Belum Dikerjakan)</option>
              <option value="in_progress">Sedang Dikerjakan</option>
              <option value="done">Selesai</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="adm-act-note">Catatan Tindak Lanjut (Opsional)</Label>
            <textarea
              id="adm-act-note"
              rows={3}
              value={progressNote}
              onChange={(e) => setProgressNote(e.target.value)}
              placeholder="Tuliskan catatan penyelesaian atau arahan lanjutan..."
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#E6E6E6]">
            <Button type="button" variant="outline" onClick={() => setStatusModal(null)}>
              Batal
            </Button>
            <Button type="submit" disabled={updatingStatus}>
              {updatingStatus ? 'Menyimpan...' : 'Simpan Status'}
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
