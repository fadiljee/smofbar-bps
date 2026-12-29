import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { safeHref } from '../../lib/utils';
import {
  RefreshCw as ArrowPathIcon,
  ExternalLink as ArrowTopRightOnSquareIcon,
  CalendarDays as CalendarDaysIcon,
  CheckCircle2 as CheckCircleIcon,
  ClipboardList as ClipboardDocumentListIcon,
  Clock as ClockIcon,
  Lock as LockClosedIcon,
  LockOpen as LockOpenIcon,
  SquarePen as PencilSquareIcon,
  Image as PhotoIcon,
  Plus as PlusIcon,
  Search as MagnifyingGlassIcon,
  Trash2 as TrashIcon,
  Users as UserGroupIcon,
  User as UserIcon,
  Users as UsersIcon,
} from 'lucide-react';
import { ApiErrorCard } from '../../components/common/ApiStateFeedback';
import { api, extractErrorMessage } from '../../lib/api';
import { formatDateTimeId, formatDuration, formatShortDateId } from '../../lib/format';
import { useApiQuery } from '../../hooks/useApiQuery';
import type {
  ActivityPriority,
  ActivityStatus,
  ActivityTargetType,
  ApiActivity,
  ApiActivityRecipient,
} from '../../types/api';
import { Badge, PriorityBadge, StatusBadge, type StatusBadgeKind } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Checkbox } from '../../components/ui/checkbox';
import { Dialog } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { SelectField } from '../../components/ui/select';
import { Skeleton } from '../../components/ui/skeleton';
import { Textarea } from '../../components/ui/textarea';

interface ActivitiesResponse {
  data: ApiActivity[];
  meta?: { my_active_count: number; can_manage: boolean };
}

interface AssigneesResponse {
  teams: { id: number; code: string; name: string }[];
  users: { id: number; name: string; nip: string; position: string }[];
}

interface RecipientsResponse {
  data: ApiActivityRecipient[];
  meta: { total: number; done: number; in_progress: number; open: number };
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

const STATUS_META: Record<ActivityStatus, { label: string; kind: StatusBadgeKind }> = {
  open: { label: 'Baru', kind: 'draft' },
  in_progress: { label: 'Dikerjakan', kind: 'in_progress' },
  done: { label: 'Selesai', kind: 'completed' },
};

export const AdminActivitiesPanel: React.FC<AdminActivitiesPanelProps> = ({
  onNotify,
  onError,
  onRequestConfirm,
}) => {
  const activitiesRes = useApiQuery<ActivitiesResponse>('/api/activities');
  const assigneesRes = useApiQuery<AssigneesResponse>('/api/activities/assignees');

  const [statusFilter, setStatusFilter] = useState<'all' | ActivityStatus>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | ActivityPriority>('all');
  const [targetFilter, setTargetFilter] = useState<'any' | ActivityTargetType>('any');
  const [search, setSearch] = useState('');

  // Create / Edit modal state
  const [modal, setModal] = useState<{ mode: 'create' } | { mode: 'edit'; item: ApiActivity } | null>(
    null
  );
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [targetMode, setTargetMode] = useState<'all' | 'teams' | 'user'>('all');
  const [allTeamsSelected, setAllTeamsSelected] = useState(true);
  const [selectedTeamIds, setSelectedTeamIds] = useState<number[]>([]);
  const [selectedUserIds, setSelectedUserIds] = useState<number[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [priority, setPriority] = useState<ActivityPriority>('normal');
  const [dueDate, setDueDate] = useState('');
  const [saving, setSaving] = useState(false);

  // Recipient Progress Modal state
  const [progressActivity, setProgressActivity] = useState<ApiActivity | null>(null);
  const [recipients, setRecipients] = useState<ApiActivityRecipient[]>([]);
  const [recipientsMeta, setRecipientsMeta] = useState({ total: 0, done: 0, in_progress: 0, open: 0 });
  const [loadingRecipients, setLoadingRecipients] = useState(false);
  const [recipientTab, setRecipientTab] = useState<'all' | ActivityStatus>('all');
  const [recipientSearch, setRecipientSearch] = useState('');
  const [revisingRecipientId, setRevisingRecipientId] = useState<number | null>(null);
  const [revisionNote, setRevisionNote] = useState('');
  const [submittingRevision, setSubmittingRevision] = useState(false);
  const [togglingCloseId, setTogglingCloseId] = useState<number | null>(null);

  const allItems = activitiesRes.data?.data ?? [];
  const teams = assigneesRes.data?.teams ?? [];
  const users = assigneesRes.data?.users ?? [];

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

  const filteredModalUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.nip.toLowerCase().includes(q) ||
        u.position.toLowerCase().includes(q)
    );
  }, [users, userSearch]);

  const filteredRecipients = useMemo(() => {
    const q = recipientSearch.trim().toLowerCase();
    return recipients.filter((r) => {
      if (recipientTab !== 'all' && r.status !== recipientTab) return false;
      if (!q) return true;
      return (
        r.label.toLowerCase().includes(q) ||
        (r.nip ?? '').toLowerCase().includes(q) ||
        (r.position ?? '').toLowerCase().includes(q) ||
        (r.team_name ?? '').toLowerCase().includes(q) ||
        (r.progress_note ?? '').toLowerCase().includes(q)
      );
    });
  }, [recipients, recipientTab, recipientSearch]);

  const recipientsReqIdRef = useRef(0);

  const fetchRecipients = async (activityId: number) => {
    const reqId = ++recipientsReqIdRef.current;
    setLoadingRecipients(true);
    try {
      const res = await api<RecipientsResponse>(`/api/activities/${activityId}/recipients`);
      if (reqId !== recipientsReqIdRef.current) return;
      setRecipients(res.data ?? []);
      setRecipientsMeta(res.meta ?? { total: 0, done: 0, in_progress: 0, open: 0 });
    } catch (err) {
      if (reqId !== recipientsReqIdRef.current) return;
      onError(extractErrorMessage(err, 'Gagal memuat progres penerima.'));
    } finally {
      if (reqId === recipientsReqIdRef.current) {
        setLoadingRecipients(false);
      }
    }
  };

  useEffect(() => {
    if (progressActivity) {
      setRecipientTab('all');
      setRecipientSearch('');
      setRevisingRecipientId(null);
      setRevisionNote('');
      fetchRecipients(progressActivity.id);
    } else {
      recipientsReqIdRef.current += 1;
      setLoadingRecipients(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progressActivity?.id]);

  const openCreate = () => {
    setTitle('');
    setDescription('');
    setTargetMode('all');
    setAllTeamsSelected(true);
    setSelectedTeamIds([]);
    setSelectedUserIds([]);
    setUserSearch('');
    setPriority('normal');
    setDueDate('');
    setModal({ mode: 'create' });
  };

  const openEdit = (item: ApiActivity) => {
    setTitle(item.title);
    setDescription(item.description ?? '');
    if (item.target_type === 'all') {
      setTargetMode('all');
      setAllTeamsSelected(true);
      setSelectedTeamIds([]);
      setSelectedUserIds([]);
    } else if (item.target_type === 'all_teams') {
      setTargetMode('teams');
      setAllTeamsSelected(true);
      setSelectedTeamIds([]);
      setSelectedUserIds([]);
    } else if (item.target_type === 'team') {
      setTargetMode('teams');
      setAllTeamsSelected(false);
      setSelectedTeamIds(
        item.target_team_ids && item.target_team_ids.length > 0
          ? item.target_team_ids
          : item.target_team_id
            ? [item.target_team_id]
            : []
      );
      setSelectedUserIds([]);
    } else {
      setTargetMode('user');
      setAllTeamsSelected(false);
      setSelectedTeamIds([]);
      setSelectedUserIds(
        item.target_user_ids && item.target_user_ids.length > 0
          ? item.target_user_ids
          : item.target_user_id
            ? [item.target_user_id]
            : []
      );
    }
    setUserSearch('');
    setPriority(item.priority);
    setDueDate(item.due_date ?? '');
    setModal({ mode: 'edit', item });
  };

  const toggleTeamSelection = (id: number) => {
    setSelectedTeamIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleUserSelection = (id: number) => {
    setSelectedUserIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const editHasProgress =
    modal?.mode === 'edit' &&
    ((modal.item.recipients_done ?? 0) > 0 || (modal.item.recipients_in_progress ?? 0) > 0);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modal) return;

    const resolvedTargetType: ActivityTargetType =
      targetMode === 'all'
        ? 'all'
        : targetMode === 'teams'
          ? allTeamsSelected
            ? 'all_teams'
            : 'team'
          : 'user';

    if (!editHasProgress) {
      if (resolvedTargetType === 'team' && selectedTeamIds.length === 0) {
        onError('Pilih minimal satu tim kerja tujuan penugasan.');
        return;
      }
      if (resolvedTargetType === 'user' && selectedUserIds.length === 0) {
        onError('Pilih minimal satu pegawai tujuan penugasan.');
        return;
      }
    }

    setSaving(true);
    try {
      const payload: Record<string, unknown> = {
        title: title.trim(),
        description: description.trim() || null,
        priority,
        due_date: dueDate || null,
      };

      if (!editHasProgress) {
        payload.target_type = resolvedTargetType;
        payload.target_team_ids = resolvedTargetType === 'team' ? selectedTeamIds : [];
        payload.target_user_ids = resolvedTargetType === 'user' ? selectedUserIds : [];
      }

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

  const handleRequestRevision = async (recipientId: number) => {
    if (!progressActivity) return;
    if (!revisionNote.trim()) {
      onError('Tuliskan catatan revisi terlebih dahulu.');
      return;
    }
    setSubmittingRevision(true);
    try {
      await api(`/api/activities/${progressActivity.id}/recipients/${recipientId}/revise`, {
        method: 'POST',
        body: JSON.stringify({ revision_note: revisionNote.trim() }),
      });
      onNotify('Permintaan revisi berhasil dikirim ke penerima tugas.');
      setRevisingRecipientId(null);
      setRevisionNote('');
      await fetchRecipients(progressActivity.id);
      activitiesRes.refetch();
    } catch (err) {
      onError(extractErrorMessage(err, 'Gagal mengirim permintaan revisi.'));
    } finally {
      setSubmittingRevision(false);
    }
  };

  const handleToggleClose = async (item: ApiActivity, closed: boolean) => {
    setTogglingCloseId(item.id);
    try {
      await api(`/api/activities/${item.id}/close`, {
        method: 'POST',
        body: JSON.stringify({ closed }),
      });
      onNotify(
        closed
          ? `Penugasan "${item.title}" ditutup secara manual.`
          : `Penugasan "${item.title}" dibuka kembali.`
      );
      activitiesRes.refetch();
      if (progressActivity && progressActivity.id === item.id) {
        setProgressActivity({ ...item, closed_manually: closed, status: closed ? 'done' : item.status });
      }
    } catch (err) {
      onError(extractErrorMessage(err, 'Gagal mengubah status penutupan penugasan.'));
    } finally {
      setTogglingCloseId(null);
    }
  };

  const handleDelete = (item: ApiActivity) => {
    onRequestConfirm({
      title: `Hapus Penugasan "${item.title}"?`,
      description:
        'Penugasan ini beserta seluruh data progres penerima akan dihapus permanen.',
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
        <Badge variant="outline">
          <UsersIcon aria-hidden="true" className="size-3.5 text-zinc-500" />
          Seluruh Pegawai (Per Individu)
        </Badge>
      );
    }
    if (item.target_type === 'all_teams') {
      return (
        <Badge variant="outline">
          <UserGroupIcon aria-hidden="true" className="size-3.5 text-zinc-500" />
          Seluruh Tim Kerja (Per Tim)
        </Badge>
      );
    }
    if (item.target_type === 'team') {
      const label = item.target_team?.name
        ? `Tim ${item.target_team.name}`
        : `${item.recipients_total ?? 1} Tim Kerja`;
      return (
        <Badge variant="outline">
          <UserGroupIcon aria-hidden="true" className="size-3.5 text-zinc-500" />
          {label}
        </Badge>
      );
    }
    const label = item.target_user?.name ?? `${item.recipients_total ?? 1} Pegawai`;
    return (
      <Badge variant="outline">
        <UserIcon aria-hidden="true" className="size-3.5 text-zinc-500" />
        {label}
      </Badge>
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
          <CardContent className="text-xs text-[#526075]">
            Seluruh arahan &amp; penugasan aktif maupun selesai
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Sedang Berjalan</CardDescription>
            <CardTitle className="text-3xl font-bold tabular-nums text-[#0A58CA]">
              {counts.active}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-[#526075]">
            {counts.urgent > 0
              ? `${counts.urgent} berprioritas mendesak`
              : 'Tidak ada tugas mendesak yang tertunda'}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Selesai / Ditutup</CardDescription>
            <CardTitle className="text-3xl font-bold tabular-nums">{counts.done}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-[#526075]">
            Tiap penyelesaian per penerima tercatat di Log Tugas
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
                Setiap penerima (pegawai atau tim) memiliki status progres sendiri sehingga tidak saling menimpa.
              </CardDescription>
            </div>
            <Button onClick={openCreate} className="min-h-11 shrink-0">
              <PlusIcon className="size-4" aria-hidden="true" />
              <span>Buat Penugasan</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
            <div className="md:col-span-5">
              <Input
                type="search"
                aria-label="Cari penugasan"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari judul tugas, tim, atau pegawai..."
                className="h-10"
              />
            </div>
            <div className="md:col-span-2">
              <SelectField
                aria-label="Filter status tugas"
                value={statusFilter}
                onValueChange={(v) => setStatusFilter(v as 'all' | ActivityStatus)}
                className="h-10 text-[13px]"
                options={[
                  { value: 'all', label: 'Semua Status' },
                  { value: 'open', label: 'Baru' },
                  { value: 'in_progress', label: 'Dikerjakan' },
                  { value: 'done', label: 'Selesai' },
                ]}
              />
            </div>
            <div className="md:col-span-2">
              <SelectField
                aria-label="Filter prioritas tugas"
                value={priorityFilter}
                onValueChange={(v) => setPriorityFilter(v as 'all' | ActivityPriority)}
                className="h-10 text-[13px]"
                options={[
                  { value: 'all', label: 'Semua Prioritas' },
                  { value: 'mendesak', label: 'Mendesak' },
                  { value: 'tinggi', label: 'Tinggi' },
                  { value: 'normal', label: 'Normal' },
                ]}
              />
            </div>
            <div className="md:col-span-3">
              <SelectField
                aria-label="Filter tujuan penugasan"
                value={targetFilter}
                onValueChange={(v) => setTargetFilter(v as 'any' | ActivityTargetType)}
                className="h-10 text-[13px]"
                options={[
                  { value: 'any', label: 'Semua Tujuan' },
                  { value: 'all', label: 'Seluruh Pegawai (Individu)' },
                  { value: 'all_teams', label: 'Seluruh Tim Kerja' },
                  { value: 'team', label: 'Tim Kerja Tertentu' },
                  { value: 'user', label: 'Pegawai Tertentu' },
                ]}
              />
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {activitiesRes.loading ? (
            <div className="divide-y divide-[#EFEFEF]">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="p-4 sm:p-5 flex items-center justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex gap-2">
                      <Skeleton className="h-5 w-16 rounded-full" />
                      <Skeleton className="h-5 w-20 rounded-full" />
                    </div>
                    <Skeleton className="h-5 w-2/3" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                  <Skeleton className="h-9 w-28 rounded-xl shrink-0" />
                </div>
              ))}
            </div>
          ) : activitiesRes.error ? (
            <div className="p-5">
              <ApiErrorCard message={activitiesRes.error} onRetry={activitiesRes.refetch} />
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="py-12 px-6 text-center">
              <ClipboardDocumentListIcon aria-hidden="true" className="size-10 mx-auto text-[#7A8CA3]" />
              <p className="mt-3 text-sm font-semibold text-[#1C1C1C]">
                Belum ada penugasan yang sesuai filter
              </p>
              <p className="mt-1 text-xs text-[#526075]">
                Klik tombol Buat Penugasan untuk mengirim arahan ke pegawai atau tim kerja.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#EFEFEF]">
              {filteredItems.map((item) => {
                const statusMeta = STATUS_META[item.status];
                const totalRec = item.recipients_total ?? 0;
                const doneRec = item.recipients_done ?? 0;
                const inProgRec = item.recipients_in_progress ?? 0;
                const pct = totalRec > 0 ? Math.round((doneRec / totalRec) * 100) : item.status === 'done' ? 100 : 0;
                const isOverdue =
                  item.due_date &&
                  item.status !== 'done' &&
                  new Date(item.due_date + 'T23:59:59') < new Date();

                return (
                  <div
                    key={item.id}
                    className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#FAFAFA] transition-colors"
                  >
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <StatusBadge status={statusMeta.kind}>{statusMeta.label}</StatusBadge>
                        <PriorityBadge priority={item.priority} />
                        {renderTargetBadge(item)}
                        {item.closed_manually && (
                          <Badge variant="secondary">
                            <LockClosedIcon className="size-3" aria-hidden="true" />
                            Ditutup Manual
                          </Badge>
                        )}
                      </div>

                      <h3 className="text-[15px] font-semibold text-[#1C1C1C] leading-snug">
                        {item.title}
                      </h3>

                      {item.description && (
                        <p className="text-[13px] text-[#525252] line-clamp-2 whitespace-pre-line">
                          {item.description}
                        </p>
                      )}

                      {/* Progress bar per penerima */}
                      {totalRec > 0 && (
                        <div className="max-w-md pt-0.5">
                          <div className="flex items-center justify-between text-[12px] mb-1">
                            <span className="font-semibold text-[#0A58CA] tabular-nums">
                              {doneRec} / {totalRec} selesai ({pct}%)
                            </span>
                            {inProgRec > 0 && (
                              <span className="text-amber-700 tabular-nums">
                                {inProgRec} sedang dikerjakan
                              </span>
                            )}
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-[#ECECEC] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#0B63CE] transition-[width] duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#526075]">
                        <span>Dibuat oleh {item.creator_name}</span>
                        {item.due_date && (
                          <span
                            className={`inline-flex items-center gap-1 ${
                              isOverdue ? 'text-[#B91C1C] font-semibold' : ''
                            }`}
                          >
                            <CalendarDaysIcon className="size-3.5" aria-hidden="true" />
                            Tenggat {formatShortDateId(item.due_date)}
                            {isOverdue ? ' (Lewat)' : ''}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <ClockIcon className="size-3.5" aria-hidden="true" />
                          {formatShortDateId(item.created_at)}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <Button
                        size="sm"
                        onClick={() => setProgressActivity(item)}
                        className="min-h-10"
                      >
                        <CheckCircleIcon className="size-4" aria-hidden="true" />
                        <span>Lihat Progres</span>
                      </Button>

                      {item.status !== 'done' ? (
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={togglingCloseId === item.id}
                          onClick={() => handleToggleClose(item, true)}
                          className="min-h-10"
                          title="Tutup penugasan secara manual meskipun ada penerima yang belum klik selesai"
                        >
                          <LockClosedIcon className="size-4" aria-hidden="true" />
                          <span>Tutup</span>
                        </Button>
                      ) : item.closed_manually ? (
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={togglingCloseId === item.id}
                          onClick={() => handleToggleClose(item, false)}
                          className="min-h-10"
                        >
                          <LockOpenIcon className="size-4" aria-hidden="true" />
                          <span>Buka Kembali</span>
                        </Button>
                      ) : null}

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEdit(item)}
                        className="min-h-10"
                        aria-label={`Edit ${item.title}`}
                      >
                        <PencilSquareIcon className="size-4" aria-hidden="true" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDelete(item)}
                        className="min-h-10 text-red-700 hover:bg-red-50 hover:text-red-800 border-red-200"
                        aria-label={`Hapus ${item.title}`}
                      >
                        <TrashIcon className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog Buat / Edit Penugasan */}
      <Dialog
        open={!!modal}
        onClose={() => setModal(null)}
        title={modal?.mode === 'edit' ? 'Edit Penugasan' : 'Buat Penugasan Baru'}
        description="Pilih tujuan penugasan. Untuk Seluruh Pegawai dan Pegawai Tertentu, tiap individu memiliki status progres masing-masing."
        className="h-[min(640px,88dvh)]"
        footer={
          <>
            <Button type="button" variant="outline" onClick={() => setModal(null)}>
              Batal
            </Button>
            <Button type="submit" form="admin-activity-form" disabled={saving}>
              {saving ? 'Menyimpan...' : modal?.mode === 'edit' ? 'Simpan Perubahan' : 'Kirim Penugasan'}
            </Button>
          </>
        }
      >
        <form id="admin-activity-form" onSubmit={handleSave} className="space-y-4">
              <div>
                <Label htmlFor="admin-act-title">Judul Penugasan</Label>
                <Input
                  id="admin-act-title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Pengisian Survei Internal Pegawai Triwulan IV"
                />
              </div>

              <div>
                <Label htmlFor="admin-act-desc">Instruksi / Detail Kegiatan</Label>
                <Textarea
                  id="admin-act-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tuliskan arahan, tautan formulir/dokumen, atau output yang diharapkan..."
                />
              </div>

              {/* Tujuan Penugasan */}
              <div className="space-y-2.5">
                <Label>Tujuan Penugasan</Label>
                {editHasProgress ? (
                  <p className="rounded-xl bg-amber-50 px-3 py-2 text-[12px] text-amber-800 ring-1 ring-amber-200">
                    Tujuan penugasan dikunci karena sudah ada penerima yang memulai atau menyelesaikan tugas ini. Anda tetap dapat mengubah judul, instruksi, prioritas, dan tenggat.
                  </p>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {(
                        [
                          { id: 'all', label: 'Seluruh Pegawai', sub: 'Progres per individu' },
                          { id: 'teams', label: 'Tim Kerja', sub: 'Progres per tim' },
                          { id: 'user', label: 'Pegawai Tertentu', sub: '1 atau beberapa orang' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTargetMode(opt.id)}
                          className={`rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ring-1 ${
                            targetMode === opt.id
                              ? 'bg-[#E8F3FF] text-[#0A58CA] ring-[#0B63CE] font-semibold'
                              : 'bg-[#F5F5F5] text-[#3D3D3D] ring-[#E6E6E6] hover:bg-[#EFEFEF]'
                          }`}
                        >
                          <div className="text-[13px] leading-tight">{opt.label}</div>
                          <div className="text-[12px] opacity-80 mt-0.5 font-normal">{opt.sub}</div>
                        </button>
                      ))}
                    </div>

                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={targetMode}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                        className="min-h-[64px]"
                      >
                        {targetMode === 'all' && (
                          <p className="text-[12px] text-[#526075]">
                            Dikirim ke seluruh pegawai aktif ({users.length} orang). Akun Kepala BPS dan Super Admin otomatis dikecualikan.
                          </p>
                        )}

                        {targetMode === 'teams' && (
                          <div className="rounded-xl border border-[#E6E6E6] p-3 space-y-2.5 bg-[#FAFAFA]">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setAllTeamsSelected(true)}
                                className={`rounded-lg px-3 min-h-11 sm:min-h-8 text-[12px] font-medium cursor-pointer transition-colors ${
                                  allTeamsSelected
                                    ? 'bg-[#0B63CE] text-white'
                                    : 'bg-white text-[#525252] ring-1 ring-[#E6E6E6]'
                                }`}
                              >
                                Semua Tim Kerja ({teams.length})
                              </button>
                              <button
                                type="button"
                                onClick={() => setAllTeamsSelected(false)}
                                className={`rounded-lg px-3 min-h-11 sm:min-h-8 text-[12px] font-medium cursor-pointer transition-colors ${
                                  !allTeamsSelected
                                    ? 'bg-[#0B63CE] text-white'
                                    : 'bg-white text-[#525252] ring-1 ring-[#E6E6E6]'
                                }`}
                              >
                                Pilih Tim Tertentu ({selectedTeamIds.length})
                              </button>
                            </div>

                            {!allTeamsSelected && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-44 overflow-y-auto pt-1">
                                {teams.map((t) => {
                                  const checked = selectedTeamIds.includes(t.id);
                                  return (
                                    <label
                                      key={t.id}
                                      className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] cursor-pointer transition-colors ring-1 ${
                                        checked
                                          ? 'bg-[#E8F3FF]/65 text-[#0A58CA] ring-[#0B63CE]/40 font-medium'
                                          : 'bg-white text-[#3D3D3D] ring-[#E6E6E6] hover:bg-[#F5F5F5]'
                                      }`}
                                    >
                                      <Checkbox
                                        checked={checked}
                                        onCheckedChange={() => toggleTeamSelection(t.id)}
                                      />
                                      <span className="truncate">{t.name}</span>
                                    </label>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        )}

                        {targetMode === 'user' && (
                          <div className="rounded-xl border border-[#E6E6E6] p-3 space-y-2 bg-[#FAFAFA]">
                            <div className="flex items-center justify-between gap-2">
                              <Input
                                type="search"
                                aria-label="Cari nama atau NIP pegawai"
                                value={userSearch}
                                onChange={(e) => setUserSearch(e.target.value)}
                                placeholder="Cari nama atau NIP pegawai..."
                                className="h-9 text-[12px] bg-white"
                              />
                              <span className="text-[12px] font-semibold text-[#0A58CA] shrink-0">
                                {selectedUserIds.length} dipilih
                              </span>
                            </div>
                            <div className="max-h-44 overflow-y-auto space-y-1">
                              {filteredModalUsers.map((u) => {
                                const checked = selectedUserIds.includes(u.id);
                                return (
                                  <label
                                    key={u.id}
                                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] cursor-pointer transition-colors ring-1 ${
                                      checked
                                        ? 'bg-[#E8F3FF]/65 text-[#0A58CA] ring-[#0B63CE]/40 font-medium'
                                        : 'bg-white text-[#1C1C1C] ring-[#E6E6E6] hover:bg-[#F5F5F5]'
                                    }`}
                                  >
                                    <Checkbox
                                      checked={checked}
                                      onCheckedChange={() => toggleUserSelection(u.id)}
                                    />
                                    <div className="min-w-0 flex-1">
                                      <div className="truncate">{u.name}</div>
                                      {u.position && (
                                        <div className="text-[12px] text-[#526075] truncate">
                                          {u.position}
                                        </div>
                                      )}
                                    </div>
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="admin-act-priority">Prioritas</Label>
                  <SelectField
                    id="admin-act-priority"
                    value={priority}
                    onValueChange={(v) => setPriority(v as ActivityPriority)}
                    className="h-10 text-[13px]"
                    options={[
                      { value: 'normal', label: 'Normal' },
                      { value: 'tinggi', label: 'Tinggi' },
                      { value: 'mendesak', label: 'Mendesak' },
                    ]}
                  />
                </div>

                <div>
                  <Label htmlFor="admin-act-due">Tenggat Waktu (Opsional)</Label>
                  <Input
                    id="admin-act-due"
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                  />
                </div>
              </div>
        </form>
      </Dialog>

      {/* Dialog Detail Progres Penerima & Minta Revisi */}
      <Dialog
        open={!!progressActivity}
        onClose={() => setProgressActivity(null)}
        title="Progres Penerima Tugas"
        description={progressActivity?.title || ''}
        className="h-[min(580px,86dvh)]"
        bodyClassName="overflow-hidden flex flex-col"
      >
        <div className="flex flex-col flex-1 min-h-0 gap-4">
            {/* Filter Status & Pencarian Penerima */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { key: 'all', label: `Semua (${recipientsMeta.total})` },
                    { key: 'done', label: `Selesai (${recipientsMeta.done})` },
                    { key: 'in_progress', label: `Dikerjakan (${recipientsMeta.in_progress})` },
                    { key: 'open', label: `Belum (${recipientsMeta.open})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setRecipientTab(tab.key)}
                    className={`relative overflow-hidden rounded-full px-3 min-h-11 sm:min-h-8 text-[12px] font-medium cursor-pointer transition-colors ${
                      recipientTab === tab.key
                        ? 'text-white'
                        : 'bg-[#F5F5F5] text-[#525252] hover:bg-[#EBEBEB]'
                    }`}
                  >
                    {recipientTab === tab.key && (
                      <motion.span
                        layoutId="admin-activity-recipient-tab"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute inset-0 rounded-full bg-[#0B63CE]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-[220px] shrink-0">
                <MagnifyingGlassIcon
                  aria-hidden="true"
                  className="size-3.5 text-[#526075] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <Input
                  type="search"
                  value={recipientSearch}
                  onChange={(e) => setRecipientSearch(e.target.value)}
                  placeholder="Cari nama atau NIP..."
                  aria-label="Cari penerima tugas"
                  className="h-9 pl-8 text-[12.5px]"
                />
              </div>
            </div>

            {/* Daftar Penerima (Single Scroll, Fixed Modal Height) */}
            <div className="flex-1 min-h-0 overflow-y-auto rounded-xl border border-[#E6E6E6] bg-white">
              <AnimatePresence mode="wait" initial={false}>
                {loadingRecipients ? (
                  <motion.div
                    key="rec-loading"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="p-3.5 space-y-2.5"
                  >
                    {[0, 1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-16 w-full rounded-xl" />
                    ))}
                  </motion.div>
                ) : filteredRecipients.length === 0 ? (
                  <motion.div
                    key={`rec-empty-${recipientTab}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full flex items-center justify-center px-6 text-center text-[13px] text-[#526075]"
                  >
                    Tidak ada penerima pada status ini.
                  </motion.div>
                ) : (
                  <motion.div
                    key={`rec-list-${recipientTab}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="divide-y divide-[#EFEFEF]"
                  >
                {filteredRecipients.map((r, idx) => {
                  const sMeta = STATUS_META[r.status];
                  const isRevising = revisingRecipientId === r.id;
                  const doneRank =
                    r.status === 'done'
                      ? recipients
                          .filter((x) => x.status === 'done')
                          .findIndex((x) => x.id === r.id) + 1
                      : null;

                  return (
                    <div key={r.id} className="p-3.5 space-y-2 bg-white">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            {doneRank && (
                              <span
                                className={`inline-flex items-center justify-center rounded-full px-2 py-0.5 text-[12px] font-bold tabular-nums ${
                                  doneRank === 1
                                    ? 'bg-[#0B63CE] text-white'
                                    : 'bg-[#E8F3FF] text-[#0A58CA]'
                                }`}
                              >
                                #{doneRank}
                              </span>
                            )}
                            <span className="text-[13.5px] font-semibold text-[#1C1C1C]" data-idx={idx}>
                              {r.label}
                            </span>
                            <StatusBadge status={sMeta.kind}>{sMeta.label}</StatusBadge>
                            {r.status === 'done' && r.duration_seconds !== null && (
                              <span className="text-[12px] font-medium text-[#0A58CA] bg-[#E8F3FF]/65 px-2 py-0.5 rounded-full">
                                {formatDuration(r.duration_seconds)}
                              </span>
                            )}
                          </div>
                          <div className="text-[12px] text-[#526075] mt-0.5">
                            {r.status === 'done' ? (
                              <>
                                Diselesaikan {formatDateTimeId(r.completed_at)}
                                {r.recipient_type === 'team' && r.completed_by_name
                                  ? ` oleh ${r.completed_by_name}`
                                  : ''}
                              </>
                            ) : r.position ? (
                              r.position
                            ) : (
                              'Menunggu tindak lanjut'
                            )}
                          </div>
                        </div>

                        {r.status === 'done' && !isRevising && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setRevisingRecipientId(r.id);
                              setRevisionNote('');
                            }}
                            className="shrink-0 h-9 text-[12px]"
                          >
                            <ArrowPathIcon className="size-3.5" aria-hidden="true" />
                            <span>Minta Revisi</span>
                          </Button>
                        )}
                      </div>

                      {r.progress_note && (
                        <p className="text-[12.5px] text-[#3D3D3D] bg-[#F7F7F7] rounded-lg px-3 py-2">
                          {r.progress_note}
                        </p>
                      )}

                      {(r.evidence_url || r.evidence_image_url) && (
                        <div className="flex flex-wrap items-center gap-3 pt-0.5">
                          {r.evidence_url && (
                            <a
                              href={safeHref(r.evidence_url)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0A58CA] hover:underline"
                            >
                              <ArrowTopRightOnSquareIcon className="size-3.5" aria-hidden="true" />
                              <span>Buka Tautan Bukti</span>
                            </a>
                          )}
                          {r.evidence_image_url && (
                            <a
                              href={safeHref(r.evidence_image_url)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#0A58CA] hover:underline"
                            >
                              <img
                                src={r.evidence_image_url}
                                alt={`Foto bukti ${r.label}`}
                                width={32}
                                height={32}
                                loading="lazy"
                                decoding="async"
                                className="size-8 rounded-lg object-cover ring-1 ring-black/10"
                              />
                              <span className="inline-flex items-center gap-1">
                                <PhotoIcon className="size-3.5" aria-hidden="true" />
                                Buka Foto Bukti
                              </span>
                            </a>
                          )}
                        </div>
                      )}

                      {r.revision_note && (
                        <div className="rounded-lg bg-amber-50 px-3 py-2 text-[12px] text-amber-900 ring-1 ring-amber-200">
                          <span className="font-semibold">Catatan Revisi:</span> {r.revision_note}
                        </div>
                      )}

                      {isRevising && (
                        <div className="rounded-xl bg-[#F9F9F9] p-3 border border-[#E6E6E6] space-y-2">
                          <Label htmlFor={`rev-note-${r.id}`} className="text-[12px]">
                            Catatan Revisi untuk {r.label}
                          </Label>
                          <Textarea
                            id={`rev-note-${r.id}`}
                            rows={2}
                            value={revisionNote}
                            onChange={(e) => setRevisionNote(e.target.value)}
                            placeholder="Jelaskan bagian yang perlu diperbaiki..."
                            className="bg-white"
                          />
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              type="button"
                              onClick={() => setRevisingRecipientId(null)}
                            >
                              Batal
                            </Button>
                            <Button
                              size="sm"
                              type="button"
                              disabled={submittingRevision}
                              onClick={() => handleRequestRevision(r.id)}
                            >
                              {submittingRevision ? 'Mengirim...' : 'Kirim Permintaan Revisi'}
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          <div className="flex justify-end pt-3 border-t border-[#E6E6E6]">
            <Button variant="outline" onClick={() => setProgressActivity(null)}>
              Tutup
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
};
