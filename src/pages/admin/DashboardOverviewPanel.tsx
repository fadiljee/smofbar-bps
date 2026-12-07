import React, { useMemo, useState } from 'react';
import {
  ArrowTrendingUpIcon as TrendingUp,
  ArrowUpRightIcon as ArrowUpRight,
  ChartBarIcon as Activity,
  MagnifyingGlassIcon as Search,
  ShieldCheckIcon as ShieldCheck,
  ShieldExclamationIcon as Shield,
  Square3Stack3DIcon as Layers,
  Squares2X2Icon as LayoutGrid,
  UsersIcon as Users,
} from '@heroicons/react/24/outline';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { ApiActivityLog, ApiAdminTeam, PageId } from '../../types';

interface NavSummaryItem {
  id: string;
  label: string;
  group: string;
}

interface DashboardOverviewPanelProps {
  userName: string;
  userNip?: string | null;
  isSuperAdmin: boolean;
  usersTotal: number;
  teams: ApiAdminTeam[];
  adminTeams: { code: string; name: string }[];
  logs: ApiActivityLog[];
  logsTotal: number;
  navItems: NavSummaryItem[];
  onSelectTab: (tabId: string) => void;
  onNavigate: (page: PageId) => void;
}

type RangeKey = '7d' | '14d' | '30d';

const TEAM_CODE_TO_PAGE: Record<string, PageId> = {
  umum: '02',
  sdm: '03',
  sosial: '04',
  produksi: '05',
  distribusi: '06',
  nerwilis: '07',
  pti: '08',
  lapangan: '09',
  pss: '10',
  rb: '11',
  humas: '12',
  evaluasi: '14',
};

function formatShortDate(date: Date): string {
  return date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });
}

function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function DashboardOverviewPanel({
  userName,
  userNip,
  isSuperAdmin,
  usersTotal,
  teams,
  adminTeams,
  logs,
  logsTotal,
  navItems,
  onSelectTab,
  onNavigate,
}: DashboardOverviewPanelProps) {
  const [range, setRange] = useState<RangeKey>('14d');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [logSearch, setLogSearch] = useState('');

  const daysCount = range === '7d' ? 7 : range === '14d' ? 14 : 30;

  // Bangun seri aktivitas harian dari log aktual untuk Area Chart (shadcn dashboard-01)
  const chartPoints = useMemo(() => {
    const countsByDay = new Map<string, number>();
    for (const log of logs) {
      const parsed = new Date(log.created_at);
      if (!Number.isNaN(parsed.getTime())) {
        const key = toDateKey(parsed);
        countsByDay.set(key, (countsByDay.get(key) ?? 0) + 1);
      }
    }

    const today = new Date();
    const series: { key: string; label: string; count: number }[] = [];
    for (let i = daysCount - 1; i >= 0; i -= 1) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = toDateKey(d);
      series.push({
        key,
        label: formatShortDate(d),
        count: countsByDay.get(key) ?? 0,
      });
    }
    return series;
  }, [logs, daysCount]);

  const maxCount = useMemo(
    () => Math.max(4, ...chartPoints.map((p) => p.count)),
    [chartPoints]
  );

  const totalInRange = useMemo(
    () => chartPoints.reduce((acc, p) => acc + p.count, 0),
    [chartPoints]
  );

  // Koordinat SVG responsif (viewBox 760 x 220)
  const svgWidth = 760;
  const svgHeight = 220;
  const padLeft = 36;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 30;
  const plotW = svgWidth - padLeft - padRight;
  const plotH = svgHeight - padTop - padBottom;

  const coords = useMemo(() => {
    const stepX = chartPoints.length > 1 ? plotW / (chartPoints.length - 1) : 0;
    return chartPoints.map((pt, idx) => {
      const x = padLeft + idx * stepX;
      const y = padTop + plotH - (pt.count / maxCount) * plotH;
      return { ...pt, x, y };
    });
  }, [chartPoints, maxCount, plotH, plotW]);

  const linePath = useMemo(() => {
    if (coords.length === 0) return '';
    return coords
      .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(' ');
  }, [coords]);

  const areaPath = useMemo(() => {
    if (coords.length === 0) return '';
    const baseline = (padTop + plotH).toFixed(1);
    const first = coords[0];
    const last = coords[coords.length - 1];
    return `${linePath} L ${last.x.toFixed(1)} ${baseline} L ${first.x.toFixed(1)} ${baseline} Z`;
  }, [coords, linePath, plotH]);

  const filteredLogs = useMemo(() => {
    const q = logSearch.trim().toLowerCase();
    if (!q) return logs.slice(0, 8);
    return logs
      .filter((log) => {
        const actor = log.user?.employee?.name || log.user?.email || '';
        return (
          log.action.toLowerCase().includes(q) ||
          actor.toLowerCase().includes(q) ||
          (log.subject_type ?? '').toLowerCase().includes(q)
        );
      })
      .slice(0, 8);
  }, [logs, logSearch]);

  const manageableTabs = useMemo(
    () => navItems.filter((item) => item.id !== 'overview'),
    [navItems]
  );

  const activePoint = hoveredIdx !== null ? coords[hoveredIdx] : null;
  const yTicks = [0, Math.round(maxCount / 2), maxCount];
  const labelStride = range === '30d' ? 5 : range === '14d' ? 2 : 1;

  return (
    <div className="space-y-6">
      {/* Section Cards (shadcn/ui dashboard-01) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {isSuperAdmin ? (
          <>
            <Card className="bg-gradient-to-t from-slate-50/90 to-white shadow-xs">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardDescription>Total Pengguna</CardDescription>
                  <Badge variant="outline" className="gap-1 font-normal text-[11px]">
                    <TrendingUp className="size-3 text-emerald-600" />
                    Aktif
                  </Badge>
                </div>
                <CardTitle className="text-2xl sm:text-3xl font-semibold tabular-nums pt-1">
                  {usersTotal}
                </CardTitle>
              </CardHeader>
              <CardFooter className="flex-col items-start gap-0.5 text-xs pt-0">
                <span className="font-medium text-slate-800 flex items-center gap-1">
                  Akun pegawai BPS 1903
                  <Users className="size-3.5 text-slate-400" />
                </span>
                <span className="text-slate-500">Terintegrasi Sanctum SPA</span>
              </CardFooter>
            </Card>

            <Card className="bg-gradient-to-t from-slate-50/90 to-white shadow-xs">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardDescription>Tim Kerja Aktif</CardDescription>
                  <Badge variant="outline" className="gap-1 font-normal text-[11px]">
                    <Layers className="size-3 text-slate-600" />
                    Unit
                  </Badge>
                </div>
                <CardTitle className="text-2xl sm:text-3xl font-semibold tabular-nums pt-1">
                  {teams.length}
                </CardTitle>
              </CardHeader>
              <CardFooter className="flex-col items-start gap-0.5 text-xs pt-0">
                <span className="font-medium text-slate-800">Struktur fungsi SMOFBAR</span>
                <span className="text-slate-500">Hak akses per ketua tim</span>
              </CardFooter>
            </Card>

            <Card className="bg-gradient-to-t from-slate-50/90 to-white shadow-xs">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardDescription>Log Aktivitas</CardDescription>
                  <Badge variant="outline" className="gap-1 font-normal text-[11px]">
                    <Activity className="size-3 text-slate-600" />
                    Audit
                  </Badge>
                </div>
                <CardTitle className="text-2xl sm:text-3xl font-semibold tabular-nums pt-1">
                  {logsTotal}
                </CardTitle>
              </CardHeader>
              <CardFooter className="flex-col items-start gap-0.5 text-xs pt-0">
                <span className="font-medium text-slate-800">
                  {totalInRange} aksi dalam {daysCount} hari
                </span>
                <span className="text-slate-500">Tercatat otomatis pada sistem</span>
              </CardFooter>
            </Card>

            <Card className="bg-gradient-to-t from-slate-50/90 to-white shadow-xs">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardDescription>Hak Akses Sesi</CardDescription>
                  <Badge variant="outline" className="gap-1 font-normal text-[11px]">
                    <Shield className="size-3 text-amber-600" />
                    Penuh
                  </Badge>
                </div>
                <CardTitle className="text-2xl sm:text-3xl font-semibold pt-1">
                  Super Admin
                </CardTitle>
              </CardHeader>
              <CardFooter className="flex-col items-start gap-0.5 text-xs pt-0">
                <span className="font-medium text-slate-800 truncate max-w-full">{userName}</span>
                <span className="text-slate-500 font-mono">{userNip || 'Admin Portal'}</span>
              </CardFooter>
            </Card>
          </>
        ) : (
          <>
            <Card className="bg-gradient-to-t from-slate-50/90 to-white shadow-xs">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardDescription>Tim Dikelola</CardDescription>
                  <Badge variant="outline" className="gap-1 font-normal text-[11px]">
                    <Layers className="size-3 text-slate-600" />
                    Ketua Tim
                  </Badge>
                </div>
                <CardTitle className="text-2xl sm:text-3xl font-semibold tabular-nums pt-1">
                  {adminTeams.length}
                </CardTitle>
              </CardHeader>
              <CardFooter className="flex-col items-start gap-0.5 text-xs pt-0">
                <span className="font-medium text-slate-800 truncate max-w-full">
                  {adminTeams.map((t) => t.name).join(', ') || '-'}
                </span>
                <span className="text-slate-500">Akses kelola konten tim</span>
              </CardFooter>
            </Card>

            <Card className="bg-gradient-to-t from-slate-50/90 to-white shadow-xs">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardDescription>Modul CRUD</CardDescription>
                  <Badge variant="outline" className="gap-1 font-normal text-[11px]">
                    <LayoutGrid className="size-3 text-emerald-600" />
                    Siap
                  </Badge>
                </div>
                <CardTitle className="text-2xl sm:text-3xl font-semibold tabular-nums pt-1">
                  {manageableTabs.length}
                </CardTitle>
              </CardHeader>
              <CardFooter className="flex-col items-start gap-0.5 text-xs pt-0">
                <span className="font-medium text-slate-800">Panel manajemen aktif</span>
                <span className="text-slate-500">Card &amp; modul khusus tim</span>
              </CardFooter>
            </Card>

            <Card className="bg-gradient-to-t from-slate-50/90 to-white shadow-xs sm:col-span-2">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardDescription>Identitas Pengelola</CardDescription>
                  <Badge variant="outline" className="gap-1 font-normal text-[11px]">
                    <ShieldCheck className="size-3 text-emerald-600" />
                    Terverifikasi
                  </Badge>
                </div>
                <CardTitle className="text-xl sm:text-2xl font-semibold truncate pt-1">
                  {userName}
                </CardTitle>
              </CardHeader>
              <CardFooter className="flex-col items-start gap-0.5 text-xs pt-0">
                <span className="font-medium text-slate-800 font-mono">{userNip || '-'}</span>
                <span className="text-slate-500">
                  Pilih modul di sidebar atau kartu akses cepat di bawah untuk memperbarui konten.
                </span>
              </CardFooter>
            </Card>
          </>
        )}
      </div>

      {/* Chart Area Interactive (shadcn/ui dashboard-01) */}
      {isSuperAdmin && (
        <Card>
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="space-y-1">
              <CardTitle className="text-base">Aktivitas Portal Harian</CardTitle>
              <CardDescription>
                Ringkasan jumlah perubahan dan log audit dalam {daysCount} hari terakhir.
              </CardDescription>
            </div>
            <div
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 self-start sm:self-auto"
              role="group"
              aria-label="Rentang waktu grafik"
            >
              {(
                [
                  { id: '7d', label: '7 Hari' },
                  { id: '14d', label: '14 Hari' },
                  { id: '30d', label: '30 Hari' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setRange(opt.id);
                    setHoveredIdx(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    range === opt.id
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="relative w-full">
              {activePoint && (
                <div className="mb-2 flex items-center justify-between text-xs bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5">
                  <span className="font-medium text-slate-700">{activePoint.label}</span>
                  <span className="font-semibold tabular-nums text-slate-950">
                    {activePoint.count} aktivitas
                  </span>
                </div>
              )}
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-[220px] overflow-visible"
                role="img"
                aria-label={`Grafik aktivitas portal ${daysCount} hari terakhir`}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <defs>
                  <linearGradient id="smofbarAreaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0f172a" stopOpacity="0.22" />
                    <stop offset="95%" stopColor="#0f172a" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {/* Horizontal Gridlines & Y Ticks */}
                {yTicks.map((tick) => {
                  const y = padTop + plotH - (tick / maxCount) * plotH;
                  return (
                    <g key={tick}>
                      <line
                        x1={padLeft}
                        x2={svgWidth - padRight}
                        y1={y}
                        y2={y}
                        stroke="#e2e8f0"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={padLeft - 8}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-slate-400 text-[10px] font-mono"
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}

                {/* Area & Stroke */}
                {areaPath && <path d={areaPath} fill="url(#smofbarAreaFill)" />}
                {linePath && (
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#0f172a"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                )}

                {/* Hover Guide & Interactive Points */}
                {activePoint && (
                  <line
                    x1={activePoint.x}
                    x2={activePoint.x}
                    y1={padTop}
                    y2={padTop + plotH}
                    stroke="#94a3b8"
                    strokeDasharray="3 3"
                  />
                )}

                {coords.map((pt, idx) => (
                  <g key={pt.key}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={hoveredIdx === idx ? 5 : 3}
                      className={
                        hoveredIdx === idx
                          ? 'fill-slate-950 stroke-white stroke-2'
                          : 'fill-slate-900'
                      }
                    />
                    <rect
                      x={pt.x - 14}
                      y={padTop}
                      width={28}
                      height={plotH + padBottom}
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIdx(idx)}
                    />
                    {(idx % labelStride === 0 || idx === coords.length - 1) && (
                      <text
                        x={pt.x}
                        y={svgHeight - 8}
                        textAnchor="middle"
                        className="fill-slate-500 text-[10px]"
                      >
                        {pt.label}
                      </text>
                    )}
                  </g>
                ))}
              </svg>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Access + Recent Activity Data Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Akses Cepat Modul */}
        <Card className={isSuperAdmin ? 'lg:col-span-5' : 'lg:col-span-12'}>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Akses Cepat Modul</CardTitle>
            <CardDescription>Buka panel pengelolaan atau pratinjau halaman tim.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {manageableTabs.slice(0, isSuperAdmin ? 7 : 12).map((item) => {
              const teamCode = item.id.startsWith('team:') ? item.id.slice(5) : null;
              const pageId = teamCode ? TEAM_CODE_TO_PAGE[teamCode] : null;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 px-3 py-2 hover:bg-slate-50 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{item.label}</p>
                    <p className="text-[11px] text-slate-500">{item.group}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {pageId && (
                      <Button
                        size="sm"
                        variant="ghost"
                        title="Lihat halaman publik"
                        onClick={() => onNavigate(pageId)}
                      >
                        <ArrowUpRight className="size-3.5" />
                      </Button>
                    )}
                    <Button size="sm" variant="outline" onClick={() => onSelectTab(item.id)}>
                      Kelola
                    </Button>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Tabel Aktivitas Terbaru (Super Admin) */}
        {isSuperAdmin && (
          <Card className="lg:col-span-7">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3">
              <div>
                <CardTitle className="text-base">Aktivitas Terbaru</CardTitle>
                <CardDescription>Ringkasan aksi terakhir pada panel admin.</CardDescription>
              </div>
              <Button size="sm" variant="outline" onClick={() => onSelectTab('logs')}>
                Lihat Semua
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="relative">
                <Search className="size-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  value={logSearch}
                  onChange={(e) => setLogSearch(e.target.value)}
                  placeholder="Filter aksi atau nama pengguna..."
                  className="pl-8 h-8 text-xs"
                />
              </div>
              <div className="rounded-md border border-slate-200 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Aksi</TableHead>
                      <TableHead>Pengguna</TableHead>
                      <TableHead className="text-right">Waktu</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredLogs.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={3} className="text-center text-xs text-slate-500 py-6">
                          Belum ada log aktivitas yang cocok.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredLogs.map((log) => (
                        <TableRow key={log.id}>
                          <TableCell className="py-2.5">
                            <Badge variant="secondary" className="font-mono text-[11px]">
                              {log.action}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-xs text-slate-700 py-2.5">
                            {log.user?.employee?.name || log.user?.email || 'Sistem'}
                          </TableCell>
                          <TableCell className="text-right text-[11px] font-mono text-slate-500 py-2.5 whitespace-nowrap">
                            {new Date(log.created_at).toLocaleString('id-ID', {
                              day: '2-digit',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
