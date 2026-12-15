import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowTopRightOnSquareIcon,
  CheckCircleIcon,
  ClockIcon,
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

const MEDAL_STYLE: Record<
  1 | 2 | 3,
  {
    label: string;
    badge: string;
    avatar: string;
    card: string;
    desktopOrder: string;
  }
> = {
  1: {
    label: 'Juara #1',
    badge: 'bg-amber-100 text-amber-900 ring-1 ring-amber-300',
    avatar: 'bg-[#0A6E61] text-white ring-4 ring-amber-200/80',
    card: 'bg-gradient-to-b from-[#DDF1EC]/85 to-white border-[#0A6E61]/45 shadow-sm sm:min-h-[212px]',
    desktopOrder: 'sm:order-2',
  },
  2: {
    label: 'Juara #2',
    badge: 'bg-slate-100 text-slate-800 ring-1 ring-slate-300',
    avatar: 'bg-slate-700 text-white ring-4 ring-slate-200',
    card: 'bg-[#FAFAFA] border-[#E2E8F0] sm:mt-5 sm:min-h-[192px]',
    desktopOrder: 'sm:order-1',
  },
  3: {
    label: 'Juara #3',
    badge: 'bg-orange-100 text-orange-900 ring-1 ring-orange-300',
    avatar: 'bg-amber-800 text-white ring-4 ring-orange-200',
    card: 'bg-[#FAFAFA] border-orange-200/80 sm:mt-7 sm:min-h-[184px]',
    desktopOrder: 'sm:order-3',
  },
};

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

  const topThree = items.slice(0, 3);
  const firstDuration = items[0]?.duration_seconds ?? 0;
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

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader className="gap-4 border-b border-[#E6E6E6]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <TrophyIcon className="size-5 text-[#0A6E61]" aria-hidden="true" />
                <span>Papan Peringkat Penyelesaian Tugas</span>
              </CardTitle>
              <CardDescription>
                Pilih 1 penugasan untuk melihat podium dan urutan penyelesaian tercepat.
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

        <CardContent className="p-5 space-y-6">
          {activitiesRes.loading || res.loading ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                <Skeleton className="h-44 rounded-2xl" />
                <Skeleton className="h-52 rounded-2xl" />
                <Skeleton className="h-40 rounded-2xl" />
              </div>
              <div className="space-y-2.5">
                {[0, 1, 2].map((i) => (
                  <Skeleton key={i} className="h-16 rounded-xl" />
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
                Peringkat otomatis terisi begitu pegawai atau tim menandai selesai.
              </p>
            </div>
          ) : (
            <>
              {/* Podium Bertingkat 2-1-3 (Desktop) / 1-2-3 (Mobile) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-stretch">
                {topThree.map((item, idx) => {
                  const rank = (idx + 1) as 1 | 2 | 3;
                  const medal = MEDAL_STYLE[rank];
                  const delta =
                    rank > 1 ? formatDeltaFromFirst(item.duration_seconds, firstDuration) : null;

                  return (
                    <div
                      key={item.id}
                      className={`rounded-2xl p-4 border flex flex-col justify-between gap-3.5 transition-shadow ${medal.card} ${medal.desktopOrder}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11.5px] font-bold tabular-nums ${medal.badge}`}
                        >
                          {medal.label}
                        </span>
                        <div className="text-right">
                          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[12px] font-bold text-[#0A6E61] ring-1 ring-[#0A6E61]/20 tabular-nums">
                            <ClockIcon className="size-3.5" aria-hidden="true" />
                            {formatDuration(item.duration_seconds)}
                          </span>
                          {delta && (
                            <p className="text-[10.5px] text-[#6B6B6B] mt-0.5 tabular-nums">
                              {delta}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          aria-hidden="true"
                          className={`size-11 rounded-full font-bold text-[13px] flex items-center justify-center shrink-0 ${medal.avatar}`}
                        >
                          {getInitials(item.completed_by_name)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[15px] font-bold text-[#1C1C1C] truncate">
                            {item.completed_by_name}
                          </p>
                          <p className="text-[12px] text-[#525252] truncate">
                            {item.target_team_name
                              ? `Tim ${item.target_team_name}`
                              : item.completed_by_nip
                                ? `NIP ${item.completed_by_nip}`
                                : formatDateTime(item.completed_at)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-black/5 text-[11.5px]">
                        <span className="text-[#6B6B6B] truncate">
                          {formatDateTime(item.completed_at)}
                        </span>
                        {(item.evidence_url || item.evidence_image_url) && (
                          <div className="flex items-center gap-2.5 shrink-0">
                            {item.evidence_url && (
                              <a
                                href={item.evidence_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-[#0A6E61] hover:underline"
                              >
                                <ArrowTopRightOnSquareIcon className="size-3.5" aria-hidden="true" />
                                <span>Tautan</span>
                              </a>
                            )}
                            {item.evidence_image_url && (
                              <button
                                type="button"
                                onClick={() => openLightbox(item)}
                                className="inline-flex items-center gap-1 font-semibold text-[#0A6E61] hover:underline cursor-pointer"
                              >
                                <PhotoIcon className="size-3.5" aria-hidden="true" />
                                <span>Foto</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Daftar Peringkat Lengkap */}
              <div className="rounded-2xl border border-[#E6E6E6] overflow-hidden divide-y divide-[#EFEFEF]">
                {items.map((item, idx) => {
                  const rank = idx + 1;
                  const delta =
                    rank > 1 ? formatDeltaFromFirst(item.duration_seconds, firstDuration) : null;
                  const rankBadgeClass =
                    rank === 1
                      ? 'bg-amber-100 text-amber-900 ring-1 ring-amber-300'
                      : rank === 2
                        ? 'bg-slate-100 text-slate-800 ring-1 ring-slate-300'
                        : rank === 3
                          ? 'bg-orange-100 text-orange-900 ring-1 ring-orange-300'
                          : 'bg-[#F0F0F0] text-[#525252]';

                  return (
                    <div
                      key={item.id}
                      className="p-3.5 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white hover:bg-[#FAFAFA] transition-colors"
                    >
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <div className="flex items-center gap-2 shrink-0 mt-0.5">
                          <span
                            className={`size-8 rounded-full font-bold text-[11.5px] tabular-nums flex items-center justify-center ${rankBadgeClass}`}
                          >
                            #{rank}
                          </span>
                          <span
                            aria-hidden="true"
                            className="size-9 rounded-full bg-[#DDF1EC] text-[#0A6E61] font-semibold text-[12px] flex items-center justify-center"
                          >
                            {getInitials(item.completed_by_name)}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-[14px] font-semibold text-[#1C1C1C]">
                              {item.completed_by_name}
                            </p>
                            {item.completed_by_nip && (
                              <span className="text-[11.5px] font-mono text-[#6B6B6B]">
                                NIP {item.completed_by_nip}
                              </span>
                            )}
                            {item.target_team_name && (
                              <span className="inline-flex items-center rounded-full bg-[#DDF1EC]/70 px-2 py-0.5 text-[11px] font-semibold text-[#0A6E61]">
                                Tim {item.target_team_name}
                              </span>
                            )}
                          </div>

                          {item.progress_note && (
                            <p className="text-[12.5px] text-[#525252]">
                              {item.progress_note}
                            </p>
                          )}

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] text-[#6B6B6B]">
                            <span className="inline-flex items-center gap-1">
                              <CheckCircleIcon className="size-3.5 text-[#0A6E61]" aria-hidden="true" />
                              Selesai {formatDateTime(item.completed_at)}
                            </span>
                            {item.evidence_url && (
                              <a
                                href={item.evidence_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-[#0A6E61] hover:underline"
                              >
                                <ArrowTopRightOnSquareIcon className="size-3.5" aria-hidden="true" />
                                <span>Tautan Bukti</span>
                              </a>
                            )}
                            {item.evidence_image_url && (
                              <button
                                type="button"
                                onClick={() => openLightbox(item)}
                                className="inline-flex items-center gap-1 font-semibold text-[#0A6E61] hover:underline cursor-pointer"
                              >
                                <PhotoIcon className="size-3.5" aria-hidden="true" />
                                <span>Lihat Foto Bukti</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                        {item.evidence_image_url && (
                          <button
                            type="button"
                            onClick={() => openLightbox(item)}
                            aria-label={`Perbesar foto bukti ${item.completed_by_name}`}
                            className="block size-11 rounded-xl overflow-hidden ring-1 ring-black/10 hover:ring-2 hover:ring-[#0A6E61] transition-all shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61]"
                          >
                            <img
                              src={item.evidence_image_url}
                              alt={`Bukti ${item.completed_by_name}`}
                              loading="lazy"
                              className="size-full object-cover"
                            />
                          </button>
                        )}
                        <div className="text-right">
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#DDF1EC] text-[#0A6E61] px-3 py-1 text-[12px] font-bold tabular-nums">
                            <ClockIcon className="size-3.5" aria-hidden="true" />
                            {formatDuration(item.duration_seconds)}
                          </span>
                          {delta && (
                            <p className="text-[11px] text-[#6B6B6B] mt-0.5 tabular-nums">
                              {delta}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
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
