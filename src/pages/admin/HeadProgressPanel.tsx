import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowTopRightOnSquareIcon,
  CheckCircleIcon,
  PhotoIcon,
  TrophyIcon,
} from '@heroicons/react/24/outline';
import { useApiQuery } from '../../hooks/useApiQuery';
import type { ApiActivity, ApiFastestCompletion } from '../../types/api';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Dialog } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Skeleton } from '../../components/ui/skeleton';

interface ActivitiesResponse {
  data: ApiActivity[];
}

interface FastestResponse {
  data: ApiFastestCompletion[];
  filters?: {
    activities: { id: number; title: string }[];
    teams: { id: number; code: string; name: string }[];
  };
}

interface LightboxState {
  url: string;
  name: string;
  title: string;
  completedAt: string | null;
}

const AVATAR_PALETTE = [
  'bg-[#DDF1EC] text-[#0A6E61]',
  'bg-[#E6F4F1] text-[#085E53]',
  'bg-[#EFEFEF] text-[#1C1C1C]',
  'bg-[#E5E7EB] text-[#374151]',
];

function avatarFallbackColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) | 0;
  }
  return AVATAR_PALETTE[Math.abs(hash) % AVATAR_PALETTE.length];
}

function getInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'P'
  );
}

function formatDuration(seconds: number): string {
  if (seconds < 60) return `${Math.max(1, seconds)} dtk`;
  const mins = Math.floor(seconds / 60);
  if (mins < 60) return `${mins} mnt`;
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (hours < 24) return remMins > 0 ? `${hours}j ${remMins}m` : `${hours} jam`;
  const days = Math.floor(hours / 24);
  const remHours = hours % 24;
  return remHours > 0 ? `${days}h ${remHours}j` : `${days} hari`;
}

function formatDeltaFromFirst(seconds: number, firstSeconds: number): string | null {
  const diff = seconds - firstSeconds;
  if (diff <= 0) return null;
  return `+${formatDuration(diff)} dari #1`;
}

function formatDateTime(iso: string | null): string {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function CrownSvg({ className = 'size-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 18h18v2H3v-2Zm0-2L1.5 7.5 7 11l5-6 5 6 5.5-3.5L21 16H3Z" />
    </svg>
  );
}

export const HeadProgressPanel: React.FC = () => {
  const activitiesRes = useApiQuery<ActivitiesResponse>('/api/activities');
  const activities = activitiesRes.data?.data ?? [];

  const [selectedActivityId, setSelectedActivityId] = useState<string>('');
  const [teamId, setTeamId] = useState('');
  const [search, setSearch] = useState('');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    if (!selectedActivityId && activities.length > 0) {
      const preferred =
        activities.find((a) => (a.recipients_done ?? 0) > 0) ?? activities[0];
      setSelectedActivityId(String(preferred.id));
    }
  }, [activities, selectedActivityId]);

  const selectedActivity = useMemo(
    () => activities.find((a) => String(a.id) === selectedActivityId) ?? null,
    [activities, selectedActivityId]
  );

  const queryUrl = useMemo(() => {
    if (!selectedActivityId) return null;
    const params = new URLSearchParams();
    params.set('limit', '100');
    params.set('activity_id', selectedActivityId);
    if (teamId) params.set('team_id', teamId);
    if (search.trim()) params.set('search', search.trim());
    return `/api/activities/fastest?${params.toString()}`;
  }, [selectedActivityId, teamId, search]);

  const res = useApiQuery<FastestResponse>(queryUrl);
  const items = res.data?.data ?? [];
  const teamOptions = res.data?.filters?.teams ?? [];

  const first = items[0] ?? null;
  const second = items[1] ?? null;
  const third = items[2] ?? null;
  const restItems = items.slice(3);
  const firstDuration = first?.duration_seconds ?? 0;

  const totalRec = selectedActivity?.recipients_total ?? 0;
  const doneRec = selectedActivity?.recipients_done ?? 0;
  const pct = totalRec > 0 ? Math.round((doneRec / totalRec) * 100) : 0;

  const openLightbox = (item: ApiFastestCompletion) => {
    if (!item.evidence_image_url) return;
    setLightbox({
      url: item.evidence_image_url,
      name: item.completed_by_name,
      title: item.title,
      completedAt: item.completed_at,
    });
  };

  const renderPodiumColumn = (
    item: ApiFastestCompletion | null,
    rank: 1 | 2 | 3
  ) => {
    const config = {
      1: {
        pedestalLabel: '1st',
        pedestalCls:
          'h-14 bg-gradient-to-b from-[#0d8274] via-[#0b7366] to-[#085e53] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]',
        cardCls:
          'bg-gradient-to-b from-[#DDF1EC]/65 via-white to-white border-[#0A6E61]/30 pt-5 pb-4',
        avatarRing: 'ring-4 ring-[#0A6E61]/25 size-16 sm:size-20',
        avatarBg: 'bg-[#0A6E61] text-white',
        scoreCls: 'text-[#0A6E61]',
        badgeBg: '',
      },
      2: {
        pedestalLabel: '2nd',
        pedestalCls: 'h-10 bg-[#1C1C1C] text-white',
        cardCls:
          'bg-gradient-to-b from-[#F5F8F7] to-white border-[#E6E6E6] pt-5 pb-4',
        avatarRing: 'ring-4 ring-[#DDF1EC] size-14 sm:size-16',
        avatarBg: 'bg-[#1C1C1C] text-white',
        scoreCls: 'text-[#1C1C1C]',
        badgeBg: 'bg-[#1C1C1C] text-white ring-2 ring-white',
      },
      3: {
        pedestalLabel: '3rd',
        pedestalCls: 'h-8 bg-[#E6E6E6] text-[#1C1C1C]',
        cardCls:
          'bg-gradient-to-b from-[#FAFAFA] to-white border-[#E6E6E6] pt-5 pb-4',
        avatarRing: 'ring-4 ring-[#EFEFEF] size-14 sm:size-16',
        avatarBg: 'bg-[#DDF1EC] text-[#0A6E61]',
        scoreCls: 'text-[#3D3D3D]',
        badgeBg: 'bg-[#525252] text-white ring-2 ring-white',
      },
    }[rank];

    if (!item) {
      return (
        <div key={`empty-${rank}`} className="flex flex-col justify-end">
          <div className="rounded-t-2xl border border-dashed border-[#E6E6E6] bg-[#FAFAFA]/70 px-3 py-8 text-center">
            <div className="size-12 mx-auto rounded-full bg-[#EFEFEF] flex items-center justify-center text-[12px] font-bold text-[#9B9B9B]">
              #{rank}
            </div>
            <p className="mt-2 text-[12px] text-[#9B9B9B]">Menunggu</p>
          </div>
          <div
            className={`rounded-b-xl flex items-center justify-center font-bold text-[13px] tracking-wide ${config.pedestalCls} opacity-45`}
          >
            {config.pedestalLabel}
          </div>
        </div>
      );
    }

    const delta =
      rank > 1 ? formatDeltaFromFirst(item.duration_seconds, firstDuration) : null;

    return (
      <div key={item.id} className="flex flex-col justify-end min-w-0">
        <div
          className={`rounded-t-2xl border border-b-0 px-2.5 sm:px-4 flex flex-col items-center text-center gap-2 shadow-2xs ${config.cardCls}`}
        >
          {rank === 1 && (
            <CrownSvg className="size-5 sm:size-6 text-[#0A6E61] -mb-1" />
          )}

          {/* Avatar Foto Profil User */}
          <div className="relative">
            <div
              className={`rounded-full overflow-hidden font-bold text-base sm:text-lg flex items-center justify-center shrink-0 ${config.avatarRing} ${config.avatarBg}`}
            >
              {item.completed_by_avatar_url ? (
                <img
                  src={item.completed_by_avatar_url}
                  alt={item.completed_by_name}
                  className="size-full object-cover"
                />
              ) : (
                getInitials(item.completed_by_name)
              )}
            </div>
            {rank > 1 && (
              <span
                className={`absolute -top-1 -left-1 size-6 rounded-full text-[11px] font-bold flex items-center justify-center tabular-nums ${config.badgeBg}`}
              >
                {rank}
              </span>
            )}
          </div>

          <div className="min-w-0 w-full space-y-0.5">
            <p
              className="text-[13px] sm:text-[14.5px] font-bold text-[#1C1C1C] truncate"
              title={item.completed_by_name}
            >
              {item.completed_by_name}
            </p>
            <p className="text-[11px] text-[#6B6B6B] truncate">
              {item.target_team_name
                ? `Tim ${item.target_team_name}`
                : item.completed_by_nip
                  ? `NIP ${item.completed_by_nip}`
                  : 'Pegawai BPS'}
            </p>
          </div>

          {/* Bukti ringkas */}
          {(item.evidence_url || item.evidence_image_url) && (
            <div className="flex items-center justify-center gap-1.5 flex-wrap">
              {item.evidence_url && (
                <a
                  href={item.evidence_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Buka tautan bukti"
                  className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#0A6E61] ring-1 ring-black/8 hover:bg-[#DDF1EC]/60"
                >
                  <ArrowTopRightOnSquareIcon className="size-3" aria-hidden="true" />
                  <span>Link</span>
                </a>
              )}
              {item.evidence_image_url && (
                <button
                  type="button"
                  onClick={() => openLightbox(item)}
                  title="Lihat foto bukti"
                  className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#0A6E61] ring-1 ring-black/8 hover:bg-[#DDF1EC]/60 cursor-pointer"
                >
                  <PhotoIcon className="size-3" aria-hidden="true" />
                  <span>Foto</span>
                </button>
              )}
            </div>
          )}

          {/* Durasi */}
          <div className="pt-0.5">
            <p className={`font-display text-[14px] sm:text-[15px] font-bold tabular-nums ${config.scoreCls}`}>
              {formatDuration(item.duration_seconds)}
            </p>
            {delta && (
              <p className="text-[10.5px] text-[#6B6B6B] tabular-nums">{delta}</p>
            )}
          </div>
        </div>

        {/* Pedestal Bar */}
        <div
          className={`rounded-b-2xl flex items-center justify-center font-display font-bold text-[13px] sm:text-[14px] tracking-wide ${config.pedestalCls}`}
        >
          {config.pedestalLabel}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      <Card className="rounded-[20px] border-[#E6E6E6] bg-white shadow-none">
        <CardHeader className="gap-4 border-b border-[#E6E6E6]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="font-display flex items-center gap-2 text-[#1C1C1C]">
                <TrophyIcon className="size-5 text-[#0A6E61]" aria-hidden="true" />
                <span>Papan Peringkat Penyelesaian Tugas</span>
              </CardTitle>
              <CardDescription>
                Pilih 1 penugasan untuk melihat podium pemenang dan peringkat penyelesaian tercepat.
              </CardDescription>
            </div>
            {selectedActivity && totalRec > 0 && (
              <div className="shrink-0 rounded-xl bg-[#DDF1EC]/75 px-3.5 py-2 text-right ring-1 ring-[#0A6E61]/15">
                <p className="text-[11px] font-medium text-[#0A6E61]">Progres Tugas</p>
                <p className="text-[15px] font-bold text-[#0A6E61] tabular-nums">
                  {doneRec} / {totalRec} selesai ({pct}%)
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
            <div className="md:col-span-6">
              <select
                aria-label="Pilih penugasan untuk papan peringkat"
                value={selectedActivityId}
                onChange={(e) => setSelectedActivityId(e.target.value)}
                disabled={activitiesRes.loading || activities.length === 0}
                className="w-full h-11 rounded-xl bg-[#F5F5F5] px-3 text-[13.5px] font-medium text-[#1C1C1C] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0A6E61] focus:bg-white focus:outline-none cursor-pointer"
              >
                {activities.length === 0 ? (
                  <option value="">Belum ada penugasan</option>
                ) : (
                  activities.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.title} ({a.recipients_done ?? 0}/{a.recipients_total ?? 0} selesai)
                    </option>
                  ))
                )}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                aria-label="Filter tim kerja"
                value={teamId}
                onChange={(e) => setTeamId(e.target.value)}
                className="w-full h-11 rounded-xl bg-[#F5F5F5] px-3 text-[13px] text-[#1C1C1C] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0A6E61] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="">Semua Tim Kerja</option>
                {teamOptions.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <Input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama atau NIP..."
                aria-label="Cari peserta di papan peringkat"
                className="h-11"
              />
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-5 sm:p-6 space-y-6 bg-[#FAFAFA]/60">
          {activitiesRes.loading || res.loading ? (
            <div className="space-y-4 max-w-3xl mx-auto">
              <div className="grid grid-cols-3 gap-3 items-end">
                <Skeleton className="h-52 rounded-2xl" />
                <Skeleton className="h-60 rounded-2xl" />
                <Skeleton className="h-48 rounded-2xl" />
              </div>
              <div className="space-y-2.5">
                {[0, 1, 2].map((i) => (
                  <Skeleton key={i} className="h-16 rounded-2xl" />
                ))}
              </div>
            </div>
          ) : !selectedActivity ? (
            <div className="py-12 text-center">
              <TrophyIcon className="size-10 mx-auto text-[#A3A3A3]" />
              <p className="mt-3 text-sm font-semibold text-[#1C1C1C]">
                Belum ada penugasan tersedia
              </p>
              <p className="mt-1 text-xs text-[#6B6B6B]">
                Buat penugasan di menu Aktivitas &amp; Penugasan untuk mulai melihat papan peringkat.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center">
              <TrophyIcon className="size-10 mx-auto text-[#A3A3A3]" />
              <p className="mt-3 text-sm font-semibold text-[#1C1C1C]">
                Belum ada yang menyelesaikan tugas ini
              </p>
              <p className="mt-1 text-xs text-[#6B6B6B]">
                Podium dan peringkat otomatis terisi begitu pegawai atau tim menandai selesai.
              </p>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-5">
              {/* Podium 2nd - 1st - 3rd */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <TrophyIcon className="size-4 text-[#0A6E61]" aria-hidden="true" />
                  <h3 className="font-display text-[14px] font-bold text-[#1C1C1C]">
                    Tercepat Menyelesaikan Tugas
                  </h3>
                </div>

                <div className="grid grid-cols-3 gap-2.5 sm:gap-4 items-end">
                  {renderPodiumColumn(second, 2)}
                  {renderPodiumColumn(first, 1)}
                  {renderPodiumColumn(third, 3)}
                </div>
              </div>

              {/* Daftar Peringkat #4 dst. */}
              {restItems.length > 0 && (
                <div className="space-y-2.5">
                  {restItems.map((item, idx) => {
                    const rank = idx + 4;
                    const delta = formatDeltaFromFirst(item.duration_seconds, firstDuration);

                    return (
                      <div
                        key={item.id}
                        className="rounded-[18px] bg-white px-4 py-3 border border-[#E6E6E6] flex items-center justify-between gap-3 hover:border-[#0A6E61]/40 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <span className="w-8 text-[14px] font-bold text-[#1C1C1C] tabular-nums shrink-0">
                            #{rank}
                          </span>

                          <div
                            className={`size-10 rounded-full overflow-hidden font-bold text-[12.5px] flex items-center justify-center shrink-0 ring-1 ring-black/8 ${avatarFallbackColor(
                              item.completed_by_name
                            )}`}
                          >
                            {item.completed_by_avatar_url ? (
                              <img
                                src={item.completed_by_avatar_url}
                                alt={item.completed_by_name}
                                className="size-full object-cover"
                              />
                            ) : (
                              getInitials(item.completed_by_name)
                            )}
                          </div>

                          <div className="min-w-0 flex-1 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <p className="text-[14px] font-semibold text-[#1C1C1C] truncate">
                                {item.completed_by_name}
                              </p>
                              {item.target_team_name && (
                                <span className="inline-flex items-center rounded-full bg-[#DDF1EC]/70 px-2 py-0.5 text-[10.5px] font-semibold text-[#0A6E61]">
                                  Tim {item.target_team_name}
                                </span>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11.5px] text-[#6B6B6B]">
                              <span className="inline-flex items-center gap-1">
                                <CheckCircleIcon className="size-3.5 text-[#0A6E61]" aria-hidden="true" />
                                {formatDateTime(item.completed_at)}
                              </span>
                              {item.evidence_url && (
                                <a
                                  href={item.evidence_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-semibold text-[#0A6E61] hover:underline"
                                >
                                  <ArrowTopRightOnSquareIcon className="size-3" aria-hidden="true" />
                                  <span>Tautan</span>
                                </a>
                              )}
                              {item.evidence_image_url && (
                                <button
                                  type="button"
                                  onClick={() => openLightbox(item)}
                                  className="inline-flex items-center gap-1 font-semibold text-[#0A6E61] hover:underline cursor-pointer"
                                >
                                  <PhotoIcon className="size-3" aria-hidden="true" />
                                  <span>Foto</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <p className="text-[14px] font-extrabold text-[#0A6E61] tabular-nums leading-tight">
                            {formatDuration(item.duration_seconds)}
                          </p>
                          {delta && (
                            <p className="text-[10.5px] text-[#6B6B6B] tabular-nums mt-0.5">
                              {delta}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Lightbox Modal Foto Bukti */}
      <Dialog
        open={lightbox !== null}
        onClose={() => setLightbox(null)}
        title={lightbox ? `Foto Bukti: ${lightbox.name}` : 'Foto Bukti'}
        description={
          lightbox
            ? `${lightbox.title} · Selesai ${formatDateTime(lightbox.completedAt)}`
            : ''
        }
      >
        {lightbox && (
          <div className="space-y-4">
            <div className="rounded-xl bg-[#F5F5F5] border border-[#E6E6E6] overflow-hidden flex items-center justify-center">
              <img
                src={lightbox.url}
                alt={`Foto bukti ${lightbox.name}`}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E6E6E6]">
              <a
                href={lightbox.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0A6E61] hover:underline"
              >
                <ArrowTopRightOnSquareIcon className="size-4" aria-hidden="true" />
                <span>Buka Ukuran Asli</span>
              </a>
              <Button variant="outline" onClick={() => setLightbox(null)}>
                Tutup
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
};
