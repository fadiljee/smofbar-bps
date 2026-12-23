import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Upload,
  BookOpen,
  CheckCircle2 as CheckCircle,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Factory,
  FileText as DocumentText,
  Image as PhotoIcon,
  Newspaper,
  Plus,
  RefreshCw,
  ScrollText,
  ShieldCheck,
  Layers,
  LayoutGrid,
  Trophy,
  UserCog,
  Users,
} from 'lucide-react';
import { LiquidGlassIcon, type LiquidGlassIconTone } from '../../components/ui/liquid-glass-icon';
import { ApiActivityLog, ApiAdminTeam, ApiFastestCompletion, PageId } from '../../types';

interface NavSummaryItem {
  id: string;
  label: string;
  group: string;
}

interface DashboardOverviewPanelProps {
  userName: string;
  userNip?: string | null;
  isSuperAdmin: boolean;
  isHead?: boolean;
  usersTotal: number;
  teams: ApiAdminTeam[];
  adminTeams: { code: string; name: string }[];
  logs: ApiActivityLog[];
  logsTotal: number;
  fastestCompletions?: ApiFastestCompletion[];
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

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 11) return 'Selamat pagi';
  if (hour < 15) return 'Selamat siang';
  if (hour < 18) return 'Selamat sore';
  return 'Selamat malam';
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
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

export function DashboardOverviewPanel({
  userName,
  userNip,
  isSuperAdmin,
  isHead = false,
  usersTotal,
  teams,
  adminTeams,
  logs,
  logsTotal,
  fastestCompletions = [],
  navItems,
  onSelectTab,
  onNavigate,
}: DashboardOverviewPanelProps) {
  const [range, setRange] = useState<RangeKey>('14d');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [moduleFilter, setModuleFilter] = useState<'all' | 'teams'>('all');

  const daysCount = range === '7d' ? 7 : range === '14d' ? 14 : 30;
  const displayName = userName.trim() || 'Admin';

  // Seri aktivitas harian dari log aktual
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

  // Komposisi aksi nyata untuk semi-circle gauge
  const actionBreakdown = useMemo(() => {
    let authCount = 0;
    let contentCount = 0;
    let adminCount = 0;

    for (const log of logs) {
      const a = log.action.toLowerCase();
      if (a.includes('login') || a.includes('logout') || a.includes('password') || a.includes('auth')) {
        authCount += 1;
      } else if (
        a.includes('link') ||
        a.includes('news') ||
        a.includes('slide') ||
        a.includes('pillar') ||
        a.includes('survey') ||
        a.includes('agenda') ||
        a.includes('module')
      ) {
        contentCount += 1;
      } else {
        adminCount += 1;
      }
    }

    const total = authCount + contentCount + adminCount;
    const primaryPct =
      total > 0 ? Math.round(((authCount + contentCount) / total) * 100) : 0;

    return { authCount, contentCount, adminCount, total, primaryPct };
  }, [logs]);

  const manageableTabs = useMemo(
    () => navItems.filter((item) => item.id !== 'overview'),
    [navItems]
  );

  const visibleModules = useMemo(() => {
    const base =
      moduleFilter === 'teams'
        ? manageableTabs.filter((t) => t.id.startsWith('team:') || t.id.startsWith('mod:'))
        : manageableTabs;
    return base.slice(0, 5);
  }, [manageableTabs, moduleFilter]);

  // Koordinat SVG Line Chart (viewBox 640 x 210)
  const svgWidth = 640;
  const svgHeight = 210;
  const padLeft = 34;
  const padRight = 14;
  const padTop = 16;
  const padBottom = 28;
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

  const activePoint = hoveredIdx !== null ? coords[hoveredIdx] : null;
  const yTicks = [0, Math.round(maxCount / 2), maxCount];
  const labelStride = range === '30d' ? 5 : range === '14d' ? 2 : 1;

  // Semi-circle Gauge SVG math (radius 76, arc length = PI * 76 ≈ 238.76)
  const gaugeRadius = 76;
  const halfCircumference = Math.PI * gaugeRadius;
  const gTotal = Math.max(1, actionBreakdown.total);
  const seg1Len = (actionBreakdown.authCount / gTotal) * halfCircumference;
  const seg2Len = (actionBreakdown.contentCount / gTotal) * halfCircumference;
  const seg3Len = (actionBreakdown.adminCount / gTotal) * halfCircumference;

  // Quick actions (4 cards — Home Page Teal & Soft-Minimal palette)
  const quickActions = isSuperAdmin
    ? [
        {
          id: 'users',
          title: 'Kelola Pengguna',
          subtitle: `${usersTotal} akun pegawai aktif`,
          icon: Users,
          tone: 'mint' as LiquidGlassIconTone,
        },
        {
          id: 'pages',
          title: 'Halaman Portal',
          subtitle: 'Kelola direktori & navigasi',
          icon: DocumentText,
          tone: 'mint' as LiquidGlassIconTone,
        },
        {
          id: 'teams',
          title: 'Daftar Tim Kerja',
          subtitle: `${teams.length} unit fungsi BPS 1903`,
          icon: Layers,
          tone: 'neutral' as LiquidGlassIconTone,
        },
        {
          id: 'logs',
          title: 'Log Aktivitas',
          subtitle: `${logsTotal} catatan audit`,
          icon: ScrollText,
          tone: 'mint' as LiquidGlassIconTone,
        },
      ]
    : manageableTabs.slice(0, 4).map((t, i) => {
        const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
          activities: ClipboardList,
          progress: Trophy,
          evaluations: ClipboardCheck,
          'mod:news-sync': RefreshCw,
          'mod:news': Newspaper,
          'mod:hr': UserCog,
          'mod:evaluations': ClipboardCheck,
          'mod:produksi': Factory,
          'mod:sektoral-monitoring': ClipboardCheck,
          'mod:sektoral': BookOpen,
          'mod:zi': ShieldCheck,
          'mod:partners': Users,
        };
        const resolvedIcon =
          iconMap[t.id] ?? (t.id.startsWith('mod:slides') ? PhotoIcon : LayoutGrid);
        return {
          id: t.id,
          title: t.label.replace(/^Card\s+/i, ''),
          subtitle: t.group,
          icon: resolvedIcon,
          tone: (i % 2 === 0 ? 'mint' : 'neutral') as LiquidGlassIconTone,
        };
      });

  // 4 KPI Cards (real data only — Home Page palette)
  const kpiCards = isSuperAdmin
    ? [
        {
          eyebrow: 'Direktori pegawai',
          label: 'Total Pengguna',
          value: String(usersTotal),
          meta: 'Terintegrasi Sanctum',
          tone: 'dark' as LiquidGlassIconTone,
          icon: Users,
        },
        {
          eyebrow: 'Struktur SMOFBAR',
          label: 'Tim Kerja Aktif',
          value: String(teams.length),
          meta: 'Unit fungsi BPS 1903',
          tone: 'brand' as LiquidGlassIconTone,
          icon: Layers,
        },
        {
          eyebrow: `${daysCount} hari terakhir`,
          label: 'Aktivitas Tercatat',
          value: String(totalInRange),
          meta: `dari ${logsTotal} total log`,
          tone: 'teal' as LiquidGlassIconTone,
          icon: Clock,
        },
        {
          eyebrow: 'Hak akses sesi',
          label: 'Super Admin',
          value: String(manageableTabs.length),
          meta: 'Modul dapat dikelola',
          tone: 'mint' as LiquidGlassIconTone,
          icon: ShieldCheck,
        },
      ]
    : [
        {
          eyebrow: 'Penugasan aktif',
          label: 'Tim Dikelola',
          value: String(adminTeams.length),
          meta: adminTeams.map((t) => t.code.toUpperCase()).join(', ') || '-',
          tone: 'dark' as LiquidGlassIconTone,
          icon: Layers,
        },
        {
          eyebrow: 'Panel manajemen',
          label: 'Modul CRUD',
          value: String(manageableTabs.length),
          meta: 'Card & modul khusus',
          tone: 'brand' as LiquidGlassIconTone,
          icon: LayoutGrid,
        },
        {
          eyebrow: 'Status autentikasi',
          label: 'Ketua Tim',
          value: 'Aktif',
          meta: userNip || 'Terverifikasi',
          tone: 'teal' as LiquidGlassIconTone,
          icon: CheckCircle,
        },
        {
          eyebrow: 'Akses portal',
          label: 'Halaman Publik',
          value: '14',
          meta: 'Kanal kerja SMOFBAR',
          tone: 'mint' as LiquidGlassIconTone,
          icon: DocumentText,
        },
      ];

  const barColors = [
    'bg-[#E8F3FF] text-[#0A58CA] border-[#93C5FD]/60 dark:bg-[#132945] dark:text-[#7DD3FC] dark:border-[#60A5FA]/35',
    'bg-[#F5F5F5] text-[#1C1C1C] border-[#E6E6E6] dark:bg-[#17233B] dark:text-[#F0F6FC] dark:border-[#233350]',
    'bg-[#E8F3FF]/80 text-[#0A58CA] border-[#93C5FD]/50 dark:bg-[#102642] dark:text-[#7DD3FC] dark:border-[#60A5FA]/30',
    'bg-[#F5F5F5] text-[#1C1C1C] border-[#E6E6E6] dark:bg-[#17233B] dark:text-[#F0F6FC] dark:border-[#233350]',
    'bg-[#E8F3FF]/65 text-[#0A58CA] border-[#93C5FD]/40 dark:bg-[#0D1E36] dark:text-[#7DD3FC] dark:border-[#60A5FA]/25',
  ];

  return (
    <div className="space-y-5">
      {/* Greeting Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[var(--adm-ink)]">
            {getGreeting()}, {displayName}
          </h1>
          <p className="text-[13.5px] text-[var(--adm-muted)] mt-0.5">
            {isSuperAdmin ? (
              <>
                Tercatat{' '}
                <span className="font-semibold text-[var(--adm-accent)] tabular-nums">
                  {totalInRange} aktivitas
                </span>{' '}
                dalam {daysCount} hari terakhir pada {teams.length} tim kerja aktif.
              </>
            ) : (
              <>
                Anda mengelola{' '}
                <span className="font-semibold text-[var(--adm-accent)] tabular-nums">
                  {manageableTabs.length} modul
                </span>{' '}
                untuk {adminTeams.map((t) => t.name).join(', ') || 'Tim Kerja'}.
              </>
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectTab(isSuperAdmin ? 'users' : manageableTabs[0]?.id || 'overview')}
          className="btn-brand self-start sm:self-auto min-h-10 h-10 px-4 rounded-full text-[13px]"
        >
          <Plus className="size-4" />
          <span>{isSuperAdmin ? 'Kelola Pengguna' : 'Kelola Konten'}</span>
        </button>
      </div>

      {/* Row 1: 4 Quick Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {quickActions.map((act) => {
          const Icon = act.icon;
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => onSelectTab(act.id)}
              className="group text-left rounded-[16px] border border-[#E6E6E6] bg-white hover:border-[#0B63CE]/40 hover:bg-[#F5F5F5]/60 dark:hover:bg-[#17233B] p-4 flex items-center gap-3.5 transition-colors"
            >
              <LiquidGlassIcon tone={act.tone} size="md">
                <Icon aria-hidden="true" className="size-5" />
              </LiquidGlassIcon>
              <span className="min-w-0">
                <span className="block text-[13.5px] font-semibold text-[#1C1C1C] truncate group-hover:text-[#0A58CA] dark:group-hover:text-[#7DD3FC] transition-colors">
                  {act.title}
                </span>
                <span className="block text-[12px] text-[#6B6B6B] truncate">
                  {act.subtitle}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Row 2: Unified 4-Column KPI Strip */}
      <div className="rounded-[20px] border border-[#E6E6E6] bg-[#F5F5F5] p-2 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-[14px] border border-[#E6E6E6] bg-white p-4 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <LiquidGlassIcon tone={kpi.tone} size="sm">
                  <Icon aria-hidden="true" className="size-4" />
                </LiquidGlassIcon>
                <div className="min-w-0">
                  <p className="text-[11.5px] text-[#6B6B6B] truncate">{kpi.eyebrow}</p>
                  <p className="text-[13.5px] font-semibold text-[#1C1C1C] truncate">
                    {kpi.label}
                  </p>
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold tabular-nums text-[#1C1C1C]">
                  {kpi.value}
                </span>
                <span className="text-[12px] font-medium text-[#0A58CA] truncate">
                  {kpi.meta}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 3: 8-col Module/Team Channels + 4-col Activity Composition Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Kanal Modul & Tim Kerja */}
        <div className="lg:col-span-8 rounded-[20px] border border-[#E6E6E6] bg-white p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-semibold text-[var(--adm-ink)]">
                Kanal Modul &amp; Tim Kerja
              </h2>
              <p className="text-[12px] text-[var(--adm-muted)]">
                Akses cepat pengelolaan konten halaman tim dan modul khusus
              </p>
            </div>
            <div className="inline-flex items-center rounded-lg bg-[var(--adm-card-subtle)] border border-[var(--adm-border)] p-0.5 text-[12px]">
              <button
                type="button"
                onClick={() => setModuleFilter('all')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  moduleFilter === 'all'
                    ? 'bg-[var(--adm-card)] text-[var(--adm-ink)] shadow-xs'
                    : 'text-[var(--adm-muted)] hover:text-[var(--adm-ink)]'
                }`}
              >
                Semua
              </button>
              <button
                type="button"
                onClick={() => setModuleFilter('teams')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  moduleFilter === 'teams'
                    ? 'bg-[var(--adm-card)] text-[var(--adm-ink)] shadow-xs'
                    : 'text-[var(--adm-muted)] hover:text-[var(--adm-ink)]'
                }`}
              >
                Tim Kerja
              </button>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            {visibleModules.map((item, idx) => {
              const teamCode = item.id.startsWith('team:') ? item.id.slice(5) : null;
              const pageId = teamCode ? TEAM_CODE_TO_PAGE[teamCode] : null;
              const barStyle = barColors[idx % barColors.length];

              return (
                <div
                  key={item.id}
                  className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 sm:gap-3"
                >
                  <span className="sm:col-span-3 text-[12.5px] font-medium text-[var(--adm-muted)] truncate">
                    {item.group}
                  </span>
                  <div className="sm:col-span-9 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectTab(item.id)}
                      className={`flex-1 text-left rounded-full border px-4 py-2 text-[12.5px] font-semibold flex items-center justify-between gap-2 transition-opacity hover:opacity-85 ${barStyle}`}
                    >
                      <span className="truncate">
                        {item.label.replace(/^Card\s+/i, '')}
                      </span>
                      <span className="font-mono text-[11px] opacity-80 shrink-0">
                        Kelola →
                      </span>
                    </button>
                    {pageId && (
                      <button
                        type="button"
                        title="Lihat halaman publik"
                        aria-label={`Lihat halaman publik ${item.label}`}
                        onClick={() => onNavigate(pageId)}
                        className="size-8 rounded-full border border-[var(--adm-border)] bg-[var(--adm-card-subtle)] hover:bg-[var(--adm-hover)] text-[var(--adm-muted)] hover:text-[var(--adm-ink)] flex items-center justify-center shrink-0 transition-colors"
                      >
                        <ArrowUpRight className="size-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Semi-Circle Gauge (Komposisi Aktivitas) */}
        <div className="lg:col-span-4 rounded-[20px] border border-[#E6E6E6] bg-white p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-[15px] font-semibold text-[var(--adm-ink)]">
                Komposisi Aktivitas
              </h2>
              <p className="text-[12px] text-[var(--adm-muted)]">
                Distribusi {actionBreakdown.total} log terbaru
              </p>
            </div>
            {isSuperAdmin && (
              <button
                type="button"
                onClick={() => onSelectTab('logs')}
                className="text-[12px] font-medium text-[var(--adm-muted)] hover:text-[var(--adm-ink)] transition-colors"
              >
                Detail
              </button>
            )}
          </div>

          <div className="flex flex-col items-center justify-center py-2">
            <svg viewBox="0 0 200 118" className="w-full max-w-[220px]" role="img" aria-label="Grafik komposisi aktivitas">
              {/* Background Arc */}
              <path
                d="M 24 102 A 76 76 0 0 1 176 102"
                fill="none"
                stroke="var(--adm-border)"
                strokeWidth="14"
                strokeLinecap="round"
              />
              {/* Segment 1: Auth */}
              {seg1Len > 0 && (
                <path
                  d="M 24 102 A 76 76 0 0 1 176 102"
                  fill="none"
                  stroke="var(--adm-accent)"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={`${seg1Len} ${halfCircumference}`}
                />
              )}
              {/* Segment 2: Konten */}
              {seg2Len > 0 && (
                <path
                  d="M 24 102 A 76 76 0 0 1 176 102"
                  fill="none"
                  stroke="#2294F2"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={`${seg2Len} ${halfCircumference}`}
                  strokeDashoffset={-seg1Len}
                />
              )}
              {/* Segment 3: Admin */}
              {seg3Len > 0 && (
                <path
                  d="M 24 102 A 76 76 0 0 1 176 102"
                  fill="none"
                  stroke="#7DC4FF"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={`${seg3Len} ${halfCircumference}`}
                  strokeDashoffset={-(seg1Len + seg2Len)}
                />
              )}
              <text
                x="100"
                y="84"
                textAnchor="middle"
                className="font-display font-bold text-[26px]"
                fill="var(--adm-ink)"
              >
                {actionBreakdown.total > 0 ? `${actionBreakdown.primaryPct}%` : '0%'}
              </text>
              <text
                x="100"
                y="102"
                textAnchor="middle"
                className="text-[10.5px]"
                fill="var(--adm-muted)"
              >
                auth &amp; konten
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[var(--adm-border)] text-[12px]">
            <div>
              <span className="flex items-center gap-1.5 text-[var(--adm-muted)]">
                <span className="size-2 rounded-full bg-[var(--adm-accent)]" aria-hidden="true" />
                Auth
              </span>
              <p className="font-semibold tabular-nums text-[var(--adm-ink)] mt-0.5">
                {actionBreakdown.authCount} log
              </p>
            </div>
            <div>
              <span className="flex items-center gap-1.5 text-[var(--adm-muted)]">
                <span className="size-2 rounded-full bg-[#2294F2]" aria-hidden="true" />
                Konten
              </span>
              <p className="font-semibold tabular-nums text-[var(--adm-ink)] mt-0.5">
                {actionBreakdown.contentCount} log
              </p>
            </div>
            <div>
              <span className="flex items-center gap-1.5 text-[var(--adm-muted)]">
                <span className="size-2 rounded-full bg-[#7DC4FF]" aria-hidden="true" />
                Admin
              </span>
              <p className="font-semibold tabular-nums text-[var(--adm-ink)] mt-0.5">
                {actionBreakdown.adminCount} log
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: 8-col Daily Activity Line Chart + 4-col Recent Activity / Fastest Completions */}
      {(isSuperAdmin || isHead) && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Line Chart */}
          <div className="lg:col-span-8 rounded-[20px] border border-[#E6E6E6] bg-white p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-[15px] font-semibold text-[var(--adm-ink)]">
                  Aktivitas Portal Harian
                </h2>
                <p className="text-[12px] text-[var(--adm-muted)]">
                  Ringkasan harian log sistem dalam {daysCount} hari terakhir
                </p>
              </div>
              <div
                className="inline-flex items-center rounded-lg bg-[var(--adm-card-subtle)] border border-[var(--adm-border)] p-0.5 text-[12px]"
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
                    className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                      range === opt.id
                        ? 'bg-[var(--adm-card)] text-[var(--adm-ink)] shadow-xs'
                        : 'text-[var(--adm-muted)] hover:text-[var(--adm-ink)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-baseline gap-6">
              <div>
                <p className="text-[11.5px] text-[var(--adm-muted)]">Dalam {daysCount} hari</p>
                <p className="font-display text-xl font-bold tabular-nums text-[var(--adm-ink)]">
                  {totalInRange} aksi
                </p>
              </div>
              <div>
                <p className="text-[11.5px] text-[var(--adm-muted)]">Total arsip log</p>
                <p className="font-display text-xl font-bold tabular-nums text-[var(--adm-ink)]">
                  {logsTotal} aksi
                </p>
              </div>
              {activePoint && (
                <div className="ml-auto rounded-lg bg-[var(--adm-accent-soft)] px-3 py-1 text-[12px] font-semibold text-[var(--adm-accent-ink)] tabular-nums">
                  {activePoint.label}: {activePoint.count} aksi
                </div>
              )}
            </div>

            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-[210px] overflow-visible"
              role="img"
              aria-label={`Grafik aktivitas portal ${daysCount} hari terakhir`}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {yTicks.map((tick) => {
                const y = padTop + plotH - (tick / maxCount) * plotH;
                return (
                  <g key={tick}>
                    <line
                      x1={padLeft}
                      x2={svgWidth - padRight}
                      y1={y}
                      y2={y}
                      stroke="var(--adm-border)"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={padLeft - 8}
                      y={y + 4}
                      textAnchor="end"
                      className="text-[10px] font-mono"
                      fill="var(--adm-muted)"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {activePoint && (
                <line
                  x1={activePoint.x}
                  x2={activePoint.x}
                  y1={padTop}
                  y2={padTop + plotH}
                  stroke="#2294F2"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
              )}

              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="var(--adm-accent)"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              )}

              {coords.map((pt, idx) => (
                <g key={pt.key}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={hoveredIdx === idx ? 5 : 3}
                    fill="var(--adm-accent)"
                    stroke="var(--adm-card)"
                    strokeWidth={hoveredIdx === idx ? 2 : 1.5}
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
                      y={svgHeight - 6}
                      textAnchor="middle"
                      className="text-[10px]"
                      fill="var(--adm-muted)"
                    >
                      {pt.label}
                    </text>
                  )}
                </g>
              ))}
            </svg>
          </div>

          {/* Right: Penyelesaian Tugas Tercepat (Kepala BPS) / Aktivitas Terbaru (Super Admin) */}
          <div className="lg:col-span-4 rounded-[20px] border border-[#E6E6E6] bg-white p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-[15px] font-semibold text-[var(--adm-ink)]">
                  {isHead && !isSuperAdmin ? 'Penyelesaian Tugas Tercepat' : 'Aktivitas Terbaru'}
                </h2>
                <p className="text-[12px] text-[var(--adm-muted)]">
                  {isHead && !isSuperAdmin
                    ? 'Peringkat durasi tercepat penyelesaian tugas'
                    : 'Aksi terakhir pengguna portal'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectTab(isHead && !isSuperAdmin ? 'progress' : 'logs')}
                className="text-[12px] font-medium text-[var(--adm-muted)] hover:text-[var(--adm-ink)] transition-colors cursor-pointer"
              >
                Lihat semua
              </button>
            </div>

            {isHead && !isSuperAdmin ? (
              <div className="divide-y divide-[var(--adm-border)]">
                {fastestCompletions.length === 0 ? (
                  <p className="py-8 text-center text-[12.5px] text-[var(--adm-muted)]">
                    Belum ada penugasan yang diselesaikan.
                  </p>
                ) : (
                  fastestCompletions.slice(0, 6).map((item, idx) => (
                    <div key={item.id} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`size-8 rounded-full font-bold text-[11.5px] tabular-nums flex items-center justify-center shrink-0 ${
                            idx === 0
                              ? 'bg-[#0B63CE] text-white'
                              : 'bg-[var(--adm-accent-soft)] text-[var(--adm-accent-ink)]'
                          }`}
                        >
                          #{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-[var(--adm-ink)] truncate">
                            {item.completed_by_name}
                          </p>
                          <p
                            className="text-[11.5px] text-[var(--adm-muted)] truncate"
                            title={item.title}
                          >
                            {item.title}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#E8F3FF] text-[#0A58CA] px-2.5 py-0.5 text-[11px] font-semibold tabular-nums">
                        {formatDuration(item.duration_seconds)}
                      </span>
                    </div>
                  ))
                )}
              </div>
            ) : (
            <div className="divide-y divide-[var(--adm-border)]">
              {logs.length === 0 ? (
                <p className="py-8 text-center text-[12.5px] text-[var(--adm-muted)]">
                  Belum ada log aktivitas tercatat.
                </p>
              ) : (
                logs.slice(0, 5).map((log) => {
                  const actor = log.user?.employee?.name || log.user?.email || 'Sistem';
                  return (
                    <div key={log.id} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="relative shrink-0">
                          <div className="size-9 rounded-full bg-[var(--adm-accent-soft)] text-[var(--adm-accent-ink)] font-semibold text-xs flex items-center justify-center">
                            {getInitials(actor)}
                          </div>
                          <span
                            aria-hidden="true"
                            className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-emerald-500 ring-2 ring-[var(--adm-card)]"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-[var(--adm-ink)] truncate">
                            {actor}
                          </p>
                          <p className="text-[11.5px] font-mono text-[var(--adm-muted)] truncate">
                            {log.action}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-[var(--adm-muted)] shrink-0">
                        {new Date(log.created_at).toLocaleDateString('id-ID', {
                          day: '2-digit',
                          month: 'short',
                        })}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
