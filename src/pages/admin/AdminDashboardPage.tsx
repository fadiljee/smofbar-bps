import React, { useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  Download,
  KeyRound,
  Link2,
  LogOut,
  Newspaper,
  Plus,
  Shield,
  Trash2,
  Upload,
  Users,
  Layers,
} from 'lucide-react';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { ConfirmDialog } from '../../components/ui/confirm-dialog';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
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
  ApiLink,
  ApiNewsItem,
  ApiPartner,
  PageNavigationProps,
  PaginatedResponse,
} from '../../types';

type PanelTab =
  | 'users'
  | 'imports'
  | 'teams'
  | 'logs'
  | 'links'
  | 'news'
  | 'partners';

export function AdminDashboardPage({ onNavigate }: PageNavigationProps) {
  const { user, isSuperAdmin, isTeamLeader, adminTeams, isTeamAdmin, logout } = useAuth();

  const navItems = useMemo(() => {
    const items: { id: PanelTab; label: string; group: 'super' | 'team'; icon: React.ReactNode }[] =
      [];

    // Admin Super: HANYA kelola data user tiap tim, impor CSV, tim, dan log aktivitas
    if (isSuperAdmin) {
      items.push(
        { id: 'users', label: 'Pengguna & Peran Tim', group: 'super', icon: <Users className="size-4" /> },
        { id: 'imports', label: 'Impor CSV Pegawai', group: 'super', icon: <Upload className="size-4" /> },
        { id: 'teams', label: 'Tim Kerja', group: 'super', icon: <Layers className="size-4" /> },
        { id: 'logs', label: 'Log Aktivitas', group: 'super', icon: <Activity className="size-4" /> }
      );
    }

    // Ketua Tim: HANYA kelola konten milik timnya sendiri
    if (isTeamLeader) {
      items.push({
        id: 'links',
        label: 'Tautan Tim',
        group: 'team',
        icon: <Link2 className="size-4" />,
      });
      if (isTeamAdmin('nerwilis')) {
        items.push({
          id: 'news',
          label: 'Berita Nerwilis',
          group: 'team',
          icon: <Newspaper className="size-4" />,
        });
      }
      if (isTeamAdmin('lapangan')) {
        items.push({
          id: 'partners',
          label: 'Mitra Lapangan',
          group: 'team',
          icon: <Users className="size-4" />,
        });
      }
    }

    return items;
  }, [isSuperAdmin, isTeamLeader, isTeamAdmin]);

  const defaultTab: PanelTab = navItems[0]?.id ?? 'users';
  const [activeTab, setActiveTab] = useState<PanelTab>(() => {
    try {
      const saved = localStorage.getItem('smofbar:admin_tab') as PanelTab | null;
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

  // Pagination states per tab
  const [usersPage, setUsersPage] = useState(1);
  const [importsPage, setImportsPage] = useState(1);
  const [logsPage, setLogsPage] = useState(1);
  const [linksPage, setLinksPage] = useState(1);
  const [newsPage, setNewsPage] = useState(1);
  const [partnersPage, setPartnersPage] = useState(1);

  // Forms
  const [linkTeamId, setLinkTeamId] = useState<string>('');
  const [linkSection, setLinkSection] = useState('');
  const [linkTitle, setLinkTitle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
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

  // Ketua Tim Queries
  const linksRes = useApiQuery<PaginatedResponse<ApiLink>>(
    isTeamLeader && activeTab === 'links' ? `/api/links?page=${linksPage}` : null
  );
  const newsRes = useApiQuery<PaginatedResponse<ApiNewsItem>>(
    isTeamAdmin('nerwilis') && activeTab === 'news'
      ? `/api/news?per_page=10&page=${newsPage}`
      : null
  );
  const partnersRes = useApiQuery<PaginatedResponse<ApiPartner>>(
    isTeamAdmin('lapangan') && activeTab === 'partners'
      ? `/api/partners?per_page=15&page=${partnersPage}`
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

  const handleCreateLink = async (e: React.FormEvent) => {
    e.preventDefault();
    const chosenTeamId = Number(linkTeamId || adminTeams[0]?.id || 0);
    if (!chosenTeamId) {
      setActionErr('Pilih tim terlebih dahulu.');
      return;
    }
    await runAction(async () => {
      await api('/api/links', {
        method: 'POST',
        body: JSON.stringify({
          team_id: chosenTeamId,
          section: linkSection.trim(),
          title: linkTitle.trim(),
          url: linkUrl.trim(),
          is_active: true,
        }),
      });
      setLinkTitle('');
      setLinkUrl('');
      linksRes.refetch();
    }, 'Tautan tim berhasil ditambahkan.');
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

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row text-slate-950">
      {/* Sidebar shadcn/ui */}
      <aside className="w-full lg:w-[260px] bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between shrink-0">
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
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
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
          <Button variant="outline" size="sm" onClick={() => onNavigate('01')} className="w-full justify-start">
            <ArrowLeft className="size-3.5" />
            <span>Kembali ke Home Page</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              setConfirmState({
                open: true,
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
          <div className="flex items-center gap-2">
            <h1 className="text-base font-semibold text-slate-900">
              {navItems.find((n) => n.id === activeTab)?.label || 'Dashboard Panel'}
            </h1>
            {isSuperAdmin && <Badge>Admin Super</Badge>}
            {adminTeams.map((t) => (
              <Badge key={t.code} variant="secondary">
                Ketua Tim: {t.name}
              </Badge>
            ))}
          </div>
          <Button variant="outline" size="sm" onClick={() => onNavigate('dashboard-login')}>
            Ganti Akun
          </Button>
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
                                      setConfirmState({
                                        open: true,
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
                <CardDescription>Audit seluruh aktivitas login, perubahan data, dan administrasi.</CardDescription>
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

          {/* KETUA TIM: KELOLA TAUTAN TIM */}
          {isTeamLeader && activeTab === 'links' && (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Tambah Tautan Tim</CardTitle>
                  <CardDescription>
                    Tautan yang ditambahkan otomatis tampil pada halaman tim kerja Anda.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleCreateLink} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                    {adminTeams.length > 1 && (
                      <div className="space-y-1.5">
                        <Label htmlFor="link-team">Tim</Label>
                        <select
                          id="link-team"
                          value={linkTeamId}
                          onChange={(e) => setLinkTeamId(e.target.value)}
                          className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                        >
                          {adminTeams.map((t) => (
                            <option key={t.code} value={t.id ?? ''}>
                              {t.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                    <div className="space-y-1.5">
                      <Label htmlFor="link-sec">Section</Label>
                      <Input
                        id="link-sec"
                        required
                        value={linkSection}
                        onChange={(e) => setLinkSection(e.target.value)}
                        placeholder="persuratan / operasional"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="link-title">Judul Tautan</Label>
                      <Input
                        id="link-title"
                        required
                        value={linkTitle}
                        onChange={(e) => setLinkTitle(e.target.value)}
                        placeholder="Nama tombol"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="link-url">URL</Label>
                      <Input
                        id="link-url"
                        required
                        value={linkUrl}
                        onChange={(e) => setLinkUrl(e.target.value)}
                        placeholder="https://..."
                      />
                    </div>
                    <Button type="submit">
                      <Plus className="size-4" />
                      <span>Tambah Tautan</span>
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Daftar Tautan Tim Anda</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Section</TableHead>
                        <TableHead>Judul</TableHead>
                        <TableHead>URL</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {(linksRes.data?.data ?? []).map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-mono text-xs">{item.section}</TableCell>
                          <TableCell className="font-medium">{item.title}</TableCell>
                          <TableCell className="font-mono text-xs max-w-[260px] truncate">
                            {item.url}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="icon"
                              variant="ghost"
                              aria-label={`Hapus ${item.title}`}
                              onClick={() =>
                                setConfirmState({
                                  open: true,
                                  title: 'Hapus Tautan Tim?',
                                  description: `Tautan "${item.title}" akan dihapus permanen dari halaman tim Anda.`,
                                  confirmLabel: 'Ya, Hapus',
                                  onConfirm: async () => {
                                    await runAction(async () => {
                                      await api(`/api/links/${item.id}`, { method: 'DELETE' });
                                      linksRes.refetch();
                                    }, 'Tautan dihapus.');
                                  },
                                })
                              }
                            >
                              <Trash2 className="size-4 text-red-600" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  <PaginationBar
                    {...getPageMeta(linksRes.data, linksPage)}
                    onPageChange={setLinksPage}
                  />
                </CardContent>
              </Card>
            </div>
          )}

          {/* KETUA TIM NERWILIS: BERITA */}
          {isTeamAdmin('nerwilis') && activeTab === 'news' && (
            <Card>
              <CardHeader>
                <CardTitle>Berita Nerwilis ({newsRes.data?.data.length ?? 0})</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Judul</TableHead>
                      <TableHead>Sumber</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(newsRes.data?.data ?? []).map((n) => (
                      <TableRow key={n.id}>
                        <TableCell className="font-medium max-w-md truncate">{n.title}</TableCell>
                        <TableCell className="text-xs text-slate-600">{n.source}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="icon"
                            variant="ghost"
                            aria-label={`Hapus berita ${n.title}`}
                            onClick={() =>
                              setConfirmState({
                                open: true,
                                title: 'Hapus Berita Nerwilis?',
                                description: `Berita "${n.title}" akan dihapus permanen dari database.`,
                                confirmLabel: 'Ya, Hapus',
                                onConfirm: async () => {
                                  await runAction(async () => {
                                    await api(`/api/news/${n.id}`, { method: 'DELETE' });
                                    newsRes.refetch();
                                  }, 'Berita dihapus.');
                                },
                              })
                            }
                          >
                            <Trash2 className="size-4 text-red-600" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <PaginationBar
                  {...getPageMeta(newsRes.data, newsPage)}
                  onPageChange={setNewsPage}
                />
              </CardContent>
            </Card>
          )}

          {/* KETUA TIM LAPANGAN: MITRA */}
          {isTeamAdmin('lapangan') && activeTab === 'partners' && (
            <Card>
              <CardHeader>
                <CardTitle>Mitra Lapangan ({partnersRes.data?.data.length ?? 0})</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>SOBAT ID</TableHead>
                      <TableHead>Nama</TableHead>
                      <TableHead>Kecamatan</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(partnersRes.data?.data ?? []).map((p) => (
                      <TableRow key={p.id}>
                        <TableCell className="font-mono text-xs">{p.sobat_id}</TableCell>
                        <TableCell className="font-medium">{p.name}</TableCell>
                        <TableCell>{p.district || '-'}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <PaginationBar
                  {...getPageMeta(partnersRes.data, partnersPage)}
                  onPageChange={setPartnersPage}
                />
              </CardContent>
            </Card>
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
