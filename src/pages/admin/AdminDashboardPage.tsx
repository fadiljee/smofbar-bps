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
  NewspaperIcon as Newspaper,
  ShieldCheckIcon as ShieldCheck,
  Square3Stack3DIcon as Layers,
  Squares2X2Icon as LayoutGrid,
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

  const renderSidebarInner = (collapsed: boolean) => (
    <div className="flex flex-col justify-between h-full">
      <div className="p-3 space-y-4 overflow-y-auto">
        {/* Brand Header */}
        <div
          className={`flex items-center gap-2.5 px-2 py-1.5 ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <BpsLogoBadge className="h-8 w-auto shrink-0" />
          {!collapsed && (
            <div className="min-w-0">
              <p className="font-display text-sm font-bold leading-tight truncate text-[#1C1C1C]">
                SMOFBAR
              </p>
              <p className="text-[11px] font-medium text-[#0F9D8A] truncate">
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
                <p className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#9B9B9B]">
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
                    className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13.5px] transition-colors ${
                      collapsed ? 'justify-center' : 'text-left'
                    } ${
                      active
                        ? 'bg-[#DDF1EC] text-[#0F9D8A] font-semibold'
                        : 'text-[#3D3D3D] font-medium hover:bg-[#F5F5F5] hover:text-[#1C1C1C]'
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
      <div className="p-3 border-t border-[#E6E6E6] space-y-1.5">
        {!collapsed && (
          <div className="px-3 py-2 rounded-2xl bg-[#F5F5F5] ring-1 ring-black/5 mb-1.5">
            <p className="text-xs font-semibold text-[#1C1C1C] truncate">{user?.name}</p>
            <p className="text-[11px] text-[#9B9B9B] truncate tabular-nums">{user?.nip}</p>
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
    <div className="min-h-screen bg-[#F5F5F5] flex text-[#1C1C1C]">
      {/* Desktop Collapsible Floating Sidebar */}
      <aside
        className={`hidden lg:flex flex-col m-3 rounded-[28px] bg-white/90 backdrop-blur-xl shadow-[0_8px_28px_-8px_rgba(20,20,20,0.08)] ring-1 ring-black/5 shrink-0 sticky top-3 h-[calc(100vh-24px)] transition-[width] duration-200 ${
          sidebarCollapsed ? 'w-[72px]' : 'w-[268px]'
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

      {/* Main Inset Canvas */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Floating Liquid Glass Topbar */}
        <header className="sticky top-3 z-30 mx-4 sm:mx-6 mt-3 h-14 rounded-full bg-white/70 backdrop-blur-xl shadow-[0_8px_28px_-8px_rgba(20,20,20,0.10),inset_0_1px_0_rgba(255,255,255,0.92)] ring-1 ring-white/80 px-4 flex items-center justify-between gap-4">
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
              <PanelLeft className="size-4 text-[#1C1C1C]" />
            </Button>
            <Separator orientation="vertical" className="h-5" />
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] min-w-0">
              <span className="text-[#9B9B9B] hidden sm:inline">SMOFBAR</span>
              <ChevronRight className="size-3.5 text-[#C9C9C9] hidden sm:inline shrink-0" />
              <span className="text-[#9B9B9B] hidden md:inline">
                {activeNavMeta?.group || 'Dashboard'}
              </span>
              <ChevronRight className="size-3.5 text-[#C9C9C9] hidden md:inline shrink-0" />
              <span className="font-semibold text-[#1C1C1C] truncate">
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

        <main className="p-4 sm:p-6 max-w-[1320px] w-full mx-auto space-y-6">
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
                                  className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-xl bg-gradient-to-b from-[#1fb5a3]/88 via-[#149e8d]/88 to-[#0e8577]/92 text-white text-xs font-medium ring-1 ring-white/35 shadow-[0_6px_14px_-4px_rgba(14,133,119,0.38)] hover:brightness-105 transition"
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
