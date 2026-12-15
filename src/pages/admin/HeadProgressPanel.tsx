import React, { useMemo, useState } from 'react';
import {
  ArrowTopRightOnSquareIcon,
  CheckCircleIcon,
  ClockIcon,
  FunnelIcon,
  PhotoIcon,
  TrophyIcon,
} from '@heroicons/react/24/outline';
import { useApiQuery } from '../../hooks/useApiQuery';
import type { ApiFastestCompletion } from '../../types/api';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Skeleton } from '../../components/ui/skeleton';

interface FastestResponse {
  data: ApiFastestCompletion[];
  filters?: {
    activities: { id: number; title: string }[];
    teams: { id: number; code: string; name: string }[];
  };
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
  const [activityId, setActivityId] = useState('');
  const [teamId, setTeamId] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [search, setSearch] = useState('');

  const queryUrl = useMemo(() => {
    const params = new URLSearchParams();
    params.set('limit', '50');
    if (activityId) params.set('activity_id', activityId);
    if (teamId) params.set('team_id', teamId);
    if (fromDate) params.set('from', fromDate);
    if (toDate) params.set('to', toDate);
    if (search.trim()) params.set('search', search.trim());
    return `/api/activities/fastest?${params.toString()}`;
  }, [activityId, teamId, fromDate, toDate, search]);

  const res = useApiQuery<FastestResponse>(queryUrl);
  const items = res.data?.data ?? [];
  const activityOptions = res.data?.filters?.activities ?? [];
  const teamOptions = res.data?.filters?.teams ?? [];

  const hasFilters = Boolean(activityId || teamId || fromDate || toDate || search.trim());

  const resetFilters = () => {
    setActivityId('');
    setTeamId('');
    setFromDate('');
    setToDate('');
    setSearch('');
  };

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader className="gap-4 border-b border-[#E6E6E6]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <TrophyIcon className="size-5 text-[#0A6E61]" aria-hidden="true" />
                <span>Progres &amp; Penyelesaian Tugas Tercepat</span>
              </CardTitle>
              <CardDescription>
                Diurutkan otomatis dari durasi penyelesaian tercepat sejak penugasan dibuat, lengkap dengan bukti foto atau tautan.
              </CardDescription>
            </div>
            {hasFilters && (
              <Button variant="outline" size="sm" onClick={resetFilters} className="min-h-10 shrink-0">
                Reset Filter
              </Button>
            )}
          </div>

          {/* Filter Bar */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
            <div className="md:col-span-3">
              <Input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari pegawai, NIP, atau tugas..."
                aria-label="Cari progres penyelesaian"
                className="h-10"
              />
            </div>
            <div className="md:col-span-3">
              <select
                aria-label="Filter penugasan"
                value={activityId}
                onChange={(e) => setActivityId(e.target.value)}
                className="w-full h-10 rounded-xl bg-[#F5F5F5] px-3 text-[13px] text-[#1C1C1C] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0A6E61] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="">Semua Penugasan</option>
                {activityOptions.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <select
                aria-label="Filter tim kerja"
                value={teamId}
                onChange={(e) => setTeamId(e.target.value)}
                className="w-full h-10 rounded-xl bg-[#F5F5F5] px-3 text-[13px] text-[#1C1C1C] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0A6E61] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="">Semua Tim</option>
                {teamOptions.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <Input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                aria-label="Dari tanggal selesai"
                title="Dari tanggal selesai"
                className="h-10"
              />
            </div>
            <div className="md:col-span-2">
              <Input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                aria-label="Sampai tanggal selesai"
                title="Sampai tanggal selesai"
                className="h-10"
              />
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {res.loading ? (
            <div className="divide-y divide-[#EFEFEF]">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="p-4 sm:p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 flex-1">
                    <Skeleton className="size-10 rounded-full shrink-0" />
                    <div className="space-y-2 flex-1">
                      <Skeleton className="h-4 w-1/3" />
                      <Skeleton className="h-3.5 w-2/3" />
                    </div>
                  </div>
                  <Skeleton className="h-7 w-20 rounded-full shrink-0" />
                </div>
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 px-6 text-center">
              <FunnelIcon className="size-10 mx-auto text-[#A3A3A3]" />
              <p className="mt-3 text-sm font-semibold text-[#1C1C1C]">
                Belum ada penyelesaian tugas yang cocok dengan filter
              </p>
              <p className="mt-1 text-xs text-[#6B6B6B]">
                Data muncul otomatis begitu pegawai atau tim kerja menandai penugasan selesai.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#EFEFEF]">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFAFA] transition-colors"
                >
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <span
                      className={`size-10 rounded-full font-bold text-[12.5px] tabular-nums flex items-center justify-center shrink-0 mt-0.5 ${
                        idx === 0
                          ? 'bg-[#0A6E61] text-white'
                          : idx < 3
                            ? 'bg-[#DDF1EC] text-[#0A6E61]'
                            : 'bg-[#F0F0F0] text-[#525252]'
                      }`}
                    >
                      #{idx + 1}
                    </span>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[14.5px] font-semibold text-[#1C1C1C]">
                          {item.completed_by_name}
                        </p>
                        {item.completed_by_nip && (
                          <span className="text-[11.5px] font-mono text-[#6B6B6B]">
                            NIP {item.completed_by_nip}
                          </span>
                        )}
                        {item.target_team_name && (
                          <span className="inline-flex items-center rounded-full bg-[#DDF1EC]/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#0A6E61]">
                            Tim {item.target_team_name}
                          </span>
                        )}
                      </div>

                      <p className="text-[13.5px] font-medium text-[#3D3D3D] leading-snug">
                        {item.title}
                      </p>

                      {item.progress_note && (
                        <p className="text-[12.5px] text-[#525252] bg-[#F5F5F5] rounded-lg px-3 py-1.5">
                          {item.progress_note}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-[#6B6B6B] pt-0.5">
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
                          <a
                            href={item.evidence_image_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-semibold text-[#0A6E61] hover:underline"
                          >
                            <PhotoIcon className="size-3.5" aria-hidden="true" />
                            <span>Foto Bukti</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                    {item.evidence_image_url && (
                      <a
                        href={item.evidence_image_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Buka foto bukti"
                        className="block size-12 rounded-xl overflow-hidden ring-1 ring-black/10 hover:ring-[#0A6E61] transition-all shrink-0"
                      >
                        <img
                          src={item.evidence_image_url}
                          alt={`Bukti ${item.completed_by_name}`}
                          loading="lazy"
                          className="size-full object-cover"
                        />
                      </a>
                    )}
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#DDF1EC] text-[#0A6E61] px-3 py-1.5 text-[12px] font-bold tabular-nums">
                      <ClockIcon className="size-3.5" aria-hidden="true" />
                      {formatDuration(item.duration_seconds)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
