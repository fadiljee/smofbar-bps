import React, { useMemo, useState } from 'react';
import {
  Activity,
  Archive as ArchiveBox,
  Loader2,
  RefreshCw,
  Search,
  Newspaper,
  X,
} from 'lucide-react';
import { ApiErrorCard } from '../../components/common/ApiStateFeedback';
import { TableRowsSkeleton } from '../../components/common/PageSkeletons';
import { Badge, StatusBadge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { PaginationBar } from '../../components/ui/pagination';
import { SelectField } from '../../components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import { formatDateTimeId } from '../../lib/format';
import { PaginatedResponse } from '../../types';
import { NewsSourcesCard } from './NewsSourcesCard';

interface NewsSyncLogRow {
  id: number;
  trigger: string;
  status: 'running' | 'success' | 'failed';
  fetched: number;
  inserted: number;
  skipped: number;
  error: string | null;
  started_at: string;
  finished_at: string | null;
}

interface NewsSyncResponse {
  summary: {
    active_news_count: number;
    archived_news_count: number;
    last_sync: NewsSyncLogRow | null;
    ai_classifier?: {
      enabled: boolean;
      provider: string;
      model: string;
    };
  };
  logs: PaginatedResponse<NewsSyncLogRow>;
}

interface SuperAdminNewsSyncPanelProps {
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
  onRequestConfirm?: (opts: {
    title: string;
    description: string;
    confirmLabel?: string;
    onConfirm: () => Promise<void> | void;
  }) => void;
}

export function SuperAdminNewsSyncPanel({ onNotify, onError, onRequestConfirm }: SuperAdminNewsSyncPanelProps) {
  const [page, setPage] = useState(1);
  const [syncing, setSyncing] = useState(false);
  const [archiving, setArchiving] = useState(false);
  const [testingAi, setTestingAi] = useState(false);
  const [aiTestResult, setAiTestResult] = useState<{
    ok: boolean;
    message: string;
    latency_ms: number;
    status: number | null;
  } | null>(null);
  const [syncVersion, setSyncVersion] = useState(0);

  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [triggerFilter, setTriggerFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const apiPath = useMemo(() => {
    const params = new URLSearchParams();
    params.set('page', String(page));
    params.set('per_page', '15');
    if (searchQuery) params.set('q', searchQuery);
    if (statusFilter) params.set('status', statusFilter);
    if (triggerFilter) params.set('trigger', triggerFilter);
    if (dateFrom) params.set('date_from', dateFrom);
    if (dateTo) params.set('date_to', dateTo);
    return `/api/nerwilis/news-sync/logs?${params.toString()}`;
  }, [page, searchQuery, statusFilter, triggerFilter, dateFrom, dateTo]);

  const res = useApiQuery<NewsSyncResponse>(apiPath);
  const summary = res.data?.summary;
  const logs = res.data?.logs?.data ?? [];
  const currentPage = res.data?.logs?.current_page ?? res.data?.logs?.meta?.current_page ?? page;
  const lastPage = res.data?.logs?.last_page ?? res.data?.logs?.meta?.last_page ?? 1;
  const total = res.data?.logs?.total ?? res.data?.logs?.meta?.total ?? logs.length;

  const hasActiveFilter = Boolean(searchQuery || statusFilter || triggerFilter || dateFrom || dateTo);

  const handleApplySearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setSearchQuery(searchInput.trim());
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setSearchQuery('');
    setStatusFilter('');
    setTriggerFilter('');
    setDateFrom('');
    setDateTo('');
    setPage(1);
  };

  const handleRunSync = async () => {
    setSyncing(true);
    try {
      const result = await api<{ message: string }>('/api/nerwilis/news-sync/run', {
        method: 'POST',
      });
      onNotify(result.message || 'Sinkronisasi berita selesai.');
      res.refetch();
      setSyncVersion((v) => v + 1);
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setSyncing(false);
    }
  };

  const handleRunArchive = async () => {
    setArchiving(true);
    try {
      const result = await api<{ message: string }>('/api/nerwilis/news-sync/archive', {
        method: 'POST',
        body: JSON.stringify({ days: 7 }),
      });
      onNotify(result.message || 'Pengarsipan berita > 7 hari selesai.');
      res.refetch();
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setArchiving(false);
    }
  };

  const handleTestAi = async () => {
    setTestingAi(true);
    try {
      const result = await api<{
        data: {
          configured: boolean;
          ok: boolean;
          provider: string;
          model: string;
          latency_ms: number;
          status: number | null;
          message: string;
        };
      }>('/api/nerwilis/news-sync/test-ai', { method: 'POST' });
      setAiTestResult({
        ok: result.data.ok,
        message: result.data.message,
        latency_ms: result.data.latency_ms,
        status: result.data.status,
      });
      if (result.data.ok) {
        onNotify(result.data.message);
      } else {
        onError(result.data.message);
      }
      res.refetch();
    } catch (err) {
      const msg = extractErrorMessage(err);
      setAiTestResult({ ok: false, message: msg, latency_ms: 0, status: null });
      onError(msg);
    } finally {
      setTestingAi(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* KPI Ringkasan Berita & Sync */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Berita Aktif (&le; 7 Hari)</CardDescription>
            <CardTitle className="text-3xl font-bold tabular-nums flex items-center gap-2">
              <Newspaper className="size-6 text-[#0A58CA]" aria-hidden="true" />
              <span>{summary?.active_news_count ?? 0}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-[#526075]">
            Tampil pada tab Berita Terbaru (Halaman Nerwilis)
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Arsip Berita (&gt; 7 Hari)</CardDescription>
            <CardTitle className="text-3xl font-bold tabular-nums flex items-center gap-2">
              <ArchiveBox className="size-6 text-[#0A58CA]" aria-hidden="true" />
              <span>{summary?.archived_news_count ?? 0}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-[#526075]">
            Otomatis terarsip setiap hari pukul 02.00 WIB
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Sync Terakhir</CardDescription>
            <CardTitle className="text-lg font-bold">
              {summary?.last_sync?.started_at
                ? formatDateTimeId(summary.last_sync.started_at)
                : 'Belum pernah'}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-[#526075] space-y-1.5">
            {summary?.last_sync ? (
              <div>
                Status:{' '}
                <strong className="text-[#0A58CA] uppercase">{summary.last_sync.status}</strong> (
                +{summary.last_sync.inserted} baru)
              </div>
            ) : (
              <div>Klik Sync Berita Sekarang untuk memulai</div>
            )}
            <div className="flex flex-wrap items-center gap-1.5">
              {summary?.ai_classifier?.enabled ? (
                <Badge variant="success">
                  Hybrid AI Aktif ({summary.ai_classifier.model})
                </Badge>
              ) : (
                <>
                  <Badge variant="secondary">Mode Rule-Based V2</Badge>
                  <span className="text-[11px] text-[#526075]">
                    Filter AI Lapis 2 opsional via GEMINI_API_KEY
                  </span>
                </>
              )}
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={testingAi}
                aria-label="Uji koneksi AI"
                onClick={() => void handleTestAi()}
                className="min-h-8 sm:min-h-7 px-2.5 text-[11.5px] gap-1"
              >
                {testingAi ? (
                  <Loader2 className="size-3 animate-spin" aria-hidden="true" />
                ) : (
                  <Activity className="size-3 text-[#0A58CA]" aria-hidden="true" />
                )}
                <span>{testingAi ? 'Menguji...' : 'Uji AI'}</span>
              </Button>
            </div>
            {aiTestResult && (
              <p
                className={`text-[11px] font-medium ${
                  aiTestResult.ok ? 'text-[#15803D]' : 'text-[#B91C1C]'
                }`}
              >
                {aiTestResult.message}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Kontrol Manual & Riwayat Sync */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <CardTitle>Kontrol Scraping Berita Nerwilis &amp; Riwayat Sync</CardTitle>
            <CardDescription>
              Ambil berita dari News Sitemap portal Babel, RSS, YouTube, dan Telegram publik dengan
              filter Hybrid (Rule-Based V2 + AI Lapis 2 opsional), atau arsipkan berita lama (&gt; 7
              hari).
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" disabled={archiving || syncing} onClick={handleRunArchive}>
              <ArchiveBox className="size-4" aria-hidden="true" />
              <span>{archiving ? 'Mengarsipkan...' : 'Arsipkan > 7 Hari'}</span>
            </Button>
            <Button disabled={syncing || archiving} onClick={handleRunSync}>
              <RefreshCw className={`size-4 ${syncing ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>{syncing ? 'Menyinkronkan...' : 'Sync Berita Sekarang'}</span>
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {res.error && !res.loading && (
            <ApiErrorCard message={res.error} onRetry={res.refetch} />
          )}
          {/* Search & Filter Toolbar */}
          <form
            onSubmit={handleApplySearch}
            className="grid grid-cols-1 md:grid-cols-12 gap-2.5 pt-1"
          >
            <div className="relative md:col-span-4">
              <Search
                aria-hidden="true"
                className="size-4 text-[#526075] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <Input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                aria-label="Cari riwayat sync berita"
                placeholder="Cari pemicu, status, atau error..."
                className="pl-9 h-10 text-xs"
              />
            </div>

            <div className="md:col-span-2">
              <SelectField
                aria-label="Filter status sync"
                value={statusFilter}
                onValueChange={(v) => {
                  setStatusFilter(v);
                  setPage(1);
                }}
                className="h-10 text-xs font-medium"
                options={[
                  { value: '', label: 'Semua Status' },
                  { value: 'success', label: 'Berhasil (success)' },
                  { value: 'failed', label: 'Gagal (failed)' },
                  { value: 'running', label: 'Berjalan (running)' },
                ]}
              />
            </div>

            <div className="md:col-span-2">
              <SelectField
                aria-label="Filter pemicu sync"
                value={triggerFilter}
                onValueChange={(v) => {
                  setTriggerFilter(v);
                  setPage(1);
                }}
                className="h-10 text-xs font-medium"
                options={[
                  { value: '', label: 'Semua Pemicu' },
                  { value: 'manual', label: 'Manual' },
                  { value: 'schedule', label: 'Schedule' },
                  { value: 'windows-pc', label: 'Windows PC (Worker)' },
                  { value: 'github-actions', label: 'GitHub Actions' },
                ]}
              />
            </div>

            <input
              type="date"
              aria-label="Tanggal mulai sync"
              value={dateFrom}
              onChange={(e) => {
                setDateFrom(e.target.value);
                setPage(1);
              }}
              className="md:col-span-2 h-10 rounded-xl border border-[#E6E6E6] bg-[#F5F5F5] px-2.5 text-xs text-[#1C1C1C]"
            />

            <div className="md:col-span-2 flex items-center gap-1.5">
              <input
                type="date"
                aria-label="Tanggal akhir sync"
                value={dateTo}
                onChange={(e) => {
                  setDateTo(e.target.value);
                  setPage(1);
                }}
                className="flex-1 min-w-0 h-10 rounded-xl border border-[#E6E6E6] bg-[#F5F5F5] px-2.5 text-xs text-[#1C1C1C]"
              />
              <Button type="submit" size="sm" className="shrink-0">
                Cari
              </Button>
              {hasActiveFilter && (
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  title="Reset filter"
                  aria-label="Reset filter"
                  onClick={handleResetFilters}
                  className="shrink-0"
                >
                  <X className="size-4" aria-hidden="true" />
                </Button>
              )}
            </div>
          </form>

          <div className="rounded-2xl border border-[#E6E6E6] overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Waktu Mulai</TableHead>
                  <TableHead>Pemicu</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Hasil (Fetch / Baru / Skip)</TableHead>
                  <TableHead>Catatan Error</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {res.loading ? (
                  <TableRowsSkeleton rows={5} cols={5} />
                ) : logs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-xs text-[#526075] py-6">
                      Belum ada riwayat sync berita.
                    </TableCell>
                  </TableRow>
                ) : (
                  logs.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="font-mono text-xs whitespace-nowrap">
                        {formatDateTimeId(row.started_at)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-mono text-[12px]">
                          {row.trigger}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <StatusBadge
                          status={
                            row.status === 'success'
                              ? 'completed'
                              : row.status === 'failed'
                              ? 'error'
                              : 'in_progress'
                          }
                        >
                          {row.status}
                        </StatusBadge>
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        {row.fetched} fetch · +{row.inserted} baru · {row.skipped} skip
                      </TableCell>
                      <TableCell className="text-xs text-[#526075] max-w-[260px] truncate">
                        {row.error || '-'}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
          <PaginationBar
            currentPage={currentPage}
            lastPage={lastPage}
            total={total}
            onPageChange={setPage}
          />
        </CardContent>
      </Card>
      <NewsSourcesCard
        syncVersion={syncVersion}
        onNotify={onNotify}
        onError={onError}
        onRequestConfirm={onRequestConfirm}
      />
    </div>
  );
}
