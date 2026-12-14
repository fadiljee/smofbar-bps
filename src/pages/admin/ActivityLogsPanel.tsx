import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownTrayIcon as Download,
  ArrowPathIcon as RefreshCw,
  CalendarDaysIcon as Calendar,
  FunnelIcon as Filter,
  LockClosedIcon as Lock,
  MagnifyingGlassIcon as Search,
  XMarkIcon as X,
} from '@heroicons/react/24/outline';
import { TableSkeleton } from '../../components/common/PageSkeletons';
import { API_BASE_URL } from '../../lib/api';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { PaginationBar } from '../../components/ui/pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { useAuth } from '../../context/AuthContext';
import { useApiQuery } from '../../hooks';
import { ApiActivityLog, PaginatedResponse } from '../../types';

interface ActivityLogsResponse extends PaginatedResponse<ApiActivityLog> {
  available_actions?: string[];
}

function formatLogTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(date);
}

function formatSubject(subjectType: string | null, subjectId: number | null): string {
  if (!subjectType) return '-';
  const shortName = subjectType.split('\\').pop() || subjectType;
  return subjectId ? `${shortName} #${subjectId}` : shortName;
}

function formatProperties(props?: Record<string, unknown> | null): string {
  if (!props || typeof props !== 'object') return '';
  const entries = Object.entries(props).slice(0, 3);
  if (entries.length === 0) return '';
  return entries
    .map(([k, v]) => `${k}: ${typeof v === 'object' ? JSON.stringify(v) : String(v)}`)
    .join(' · ');
}

function getActionBadgeVariant(action: string): 'default' | 'secondary' | 'success' | 'destructive' {
  const lower = action.toLowerCase();
  if (lower.includes('delete') || lower.includes('destroy') || lower.includes('deactivate') || lower.includes('fail')) {
    return 'destructive';
  }
  if (
    lower.includes('login') ||
    lower.includes('create') ||
    lower.includes('store') ||
    lower.includes('activate') ||
    lower.includes('complete')
  ) {
    return 'success';
  }
  if (lower.includes('update') || lower.includes('reset') || lower.includes('admin')) {
    return 'default';
  }
  return 'secondary';
}

type DatePreset = 'today' | '7d' | '30d' | 'all' | 'custom';

const DATE_PRESETS: { id: DatePreset; label: string }[] = [
  { id: 'today', label: 'Hari Ini' },
  { id: '7d', label: '7 Hari' },
  { id: '30d', label: '30 Hari' },
  { id: 'all', label: 'Semua' },
  { id: 'custom', label: 'Kustom' },
];

const PER_PAGE_OPTIONS = [10, 20, 50] as const;

function toLocalIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getPresetRange(preset: Exclude<DatePreset, 'custom'>): { from: string; to: string } {
  if (preset === 'all') return { from: '', to: '' };
  const today = new Date();
  const to = toLocalIsoDate(today);
  if (preset === 'today') return { from: to, to };
  const start = new Date(today);
  start.setDate(today.getDate() - (preset === '7d' ? 6 : 29));
  return { from: toLocalIsoDate(start), to };
}

export function ActivityLogsPanel() {
  const { isSuperAdmin, isHead } = useAuth();
  const canViewLogs = isSuperAdmin || isHead;
  const isHeadView = isHead && !isSuperAdmin;
  const defaultRange = useMemo(() => getPresetRange('7d'), []);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState<number>(10);
  const [datePreset, setDatePreset] = useState<DatePreset>('7d');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState('');
  const [teamFilter, setTeamFilter] = useState('');
  const [dateFrom, setDateFrom] = useState(defaultRange.from);
  const [dateTo, setDateTo] = useState(defaultRange.to);

  const assigneesRes = useApiQuery<{ teams: { id: number; code: string; name: string }[] }>(
    isHeadView ? '/api/activities/assignees' : null
  );

  // Live search dengan debounce 300ms agar tidak perlu selalu klik tombol Cari
  useEffect(() => {
    const trimmed = searchInput.trim();
    if (trimmed === searchQuery) return;
    const timer = window.setTimeout(() => {
      setPage(1);
      setSearchQuery(trimmed);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput, searchQuery]);

  const queryPath = useMemo(() => {
    if (!canViewLogs) return null;
    const params = new URLSearchParams();
    params.set('per_page', String(perPage));
    params.set('page', String(page));
    if (isHeadView) params.set('scope', 'tasks');
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (actionFilter) params.set('action', actionFilter);
    if (isHeadView && teamFilter) params.set('team', teamFilter);
    if (dateFrom) params.set('date_from', dateFrom);
    if (dateTo) params.set('date_to', dateTo);
    return `/api/activity-logs?${params.toString()}`;
  }, [canViewLogs, isHeadView, perPage, page, searchQuery, actionFilter, teamFilter, dateFrom, dateTo]);

  const logsRes = useApiQuery<ActivityLogsResponse>(queryPath);

  if (!canViewLogs) {
    return (
      <Card>
        <CardContent className="py-10 text-center space-y-2">
          <div className="mx-auto size-11 rounded-2xl bg-[#FDE8E8] text-[#E5484D] flex items-center justify-center">
            <Lock className="size-5" aria-hidden="true" />
          </div>
          <p className="font-semibold text-[#1C1C1C]">Akses Terbatas</p>
          <p className="text-sm text-[#3D3D3D]">
            Log Aktivitas Sistem hanya dapat diakses oleh Super Admin atau Kepala BPS.
          </p>
        </CardContent>
      </Card>
    );
  }

  const logs = logsRes.data?.data ?? [];
  const availableActions = logsRes.data?.available_actions ?? [];
  const currentPage = logsRes.data?.meta?.current_page ?? logsRes.data?.current_page ?? page;
  const lastPage = logsRes.data?.meta?.last_page ?? logsRes.data?.last_page ?? 1;
  const total = logsRes.data?.meta?.total ?? logsRes.data?.total ?? logs.length;

  const hasActiveFilter = Boolean(
    searchQuery || actionFilter || teamFilter || datePreset !== '7d' || perPage !== 10
  );

  const handleSelectPreset = (preset: DatePreset) => {
    setDatePreset(preset);
    setPage(1);
    if (preset === 'custom') return;
    const range = getPresetRange(preset);
    setDateFrom(range.from);
    setDateTo(range.to);
  };

  const handleApplySearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setSearchQuery(searchInput.trim());
  };

  const handleReset = () => {
    const range = getPresetRange('7d');
    setSearchInput('');
    setSearchQuery('');
    setActionFilter('');
    setTeamFilter('');
    setDatePreset('7d');
    setDateFrom(range.from);
    setDateTo(range.to);
    setPerPage(10);
    setPage(1);
  };

  return (
    <Card>
      <CardHeader className="gap-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle>
                {isHeadView ? 'Log Penugasan & Penyelesaian Tugas' : 'Log Aktivitas Sistem'}
              </CardTitle>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#DDF1EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#0A6E61]">
                <Lock className="size-3" aria-hidden="true" />
                {isHeadView ? 'Monitoring Kepala BPS' : 'Khusus Super Admin'}
              </span>
            </div>
            <CardDescription>
              {isHeadView
                ? `Pantau riwayat penugasan, progres tindak lanjut, dan penyelesaian tugas pegawai (${total} catatan).`
                : `Audit seluruh aktivitas login, perubahan data, dan administrasi portal (${total} catatan).`}
            </CardDescription>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start shrink-0">
            {!isHeadView && (
              <a
                href={`${API_BASE_URL}/api/admin/exports/activity-logs?${new URLSearchParams({
                  ...(searchQuery ? { q: searchQuery } : {}),
                  ...(actionFilter ? { action: actionFilter } : {}),
                  ...(dateFrom ? { date_from: dateFrom } : {}),
                  ...(dateTo ? { date_to: dateTo } : {}),
                }).toString()}`}
                className="inline-flex items-center gap-1.5 min-h-9 px-3 rounded-lg border border-[#E6E6E6] bg-white hover:bg-[#DDF1EC] text-xs font-semibold text-[#1C1C1C] hover:text-[#0A6E61] transition-colors"
              >
                <Download className="size-3.5" aria-hidden="true" />
                <span>Ekspor CSV</span>
              </a>
            )}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={logsRes.refetch}
              disabled={logsRes.loading}
              className="gap-1.5"
            >
              <RefreshCw className={`size-3.5 ${logsRes.loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>Muat Ulang</span>
            </Button>
          </div>
        </div>

        {/* Filter Status Tugas Khusus Kepala BPS */}
        {isHeadView && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#E6E6E6]" role="group" aria-label="Filter status aktivitas tugas">
            {(
              [
                ['', 'Semua Tugas'],
                ['activity.complete', 'Selesai Tugas'],
                ['activity.status', 'Progres Tugas'],
                ['activity.create', 'Buat Penugasan'],
              ] as const
            ).map(([val, label]) => {
              const active = actionFilter === val;
              return (
                <button
                  key={val || 'all'}
                  type="button"
                  onClick={() => {
                    setActionFilter(val);
                    setPage(1);
                  }}
                  className={`h-8 px-3 rounded-lg text-[12px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1C1C1C] text-white'
                      : 'bg-[#DDF1EC]/65 text-[#0A6E61] hover:bg-[#DDF1EC]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        {/* Preset Rentang Waktu & Jumlah Baris */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-[#E6E6E6]">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Rentang waktu log">
            <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#6B6B6B] mr-1">
              <Calendar className="size-3.5" aria-hidden="true" />
              Periode:
            </span>
            {DATE_PRESETS.map((preset) => {
              const active = datePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset.id)}
                  className={`h-8 px-3 rounded-lg text-[12px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0A6E61] text-white'
                      : 'bg-[#F5F5F5] text-[#3D3D3D] hover:bg-[#DDF1EC] hover:text-[#0A6E61]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="activity-logs-per-page" className="text-[12px] font-medium text-[#6B6B6B]">
              Tampilkan
            </label>
            <select
              id="activity-logs-per-page"
              value={perPage}
              onChange={(e) => {
                setPerPage(Number(e.target.value));
                setPage(1);
              }}
              className="h-8 rounded-lg bg-[#F5F5F5] px-2.5 text-[12px] font-semibold text-[#1C1C1C] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0F9D8A] focus:bg-white focus:outline-none"
            >
              {PER_PAGE_OPTIONS.map((size) => (
                <option key={size} value={size}>
                  {size} baris
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <form
          onSubmit={handleApplySearch}
          className="grid grid-cols-1 md:grid-cols-12 gap-2.5"
        >
          <div className={`relative ${datePreset === 'custom' ? 'md:col-span-3' : 'md:col-span-6'}`}>
            <Search
              aria-hidden="true"
              className="size-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <Input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={
                isHeadView
                  ? 'Cari pegawai, judul tugas, tim, atau catatan...'
                  : 'Cari aksi, nama, NIP, subjek, atau IP...'
              }
              className="pl-9 h-10"
            />
          </div>

          <div className={`relative ${datePreset === 'custom' ? 'md:col-span-3' : 'md:col-span-4'}`}>
            <Filter
              aria-hidden="true"
              className="size-3.5 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            {isHeadView ? (
              <select
                aria-label="Filter tim tujuan"
                value={teamFilter}
                onChange={(e) => {
                  setTeamFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full h-10 rounded-xl bg-[#F5F5F5] pl-9 pr-3 text-[13px] text-[#1C1C1C] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0F9D8A] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="">Semua Tim / Tujuan</option>
                <option value="Seluruh Pegawai">Seluruh Pegawai</option>
                {(assigneesRes.data?.teams ?? []).map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>
            ) : (
              <select
                aria-label="Filter jenis aksi"
                value={actionFilter}
                onChange={(e) => {
                  setActionFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full h-10 rounded-xl bg-[#F5F5F5] pl-9 pr-3 text-[13px] text-[#1C1C1C] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0F9D8A] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="">Semua Aksi</option>
                {availableActions.map((act) => (
                  <option key={act} value={act}>
                    {act}
                  </option>
                ))}
              </select>
            )}
          </div>

          {datePreset === 'custom' && (
            <>
              <div className="md:col-span-2">
                <Input
                  type="date"
                  aria-label="Tanggal mulai"
                  value={dateFrom}
                  onChange={(e) => {
                    setDateFrom(e.target.value);
                    setPage(1);
                  }}
                  className="h-10 text-[12.5px]"
                />
              </div>

              <div className="md:col-span-2">
                <Input
                  type="date"
                  aria-label="Tanggal akhir"
                  value={dateTo}
                  onChange={(e) => {
                    setDateTo(e.target.value);
                    setPage(1);
                  }}
                  className="h-10 text-[12.5px]"
                />
              </div>
            </>
          )}

          <div className="md:col-span-2 flex items-center gap-1.5">
            <Button type="submit" size="sm" className="h-10 flex-1">
              Cari
            </Button>
            {hasActiveFilter && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleReset}
                aria-label="Reset filter log"
                className="h-10 px-2.5"
              >
                <X className="size-4" aria-hidden="true" />
              </Button>
            )}
          </div>
        </form>
      </CardHeader>

      <CardContent>
        {logsRes.error ? (
          <div
            role="alert"
            className="rounded-2xl bg-[#FDE8E8] px-4 py-3 text-[13px] text-[#E5484D] font-medium"
          >
            {logsRes.error}
          </div>
        ) : logsRes.loading && logs.length === 0 ? (
          <TableSkeleton rows={6} cols={5} />
        ) : logs.length === 0 ? (
          <div className="py-10 text-center text-sm text-[#6B6B6B]">
            Tidak ada catatan aktivitas yang cocok dengan filter saat ini.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Waktu</TableHead>
                  <TableHead>{isHeadView ? 'Status Tugas' : 'Aksi'}</TableHead>
                  <TableHead>{isHeadView ? 'Pegawai' : 'Pengguna'}</TableHead>
                  <TableHead>{isHeadView ? 'Tugas & Catatan' : 'Subjek & Detail'}</TableHead>
                  <TableHead>{isHeadView ? 'Tim / Tujuan' : 'IP'}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.map((log) => {
                  const detailText = formatProperties(log.properties);
                  return (
                    <TableRow key={log.id}>
                      <TableCell className="text-xs text-[#3D3D3D] whitespace-nowrap tabular-nums">
                        {formatLogTime(log.created_at)}
                      </TableCell>
                      <TableCell>
                        <Badge variant={getActionBadgeVariant(log.action)} className="font-mono text-[11px]">
                          {log.action === 'activity.complete'
                            ? 'Selesai Tugas'
                            : log.action === 'activity.create'
                            ? 'Buat Penugasan'
                            : log.action === 'activity.status'
                            ? 'Progres Tugas'
                            : log.action}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium text-[13px] text-[#1C1C1C]">
                            {log.user?.employee?.name ||
                              (typeof log.properties?.diselesaikan_oleh === 'string'
                                ? log.properties.diselesaikan_oleh
                                : null) ||
                              log.user?.email ||
                              'Sistem'}
                          </span>
                          {(log.user?.employee?.nip || log.user?.email) && (
                            <span className="text-[11px] text-[#6B6B6B] tabular-nums">
                              {log.user?.employee?.nip || log.user?.email}
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="max-w-[280px]">
                        <p className="text-[12.5px] font-medium text-[#1C1C1C] truncate">
                          {typeof log.properties?.tugas === 'string'
                            ? log.properties.tugas
                            : formatSubject(log.subject_type, log.subject_id)}
                        </p>
                        {detailText && (
                          <p className="text-[11px] text-[#6B6B6B] truncate" title={detailText}>
                            {detailText}
                          </p>
                        )}
                      </TableCell>
                      <TableCell className="text-xs text-[#3D3D3D] whitespace-nowrap">
                        {isHeadView ? (
                          <span>
                            {typeof log.properties?.tim_tujuan === 'string'
                              ? log.properties.tim_tujuan
                              : log.properties?.target_type === 'all'
                              ? 'Seluruh Pegawai'
                              : '-'}
                          </span>
                        ) : (
                          <span className="font-mono">{log.ip || '-'}</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}

        <PaginationBar
          currentPage={currentPage}
          lastPage={lastPage}
          total={total}
          onPageChange={setPage}
        />
      </CardContent>
    </Card>
  );
}
