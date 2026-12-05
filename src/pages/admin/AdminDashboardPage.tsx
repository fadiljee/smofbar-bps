import React, { useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  BookOpen,
  Download,
  Factory,
  KeyRound,
  LayoutGrid,
  Layers,
  LogOut,
  Newspaper,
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

  const navItems = useMemo(() => {
    const items: { id: string; label: string; icon: React.ReactNode }[] = [];

    // Admin Super: HANYA kelola data user tiap tim, impor CSV, tim, dan log aktivitas
    if (isSuperAdmin) {
      items.push(
        { id: 'users', label: 'Pengguna & Peran Tim', icon: <Users className="size-4" /> },
        { id: 'imports', label: 'Impor CSV Pegawai', icon: <Upload className="size-4" /> },
        { id: 'teams', label: 'Tim Kerja', icon: <Layers className="size-4" /> },
        { id: 'logs', label: 'Log Aktivitas', icon: <Activity className="size-4" /> }
      );
    }

    // Ketua Tim: CRUD per Card sesuai halaman tim yang dipimpin
    for (const team of adminTeams) {
      if (team.code !== 'produksi') {
        items.push({
          id: `team:${team.code}`,
          label: `Card ${team.name}`,
          icon: <LayoutGrid className="size-4" />,
        });
      }
      if (team.code === 'nerwilis') {
        items.push({
          id: 'mod:news',
          label: 'Berita Nerwilis',
          icon: <Newspaper className="size-4" />,
        });
      }
      if (team.code === 'pss') {
        items.push({
          id: 'mod:sektoral',
          label: 'Agenda & Modul PSS',
          icon: <BookOpen className="size-4" />,
        });
      }
      if (team.code === 'rb') {
        items.push({
          id: 'mod:zi',
          label: 'Bukti Dukung ZI',
          icon: <ShieldCheck className="size-4" />,
        });
      }
      if (team.code === 'produksi') {
        items.push({
          id: 'mod:produksi',
          label: 'Pilar & Survei Produksi',
          icon: <Factory className="size-4" />,
        });
      }
      if (team.code === 'lapangan') {
        items.push({
          id: 'mod:partners',
          label: 'Mitra Lapangan',
          icon: <Users className="size-4" />,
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

  // Pagination states (Super Admin)
  const [usersPage, setUsersPage] = useState(1);
  const [importsPage, setImportsPage] = useState(1);
  const [logsPage, setLogsPage] = useState(1);
  const [csvFile, setCsvFile] = useState<File | null>(null);

  // Super Admin Queries
  const usersRes = useApiQuery<PaginatedResponse<ApiAdminUser>>(
    isSuperAdmin && activeTab === 'users' ? `/api/admin/users?per_page=10&page=${usersPage}` : null
  );
  const importsRes = useApiQuery<PaginatedResponse<ApiImportBatch>>(
    isSuperAdmin && activeTab === 'imports' ? `/api/admin/imports?page=${importsPage}` : null
  );
  const teamsRes = useApiQuery<{ data: ApiAdminTeam[] }>(
    isSuperAdmin && (activeTab === 'teams' || activeTab === 'users') ? '/api/admin/teams' : null
  );
  const logsRes = useApiQuery<PaginatedResponse<ApiActivityLog>>(
    isSuperAdmin && activeTab === 'logs'
      ? `/api/admin/activity-logs?per_page=15&page=${logsPage}`
      : null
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

  const activeTeamForCards = activeTab.startsWith('team:')
    ? adminTeams.find((t) => t.code === activeTab.slice(5))
    : undefined;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row text-slate-950">
      {/* Sidebar shadcn/ui */}
      <aside className="w-full lg:w-[270px] bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between shrink-0">
        <div className="p-5 space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="size-9 rounded-lg bg-slate-900 text-amber-400 flex items-center justify-center shrink-0">
              <Shield aria-hidden="true" className="size-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold leading-tight truncate">SMOFBAR Panel</p>
              <p className="text-xs text-slate-500 truncate">
                {isSuperAdmin ? 'Admin Super' : 'Ketua Tim Kerja'}
              </p>
            </div>
          </div>

          <nav className="space-y-1" aria-label="Menu Dashboard">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    try {
                      localStorage.setItem('smofbar:admin_tab', item.id);
                    } catch {
                      // abaikan
                    }
                    setFeedback(null);
                    setActionErr(null);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors text-left ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-200 space-y-2">
          <div className="px-2 py-1">
            <p className="text-xs font-semibold text-slate-900 truncate">{user?.name}</p>
            <p className="text-[11px] font-mono text-slate-500 truncate">{user?.nip}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('01')}
            className="w-full justify-start"
          >
            <ArrowLeft className="size-3.5" />
            <span>Kembali ke Home Page</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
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
            className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <LogOut className="size-3.5" />
            <span>Keluar</span>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-14 bg-white border-b border-slate-200 px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <h1 className="text-base font-semibold text-slate-900 truncate">
              {navItems.find((n) => n.id === activeTab)?.label || 'Dashboard Panel'}
            </h1>
            {isSuperAdmin && <Badge>Admin Super</Badge>}
            {adminTeams.map((t) => (
              <Badge key={t.code} variant="secondary">
                Ketua Tim: {t.name}
              </Badge>
            ))}
          </div>
        </header>

        <main className="p-6 max-w-6xl w-full space-y-5">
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
              <CardHeader>
                <CardTitle>Manajemen Pengguna &amp; Peran Tim</CardTitle>
                <CardDescription>
                  Kelola status akun pegawai, reset kata sandi, dan penunjukan peran Ketua Tim.
                </CardDescription>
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
