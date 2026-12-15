import React, { useMemo, useState } from 'react';
import {
  ArrowTopRightOnSquareIcon,
  BellAlertIcon,
  CalendarDaysIcon,
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  PencilSquareIcon,
  PhotoIcon,
  PlusIcon,
  TrashIcon,
  UserGroupIcon,
  UserIcon,
  UsersIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { ApiErrorCard, CardGridSkeleton, SubpageLayout } from '../../components';
import { Button } from '../../components/ui/button';
import { ConfirmDialog } from '../../components/ui/confirm-dialog';
import { Dialog } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { FloatingToast } from '../../components/ui/toast';
import { useAuth } from '../../context/AuthContext';
import { useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import { compressImageFile, formatFileSize } from '../../lib/imageCompress';
import {
  ActivityPriority,
  ActivityStatus,
  ActivityTargetType,
  ApiActivity,
  PageNavigationProps,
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

export function AktivitasPage(props: PageNavigationProps) {
  const { isHead, isSuperAdmin } = useAuth();
  const canManage = isHead || isSuperAdmin;

  const [scopeTab, setScopeTab] = useState<'all' | 'mine'>(canManage ? 'all' : 'mine');
  const [statusFilter, setStatusFilter] = useState<'all' | ActivityStatus>('all');
  const [search, setSearch] = useState('');

  const queryPath = scopeTab === 'mine' ? '/api/activities?mine=1' : '/api/activities';
  const activitiesRes = useApiQuery<ActivitiesResponse>(queryPath);
  const assigneesRes = useApiQuery<AssigneesResponse>(canManage ? '/api/activities/assignees' : null);

  const [toast, setToast] = useState<{ kind: 'success' | 'error'; message: string } | null>(null);
  const [modal, setModal] = useState<{ mode: 'create' } | { mode: 'edit'; item: ApiActivity } | null>(
    null
  );
  const [statusModal, setStatusModal] = useState<ApiActivity | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ApiActivity | null>(null);
  const [quickBusyId, setQuickBusyId] = useState<number | null>(null);

  // Create / Edit form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [targetType, setTargetType] = useState<ActivityTargetType>('all');
  const [targetTeamId, setTargetTeamId] = useState('');
  const [targetUserId, setTargetUserId] = useState('');
  const [priority, setPriority] = useState<ActivityPriority>('normal');
  const [dueDate, setDueDate] = useState('');
  const [saving, setSaving] = useState(false);

  // Progress update modal state
  const [nextStatus, setNextStatus] = useState<ActivityStatus>('in_progress');
  const [progressNote, setProgressNote] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState('');
  const [evidenceFile, setEvidenceFile] = useState<File | null>(null);
  const [evidencePreviewUrl, setEvidencePreviewUrl] = useState<string | null>(null);
  const [evidenceCompressInfo, setEvidenceCompressInfo] = useState<string | null>(null);
  const [removeExistingImage, setRemoveExistingImage] = useState(false);
  const [compressingImage, setCompressingImage] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const allItems = activitiesRes.data?.data ?? [];
  const myActiveCount = activitiesRes.data?.meta?.my_active_count ?? 0;

  const getEffectiveStatus = (item: ApiActivity): ActivityStatus => {
    if (item.closed_manually) return 'done';
    if (item.my_recipient) return item.my_recipient.status;
    return item.status;
  };

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allItems.filter((item) => {
      const effective = getEffectiveStatus(item);
      if (statusFilter !== 'all' && effective !== statusFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.description ?? '').toLowerCase().includes(q) ||
        (item.target_team?.name ?? '').toLowerCase().includes(q) ||
        (item.target_user?.name ?? '').toLowerCase().includes(q)
      );
    });
  }, [allItems, statusFilter, search]);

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
    const current = getEffectiveStatus(item);
    setStatusModal(item);
    setNextStatus(preferred ?? (current === 'open' ? 'in_progress' : current));
    setProgressNote(item.my_recipient?.progress_note ?? item.progress_note ?? '');
    setEvidenceUrl(item.my_recipient?.evidence_url ?? item.evidence_url ?? '');
    setEvidenceFile(null);
    setEvidencePreviewUrl(item.my_recipient?.evidence_image_url ?? item.evidence_image_url ?? null);
    setEvidenceCompressInfo(null);
    setRemoveExistingImage(false);
  };

  const handleSelectEvidencePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawFile = e.target.files?.[0];
    e.target.value = '';
    if (!rawFile) return;
    if (!rawFile.type.startsWith('image/')) {
      setToast({ kind: 'error', message: 'File bukti harus berupa gambar (JPG, PNG, atau WebP).' });
      return;
    }
    setCompressingImage(true);
    try {
      const result = await compressImageFile(rawFile, 1280, 0.78);
      setEvidenceFile(result.file);
      setRemoveExistingImage(false);
      setEvidencePreviewUrl(URL.createObjectURL(result.file));
      setEvidenceCompressInfo(
        `Dioptimasi otomatis: ${formatFileSize(result.originalBytes)} → ${formatFileSize(result.compressedBytes)} (${result.width}x${result.height}px)`
      );
    } catch (err) {
      setToast({ kind: 'error', message: extractErrorMessage(err, 'Gagal memproses foto bukti.') });
    } finally {
      setCompressingImage(false);
    }
  };

  const handleQuickStatus = async (item: ApiActivity, targetStatus: ActivityStatus) => {
    setQuickBusyId(item.id);
    try {
      await api(`/api/activities/${item.id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({
          status: targetStatus,
          recipient_id: item.my_recipient?.id ?? undefined,
        }),
      });
      setToast({
        kind: 'success',
        message:
          targetStatus === 'done'
            ? `Tugas "${item.title}" ditandai selesai.`
            : `Tugas "${item.title}" ditandai sedang dikerjakan.`,
      });
      activitiesRes.refetch();
    } catch (err) {
      setToast({ kind: 'error', message: extractErrorMessage(err, 'Gagal memperbarui status.') });
    } finally {
      setQuickBusyId(null);
    }
  };

  const handleSaveAssignment = async (e: React.FormEvent) => {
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
        setToast({ kind: 'success', message: `Penugasan "${payload.title}" berhasil dikirim.` });
      } else {
        await api(`/api/activities/${modal.item.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        setToast({ kind: 'success', message: `Penugasan "${payload.title}" berhasil diperbarui.` });
      }
      setModal(null);
      activitiesRes.refetch();
    } catch (err) {
      setToast({ kind: 'error', message: extractErrorMessage(err, 'Gagal menyimpan penugasan.') });
    } finally {
      setSaving(false);
    }
  };

  const hasEvidence =
    Boolean(evidenceUrl.trim()) ||
    Boolean(evidenceFile) ||
    (Boolean(evidencePreviewUrl) && !removeExistingImage);

  const missingRequiredEvidence = nextStatus === 'done' && !hasEvidence;

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!statusModal) return;
    if (missingRequiredEvidence) {
      setToast({
        kind: 'error',
        message: 'Wajib melampirkan minimal tautan bukti atau foto bukti sebelum menandai tugas selesai.',
      });
      return;
    }
    setUpdatingStatus(true);
    try {
      const formData = new FormData();
      formData.append('status', nextStatus);
      formData.append('progress_note', progressNote.trim());
      formData.append('evidence_url', evidenceUrl.trim());
      if (statusModal.my_recipient?.id) {
        formData.append('recipient_id', String(statusModal.my_recipient.id));
      }
      if (evidenceFile) {
        formData.append('evidence_image', evidenceFile);
      } else if (removeExistingImage) {
        formData.append('remove_evidence_image', '1');
      }

      await api(`/api/activities/${statusModal.id}/status`, {
        method: 'POST',
        body: formData,
      });
      setToast({ kind: 'success', message: 'Status & bukti tindak lanjut berhasil diperbarui.' });
      setStatusModal(null);
      activitiesRes.refetch();
    } catch (err) {
      setToast({ kind: 'error', message: extractErrorMessage(err, 'Gagal memperbarui status.') });
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api(`/api/activities/${deleteTarget.id}`, { method: 'DELETE' });
      setToast({ kind: 'success', message: `Penugasan "${deleteTarget.title}" berhasil dihapus.` });
      setDeleteTarget(null);
      activitiesRes.refetch();
    } catch (err) {
      setToast({ kind: 'error', message: extractErrorMessage(err, 'Gagal menghapus penugasan.') });
    }
  };

  const renderTargetBadge = (item: ApiActivity) => {
    if (item.target_type === 'all') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-2.5 py-1 text-[11.5px] font-medium text-[#3D3D3D] ring-1 ring-black/6">
          <UsersIcon aria-hidden="true" className="size-3.5 text-[#0A6E61]" />
          Seluruh Pegawai
        </span>
      );
    }
    if (item.target_type === 'all_teams') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DDF1EC]/70 px-2.5 py-1 text-[11.5px] font-semibold text-[#0A6E61]">
          <UserGroupIcon aria-hidden="true" className="size-3.5" />
          Seluruh Tim Kerja
        </span>
      );
    }
    if (item.target_type === 'team') {
      const label = item.target_team?.name
        ? `Tim ${item.target_team.name}`
        : `${item.recipients_total ?? 1} Tim Kerja`;
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DDF1EC]/70 px-2.5 py-1 text-[11.5px] font-semibold text-[#0A6E61]">
          <UserGroupIcon aria-hidden="true" className="size-3.5" />
          {label}
        </span>
      );
    }
    const label = item.target_user?.name ?? `${item.recipients_total ?? 1} Pegawai`;
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-2.5 py-1 text-[11.5px] font-medium text-[#1C1C1C] ring-1 ring-black/6">
        <UserIcon aria-hidden="true" className="size-3.5 text-[#0A6E61]" />
        {label}
      </span>
    );
  };

  return (
    <SubpageLayout
      pageId="15"
      badgeText="Monitoring Kegiatan & Penugasan Pimpinan"
      title="Aktivitas"
      subtitle="Pantau arahan, penugasan kegiatan dari Kepala BPS, dan progres tindak lanjut Anda maupun tim kerja."
      headerRight={
        canManage ? (
          <Button onClick={openCreate} className="min-h-11 px-5">
            <PlusIcon className="size-4" aria-hidden="true" />
            <span>Buat Penugasan</span>
          </Button>
        ) : undefined
      }
      {...props}
    >
      {toast && (
        <FloatingToast
          variant={toast.kind === 'error' ? 'destructive' : 'success'}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}

      {/* Alert Penugasan Aktif untuk Pegawai / Tim Kerja */}
      {myActiveCount > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-[24px] bg-[#DDF1EC]/75 border border-[#0A6E61]/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full"
        >
          <div className="flex items-start gap-3.5 min-w-0">
            <span className="size-11 rounded-2xl bg-[#0A6E61] text-white flex items-center justify-center shrink-0 shadow-xs">
              <BellAlertIcon aria-hidden="true" className="size-5" />
            </span>
            <div className="min-w-0 space-y-0.5">
              <p className="text-[15px] font-semibold text-[#1C1C1C]">
                Anda memiliki {myActiveCount} penugasan aktif
              </p>
              <p className="text-[13px] text-[#3D3D3D] leading-relaxed">
                Status progres dicatat tersendiri untuk akun atau tim Anda. Tandai Dikerjakan saat mulai atau langsung klik Tandai Selesai jika sudah beres.
              </p>
            </div>
          </div>
          {scopeTab !== 'mine' && (
            <button
              type="button"
              onClick={() => setScopeTab('mine')}
              className="btn-brand min-h-11 px-4 shrink-0 cursor-pointer"
            >
              Lihat Penugasan Saya
            </button>
          )}
        </div>
      )}

      {/* Filter & Toolbar */}
      <section
        aria-label="Filter aktivitas dan penugasan"
        className="rounded-[24px] bg-white p-4 shadow-xs ring-1 ring-black/5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 w-full"
      >
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label="Cakupan aktivitas"
            className="inline-flex rounded-xl bg-[#F0F0F0] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={scopeTab === 'mine'}
              onClick={() => setScopeTab('mine')}
              className={`min-h-10 px-3.5 rounded-lg text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61] ${
                scopeTab === 'mine'
                  ? 'bg-[#0A6E61] text-white'
                  : 'text-[#3D3D3D] hover:text-[#1C1C1C]'
              }`}
            >
              <span>Penugasan Saya</span>
              {myActiveCount > 0 && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10.5px] font-bold tabular-nums leading-none ${
                    scopeTab === 'mine' ? 'bg-white text-[#0A6E61]' : 'bg-[#B91C1C] text-white'
                  }`}
                >
                  {myActiveCount}
                </span>
              )}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={scopeTab === 'all'}
              onClick={() => setScopeTab('all')}
              className={`min-h-10 px-3.5 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61] ${
                scopeTab === 'all'
                  ? 'bg-[#1C1C1C] text-white'
                  : 'text-[#3D3D3D] hover:text-[#1C1C1C]'
              }`}
            >
              Semua Aktivitas
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['all', 'Semua Status'],
                ['open', 'Baru'],
                ['in_progress', 'Dikerjakan'],
                ['done', 'Selesai'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setStatusFilter(val)}
                className={`min-h-10 px-3 rounded-xl text-[12.5px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61] ${
                  statusFilter === val
                    ? 'bg-[#DDF1EC] text-[#0A6E61] ring-1 ring-[#0A6E61]/30'
                    : 'bg-[#F5F5F5] text-[#3D3D3D] hover:bg-[#EBEBEB]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-[260px]">
          <Input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul, tim, atau pegawai..."
            aria-label="Cari aktivitas"
            className="h-11"
          />
        </div>
      </section>

      {/* Content */}
      {activitiesRes.loading && <CardGridSkeleton count={4} cols={2} pills={3} />}
      {activitiesRes.error && (
        <ApiErrorCard message={activitiesRes.error} onRetry={activitiesRes.refetch} />
      )}

      {!activitiesRes.loading && !activitiesRes.error && filteredItems.length === 0 && (
        <article className="card py-12 text-center space-y-3 w-full">
          <p className="text-[15px] font-semibold text-[#1C1C1C]">
            {scopeTab === 'mine'
              ? 'Belum ada penugasan untuk Anda atau tim Anda.'
              : 'Belum ada aktivitas monitoring yang tercatat.'}
          </p>
          <p className="text-[13px] text-[#6B6B6B] max-w-md mx-auto">
            {canManage
              ? 'Klik tombol Buat Penugasan untuk memberikan arahan ke seluruh pegawai, tim kerja, atau pegawai tertentu.'
              : 'Penugasan dari Kepala BPS akan langsung muncul di halaman ini.'}
          </p>
          {canManage && (
            <div className="pt-1">
              <Button onClick={openCreate} className="min-h-11">
                <PlusIcon className="size-4" aria-hidden="true" />
                <span>Buat Penugasan Pertama</span>
              </Button>
            </div>
          )}
        </article>
      )}

      {!activitiesRes.loading && !activitiesRes.error && filteredItems.length > 0 && (
        <section
          aria-label="Daftar tugas dan penugasan"
          className="rounded-[24px] bg-white shadow-sm ring-1 ring-black/5 overflow-hidden w-full"
        >
          <div className="px-5 py-3.5 border-b border-[#E6E6E6] bg-[#FAFAFA] flex items-center justify-between gap-2">
            <p className="text-[12px] font-semibold uppercase tracking-wide text-[#6B6B6B]">
              Daftar Penugasan ({filteredItems.length})
            </p>
            <span className="text-[12px] text-[#6B6B6B] tabular-nums">
              {filteredItems.filter((i) => getEffectiveStatus(i) !== 'done').length} aktif ·{' '}
              {filteredItems.filter((i) => getEffectiveStatus(i) === 'done').length} selesai
            </span>
          </div>

          <ul className="divide-y divide-[#E6E6E6]">
            {filteredItems.map((item) => {
              const effectiveStatus = getEffectiveStatus(item);
              const pBadge = PRIORITY_STYLE[item.priority];
              const sBadge = STATUS_STYLE[effectiveStatus];
              const myRec = item.my_recipient;
              const isAssigned = item.is_assigned_to_me && !item.closed_manually;
              const isActiveForMe = isAssigned && effectiveStatus !== 'done';
              const totalRec = item.recipients_total ?? 0;
              const doneRec = item.recipients_done ?? 0;
              const displayNote = myRec?.progress_note ?? item.progress_note;
              const displayEvidence = myRec?.evidence_url ?? item.evidence_url;
              const displayEvidenceImage = myRec?.evidence_image_url ?? item.evidence_image_url;
              const isBusy = quickBusyId === item.id;

              return (
                <li
                  key={item.id}
                  className={`px-5 py-4 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                    isActiveForMe
                      ? 'bg-[#DDF1EC]/25 hover:bg-[#DDF1EC]/40'
                      : 'bg-white hover:bg-[#F5F9F8]'
                  }`}
                >
                  {/* Kiri: Informasi Tugas */}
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
                      {isActiveForMe && (
                        <span className="inline-flex items-center rounded-full bg-[#B91C1C] text-white px-2.5 py-0.5 text-[11px] font-semibold">
                          Ditugaskan ke Anda
                        </span>
                      )}
                      {renderTargetBadge(item)}
                      {totalRec > 1 && (
                        <span className="inline-flex items-center rounded-full bg-[#F0F0F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#3D3D3D] tabular-nums">
                          Progres: {doneRec}/{totalRec} selesai
                        </span>
                      )}
                      {item.closed_manually && (
                        <span className="inline-flex items-center rounded-full bg-neutral-200 px-2.5 py-0.5 text-[11px] font-semibold text-[#3D3D3D]">
                          Ditutup Pimpinan
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#6B6B6B] tabular-nums ml-0.5">
                        <CalendarDaysIcon aria-hidden="true" className="size-3.5 shrink-0" />
                        {formatShortDate(item.due_date)}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h2
                        className={`text-[15.5px] font-semibold leading-snug break-words ${
                          effectiveStatus === 'done'
                            ? 'text-[#6B6B6B] line-through decoration-[#9B9B9B]'
                            : 'text-[#1C1C1C]'
                        }`}
                      >
                        {item.title}
                      </h2>
                      {item.description && (
                        <p className="text-[13px] text-[#3D3D3D] leading-relaxed line-clamp-2 break-words">
                          {item.description}
                        </p>
                      )}
                    </div>

                    {myRec?.revision_note && (
                      <div className="rounded-xl bg-amber-50 px-3 py-2 text-[12.5px] text-amber-900 ring-1 ring-amber-200 flex items-start gap-2">
                        <ExclamationTriangleIcon className="size-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
                        <span>
                          <strong className="font-semibold">Perlu Revisi Pimpinan:</strong>{' '}
                          {myRec.revision_note}
                        </span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#6B6B6B]">
                      <span className="inline-flex items-center gap-1">
                        <ClockIcon aria-hidden="true" className="size-3.5 shrink-0" />
                        Pemberi: <strong className="font-medium text-[#3D3D3D]">{item.creator_name}</strong>
                      </span>

                      {effectiveStatus === 'done' && (myRec?.completed_by_name || item.completed_by_name) && (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#0A6E61]">
                          <CheckCircleIcon aria-hidden="true" className="size-3.5 shrink-0" />
                          Diselesaikan oleh {myRec?.completed_by_name ?? item.completed_by_name}
                          {(myRec?.completed_at ?? item.completed_at)
                            ? ` (${formatShortDate(myRec?.completed_at ?? item.completed_at)})`
                            : ''}
                        </span>
                      )}

                      {displayNote && (
                        <span className="text-[#3D3D3D] truncate max-w-xl" title={displayNote}>
                          Catatan: <em>{displayNote}</em>
                        </span>
                      )}

                      {displayEvidence && (
                        <a
                          href={displayEvidence}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#0A6E61] hover:underline"
                        >
                          <ArrowTopRightOnSquareIcon className="size-3.5" aria-hidden="true" />
                          <span>Tautan Bukti</span>
                        </a>
                      )}

                      {displayEvidenceImage && (
                        <a
                          href={displayEvidenceImage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#0A6E61] hover:underline"
                        >
                          <PhotoIcon className="size-3.5" aria-hidden="true" />
                          <span>Foto Bukti</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Kanan: Aksi */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {isAssigned && (
                      <>
                        {effectiveStatus === 'open' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleQuickStatus(item, 'in_progress')}
                            className="btn-white min-h-11 px-3.5 text-[12.5px] cursor-pointer disabled:opacity-60"
                          >
                            Dikerjakan
                          </button>
                        )}
                        {effectiveStatus !== 'done' ? (
                          <button
                            type="button"
                            onClick={() => openStatusModal(item, 'done')}
                            className="inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded-xl bg-[#0A6E61] hover:bg-[#085A4F] text-white text-[12.5px] font-semibold cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61] focus-visible:ring-offset-2"
                          >
                            <CheckCircleIcon aria-hidden="true" className="size-4" />
                            <span>Tandai Selesai</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openStatusModal(item, 'done')}
                            className="btn-white min-h-11 px-3.5 text-[12.5px] cursor-pointer"
                          >
                            Ubah Catatan / Bukti
                          </button>
                        )}
                      </>
                    )}

                    {canManage && (
                      <div className="inline-flex items-center gap-1 pl-1 border-l border-[#E6E6E6]">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          aria-label={`Edit penugasan ${item.title}`}
                          className="size-11 rounded-xl hover:bg-[#F0F0F0] text-[#3D3D3D] flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61]"
                        >
                          <PencilSquareIcon className="size-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          aria-label={`Hapus penugasan ${item.title}`}
                          className="size-11 rounded-xl hover:bg-red-50 text-red-700 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C]"
                        >
                          <TrashIcon className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Dialog Buat / Edit Penugasan (Kepala BPS & Super Admin) */}
      <Dialog
        open={modal !== null}
        onClose={() => setModal(null)}
        title={modal?.mode === 'edit' ? 'Edit Penugasan Monitoring' : 'Buat Penugasan Baru'}
        description="Berikan arahan atau penugasan ke seluruh pegawai, tim kerja, atau pegawai tertentu."
      >
        <form onSubmit={handleSaveAssignment} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="act-title">Judul Penugasan</Label>
            <Input
              id="act-title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Pengisian Survei Internal Pegawai Triwulan IV"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="act-desc">Instruksi / Keterangan (Opsional)</Label>
            <textarea
              id="act-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tuliskan detail target, dokumen, atau arahan pelaksanaan..."
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="act-target-type">Tujuan Penugasan</Label>
              <select
                id="act-target-type"
                value={targetType}
                onChange={(e) => setTargetType(e.target.value as ActivityTargetType)}
                className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm cursor-pointer"
              >
                <option value="all">Seluruh Pegawai (Per Individu)</option>
                <option value="all_teams">Seluruh Tim Kerja (Per Tim)</option>
                <option value="team">Satu Tim Kerja</option>
                <option value="user">Pegawai Tertentu</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="act-priority">Prioritas</Label>
              <select
                id="act-priority"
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
              <Label htmlFor="act-team">Pilih Tim Kerja</Label>
              <select
                id="act-team"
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
              <Label htmlFor="act-user">Pilih Pegawai</Label>
              <select
                id="act-user"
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
            <Label htmlFor="act-due">Tenggat Waktu (Opsional)</Label>
            <Input
              id="act-due"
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

      {/* Dialog Update Status, Catatan & Tautan Bukti */}
      <Dialog
        open={statusModal !== null}
        onClose={() => setStatusModal(null)}
        title="Perbarui Progres & Bukti Tindak Lanjut"
        description={statusModal?.title || ''}
      >
        <form onSubmit={handleUpdateStatus} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="act-status">Status Pengerjaan</Label>
            <select
              id="act-status"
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
            <Label htmlFor="act-note">Catatan Tindak Lanjut (Opsional)</Label>
            <textarea
              id="act-note"
              rows={3}
              value={progressNote}
              onChange={(e) => setProgressNote(e.target.value)}
              placeholder="Contoh: Survei sudah diisi / dokumen sudah diunggah ke folder Drive ZI 2026..."
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61]"
            />
          </div>

          {nextStatus === 'done' && (
            <div
              className={`rounded-xl px-3 py-2 text-[12px] ring-1 ${
                hasEvidence
                  ? 'bg-[#DDF1EC]/60 text-[#0A6E61] ring-[#0A6E61]/25'
                  : 'bg-amber-50 text-amber-900 ring-amber-200'
              }`}
            >
              {hasEvidence
                ? 'Bukti penyelesaian sudah siap. Anda dapat menyimpan status Selesai.'
                : 'Wajib melampirkan minimal salah satu (Tautan Bukti atau Foto Bukti) sebelum menandai tugas selesai.'}
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="act-evidence">
              Tautan Bukti / Dokumen {nextStatus === 'done' ? '(Wajib isi link atau foto)' : '(Opsional)'}
            </Label>
            <Input
              id="act-evidence"
              type="url"
              value={evidenceUrl}
              onChange={(e) => setEvidenceUrl(e.target.value)}
              placeholder="https://drive.google.com/..."
              className="h-11"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="act-evidence-photo">
              Foto Bukti {nextStatus === 'done' ? '(Wajib isi foto atau link, otomatis dikompresi)' : '(Opsional, otomatis dikompresi)'}
            </Label>
            {evidencePreviewUrl ? (
              <div className="relative rounded-xl border border-[#E6E6E6] bg-[#FAFAFA] p-2.5 flex items-center gap-3">
                <a
                  href={evidencePreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block size-16 rounded-lg overflow-hidden ring-1 ring-black/10 shrink-0"
                >
                  <img
                    src={evidencePreviewUrl}
                    alt="Pratinjau foto bukti"
                    className="size-full object-cover"
                  />
                </a>
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-[12.5px] font-semibold text-[#1C1C1C] truncate">
                    {evidenceFile ? evidenceFile.name : 'Foto bukti terlampir'}
                  </p>
                  {evidenceCompressInfo ? (
                    <p className="text-[11.5px] text-[#0A6E61] font-medium">
                      {evidenceCompressInfo}
                    </p>
                  ) : (
                    <p className="text-[11.5px] text-[#6B6B6B]">
                      Format terkompresi ringan (maks 1280px WebP)
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEvidenceFile(null);
                    setEvidencePreviewUrl(null);
                    setEvidenceCompressInfo(null);
                    setRemoveExistingImage(true);
                  }}
                  aria-label="Hapus foto bukti"
                  className="size-9 rounded-lg hover:bg-red-50 text-red-700 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <XMarkIcon className="size-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <label
                htmlFor="act-evidence-photo"
                className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#CCCCCC] bg-[#FAFAFA] hover:bg-[#F3F8F7] hover:border-[#0A6E61] px-4 py-4 text-center cursor-pointer transition-colors"
              >
                <PhotoIcon className="size-6 text-[#0A6E61]" aria-hidden="true" />
                <span className="text-[13px] font-semibold text-[#1C1C1C]">
                  {compressingImage ? 'Mengompresi foto...' : 'Pilih Foto Bukti (JPG / PNG / WebP)'}
                </span>
                <span className="text-[11.5px] text-[#6B6B6B]">
                  Foto otomatis diperkecil &amp; dikompresi WebP agar hemat ruang server
                </span>
                <input
                  id="act-evidence-photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleSelectEvidencePhoto}
                  disabled={compressingImage}
                  className="sr-only"
                />
              </label>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#E6E6E6]">
            <Button type="button" variant="outline" onClick={() => setStatusModal(null)}>
              Batal
            </Button>
            <Button type="submit" disabled={updatingStatus || compressingImage || missingRequiredEvidence}>
              {updatingStatus
                ? 'Menyimpan...'
                : nextStatus === 'done'
                  ? 'Simpan & Tandai Selesai'
                  : 'Simpan Progres'}
            </Button>
          </div>
        </form>
      </Dialog>

      <ConfirmDialog
        open={deleteTarget !== null}
        title={`Hapus Penugasan "${deleteTarget?.title ?? ''}"?`}
        description="Penugasan ini beserta progres seluruh penerima akan dihapus permanen."
        confirmLabel="Ya, Hapus"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </SubpageLayout>
  );
}
