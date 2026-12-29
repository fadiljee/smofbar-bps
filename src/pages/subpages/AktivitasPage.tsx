import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ExternalLink as ArrowTopRightOnSquareIcon,
  CalendarDays as CalendarDaysIcon,
  CheckCircle2 as CheckCircleIcon,
  Clock as ClockIcon,
  AlertTriangle as ExclamationTriangleIcon,
  Image as PhotoIcon,
  Users as UserGroupIcon,
  User as UserIcon,
  Users as UsersIcon,
  X as XMarkIcon,
} from 'lucide-react';
import { ApiErrorCard, CardGridSkeleton, SubpageLayout } from '../../components';
import { TaskAlertBanner } from '../../components/common/TaskNotificationCenter';
import { Badge, PriorityBadge, StatusBadge, type StatusBadgeKind } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Dialog } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { SelectField } from '../../components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Textarea } from '../../components/ui/textarea';
import { FloatingToast } from '../../components/ui/toast';
import { useAuth } from '../../context/AuthContext';
import { useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import { formatShortDateId } from '../../lib/format';
import { compressImageFile, formatFileSize } from '../../lib/imageCompress';
import { safeHref } from '../../lib/utils';
import {
  ActivityStatus,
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

const STATUS_STYLE: Record<ActivityStatus, { label: string; kind: StatusBadgeKind }> = {
  open: { label: 'Baru', kind: 'draft' },
  in_progress: { label: 'Dikerjakan', kind: 'in_progress' },
  done: { label: 'Selesai', kind: 'completed' },
};

export function AktivitasPage(props: PageNavigationProps) {
  const { isHead, isSuperAdmin } = useAuth();
  const isHeadOnly = isHead && !isSuperAdmin;

  const [scopeTab, setScopeTab] = useState<'all' | 'mine'>(isHeadOnly ? 'all' : 'mine');
  const [toast, setToast] = useState<{ kind: 'success' | 'error'; message: string } | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | ActivityStatus>('all');
  const [alertDismissed, setAlertDismissed] = useState(false);
  const [search, setSearch] = useState('');

  const queryPath = isHeadOnly && scopeTab === 'all' ? '/api/activities' : '/api/activities?mine=1';
  const activitiesRes = useApiQuery<ActivitiesResponse>(queryPath);

  const [statusModal, setStatusModal] = useState<ApiActivity | null>(null);
  const [quickBusyId, setQuickBusyId] = useState<number | null>(null);

  const evidenceBlobUrlRef = useRef<string | null>(null);
  const [nextStatus, setNextStatus] = useState<ActivityStatus>('in_progress');
  const [progressNote, setProgressNote] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState('');
  const [evidenceFile, setEvidenceFile] = useState<File | null>(null);
  const [evidencePreviewUrl, setEvidencePreviewUrl] = useState<string | null>(null);
  const [evidenceCompressInfo, setEvidenceCompressInfo] = useState<string | null>(null);
  const [removeExistingImage, setRemoveExistingImage] = useState(false);
  const [compressingImage, setCompressingImage] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const revokeEvidenceBlob = () => {
    if (evidenceBlobUrlRef.current) {
      URL.revokeObjectURL(evidenceBlobUrlRef.current);
      evidenceBlobUrlRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      revokeEvidenceBlob();
    };
  }, []);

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
      if (statusFilter === 'active') {
        if (effective === 'done') return false;
      } else if (statusFilter !== 'all' && effective !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.description ?? '').toLowerCase().includes(q) ||
        (item.target_team?.name ?? '').toLowerCase().includes(q) ||
        (item.target_user?.name ?? '').toLowerCase().includes(q)
      );
    });
  }, [allItems, statusFilter, search]);

  const closeStatusModal = () => {
    revokeEvidenceBlob();
    setStatusModal(null);
  };

  const openStatusModal = (item: ApiActivity, preferred?: ActivityStatus) => {
    const current = getEffectiveStatus(item);
    if (current === 'done') return;
    revokeEvidenceBlob();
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
      revokeEvidenceBlob();
      const nextUrl = URL.createObjectURL(result.file);
      evidenceBlobUrlRef.current = nextUrl;
      setEvidenceFile(result.file);
      setRemoveExistingImage(false);
      setEvidencePreviewUrl(nextUrl);
      setEvidenceCompressInfo(
        `Dioptimasi otomatis: ${formatFileSize(result.originalBytes)} ke ${formatFileSize(result.compressedBytes)} (${result.width}x${result.height}px)`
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
      setToast({ kind: 'success', message: 'Status dan bukti tindak lanjut berhasil diperbarui.' });
      closeStatusModal();
      activitiesRes.refetch();
    } catch (err) {
      setToast({ kind: 'error', message: extractErrorMessage(err, 'Gagal memperbarui status.') });
    } finally {
      setUpdatingStatus(false);
    }
  };

  const renderTargetBadge = (item: ApiActivity) => {
    if (item.target_type === 'all') {
      return (
        <Badge variant="outline">
          <UsersIcon aria-hidden="true" className="size-3.5 text-[#526075]" />
          Seluruh Pegawai
        </Badge>
      );
    }
    if (item.target_type === 'all_teams') {
      return (
        <Badge variant="outline">
          <UserGroupIcon aria-hidden="true" className="size-3.5 text-[#526075]" />
          Seluruh Tim Kerja
        </Badge>
      );
    }
    if (item.target_type === 'team') {
      const label = item.target_team?.name
        ? `Tim ${item.target_team.name}`
        : `${item.recipients_total ?? 1} Tim Kerja`;
      return (
        <Badge variant="outline">
          <UserGroupIcon aria-hidden="true" className="size-3.5 text-[#526075]" />
          {label}
        </Badge>
      );
    }
    const label = item.target_user?.name ?? `${item.recipients_total ?? 1} Pegawai`;
    return (
      <Badge variant="outline">
        <UserIcon aria-hidden="true" className="size-3.5 text-[#526075]" />
        {label}
      </Badge>
    );
  };

  return (
    <SubpageLayout
      pageId="15"
      badgeText="Monitoring Kegiatan & Penugasan Pimpinan"
      title="Aktivitas"
      subtitle="Pantau arahan, penugasan kegiatan dari Kepala BPS, dan progres tindak lanjut Anda maupun tim kerja."
      {...props}
    >
      {toast && (
        <FloatingToast
          variant={toast.kind === 'error' ? 'destructive' : 'success'}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}

      {myActiveCount > 0 && !alertDismissed && (
        <TaskAlertBanner
          tone={
            allItems.some(
              (i) => i.is_assigned_to_me && getEffectiveStatus(i) !== 'done' && i.priority === 'mendesak'
            )
              ? 'urgent'
              : 'brand'
          }
          title={`Anda memiliki ${myActiveCount} penugasan aktif`}
          description="Status progres dicatat tersendiri untuk akun atau tim Anda. Tandai Dikerjakan saat mulai atau langsung klik Tandai Selesai jika sudah beres."
          primaryLabel={isHeadOnly && scopeTab !== 'mine' ? 'Lihat Penugasan Saya' : 'Filter Belum Selesai'}
          onPrimary={() => {
            if (isHeadOnly && scopeTab !== 'mine') {
              setScopeTab('mine');
            } else {
              setStatusFilter('active');
            }
          }}
          secondaryLabel={statusFilter !== 'all' ? 'Tampilkan Semua' : undefined}
          onSecondary={statusFilter !== 'all' ? () => setStatusFilter('all') : undefined}
          onClose={() => setAlertDismissed(true)}
          className="w-full shadow-xs"
        />
      )}

      <section
        aria-label="Filter aktivitas dan penugasan"
        className="rounded-[24px] bg-white p-4 shadow-xs ring-1 ring-black/6 flex flex-col lg:flex-row lg:items-center justify-between gap-3 w-full"
      >
        <div className="flex flex-wrap items-center gap-2">
          {isHeadOnly && (
            <Tabs value={scopeTab} onValueChange={(v) => setScopeTab(v as 'all' | 'mine')}>
              <TabsList aria-label="Cakupan aktivitas">
                <TabsTrigger
                  value="mine"
                  className="relative overflow-hidden data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:ring-0"
                >
                  {scopeTab === 'mine' && (
                    <motion.span
                      layoutId="aktivitas-scope-pill"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-xs ring-1 ring-[#0B63CE]/15"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>Penugasan Saya</span>
                    {myActiveCount > 0 && (
                      <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#C81E1E] text-white text-[12px] font-semibold tabular-nums leading-none">
                        {myActiveCount}
                      </span>
                    )}
                  </span>
                </TabsTrigger>
                <TabsTrigger
                  value="all"
                  className="relative overflow-hidden data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:ring-0"
                >
                  {scopeTab === 'all' && (
                    <motion.span
                      layoutId="aktivitas-scope-pill"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-xs ring-1 ring-[#0B63CE]/15"
                    />
                  )}
                  <span className="relative z-10">Semua Aktivitas</span>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          )}

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['all', 'Semua Status'],
                ['active', 'Belum Selesai'],
                ['open', 'Baru'],
                ['in_progress', 'Dikerjakan'],
                ['done', 'Selesai'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                aria-pressed={statusFilter === val}
                onClick={() => setStatusFilter(val)}
                className={`min-h-11 sm:min-h-10 px-3 rounded-xl text-[12.5px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] ${
                  statusFilter === val
                    ? 'bg-[#E8F3FF] text-[#0A58CA] ring-1 ring-[#0B63CE]/30'
                    : 'bg-[#F4F7FB] text-[#334155] hover:bg-[#E2E8F0]'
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
          />
        </div>
      </section>

      <div className="w-full min-h-[320px] overflow-x-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${scopeTab}-${statusFilter}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            {activitiesRes.loading && <CardGridSkeleton count={4} cols={2} pills={3} />}
            {activitiesRes.error && (
              <ApiErrorCard message={activitiesRes.error} onRetry={activitiesRes.refetch} />
            )}

            {!activitiesRes.loading && !activitiesRes.error && filteredItems.length === 0 && (
              <article className="card py-12 text-center space-y-3 w-full">
                <p className="text-[15px] font-semibold text-[#0F172A]">
                  {scopeTab === 'mine'
                    ? 'Belum ada penugasan untuk Anda atau tim Anda.'
                    : 'Belum ada aktivitas monitoring yang tercatat.'}
                </p>
                <p className="text-[13px] text-[#526075] max-w-md mx-auto">
                  Penugasan dari Kepala BPS akan langsung muncul di halaman ini.
                </p>
              </article>
            )}

            {!activitiesRes.loading && !activitiesRes.error && filteredItems.length > 0 && (
              <section
                aria-label="Daftar tugas dan penugasan"
                className="space-y-3 w-full min-h-[220px]"
              >
          <div className="px-1 flex items-center justify-between gap-2">
            <p className="text-[13px] font-semibold text-[#0F172A]">
              Daftar Penugasan{' '}
              <span className="font-medium text-[#526075] tabular-nums">
                ({filteredItems.length})
              </span>
            </p>
            <span className="text-[12.5px] font-medium text-[#526075] tabular-nums">
              {filteredItems.filter((i) => getEffectiveStatus(i) !== 'done').length} aktif ·{' '}
              {filteredItems.filter((i) => getEffectiveStatus(i) === 'done').length} selesai
            </span>
          </div>

          <ul className="space-y-3">
            {filteredItems.map((item) => {
              const effectiveStatus = getEffectiveStatus(item);
              const sBadge = STATUS_STYLE[effectiveStatus];
              const myRec = item.my_recipient;
              const isAssigned = item.is_assigned_to_me && !item.closed_manually;
              const isActiveForMe = isAssigned && effectiveStatus !== 'done';
              const totalRec = item.recipients_total ?? 0;
              const doneRec = item.recipients_done ?? 0;
              const displayNote = myRec?.progress_note ?? item.progress_note;
              const rawEvidence = myRec?.evidence_url ?? item.evidence_url;
              const rawEvidenceImage = myRec?.evidence_image_url ?? item.evidence_image_url;
              const safeEvidence = rawEvidence ? safeHref(rawEvidence) : '#';
              const safeEvidenceImage = rawEvidenceImage ? safeHref(rawEvidenceImage) : '#';
              const isBusy = quickBusyId === item.id;

              return (
                <li
                  key={item.id}
                  className={`rounded-[20px] bg-white p-5 shadow-xs ring-1 transition-[border-color,box-shadow] ${
                    isActiveForMe
                      ? 'ring-black/8 hover:shadow-sm'
                      : 'ring-black/6 hover:ring-black/12'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <StatusBadge status={sBadge.kind}>{sBadge.label}</StatusBadge>
                      <PriorityBadge priority={item.priority} />
                      {renderTargetBadge(item)}
                      {totalRec > 1 && (
                        <Badge variant="secondary" className="tabular-nums">
                          Progres: {doneRec}/{totalRec} selesai
                        </Badge>
                      )}
                      {item.closed_manually && (
                        <Badge variant="secondary">Ditutup Pimpinan</Badge>
                      )}
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#526075] tabular-nums shrink-0">
                      <CalendarDaysIcon aria-hidden="true" className="size-3.5 shrink-0" />
                      {formatShortDateId(item.due_date, 'Tanpa tenggat')}
                    </span>
                  </div>

                  <div className="mt-3 space-y-1">
                    <h2
                      className={`text-[16px] font-semibold leading-snug break-words ${
                        effectiveStatus === 'done'
                          ? 'text-[#526075] line-through decoration-[#94A3B8]'
                          : 'text-[#0F172A]'
                      }`}
                    >
                      {item.title}
                    </h2>
                    {item.description && (
                      <p className="text-[13.5px] text-[#334155] leading-relaxed line-clamp-2 break-words">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {myRec?.revision_note && (
                    <div className="mt-3 rounded-xl bg-[#FEF5D2] px-3.5 py-2.5 text-[12.5px] text-[#92400E] ring-1 ring-[#F59E0B]/40 flex items-start gap-2">
                      <ExclamationTriangleIcon className="size-4 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold">Perlu Revisi Pimpinan:</strong>{' '}
                        {myRec.revision_note}
                      </span>
                    </div>
                  )}

                  <div className="mt-4 pt-3.5 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-[#526075] min-w-0">
                      <span className="inline-flex items-center gap-1.5">
                        <ClockIcon aria-hidden="true" className="size-3.5 shrink-0" />
                        <span>
                          Pemberi:{' '}
                          <strong className="font-medium text-[#0F172A]">{item.creator_name}</strong>
                        </span>
                      </span>

                      {effectiveStatus === 'done' && (myRec?.completed_by_name || item.completed_by_name) && (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#0A58CA]">
                          <CheckCircleIcon aria-hidden="true" className="size-3.5 shrink-0" />
                          Diselesaikan oleh {myRec?.completed_by_name ?? item.completed_by_name}
                          {(myRec?.completed_at ?? item.completed_at)
                            ? ` (${formatShortDateId(myRec?.completed_at ?? item.completed_at)})`
                            : ''}
                        </span>
                      )}

                      {displayNote && (
                        <span className="text-[#334155] truncate max-w-md" title={displayNote}>
                          Catatan: <span className="text-[#0F172A]">{displayNote}</span>
                        </span>
                      )}

                      {safeEvidence !== '#' && (
                        <a
                          href={safeEvidence}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#0A58CA] hover:underline"
                        >
                          <ArrowTopRightOnSquareIcon className="size-3.5" aria-hidden="true" />
                          <span>Tautan Bukti</span>
                        </a>
                      )}

                      {safeEvidenceImage !== '#' && (
                        <a
                          href={safeEvidenceImage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#0A58CA] hover:underline"
                        >
                          <PhotoIcon className="size-3.5" aria-hidden="true" />
                          <span>Foto Bukti</span>
                        </a>
                      )}
                    </div>

                    {isAssigned && effectiveStatus !== 'done' && (
                      <div className="flex flex-wrap items-center gap-2 shrink-0 justify-end">
                        {effectiveStatus === 'open' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleQuickStatus(item, 'in_progress')}
                            className="btn-white min-h-11 sm:min-h-9 px-3.5 text-[12.5px] cursor-pointer disabled:opacity-60"
                          >
                            Dikerjakan
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openStatusModal(item, 'done')}
                          className="btn-brand min-h-11 sm:min-h-9 px-3.5 gap-1.5 text-[12.5px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] focus-visible:ring-offset-2"
                        >
                          <CheckCircleIcon aria-hidden="true" className="size-4" />
                          <span>Tandai Selesai</span>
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
          </motion.div>
        </AnimatePresence>
      </div>

      <Dialog
        open={statusModal !== null}
        onClose={closeStatusModal}
        title="Perbarui Progres & Bukti Tindak Lanjut"
        description={statusModal?.title || ''}
        footer={
          <>
            <Button type="button" variant="outline" onClick={closeStatusModal}>
              Batal
            </Button>
            <Button
              type="submit"
              form="activity-status-form"
              disabled={updatingStatus || compressingImage || missingRequiredEvidence}
            >
              {updatingStatus
                ? 'Menyimpan...'
                : nextStatus === 'done'
                  ? 'Simpan & Tandai Selesai'
                  : 'Simpan Progres'}
            </Button>
          </>
        }
      >
        <form id="activity-status-form" onSubmit={handleUpdateStatus} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="act-status">Status Pengerjaan</Label>
            <SelectField
              id="act-status"
              value={nextStatus}
              onValueChange={(v) => setNextStatus(v as ActivityStatus)}
              options={[
                { value: 'open', label: 'Baru (Belum Dikerjakan)' },
                { value: 'in_progress', label: 'Sedang Dikerjakan' },
                { value: 'done', label: 'Selesai' },
              ]}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="act-note">Catatan Tindak Lanjut (Opsional)</Label>
            <Textarea
              id="act-note"
              rows={3}
              value={progressNote}
              onChange={(e) => setProgressNote(e.target.value)}
              placeholder="Contoh: Survei sudah diisi atau dokumen sudah diunggah ke Drive ZI 2026"
            />
          </div>

          <div className="min-h-[44px] flex items-center">
            {nextStatus === 'done' ? (
              <div
                className={`w-full rounded-xl px-3 py-2 text-[12px] ring-1 ${
                  hasEvidence
                    ? 'bg-[#E8F3FF] text-[#0A58CA] ring-[#0B63CE]/25'
                    : 'bg-[#FEF5D2] text-[#92400E] ring-[#F59E0B]/40'
                }`}
              >
                {hasEvidence
                  ? 'Bukti penyelesaian sudah siap. Anda dapat menyimpan status Selesai.'
                  : 'Wajib melampirkan minimal salah satu (Tautan Bukti atau Foto Bukti) sebelum menandai tugas selesai.'}
              </div>
            ) : (
              <p className="text-[12px] text-[#526075]">
                Bukti tautan atau foto bersifat opsional selama status belum Selesai.
              </p>
            )}
          </div>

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
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="act-evidence-photo">
              Foto Bukti {nextStatus === 'done' ? '(Wajib isi foto atau link, otomatis dikompresi)' : '(Opsional, otomatis dikompresi)'}
            </Label>
            {evidencePreviewUrl ? (
              <div className="relative rounded-xl border border-[#DCE5F0] bg-[#F4F7FB] p-2.5 flex items-center gap-3">
                <a
                  href={evidencePreviewUrl.startsWith('blob:') ? evidencePreviewUrl : safeHref(evidencePreviewUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block size-16 rounded-lg overflow-hidden ring-1 ring-black/10 shrink-0"
                >
                  <img
                    src={evidencePreviewUrl}
                    width={64}
                    height={64}
                    alt="Pratinjau foto bukti"
                    className="size-full object-cover"
                  />
                </a>
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-[12.5px] font-semibold text-[#0F172A] truncate">
                    {evidenceFile ? evidenceFile.name : 'Foto bukti terlampir'}
                  </p>
                  {evidenceCompressInfo ? (
                    <p className="text-[12px] text-[#0A58CA] font-medium">
                      {evidenceCompressInfo}
                    </p>
                  ) : (
                    <p className="text-[12px] text-[#526075]">
                      Format terkompresi ringan (maks 1280px WebP)
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    revokeEvidenceBlob();
                    setEvidenceFile(null);
                    setEvidencePreviewUrl(null);
                    setEvidenceCompressInfo(null);
                    setRemoveExistingImage(true);
                  }}
                  aria-label="Hapus foto bukti"
                  className="size-10 rounded-lg hover:bg-[#FEF2F2] text-[#B91C1C] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <XMarkIcon className="size-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <label
                htmlFor="act-evidence-photo"
                className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#7A8CA3] bg-[#F4F7FB] hover:bg-[#E8F3FF] hover:border-[#0B63CE] px-4 py-4 text-center cursor-pointer transition-colors"
              >
                <PhotoIcon className="size-6 text-[#0A58CA]" aria-hidden="true" />
                <span className="text-[13px] font-semibold text-[#0F172A]">
                  {compressingImage ? 'Mengompresi foto...' : 'Pilih Foto Bukti (JPG / PNG / WebP)'}
                </span>
                <span className="text-[12px] text-[#526075]">
                  Foto otomatis diperkecil dan dikompresi WebP agar hemat ruang server
                </span>
                <input
                  id="act-evidence-photo"
                  type="file"
                  aria-label="Upload foto bukti"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleSelectEvidencePhoto}
                  disabled={compressingImage}
                  className="sr-only"
                />
              </label>
            )}
          </div>
        </form>
      </Dialog>
    </SubpageLayout>
  );
}
