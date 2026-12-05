import React, { useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  BookOpen,
  ChevronRight,
  Download,
  Factory,
  KeyRound,
  LayoutGrid,
  Layers,
  LogOut,
  Newspaper,
  PanelLeft,
  Search,
  Shield,
  ShieldCheck,
  Upload,
  Users,
} from 'lucide-react';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { ConfirmDialog } from '../../components/ui/confirm-dialog';
import { Input } from '../../components/ui/input';
import { PaginationBar } from '../../components/ui/pagination';
import { Separator } from '../../components/ui/separator';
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
import {
  ApiActivityLog,
  ApiAdminTeam,
  ApiAdminUser,
  ApiImportBatch,
  PageNavigationProps,
  PaginatedResponse,
} from '../../types';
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
    const items: { id: string; label: string; group: string; icon: React.ReactNode }[] = [];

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

  const defaultTab = navItems[0]?.id ?? 'users';
  const [activeTab, setActiveTab] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('smofbar:admin_tab');
      if (saved && navItems.some((n) => n.id === saved)) return saved;
    } catch {
      // abaikan
    }
    return defaultTab;
  });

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

  // Pagination & search states (Super Admin)
  const [usersSearch, setUsersSearch] = useState('');
  const [usersPage, setUsersPage] = useState(1);
  const [importsPage, setImportsPage] = useState(1);
  const [logsPage, setLogsPage] = useState(1);
  const [csvFile, setCsvFile] = useState<File | null>(null);

  // Super Admin Queries
  const usersRes = useApiQuery<PaginatedResponse<ApiAdminUser>>(
    isSuperAdmin
      ? `/api/admin/users?per_page=10&page=${usersPage}${
          usersSearch.trim() ? `&q=${encodeURIComponent(usersSearch.trim())}` : ''
        }`
      : null
  );
  const importsRes = useApiQuery<PaginatedResponse<ApiImportBatch>>(
    isSuperAdmin && activeTab === 'imports' ? `/api/admin/imports?page=${importsPage}` : null
  );
  const teamsRes = useApiQuery<{ data: ApiAdminTeam[] }>(
    isSuperAdmin ? '/api/admin/teams' : null
  );
  const logsRes = useApiQuery<PaginatedResponse<ApiActivityLog>>(
    isSuperAdmin ? `/api/admin/activity-logs?per_page=15&page=${logsPage}` : null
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

  const renderSidebarInner = (collapsed: boolean) => (
    <div className="flex flex-col justify-between h-full">
      <div className="p-3 space-y-4 overflow-y-auto">
        {/* Brand Header (sidebar-07 style) */}
        <div
          className={`flex items-center gap-2.5 px-2 py-1.5 ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <div className="size-8 rounded-lg bg-slate-900 text-amber-400 flex items-center justify-center shrink-0">
            <Shield aria-hidden="true" className="size-4" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-tight truncate text-slate-950">
                SMOFBAR
              </p>
              <p className="text-[11px] text-slate-500 truncate">
                {isSuperAdmin ? 'Admin Super' : 'Ketua Tim Kerja'}
              </p>
            </div>
          )}
        </div>

        <Separator />

        {/* Grouped Navigation */}
        <nav className="space-y-4" aria-label="Menu Dashboard">
          {groupedNav.map(([groupLabel, items]) => (
            <div key={groupLabel} className="space-y-1">
              {!collapsed && (
                <p className="px-2.5 text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  {groupLabel}
                </p>
              )}
              {items.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={collapsed ? item.label : undefined}
                    onClick={() => handleSelectTab(item.id)}
                    className={`w-full flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
                      collapsed ? 'justify-center' : 'text-left'
                    } ${
                      active
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                    }`}
                  >
                    {item.icon}
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Sidebar Footer */}
      <div className="p-3 border-t border-slate-200 space-y-1.5">
        {!collapsed && (
          <div className="px-2.5 py-1.5 rounded-md bg-slate-50 border border-slate-200/70 mb-1">
            <p className="text-xs font-semibold text-slate-900 truncate">{user?.name}</p>
            <p className="text-[11px] font-mono text-slate-500 truncate">{user?.nip}</p>
          </div>
        )}
        <Button
          variant="outline"
          size={collapsed ? 'icon' : 'sm'}
          title="Kembali ke Home Page"
          onClick={() => onNavigate('01')}
          className={collapsed ? 'w-full' : 'w-full justify-start'}
        >
          <ArrowLeft className="size-4 shrink-0" />
          {!collapsed && <span>Home Page</span>}
        </Button>
        <Button
          variant="ghost"
          size={collapsed ? 'icon' : 'sm'}
          title="Keluar"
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
          className={`${
            collapsed ? 'w-full' : 'w-full justify-start'
          } text-red-600 hover:text-red-700 hover:bg-red-50`}
        >
          <LogOut className="size-4 shrink-0" />
          {!collapsed && <span>Keluar</span>}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50/80 flex text-slate-950">
      {/* Desktop Collapsible Sidebar (shadcn sidebar-07) */}
      <aside
        className={`hidden lg:flex flex-col bg-white border-r border-slate-200 shrink-0 sticky top-0 h-screen transition-[width] duration-200 ${
          sidebarCollapsed ? 'w-[68px]' : 'w-[260px]'
        }`}
      >
        {renderSidebarInner(sidebarCollapsed)}
      </aside>

      {/* Mobile Sidebar Drawer Sheet */}
      <Sheet
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        side="left"
        className="p-0"
      >
        {renderSidebarInner(false)}
      </Sheet>

      {/* Main Inset Canvas (shadcn dashboard-01) */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Breadcrumb Topbar */}
        <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle sidebar"
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setMobileNavOpen(true);
                } else {
                  setSidebarCollapsed((v) => !v);
                }
              }}
            >
              <PanelLeft className="size-4 text-slate-700" />
            </Button>
            <Separator orientation="vertical" className="h-5" />
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm min-w-0">
              <span className="text-slate-500 hidden sm:inline">SMOFBAR</span>
              <ChevronRight className="size-3.5 text-slate-400 hidden sm:inline shrink-0" />
              <span className="text-slate-500 hidden md:inline">
                {activeNavMeta?.group || 'Dashboard'}
              </span>
              <ChevronRight className="size-3.5 text-slate-400 hidden md:inline shrink-0" />
              <span className="font-semibold text-slate-950 truncate">
                {activeNavMeta?.label || 'Dashboard Panel'}
              </span>
            </nav>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {isSuperAdmin && <Badge>Admin Super</Badge>}
            {adminTeams.slice(0, 2).map((t) => (
              <Badge key={t.code} variant="secondary" className="hidden sm:inline-flex">
                Ketua {t.code.toUpperCase()}
              </Badge>
            ))}
          </div>
        </header>

        <main className="p-4 sm:p-6 max-w-6xl w-full mx-auto space-y-6">
          {/* KPI Summary Row (shadcn dashboard-01) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {isSuperAdmin ? (
              <>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardDescription className="text-xs font-medium">Total Pengguna</CardDescription>
                    <Users className="size-4 text-slate-400" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold tabular-nums">
                      {getPageMeta(usersRes.data, 1).total}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">Akun pegawai terdaftar</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardDescription className="text-xs font-medium">Tim Kerja Aktif</CardDescription>
                    <Layers className="size-4 text-slate-400" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold tabular-nums">
                      {teamsRes.data?.data.length ?? 0}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">Unit fungsi BPS 1903</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardDescription className="text-xs font-medium">Log Aktivitas</CardDescription>
                    <Activity className="size-4 text-slate-400" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold tabular-nums">
                      {getPageMeta(logsRes.data, 1).total}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">Tercatat pada audit trail</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardDescription className="text-xs font-medium">Peran Sesi</CardDescription>
                    <Shield className="size-4 text-slate-400" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">Admin Super</p>
                    <p className="text-xs text-slate-500 mt-1">Kelola user &amp; log sistem</p>
                  </CardContent>
                </Card>
              </>
            ) : (
              <>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardDescription className="text-xs font-medium">Tim Dipimpin</CardDescription>
                    <Layers className="size-4 text-slate-400" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold tabular-nums">{adminTeams.length}</p>
                    <p className="text-xs text-slate-500 mt-1 truncate">
                      {adminTeams.map((t) => t.name).join(', ')}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardDescription className="text-xs font-medium">Modul Aktif</CardDescription>
                    <LayoutGrid className="size-4 text-slate-400" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold tabular-nums">{navItems.length}</p>
                    <p className="text-xs text-slate-500 mt-1">Panel CRUD siap kelola</p>
                  </CardContent>
                </Card>
                <Card className="sm:col-span-2">
                  <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardDescription className="text-xs font-medium">Akses Ketua Tim</CardDescription>
                    <ShieldCheck className="size-4 text-slate-400" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg font-bold truncate">{user?.name}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Anda dapat menambah card baru, mengubah, dan menghapus data pada halaman tim
                      kerja Anda.
                    </p>
                  </CardContent>
                </Card>
              </>
            )}
          </div>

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

          {/* SUPER ADMIN: PENGGUNA & PERAN TIM */}
          {isSuperAdmin && activeTab === 'users' && (
            <Card>
              <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <CardTitle>Manajemen Pengguna &amp; Peran Tim</CardTitle>
                  <CardDescription>
                    Kelola status akun pegawai, reset kata sandi, dan penunjukan peran Ketua Tim.
                  </CardDescription>
                </div>
                <div className="relative w-full sm:w-[260px]">
                  <Search
                    aria-hidden="true"
                    className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                  />
                  <Input
                    value={usersSearch}
                    onChange={(e) => {
                      setUsersSearch(e.target.value);
                      setUsersPage(1);
                    }}
                    placeholder="Cari nama / NIP..."
                    className="pl-9"
                  />
                </div>
              </CardHeader>
              <CardContent>
                {usersRes.loading ? (
                  <p className="text-sm text-slate-500">Memuat data pengguna...</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Pegawai</TableHead>
                        <TableHead>NIP</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {(usersRes.data?.data ?? []).map((u) => {
                        const leaderTeams = (u.teams ?? []).filter((t) => t.pivot?.role === 'admin');
                        return (
                          <TableRow key={u.id}>
                            <TableCell className="font-medium">
                              {u.employee?.name || u.email || `User #${u.id}`}
                            </TableCell>
                            <TableCell className="font-mono text-xs">{u.employee?.nip || '-'}</TableCell>
                            <TableCell>
                              <div className="flex flex-wrap gap-1">
                                {u.is_super_admin ? (
                                  <Badge>Admin Super</Badge>
                                ) : leaderTeams.length > 0 ? (
                                  leaderTeams.map((lt) => (
                                    <Badge key={lt.id} variant="secondary">
                                      Ketua {lt.code}
                                    </Badge>
                                  ))
                                ) : (
                                  <Badge variant="outline">Anggota Tim</Badge>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant={u.is_active ? 'success' : 'destructive'}>
                                {u.is_active ? 'Aktif' : 'Nonaktif'}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="inline-flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() =>
                                    runAction(async () => {
                                      const res = await api<{ temporary_password: string }>(
                                        `/api/admin/users/${u.id}/reset-password`,
                                        { method: 'POST' }
                                      );
                                      window.alert(
                                        `Password sementara (hanya sekali tampil): ${res.temporary_password}`
                                      );
                                    }, 'Password berhasil direset.')
                                  }
                                >
                                  <KeyRound className="size-3.5" />
                                  <span>Reset</span>
                                </Button>
                                <Button
                                  size="sm"
                                  variant={u.is_active ? 'destructive' : 'default'}
                                  onClick={() => {
                                    const runToggle = async () => {
                                      await runAction(async () => {
                                        await api(
                                          `/api/admin/users/${u.id}/${u.is_active ? 'deactivate' : 'activate'}`,
                                          { method: 'POST' }
                                        );
                                        usersRes.refetch();
                                      }, `Akun berhasil ${u.is_active ? 'dinonaktifkan' : 'diaktifkan'}.`);
                                    };
                                    if (u.is_active) {
                                      requestConfirm({
                                        title: 'Nonaktifkan Akun Pegawai?',
                                        description: `Akun ${u.employee?.name || u.email} akan dinonaktifkan dan semua sesi aktifnya dicabut.`,
                                        confirmLabel: 'Ya, Nonaktifkan',
                                        onConfirm: runToggle,
                                      });
                                    } else {
                                      void runToggle();
                                    }
                                  }}
                                >
                                  {u.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                )}
                {!usersRes.loading && (
                  <PaginationBar
                    {...getPageMeta(usersRes.data, usersPage)}
                    onPageChange={setUsersPage}
                  />
                )}
              </CardContent>
            </Card>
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
                                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700"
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
                    <div key={tm.id} className="rounded-lg border border-slate-200 p-4 bg-slate-50/60">
                      <Badge variant="outline" className="mb-1.5 font-mono uppercase">
                        {tm.code}
                      </Badge>
                      <p className="font-semibold text-sm text-slate-900">{tm.name}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* SUPER ADMIN: LOG AKTIVITAS */}
          {isSuperAdmin && activeTab === 'logs' && (
            <Card>
              <CardHeader>
                <CardTitle>Log Aktivitas Sistem</CardTitle>
                <CardDescription>
                  Audit seluruh aktivitas login, perubahan data, dan administrasi.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Waktu</TableHead>
                      <TableHead>Aksi</TableHead>
                      <TableHead>Pengguna</TableHead>
                      <TableHead>IP</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(logsRes.data?.data ?? []).map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="font-mono text-xs">{log.created_at}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="font-mono">
                            {log.action}
                          </Badge>
                        </TableCell>
                        <TableCell>{log.user?.employee?.name || log.user?.email || '-'}</TableCell>
                        <TableCell className="font-mono text-xs">{log.ip || '-'}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <PaginationBar
                  {...getPageMeta(logsRes.data, logsPage)}
                  onPageChange={setLogsPage}
                />
              </CardContent>
            </Card>
          )}

          {/* KETUA TIM: CRUD PER CARD HALAMAN TIM */}
          {activeTeamForCards && (
            <TeamCardsCrudPanel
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
