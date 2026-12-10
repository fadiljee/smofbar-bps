import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownTrayIcon as Download,
  ArrowLeftIcon as ArrowLeft,
  ArrowRightStartOnRectangleIcon as LogOut,
  ArrowUpTrayIcon as Upload,
  Bars3Icon as PanelLeft,
  BookOpenIcon as BookOpen,
  BuildingOffice2Icon as Factory,
  ChartBarIcon as Activity,
  ChevronRightIcon as ChevronRight,
  HomeIcon as LayoutDashboard,
  MoonIcon as Moon,
  NewspaperIcon as Newspaper,
  PlusIcon as Plus,
  ShieldCheckIcon as ShieldCheck,
  Square3Stack3DIcon as Layers,
  Squares2X2Icon as LayoutGrid,
  SunIcon as Sun,
  UsersIcon as Users,
} from '@heroicons/react/24/outline';
import { BpsLogoBadge } from '../../components/common/VisualAssets';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { ConfirmDialog } from '../../components/ui/confirm-dialog';
import { Input } from '../../components/ui/input';
import { PaginationBar } from '../../components/ui/pagination';
import { Sheet } from '../../components/ui/sheet';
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
import { API_BASE_URL, api, extractErrorMessage } from '../../lib/api';
import { adminTabToPath, pathToAdminTab, pushUrl } from '../../lib/routes';
import {
  ApiActivityLog,
  ApiAdminTeam,
  ApiAdminUser,
  ApiImportBatch,
  PageNavigationProps,
  PaginatedResponse,
} from '../../types';
import { ActivityLogsPanel } from './ActivityLogsPanel';
import { DashboardOverviewPanel } from './DashboardOverviewPanel';
import { SuperAdminUsersPanel } from './SuperAdminUsersPanel';
import { TeamCardsCrudPanel } from './TeamCardsCrudPanel';
import {
  NerwilisNewsCrudCard,
  PartnersCrudCard,
  ProductionSurveysCrudCard,
  SektoralCrudCard,
  ZiEvidencesCrudCard,
} from './TeamSpecialModulesPanel';

export function AdminDashboardPage({ onNavigate }: PageNavigationProps) {
  const { user, isSuperAdmin, adminTeams, isTeamAdmin, logout } = useAuth();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const navItems = useMemo(() => {
    const items: { id: string; label: string; group: string; icon: React.ReactNode }[] = [
      {
        id: 'overview',
        label: 'Dashboard',
        group: 'Utama',
        icon: <LayoutDashboard className="size-4 shrink-0" />,
      },
    ];

    if (isSuperAdmin) {
      items.push(
        { id: 'users', label: 'Pengguna & Peran Tim', group: 'Administrasi', icon: <Users className="size-4 shrink-0" /> },
        { id: 'imports', label: 'Impor CSV Pegawai', group: 'Administrasi', icon: <Upload className="size-4 shrink-0" /> },
        { id: 'teams', label: 'Tim Kerja', group: 'Administrasi', icon: <Layers className="size-4 shrink-0" /> },
        { id: 'logs', label: 'Log Aktivitas', group: 'Administrasi', icon: <Activity className="size-4 shrink-0" /> }
      );
    }

    for (const team of adminTeams) {
      if (team.code !== 'produksi') {
        items.push({
          id: `team:${team.code}`,
          label: `Card ${team.name}`,
          group: 'Konten Tim Kerja',
          icon: <LayoutGrid className="size-4 shrink-0" />,
        });
      }
      if (team.code === 'nerwilis') {
        items.push({
          id: 'mod:news',
          label: 'Berita Nerwilis',
          group: 'Konten Tim Kerja',
          icon: <Newspaper className="size-4 shrink-0" />,
        });
      }
      if (team.code === 'pss') {
        items.push({
          id: 'mod:sektoral',
          label: 'Agenda & Modul PSS',
          group: 'Konten Tim Kerja',
          icon: <BookOpen className="size-4 shrink-0" />,
        });
      }
      if (team.code === 'rb') {
        items.push({
          id: 'mod:zi',
          label: 'Bukti Dukung ZI',
          group: 'Konten Tim Kerja',
          icon: <ShieldCheck className="size-4 shrink-0" />,
        });
      }
      if (team.code === 'produksi') {
        items.push({
          id: 'mod:produksi',
          label: 'Pilar & Survei Produksi',
          group: 'Konten Tim Kerja',
          icon: <Factory className="size-4 shrink-0" />,
        });
      }
      if (team.code === 'lapangan') {
        items.push({
          id: 'mod:partners',
          label: 'Mitra Lapangan',
          group: 'Konten Tim Kerja',
          icon: <Users className="size-4 shrink-0" />,
        });
      }
    }

    return items;
  }, [isSuperAdmin, adminTeams]);

  const defaultTab = navItems[0]?.id ?? 'overview';
  const [adminTheme, setAdminTheme] = useState<'light' | 'dark'>(() => {
    try {
      return localStorage.getItem('smofbar:admin_theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const toggleAdminTheme = () => {
    setAdminTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('smofbar:admin_theme', next);
      } catch {
        // abaikan
      }
      return next;
    });
  };
  const isDark = adminTheme === 'dark';

  const [activeTab, setActiveTab] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const fromUrl = pathToAdminTab(window.location.pathname);
      if (fromUrl && navItems.some((n) => n.id === fromUrl)) return fromUrl;
    }
    try {
      const saved = localStorage.getItem('smofbar:admin_tab');
      if (saved && navItems.some((n) => n.id === saved)) return saved;
    } catch {
      // abaikan
    }
    return defaultTab;
  });

  // Pastikan URL /dashboard/... selalu selaras dengan tab aktif & tombol Back/Forward
  useEffect(() => {
    const validTab = navItems.some((n) => n.id === activeTab) ? activeTab : defaultTab;
    if (validTab !== activeTab) {
      setActiveTab(validTab);
    }
    pushUrl(adminTabToPath(validTab), true);
  }, [activeTab, defaultTab, navItems]);

  useEffect(() => {
    const onPopState = () => {
      const fromUrl = pathToAdminTab(window.location.pathname);
      if (fromUrl && navItems.some((n) => n.id === fromUrl)) {
        setActiveTab(fromUrl);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [navItems]);

  const [feedback, setFeedback] = useState<string | null>(null);
  const [actionErr, setActionErr] = useState<string | null>(null);
  const [confirmState, setConfirmState] = useState<{
    open: boolean;
    title: string;
    description: string;
    confirmLabel: string;
    loading?: boolean;
    onConfirm: () => Promise<void>;
  } | null>(null);

  // Pagination states (Super Admin)
  const [importsPage, setImportsPage] = useState(1);
  const [csvFile, setCsvFile] = useState<File | null>(null);

  // Super Admin Queries (for KPI cards & tabs)
  const usersRes = useApiQuery<PaginatedResponse<ApiAdminUser>>(
    isSuperAdmin ? '/api/admin/users?per_page=1' : null
  );
  const importsRes = useApiQuery<PaginatedResponse<ApiImportBatch>>(
    isSuperAdmin && activeTab === 'imports' ? `/api/admin/imports?page=${importsPage}` : null
  );
  const teamsRes = useApiQuery<{ data: ApiAdminTeam[] }>(
    isSuperAdmin ? '/api/admin/teams' : null
  );
  const logsRes = useApiQuery<PaginatedResponse<ApiActivityLog>>(
    isSuperAdmin && activeTab === 'overview' ? '/api/admin/activity-logs?per_page=15' : null
  );

  const getPageMeta = <T,>(res: PaginatedResponse<T> | null, fallbackPage: number) => ({
    currentPage: res?.meta?.current_page ?? res?.current_page ?? fallbackPage,
    lastPage: res?.meta?.last_page ?? res?.last_page ?? 1,
    total: res?.meta?.total ?? res?.total ?? res?.data.length ?? 0,
  });

  const runAction = async (fn: () => Promise<void>, successMsg: string) => {
    setFeedback(null);
    setActionErr(null);
    try {
      await fn();
      setFeedback(successMsg);
    } catch (err) {
      setActionErr(extractErrorMessage(err));
    }
  };

  const requestConfirm = (opts: {
    title: string;
    description: string;
    confirmLabel: string;
    onConfirm: () => Promise<void>;
  }) => {
    setConfirmState({ open: true, ...opts });
  };

  const handleSelectTab = (id: string) => {
    setActiveTab(id);
    setMobileNavOpen(false);
    pushUrl(adminTabToPath(id));
    try {
      localStorage.setItem('smofbar:admin_tab', id);
    } catch {
      // abaikan
    }
    setFeedback(null);
    setActionErr(null);
  };

  const handleUploadCsv = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!csvFile) return;
    await runAction(async () => {
      const form = new FormData();
      form.append('file', csvFile);
      await api('/api/admin/imports', { method: 'POST', body: form });
      setCsvFile(null);
      importsRes.refetch();
    }, 'CSV berhasil diunggah & dipratinjau.');
  };

  const activeNavMeta = navItems.find((n) => n.id === activeTab);
  const activeTeamForCards = activeTab.startsWith('team:')
    ? adminTeams.find((t) => t.code === activeTab.slice(5))
    : undefined;

  const groupedNav = useMemo(() => {
    const groups: Record<string, typeof navItems> = {};
    for (const item of navItems) {
      if (!groups[item.group]) groups[item.group] = [];
      groups[item.group].push(item);
    }
    return Object.entries(groups);
  }, [navItems]);

  const TEAM_DOT_COLORS = [
    'bg-indigo-500',
    'bg-sky-500',
    'bg-amber-500',
    'bg-emerald-500',
    'bg-violet-500',
    'bg-teal-500',
  ];

  const userInitials = (user?.name || 'AD')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');

  const totalTeamsCount = Math.max(teamsRes.data?.data?.length ?? 0, adminTeams.length, 1);
  const activeModulesRatio = Math.min(1, Math.max(0.25, navItems.length / 18));
  const filledDots = Math.round(activeModulesRatio * 18);

  const renderSidebarInner = (collapsed: boolean) => (
    <div className="flex flex-col justify-between h-full">
      <div className="p-3 space-y-4 overflow-y-auto">
        {/* Brand Header */}
        <div className="flex items-center justify-center px-2 py-2">
          <BpsLogoBadge className={`${collapsed ? 'h-9' : 'h-12'} w-auto shrink-0`} />
        </div>

        {/* Grouped Navigation */}
        <nav className="space-y-4" aria-label="Menu Dashboard">
          {groupedNav.map(([groupLabel, items]) => (
            <div key={groupLabel} className="space-y-0.5">
              {!collapsed && groupLabel !== 'Utama' && (
                <p className="px-2.5 pb-1 text-[11px] font-medium text-[var(--adm-muted)]">
                  {groupLabel}
                </p>
              )}
              {items.map((item, idx) => {
                const active = activeTab === item.id;
                const isTeamItem = item.id.startsWith('team:');
                const teamCode = isTeamItem ? item.id.slice(5, 8).toUpperCase() : null;
                const dotColor = TEAM_DOT_COLORS[idx % TEAM_DOT_COLORS.length];

                return (
                  <button
                    key={item.id}
                    type="button"
                    title={collapsed ? item.label : undefined}
                    onClick={() => handleSelectTab(item.id)}
                    className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] transition-colors ${
                      collapsed ? 'justify-center' : 'justify-between text-left'
                    } ${
                      active
                        ? 'bg-[var(--adm-active-bg)] text-[var(--adm-ink)] font-semibold shadow-xs ring-1 ring-[var(--adm-border)]'
                        : 'text-[var(--adm-body)] font-medium hover:bg-[var(--adm-hover)] hover:text-[var(--adm-ink)]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      {isTeamItem ? (
                        <span
                          aria-hidden="true"
                          className={`size-2 rounded-full shrink-0 ${dotColor}`}
                        />
                      ) : (
                        <span className={active ? 'text-[var(--adm-accent)]' : 'text-[var(--adm-muted)]'}>
                          {item.icon}
                        </span>
                      )}
                      {!collapsed && (
                        <span className="truncate">
                          {isTeamItem ? item.label.replace(/^Card\s+/i, '') : item.label}
                        </span>
                      )}
                    </span>
                    {!collapsed && teamCode && (
                      <span className="font-mono text-[10px] tracking-wider text-[var(--adm-muted)] shrink-0">
                        {teamCode}
                      </span>
                    )}
                    {!collapsed && item.id === 'logs' && (
                      <span className="size-5 rounded-full bg-[var(--adm-accent)] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums shrink-0">
                        {Math.min(99, getPageMeta(logsRes.data, 1).total)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Sidebar Footer (Portal Status Card + User Profile) */}
      <div className="p-3 border-t border-[var(--adm-border)] space-y-2.5">
        {!collapsed && (
          <div className="rounded-xl bg-[var(--adm-card)] border border-[var(--adm-border)] p-3 space-y-2">
            <div className="flex items-center justify-between text-[11.5px]">
              <span className="font-semibold text-[var(--adm-ink)]">SMOFBAR 1903</span>
              <span className="text-[var(--adm-muted)] tabular-nums">
                {totalTeamsCount} tim
              </span>
            </div>
            <div className="flex items-center gap-1" aria-hidden="true">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className={`size-1.5 rounded-full ${
                    i < filledDots
                      ? 'bg-[var(--adm-accent)]'
                      : 'bg-[var(--adm-border-strong)]'
                  }`}
                />
              ))}
            </div>
            <p className="text-[11px] text-[var(--adm-muted)] tabular-nums">
              {navItems.length} modul aktif · {isSuperAdmin ? 'Admin Super' : 'Ketua Tim'}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="size-8 rounded-full bg-[var(--adm-accent-soft)] text-[var(--adm-accent-ink)] font-semibold text-xs flex items-center justify-center shrink-0">
              {userInitials}
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[var(--adm-ink)] truncate">{user?.name}</p>
                <p className="text-[11px] text-[var(--adm-muted)] truncate font-mono">
                  {user?.nip || 'Admin'}
                </p>
              </div>
            )}
          </div>
          {!collapsed && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                title="Kembali ke Home Page"
                aria-label="Kembali ke Home Page"
                onClick={() => onNavigate('01')}
                className="size-8 rounded-lg text-[var(--adm-muted)] hover:text-[var(--adm-ink)] hover:bg-[var(--adm-hover)] flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                title="Keluar"
                aria-label="Keluar dari SMOFBAR"
                onClick={() =>
                  requestConfirm({
                    title: 'Keluar dari SMOFBAR?',
                    description: `Sesi aktif akun ${user?.name || 'Anda'} akan diakhiri.`,
                    confirmLabel: 'Ya, Keluar',
                    onConfirm: async () => {
                      await logout();
                    },
                  })
                }
                className="size-8 rounded-lg text-[var(--adm-muted)] hover:text-red-500 hover:bg-red-500/10 flex items-center justify-center transition-colors"
              >
                <LogOut className="size-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={`admin-shell ${isDark ? 'admin-dark' : ''} min-h-screen bg-[var(--adm-rail)] flex text-[var(--adm-ink)] transition-colors duration-200`}
    >
      {/* Desktop Collapsible Seamless Sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 sticky top-0 h-screen transition-[width] duration-200 ${
          sidebarCollapsed ? 'w-[68px]' : 'w-[252px]'
        }`}
      >
        {renderSidebarInner(sidebarCollapsed)}
      </aside>

      {/* Mobile Sidebar Drawer Sheet */}
      <Sheet
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        side="left"
        className={`p-0 ${isDark ? 'bg-[#0f0f10] text-[#f4f4f6] border-[#26262b]' : 'bg-[#f7f7f6]'}`}
      >
        {renderSidebarInner(false)}
      </Sheet>

      {/* Main Inset Workspace Canvas */}
      <div className="flex-1 min-w-0 lg:p-2.5 flex flex-col">
        <div className="flex-1 flex flex-col bg-[var(--adm-canvas)] lg:rounded-2xl border border-[var(--adm-border)] shadow-xs overflow-x-clip">
          {/* Integrated Workspace Topbar */}
          <header className="sticky top-0 z-30 h-13 border-b border-[var(--adm-border)] bg-[var(--adm-canvas)]/95 backdrop-blur-sm px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                aria-label="Toggle sidebar"
                onClick={() => {
                  if (window.innerWidth < 1024) {
                    setMobileNavOpen(true);
                  } else {
                    setSidebarCollapsed((v) => !v);
                  }
                }}
                className="size-9 rounded-lg text-[var(--adm-muted)] hover:text-[var(--adm-ink)] hover:bg-[var(--adm-hover)] flex items-center justify-center transition-colors shrink-0"
              >
                <PanelLeft className="size-4" />
              </button>
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] min-w-0">
                <span className="font-semibold text-[var(--adm-ink)] truncate">
                  {activeNavMeta?.label || 'Dashboard'}
                </span>
                {activeNavMeta?.group && activeNavMeta.group !== 'Utama' && (
                  <>
                    <ChevronRight className="size-3.5 text-[var(--adm-muted)] hidden sm:inline shrink-0" />
                    <span className="text-[var(--adm-muted)] hidden sm:inline truncate">
                      {activeNavMeta.group}
                    </span>
                  </>
                )}
              </nav>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden md:inline-flex items-center gap-1.5 text-[12px] text-[var(--adm-muted)] mr-1">
                <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                <span>Sanctum SPA aktif</span>
              </span>

              <button
                type="button"
                onClick={() => onNavigate('01')}
                className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-hover)] text-[12px] font-medium text-[var(--adm-ink)] transition-colors"
              >
                <ArrowLeft className="size-3.5" />
                <span>Portal</span>
              </button>

              {isSuperAdmin && (
                <button
                  type="button"
                  onClick={() => handleSelectTab('users')}
                  className={`inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full text-[12px] font-semibold transition-opacity hover:opacity-90 ${
                    isDark ? 'bg-white text-[#18181b]' : 'bg-[#18181b] text-white'
                  }`}
                >
                  <Plus className="size-3.5" />
                  <span className="hidden sm:inline">Pengguna</span>
                </button>
              )}

              <button
                type="button"
                onClick={toggleAdminTheme}
                aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
                title={isDark ? 'Mode Terang' : 'Mode Gelap'}
                className="size-9 rounded-full border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-hover)] text-[var(--adm-ink)] flex items-center justify-center transition-colors"
              >
                {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </button>
            </div>
          </header>

          <main className="p-4 sm:p-6 max-w-[1360px] w-full mx-auto space-y-5">
            {feedback && (
              <Alert variant="success">
                <AlertDescription>{feedback}</AlertDescription>
              </Alert>
            )}
            {actionErr && (
              <Alert variant="destructive">
                <AlertDescription>{actionErr}</AlertDescription>
              </Alert>
            )}

            {activeTab === 'overview' && (
              <DashboardOverviewPanel
                userName={user?.name || 'Pengguna'}
                userNip={user?.nip}
                isSuperAdmin={isSuperAdmin}
                isDark={isDark}
                usersTotal={getPageMeta(usersRes.data, 1).total}
                teams={teamsRes.data?.data ?? []}
                adminTeams={adminTeams}
                logs={logsRes.data?.data ?? []}
                logsTotal={getPageMeta(logsRes.data, 1).total}
                navItems={navItems}
                onSelectTab={handleSelectTab}
                onNavigate={onNavigate}
              />
            )}

          {/* SUPER ADMIN: PENGGUNA & PERAN 12 TIM KERJA (FULL CRUD) */}
          {isSuperAdmin && activeTab === 'users' && (
            <SuperAdminUsersPanel
              teams={teamsRes.data?.data ?? []}
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
                usersRes.refetch();
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {/* SUPER ADMIN: IMPOR CSV */}
          {isSuperAdmin && activeTab === 'imports' && (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Impor Pegawai (CSV 2 Tahap)</CardTitle>
                  <CardDescription>
                    Header wajib: <code>nip,nama,email,jabatan,golongan,status,tim,telepon</code>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleUploadCsv} className="flex flex-wrap items-center gap-3">
                    <Input
                      type="file"
                      accept=".csv,text/csv"
                      onChange={(e) => setCsvFile(e.target.files?.[0] || null)}
                      className="max-w-xs"
                    />
                    <Button type="submit" disabled={!csvFile}>
                      <Upload className="size-4" />
                      <span>Unggah &amp; Pratinjau</span>
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Riwayat Batch Impor</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>File</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Ringkasan</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {(importsRes.data?.data ?? []).map((b) => (
                        <TableRow key={b.id}>
                          <TableCell className="font-medium">{b.filename}</TableCell>
                          <TableCell>
                            <Badge variant={b.status === 'applied' ? 'success' : 'secondary'}>
                              {b.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-mono text-xs">
                            {b.total_rows} baris • +{b.new_count} baru • {b.error_count} error
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="inline-flex gap-2">
                              {b.status === 'previewed' && b.error_count === 0 && (
                                <Button
                                  size="sm"
                                  onClick={() =>
                                    runAction(async () => {
                                      await api(`/api/admin/imports/${b.id}/apply`, { method: 'POST' });
                                      importsRes.refetch();
                                    }, 'Batch CSV berhasil diterapkan.')
                                  }
                                >
                                  Terapkan
                                </Button>
                              )}
                              {b.has_credentials && (
                                <a
                                  href={`${API_BASE_URL}/api/admin/imports/${b.id}/credentials`}
                                  className="inline-flex items-center gap-1.5 min-h-11 sm:min-h-9 px-3.5 rounded-xl bg-gradient-to-b from-[#0d8274] via-[#0b7366] to-[#085e53] text-white text-xs font-semibold ring-1 ring-white/30 shadow-[0_6px_14px_-4px_rgba(8,94,83,0.38)] hover:brightness-105 transition"
                                >
                                  <Download className="size-3.5" />
                                  <span>Unduh Kredensial (1x)</span>
                                </a>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  <PaginationBar
                    {...getPageMeta(importsRes.data, importsPage)}
                    onPageChange={setImportsPage}
                  />
                </CardContent>
              </Card>
            </div>
          )}

          {/* SUPER ADMIN: TIM KERJA */}
          {isSuperAdmin && activeTab === 'teams' && (
            <Card>
              <CardHeader>
                <CardTitle>Daftar Tim Kerja BPS Kab. Bangka Barat</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {(teamsRes.data?.data ?? []).map((tm) => (
                    <div
                      key={tm.id}
                      className="rounded-[20px] bg-[#F5F5F5] p-4 ring-1 ring-black/5 transition-colors hover:bg-[#DDF1EC]/50"
                    >
                      <Badge variant="default" className="mb-2 font-mono uppercase">
                        {tm.code}
                      </Badge>
                      <p className="font-semibold text-sm text-[#1C1C1C]">{tm.name}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* SUPER ADMIN: LOG AKTIVITAS */}
          {isSuperAdmin && activeTab === 'logs' && <ActivityLogsPanel />}

          {/* KETUA TIM: CRUD PER CARD HALAMAN TIM */}
          {activeTeamForCards && (
            <TeamCardsCrudPanel
              key={activeTeamForCards.code}
              team={activeTeamForCards}
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {/* KETUA TIM: MODUL KHUSUS */}
          {isTeamAdmin('nerwilis') && activeTab === 'mod:news' && (
            <NerwilisNewsCrudCard
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('pss') && activeTab === 'mod:sektoral' && (
            <SektoralCrudCard
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('rb') && activeTab === 'mod:zi' && (
            <ZiEvidencesCrudCard
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('produksi') && activeTab === 'mod:produksi' && (
            <ProductionSurveysCrudCard
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('lapangan') && activeTab === 'mod:partners' && (
            <PartnersCrudCard
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}
          </main>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(confirmState?.open)}
        title={confirmState?.title ?? ''}
        description={confirmState?.description ?? ''}
        confirmLabel={confirmState?.confirmLabel ?? 'Ya, Lanjutkan'}
        loading={Boolean(confirmState?.loading)}
        onCancel={() => setConfirmState(null)}
        onConfirm={async () => {
          if (!confirmState) return;
          setConfirmState((prev) => (prev ? { ...prev, loading: true } : null));
          try {
            await confirmState.onConfirm();
          } finally {
            setConfirmState(null);
          }
        }}
      />
    </div>
  );
}
