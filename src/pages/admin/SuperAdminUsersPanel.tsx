import React, { useState } from 'react';
import {
  Download,
  Upload,
  Check as Save,
  Clipboard as Copy,
  KeyRound,
  Search,
  SquarePen as Pencil,
  Trash2,
  UserPlus,
} from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../../components/ui/alert';
import { ApiErrorCard } from '../../components/common/ApiStateFeedback';
import { TableSkeleton } from '../../components/common/PageSkeletons';
import { Badge, StatusBadge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Dialog } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { SelectField } from '../../components/ui/select';
import { Switch } from '../../components/ui/switch';
import { Label } from '../../components/ui/label';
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
import { getInitials } from '../../lib/format';
import { ApiAdminTeam, ApiAdminUser, PaginatedResponse } from '../../types';

interface SuperAdminUsersPanelProps {
  teams: ApiAdminTeam[];
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
  onRequestConfirm: (opts: {
    title: string;
    description: string;
    confirmLabel: string;
    onConfirm: () => Promise<void>;
  }) => void;
}

type TeamRoleChoice = 'none' | 'member' | 'admin';

export function SuperAdminUsersPanel({
  teams,
  onNotify,
  onError,
  onRequestConfirm,
}: SuperAdminUsersPanelProps) {
  const { user: currentUser, refreshMe } = useAuth();
  const [search, setSearch] = useState('');
  const [teamFilter, setTeamFilter] = useState('');
  const [page, setPage] = useState(1);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<ApiAdminUser | null>(null);
  const [tempPasswordBanner, setTempPasswordBanner] = useState<{
    name: string;
    nip: string;
    password: string;
  } | null>(null);

  // Form states
  const [nip, setNip] = useState('');
  const [nipBps, setNipBps] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [personalEmail, setPersonalEmail] = useState('');
  const [position, setPosition] = useState('');
  const [division, setDivision] = useState('');
  const [grade, setGrade] = useState('');
  const [rank, setRank] = useState('');
  const [phone, setPhone] = useState('');
  const [bankName, setBankName] = useState('');
  const [bankAccountNumber, setBankAccountNumber] = useState('');
  const [officialVehicle, setOfficialVehicle] = useState('');
  const [vehiclePlate, setVehiclePlate] = useState('');
  const [npwp, setNpwp] = useState('');
  const [nik, setNik] = useState('');
  const [tmtBpsBabar, setTmtBpsBabar] = useState('');
  const [empStatus, setEmpStatus] = useState<'pns' | 'pppk' | 'ppnpn' | 'tenaga_ahli'>('pns');
  const [isSuper, setIsSuper] = useState(false);
  const [isHead, setIsHead] = useState(false);
  const [teamRoles, setTeamRoles] = useState<Record<number, TeamRoleChoice>>({});
  const [saving, setSaving] = useState(false);

  // Import CSV dialog state
  const [importOpen, setImportOpen] = useState(false);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importPreview, setImportPreview] = useState<{
    batchId: number;
    total: number;
    newCount: number;
    updateCount: number;
    unchangedCount: number;
    errors: Array<{ line: number; nip: string; messages: string[] }>;
    applied?: boolean;
    hasCredentials?: boolean;
  } | null>(null);
  const [importing, setImporting] = useState(false);

  const queryPath = `/api/admin/users?per_page=10&page=${page}${
    search.trim() ? `&q=${encodeURIComponent(search.trim())}` : ''
  }${teamFilter ? `&team=${encodeURIComponent(teamFilter)}` : ''}`;

  const usersRes = useApiQuery<PaginatedResponse<ApiAdminUser>>(queryPath);
  const users = usersRes.data?.data ?? [];
  const currentPage = usersRes.data?.meta?.current_page ?? usersRes.data?.current_page ?? page;
  const lastPage = usersRes.data?.meta?.last_page ?? usersRes.data?.last_page ?? 1;
  const total = usersRes.data?.meta?.total ?? usersRes.data?.total ?? users.length;

  const openCreateDrawer = () => {
    setEditingUser(null);
    setNip('');
    setNipBps('');
    setName('');
    setEmail('');
    setPersonalEmail('');
    setPosition('');
    setDivision('');
    setGrade('');
    setRank('');
    setPhone('');
    setBankName('');
    setBankAccountNumber('');
    setOfficialVehicle('');
    setVehiclePlate('');
    setNpwp('');
    setNik('');
    setTmtBpsBabar('');
    setEmpStatus('pns');
    setIsSuper(false);
    setIsHead(false);
    setTeamRoles({});
    setDrawerOpen(true);
  };

  const openEditDrawer = (u: ApiAdminUser) => {
    setEditingUser(u);
    setNip(u.nip || u.employee?.nip || '');
    setNipBps(u.nip_bps || u.employee?.nip_bps || '');
    setName(u.name || u.employee?.name || '');
    setEmail(u.email || '');
    setPersonalEmail(u.personal_email || u.employee?.personal_email || '');
    setPosition(u.position || u.employee?.position || '');
    setDivision(u.division || u.employee?.division || '');
    setGrade(u.grade || u.employee?.grade || '');
    setRank(u.rank || u.employee?.rank || '');
    setPhone(u.phone || u.employee?.phone || '');
    setBankName(u.bank_name || u.employee?.bank_name || '');
    setBankAccountNumber(u.bank_account_number || u.employee?.bank_account_number || '');
    setOfficialVehicle(u.official_vehicle || u.employee?.official_vehicle || '');
    setVehiclePlate(u.vehicle_plate || u.employee?.vehicle_plate || '');
    setNpwp(u.npwp || u.employee?.npwp || '');
    setNik(u.nik || u.employee?.nik || '');
    setTmtBpsBabar(u.tmt_bps_babar || u.employee?.tmt_bps_babar || '');
    setEmpStatus((u.status || u.employee?.status || 'pns') as 'pns' | 'pppk' | 'ppnpn' | 'tenaga_ahli');
    setIsSuper(Boolean(u.is_super_admin));
    setIsHead(Boolean(u.is_head));

    const map: Record<number, TeamRoleChoice> = {};
    for (const t of u.teams ?? []) {
      const r = (t.role || t.pivot?.role || 'member') as TeamRoleChoice;
      map[t.id] = r === 'admin' ? 'admin' : 'member';
    }
    setTeamRoles(map);
    setDrawerOpen(true);
  };

  const handlePreviewImport = async () => {
    if (!importFile) return;
    setImporting(true);
    try {
      const fd = new FormData();
      fd.append('file', importFile);
      const res = await api<{
        batch: { id: number };
        summary: {
          total: number;
          new: number;
          update: number;
          unchanged: number;
          errors: Array<{ line: number; nip: string; messages: string[] }>;
        };
      }>('/api/admin/imports', { method: 'POST', body: fd });
      setImportPreview({
        batchId: res.batch.id,
        total: res.summary.total,
        newCount: res.summary.new,
        updateCount: res.summary.update,
        unchangedCount: res.summary.unchanged,
        errors: res.summary.errors ?? [],
      });
    } catch (err) {
      onError(extractErrorMessage(err, 'Gagal membaca file CSV.'));
    } finally {
      setImporting(false);
    }
  };

  const handleApplyImport = async () => {
    if (!importPreview) return;
    setImporting(true);
    try {
      const res = await api<{ data: { has_credentials: boolean } }>(
        `/api/admin/imports/${importPreview.batchId}/apply`,
        { method: 'POST' }
      );
      setImportPreview((prev) =>
        prev ? { ...prev, applied: true, hasCredentials: res.data.has_credentials } : null
      );
      usersRes.refetch();
      onNotify('Impor data pegawai berhasil diterapkan.');
    } catch (err) {
      onError(extractErrorMessage(err, 'Gagal menerapkan impor pegawai.'));
    } finally {
      setImporting(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const assignedTeams = isSuper || isHead
        ? []
        : Object.entries(teamRoles)
            .filter(([, role]) => role === 'admin' || role === 'member')
            .map(([teamId, role], idx) => ({
              team_id: Number(teamId),
              role,
              is_primary: idx === 0,
            }));

      const profilePayload = {
        nip: nip.trim(),
        nip_bps: nipBps.trim() || null,
        name: name.trim(),
        email: email.trim() || null,
        personal_email: personalEmail.trim() || null,
        position: position.trim() || null,
        division: division.trim() || null,
        grade: grade.trim() || null,
        rank: rank.trim() || null,
        phone: phone.trim() || null,
        bank_name: bankName.trim() || null,
        bank_account_number: bankAccountNumber.trim() || null,
        official_vehicle: officialVehicle.trim() || null,
        vehicle_plate: vehiclePlate.trim() || null,
        npwp: npwp.trim() || null,
        nik: nik.trim() || null,
        tmt_bps_babar: tmtBpsBabar.trim() || null,
        status: empStatus,
        is_head: isHead,
        teams: assignedTeams,
      };

      if (editingUser) {
        await api(`/api/admin/users/${editingUser.id}`, {
          method: 'PUT',
          body: JSON.stringify({
            ...profilePayload,
            is_super_admin: isSuper,
          }),
        });

        if (currentUser && editingUser.id === currentUser.id) {
          await refreshMe();
        }

        onNotify(`Akun "${name.trim()}" & peran tim berhasil diperbarui.`);
      } else {
        const res = await api<{ data: ApiAdminUser; temporary_password: string }>(
          '/api/admin/users',
          {
            method: 'POST',
            body: JSON.stringify({
              ...profilePayload,
              is_super_admin: isSuper,
            }),
          }
        );

        setTempPasswordBanner({
          name: name.trim(),
          nip: nip.trim(),
          password: res.temporary_password,
        });
        onNotify(`Akun baru "${name.trim()}" berhasil dibuat.`);
      }

      setDrawerOpen(false);
      usersRes.refetch();
    } catch (err) {
      onError(extractErrorMessage(err, 'Gagal menyimpan data akun.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      {tempPasswordBanner && (
        <Alert variant="success">
          <AlertTitle>Password Sementara Akun Baru (Hanya Ditampilkan Sekali)</AlertTitle>
          <AlertDescription className="mt-1 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong>{tempPasswordBanner.name}</strong> ({tempPasswordBanner.nip}) | Password:{' '}
              <code className="font-mono font-bold bg-white/80 px-2 py-0.5 rounded border border-emerald-300">
                {tempPasswordBanner.password}
              </code>
            </span>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => navigator.clipboard?.writeText(tempPasswordBanner.password)}
              >
                <Copy className="size-3.5" />
                <span>Salin</span>
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setTempPasswordBanner(null)}>
                Tutup
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <CardTitle>Manajemen Akun &amp; Role 12 Tim Kerja</CardTitle>
            <CardDescription>
              Super Admin menambah akun pegawai dan menetapkan peran (Admin Super, Ketua Tim, atau
              Anggota Tim) untuk masing-masing dari 12 tim kerja.
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative w-full sm:w-[220px]">
              <Search
                aria-hidden="true"
                className="size-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2"
              />
              <Input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Cari nama / NIP..."
                className="pl-9"
              />
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setImportFile(null);
                setImportPreview(null);
                setImportOpen(true);
              }}
            >
              <Upload className="size-4" aria-hidden="true" />
              <span>Impor CSV</span>
            </Button>
            <a
              href={`${API_BASE_URL}/api/admin/exports/users`}
              className="btn-white min-h-11 sm:min-h-10 px-3.5 text-xs gap-1.5"
            >
              <Download className="size-4" aria-hidden="true" />
              <span>Ekspor CSV</span>
            </a>
            <SelectField
              aria-label="Filter berdasarkan tim"
              value={teamFilter}
              onValueChange={(v) => {
                setTeamFilter(v);
                setPage(1);
              }}
              className="h-10 w-full sm:w-52 text-xs font-medium"
              options={[
                { value: '', label: `Semua Tim (${teams.length})` },
                ...teams.map((t) => ({ value: t.code, label: t.name })),
              ]}
            />
            <Button onClick={openCreateDrawer}>
              <UserPlus className="size-4" />
              <span>Tambah Akun</span>
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          {usersRes.loading ? (
            <TableSkeleton rows={6} cols={5} />
          ) : usersRes.error ? (
            <ApiErrorCard message={usersRes.error} onRetry={usersRes.refetch} />
          ) : (
            <>
              <div className="md:hidden space-y-2.5">
                {users.map((u) => {
                  const displayName = u.name || u.employee?.name || u.email || `User #${u.id}`;
                  const displayNip = u.nip || u.employee?.nip || '-';
                  return (
                    <div
                      key={u.id}
                      className="rounded-2xl border border-[#DCE5F0] bg-white p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-semibold text-[14px] text-[#0F172A] truncate">
                            {displayName}
                          </p>
                          <p className="font-mono text-[12px] text-[#526075]">{displayNip}</p>
                        </div>
                        <StatusBadge status={u.is_active ? 'completed' : 'error'}>
                          {u.is_active ? 'Aktif' : 'Nonaktif'}
                        </StatusBadge>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {u.is_super_admin && <Badge>Admin Super</Badge>}
                        {u.is_head && <Badge variant="success">Kepala BPS</Badge>}
                        <Button size="sm" variant="outline" onClick={() => openEditDrawer(u)}>
                          <Pencil className="size-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="hidden md:block">
                <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pegawai</TableHead>
                  <TableHead>NIP &amp; Email</TableHead>
                  <TableHead>Role &amp; Tim Kerja</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((u) => {
                  const displayName = u.name || u.employee?.name || u.email || `User #${u.id}`;
                  const displayNip = u.nip || u.employee?.nip || '-';
                  const displayPos = u.position || u.employee?.position;
                  const userTeams = u.teams ?? [];

                  const initials = getInitials(displayName);

                  return (
                    <TableRow key={u.id}>
                      <TableCell>
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            aria-hidden="true"
                            className={`size-9 rounded-full shrink-0 flex items-center justify-center text-xs font-bold tracking-tight ${
                              u.is_super_admin
                                ? 'bg-[#0B63CE] text-white'
                                : 'bg-[#E8F3FF] text-[#0A58CA]'
                            }`}
                          >
                            {initials || 'U'}
                          </span>
                          <div className="min-w-0">
                            <p className="font-semibold text-[13.5px] text-[#1C1C1C] truncate">
                              {displayName}
                            </p>
                            {displayPos && (
                              <p className="text-xs text-[#6B6B6B] truncate">{displayPos}</p>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-mono text-xs text-slate-900">{displayNip}</p>
                        {u.email && <p className="text-xs text-slate-500">{u.email}</p>}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1 max-w-[280px]">
                          {u.is_super_admin && <Badge>Admin Super</Badge>}
                          {u.is_head && <Badge variant="success">Kepala BPS</Badge>}
                          {userTeams.map((t) => {
                            const role = t.role || t.pivot?.role || 'member';
                            return (
                              <Badge
                                key={t.id}
                                variant={role === 'admin' ? 'secondary' : 'outline'}
                              >
                                {role === 'admin' ? `Ketua: ${t.code}` : `Anggota: ${t.code}`}
                              </Badge>
                            );
                          })}
                          {!u.is_super_admin && !u.is_head && userTeams.length === 0 && (
                            <span className="text-xs text-slate-500">Belum ada tim</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={u.is_active ? 'completed' : 'error'}>
                          {u.is_active ? 'Aktif' : 'Nonaktif'}
                        </StatusBadge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openEditDrawer(u)}
                          >
                            <Pencil className="size-3.5" />
                            <span>Edit &amp; Role</span>
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            title="Reset Password"
                            onClick={() =>
                              onRequestConfirm({
                                title: 'Reset Password Akun?',
                                description: `Password baru acak akan dibuat untuk ${displayName} dan semua sesi aktifnya akan dikeluarkan.`,
                                confirmLabel: 'Ya, Reset',
                                onConfirm: async () => {
                                  try {
                                    const res = await api<{ temporary_password: string }>(
                                      `/api/admin/users/${u.id}/reset-password`,
                                      { method: 'POST' }
                                    );
                                    setTempPasswordBanner({
                                      name: displayName,
                                      nip: displayNip,
                                      password: res.temporary_password,
                                    });
                                    onNotify(`Password ${displayName} berhasil direset.`);
                                  } catch (err) {
                                    onError(extractErrorMessage(err));
                                  }
                                },
                              })
                            }
                          >
                            <KeyRound className="size-3.5" />
                          </Button>
                          <Button
                            size="sm"
                            variant={u.is_active ? 'destructive' : 'default'}
                            onClick={() => {
                              const runToggle = async () => {
                                try {
                                  await api(
                                    `/api/admin/users/${u.id}/${u.is_active ? 'deactivate' : 'activate'}`,
                                    { method: 'POST' }
                                  );
                                  usersRes.refetch();
                                  onNotify(
                                    `Akun ${displayName} berhasil ${
                                      u.is_active ? 'dinonaktifkan' : 'diaktifkan'
                                    }.`
                                  );
                                } catch (err) {
                                  onError(extractErrorMessage(err));
                                }
                              };
                              if (u.is_active) {
                                onRequestConfirm({
                                  title: 'Nonaktifkan Akun Pegawai?',
                                  description: `Akun ${displayName} akan dinonaktifkan dan sesi aktifnya dicabut.`,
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
                          {u.id !== currentUser?.id && (
                            <Button
                              size="sm"
                              variant="outline"
                              title="Hapus Akun Permanen"
                              aria-label={`Hapus akun ${displayName}`}
                              className="border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
                              onClick={() =>
                                onRequestConfirm({
                                  title: 'Hapus Akun Permanen?',
                                  description: `Akun ${displayName} beserta seluruh log aktivitas, sesi, dan data keanggotaannya akan dihapus permanen. Tindakan ini tidak dapat dibatalkan.`,
                                  confirmLabel: 'Ya, Hapus Permanen',
                                  onConfirm: async () => {
                                    try {
                                      await api(`/api/admin/users/${u.id}`, { method: 'DELETE' });
                                      usersRes.refetch();
                                      onNotify(`Akun ${displayName} berhasil dihapus permanen.`);
                                    } catch (err) {
                                      onError(extractErrorMessage(err));
                                    }
                                  },
                                })
                              }
                            >
                              <Trash2 className="size-3.5" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
              </div>
            </>
          )}

          {!usersRes.loading && (
            <PaginationBar
              currentPage={currentPage}
              lastPage={lastPage}
              total={total}
              onPageChange={setPage}
            />
          )}
        </CardContent>
      </Card>

      {/* Slide-over Sheet: Tambah / Edit Akun & Role 12 Tim Kerja */}
      <Sheet
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={editingUser ? 'Edit Akun & Atur Role Tim' : 'Tambah Akun Pegawai Baru'}
        description="Tentukan identitas pegawai dan peran pada masing-masing dari 12 tim kerja."
        className="max-w-[520px]"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="u-nip">NIP (18 Digit)</Label>
              <Input
                id="u-nip"
                required
                value={nip}
                onChange={(e) => setNip(e.target.value)}
                placeholder="199001012015011001"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="u-nip-bps">NIP BPS</Label>
              <Input
                id="u-nip-bps"
                value={nipBps}
                onChange={(e) => setNipBps(e.target.value)}
                placeholder="34005xxxx"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="u-name">Nama Lengkap</Label>
              <Input
                id="u-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap beserta gelar"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="u-status">Status Kepegawaian</Label>
              <SelectField
                id="u-status"
                value={empStatus}
                onValueChange={(v) =>
                  setEmpStatus(v as 'pns' | 'pppk' | 'ppnpn' | 'tenaga_ahli')
                }
                className="h-10 text-sm"
                options={[
                  { value: 'pns', label: 'PNS' },
                  { value: 'pppk', label: 'PPPK' },
                  { value: 'ppnpn', label: 'PPNPN' },
                  { value: 'tenaga_ahli', label: 'Tenaga Ahli Daya' },
                ]}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="u-pos">Jabatan</Label>
              <Input
                id="u-pos"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                placeholder="Statistisi Ahli Pertama"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="u-division">Fungsi / Subbag</Label>
              <Input
                id="u-division"
                value={division}
                onChange={(e) => setDivision(e.target.value)}
                placeholder="Subbagian Umum / IPDS / Distribusi"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="u-email">Email BPS</Label>
              <Input
                id="u-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@bps.go.id"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="u-gmail">Gmail</Label>
              <Input
                id="u-gmail"
                type="email"
                value={personalEmail}
                onChange={(e) => setPersonalEmail(e.target.value)}
                placeholder="nama@gmail.com"
              />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
            <p className="text-xs font-semibold text-slate-600">
              Kepegawaian &amp; Kendaraan Dinas
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="u-rank">Pangkat</Label>
                <Input
                  id="u-rank"
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                  placeholder="Penata Muda"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="u-grade">Golongan / Ruang</Label>
                <Input
                  id="u-grade"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  placeholder="III/a"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="u-tmt">TMT BPS Babar</Label>
                <Input
                  id="u-tmt"
                  type="date"
                  value={tmtBpsBabar}
                  onChange={(e) => setTmtBpsBabar(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="u-phone">No. HP / Telepon</Label>
                <Input
                  id="u-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="u-vehicle">Kendaraan Dinas</Label>
                <Input
                  id="u-vehicle"
                  value={officialVehicle}
                  onChange={(e) => setOfficialVehicle(e.target.value)}
                  placeholder="Honda Vario / Tidak Ada"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="u-plate">Nomor Plat</Label>
                <Input
                  id="u-plate"
                  value={vehiclePlate}
                  onChange={(e) => setVehiclePlate(e.target.value)}
                  placeholder="BN 1234 XX"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
            <p className="text-xs font-semibold text-slate-600">
              Keuangan &amp; Identitas Pribadi
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="u-nik">NIK</Label>
                <Input
                  id="u-nik"
                  value={nik}
                  onChange={(e) => setNik(e.target.value)}
                  placeholder="1905xxxxxxxxxxxx"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="u-npwp">NPWP</Label>
                <Input
                  id="u-npwp"
                  value={npwp}
                  onChange={(e) => setNpwp(e.target.value)}
                  placeholder="xx.xxx.xxx.x-xxx.xxx"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="u-bank">Nama Bank</Label>
                <Input
                  id="u-bank"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  placeholder="BRI / BNI / Mandiri"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="u-rek">Nomor Rekening</Label>
                <Input
                  id="u-rek"
                  value={bankAccountNumber}
                  onChange={(e) => setBankAccountNumber(e.target.value)}
                  placeholder="Nomor rekening aktif"
                />
              </div>
            </div>
          </div>

          {/* Toggle Admin Super */}
          <Switch
            variant="card"
            checked={isSuper}
            onCheckedChange={(checked) => {
              setIsSuper(checked);
              if (checked) {
                setIsHead(false);
                setTeamRoles({});
              }
            }}
            label="Jadikan Admin Super"
            description="Admin Super mengelola data akun pegawai, penugasan role tim, dan log aktivitas."
          />

          {/* Toggle Kepala BPS */}
          <Switch
            variant="card"
            checked={isHead}
            onCheckedChange={(checked) => {
              setIsHead(checked);
              if (checked) {
                setIsSuper(false);
                setTeamRoles({});
              }
            }}
            label="Jadikan Kepala BPS"
            description="Kepala BPS memiliki akses monitoring eksekutif (Dashboard, Evaluasi, Log Aktivitas) serta membuat penugasan ke tim/pegawai."
          />

          {/* Matriks Role 12 Tim Kerja */}
          {isSuper || isHead ? (
            <div className="rounded-lg border border-[#93C5FD]/60 bg-[#E8F3FF]/50 px-3.5 py-3 text-xs text-[#0A58CA]">
              Akun <strong>{isSuper ? 'Admin Super' : 'Kepala BPS'}</strong> tidak dapat diberikan peran Ketua/Anggota Tim kerja lain.
            </div>
          ) : (
          <div className="space-y-2">
            <Label>Role per Tim Kerja ({teams.length} Tim)</Label>
            <div className="rounded-lg border border-slate-200 divide-y divide-slate-200 max-h-[280px] overflow-y-auto">
              {teams.map((tm) => {
                const currentRole = teamRoles[tm.id] ?? 'none';
                return (
                  <div
                    key={tm.id}
                    className="px-3.5 py-2.5 flex items-center justify-between gap-3 bg-white"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{tm.name}</p>
                      <p className="text-[11px] font-mono text-slate-500 uppercase">{tm.code}</p>
                    </div>
                    <SelectField
                      aria-label={`Role untuk ${tm.name}`}
                      value={currentRole}
                      onValueChange={(v) =>
                        setTeamRoles((prev) => ({
                          ...prev,
                          [tm.id]: v as TeamRoleChoice,
                        }))
                      }
                      className="h-8 w-36 rounded-lg px-2.5 text-xs font-medium"
                      options={[
                        { value: 'none', label: 'Tidak di tim' },
                        { value: 'member', label: 'Anggota Tim' },
                        { value: 'admin', label: 'Ketua Tim' },
                      ]}
                    />
                  </div>
                );
              })}
            </div>
          </div>
          )}

          <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-200">
            <Button variant="outline" onClick={() => setDrawerOpen(false)}>
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              <Save className="size-4" />
              <span>{saving ? 'Menyimpan...' : editingUser ? 'Simpan Perubahan' : 'Buat Akun'}</span>
            </Button>
          </div>
        </form>
      </Sheet>

      {/* Dialog Impor Pegawai via CSV */}
      <Dialog
        open={importOpen}
        onClose={() => setImportOpen(false)}
        title="Impor Data Pegawai (CSV)"
        description="Unggah file CSV hasil ekspor atau dari Excel (Save As CSV). Mendukung kolom Nama, Jabatan, Fungsi/Subbag, NIP, NIP BPS, Golongan, Pangkat, Nama Bank, Nomor Rekening, Kendaraan Dinas, Nomor Plat, NPWP, Email BPS, Gmail, NIK, dan TMT BPS Babar."
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="csv-import-file">Pilih File CSV</Label>
            <Input
              id="csv-import-file"
              type="file"
              accept=".csv,text/csv"
              onChange={(e) => {
                setImportFile(e.target.files?.[0] ?? null);
                setImportPreview(null);
              }}
            />
            <p className="text-[11.5px] text-slate-500">
              Tips: klik <strong>Ekspor CSV</strong> terlebih dahulu untuk mengunduh template header
              kolom yang sesuai.
            </p>
          </div>

          {importPreview && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-xs">
              <div className="flex flex-wrap gap-2">
                <Badge variant="default">Total: {importPreview.total}</Badge>
                <Badge variant="success">Baru: {importPreview.newCount}</Badge>
                <Badge variant="secondary">Diperbarui: {importPreview.updateCount}</Badge>
                <Badge variant="outline">Sama: {importPreview.unchangedCount}</Badge>
                {importPreview.errors.length > 0 && (
                  <Badge variant="destructive">Error: {importPreview.errors.length}</Badge>
                )}
              </div>

              {importPreview.errors.length > 0 && (
                <div className="max-h-36 overflow-y-auto space-y-1 text-red-700 pt-1">
                  {importPreview.errors.slice(0, 15).map((err, i) => (
                    <p key={i}>
                      Baris {err.line} ({err.nip || 'NIP kosong'}): {err.messages.join(', ')}
                    </p>
                  ))}
                </div>
              )}

              {importPreview.applied && (
                <div className="rounded-lg bg-[#E8F3FF] text-[#0A58CA] px-3 py-2 font-medium flex flex-wrap items-center justify-between gap-2">
                  <span>Impor berhasil diterapkan.</span>
                  {importPreview.hasCredentials && (
                    <a
                      href={`${API_BASE_URL}/api/admin/imports/${importPreview.batchId}/credentials`}
                      className="underline font-semibold"
                    >
                      Unduh Password Sementara (1x)
                    </a>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
            <Button type="button" variant="outline" onClick={() => setImportOpen(false)}>
              Tutup
            </Button>
            {!importPreview ? (
              <Button
                type="button"
                disabled={!importFile || importing}
                onClick={handlePreviewImport}
              >
                {importing ? 'Memvalidasi...' : 'Pratinjau CSV'}
              </Button>
            ) : !importPreview.applied ? (
              <Button
                type="button"
                disabled={importPreview.errors.length > 0 || importing}
                onClick={handleApplyImport}
              >
                {importing ? 'Menerapkan...' : 'Terapkan Impor'}
              </Button>
            ) : null}
          </div>
        </div>
      </Dialog>
    </div>
  );
}
