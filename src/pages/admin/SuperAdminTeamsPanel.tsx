import React, { useMemo, useState } from 'react';
import {
  PencilSquareIcon as Pencil,
  PlusIcon as Plus,
  TrashIcon as Trash2,
  UserGroupIcon as UserGroup,
  UserMinusIcon as UserMinus,
  UserPlusIcon as UserPlus,
} from '@heroicons/react/24/outline';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Sheet } from '../../components/ui/sheet';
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
import { ApiAdminTeam, ApiAdminUser, PaginatedResponse } from '../../types';

interface TeamMemberRow {
  user_id: number;
  nip: string | null;
  name: string | null;
  email: string;
  position: string | null;
  status: string | null;
  is_active: boolean;
  role: 'admin' | 'member';
  is_primary: boolean;
}

interface TeamWithCounts extends ApiAdminTeam {
  users_count?: number;
  admins_count?: number;
}

interface SuperAdminTeamsPanelProps {
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
  onRequestConfirm: (opts: {
    title: string;
    description: string;
    confirmLabel?: string;
    onConfirm: () => Promise<void> | void;
  }) => void;
  onTeamsChanged: () => void;
}

export function SuperAdminTeamsPanel({
  onNotify,
  onError,
  onRequestConfirm,
  onTeamsChanged,
}: SuperAdminTeamsPanelProps) {
  const teamsRes = useApiQuery<{ data: TeamWithCounts[] }>('/api/admin/teams');
  const usersRes = useApiQuery<PaginatedResponse<ApiAdminUser>>('/api/admin/users?per_page=100');

  const [teamDrawer, setTeamDrawer] = useState<
    { mode: 'create' } | { mode: 'edit'; team: TeamWithCounts } | null
  >(null);
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [sortOrder, setSortOrder] = useState('0');
  const [savingTeam, setSavingTeam] = useState(false);

  const [memberTeam, setMemberTeam] = useState<TeamWithCounts | null>(null);
  const membersRes = useApiQuery<{ team: ApiAdminTeam; data: TeamMemberRow[] }>(
    memberTeam ? `/api/admin/teams/${memberTeam.id}/members` : null
  );
  const [selectedUserId, setSelectedUserId] = useState('');
  const [selectedRole, setSelectedRole] = useState<'admin' | 'member'>('member');
  const [isPrimary, setIsPrimary] = useState(false);
  const [savingMember, setSavingMember] = useState(false);

  const teams = teamsRes.data?.data ?? [];
  const allUsers = usersRes.data?.data ?? [];
  const members = membersRes.data?.data ?? [];

  const sortedUsers = useMemo(
    () =>
      [...allUsers].sort((a, b) =>
        (a.employee?.name || a.email || '').localeCompare(b.employee?.name || b.email || '')
      ),
    [allUsers]
  );

  const openCreateTeam = () => {
    setCode('');
    setName('');
    setSortOrder(String(teams.length + 1));
    setTeamDrawer({ mode: 'create' });
  };

  const openEditTeam = (team: TeamWithCounts) => {
    setCode(team.code);
    setName(team.name);
    setSortOrder(String(team.sort_order ?? 0));
    setTeamDrawer({ mode: 'edit', team });
  };

  const handleSaveTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamDrawer) return;
    setSavingTeam(true);
    try {
      const payload = {
        code: code.trim().toLowerCase(),
        name: name.trim(),
        sort_order: Number(sortOrder) || 0,
      };
      if (teamDrawer.mode === 'create') {
        await api('/api/admin/teams', { method: 'POST', body: JSON.stringify(payload) });
        onNotify(`Tim kerja "${payload.name}" berhasil ditambahkan.`);
      } else {
        await api(`/api/admin/teams/${teamDrawer.team.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        onNotify(`Tim kerja "${payload.name}" berhasil diperbarui.`);
      }
      setTeamDrawer(null);
      teamsRes.refetch();
      onTeamsChanged();
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setSavingTeam(false);
    }
  };

  const handleDeleteTeam = (team: TeamWithCounts) => {
    onRequestConfirm({
      title: `Hapus Tim Kerja ${team.name}?`,
      description: `Tim "${team.name}" (${team.code}) akan dihapus permanen. Pastikan tidak ada data penting yang bergantung pada tim ini.`,
      confirmLabel: 'Ya, Hapus Tim',
      onConfirm: async () => {
        try {
          await api(`/api/admin/teams/${team.id}`, { method: 'DELETE' });
          onNotify(`Tim kerja "${team.name}" berhasil dihapus.`);
          teamsRes.refetch();
          onTeamsChanged();
        } catch (err) {
          onError(extractErrorMessage(err));
        }
      },
    });
  };

  const handleSyncMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberTeam || !selectedUserId) return;
    setSavingMember(true);
    try {
      await api(`/api/admin/teams/${memberTeam.id}/members`, {
        method: 'POST',
        body: JSON.stringify({
          user_id: Number(selectedUserId),
          role: selectedRole,
          is_primary: isPrimary,
        }),
      });
      setSelectedUserId('');
      setSelectedRole('member');
      setIsPrimary(false);
      onNotify(`Anggota tim "${memberTeam.name}" berhasil diperbarui.`);
      membersRes.refetch();
      teamsRes.refetch();
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setSavingMember(false);
    }
  };

  const handleToggleRole = async (m: TeamMemberRow) => {
    if (!memberTeam) return;
    const nextRole = m.role === 'admin' ? 'member' : 'admin';
    try {
      await api(`/api/admin/teams/${memberTeam.id}/members`, {
        method: 'POST',
        body: JSON.stringify({
          user_id: m.user_id,
          role: nextRole,
          is_primary: m.is_primary,
        }),
      });
      onNotify(
        `Peran ${m.name || m.email} diubah menjadi ${nextRole === 'admin' ? 'Ketua Tim' : 'Anggota'}.`
      );
      membersRes.refetch();
      teamsRes.refetch();
    } catch (err) {
      onError(extractErrorMessage(err));
    }
  };

  const handleRemoveMember = (m: TeamMemberRow) => {
    if (!memberTeam) return;
    onRequestConfirm({
      title: `Keluarkan ${m.name || m.email}?`,
      description: `Pegawai ini akan dikeluarkan dari tim kerja "${memberTeam.name}".`,
      confirmLabel: 'Ya, Keluarkan',
      onConfirm: async () => {
        try {
          await api(`/api/admin/teams/${memberTeam.id}/members/${m.user_id}`, {
            method: 'DELETE',
          });
          onNotify(`${m.name || m.email} dikeluarkan dari tim "${memberTeam.name}".`);
          membersRes.refetch();
          teamsRes.refetch();
        } catch (err) {
          onError(extractErrorMessage(err));
        }
      },
    });
  };

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <CardTitle>Manajemen Tim Kerja &amp; Anggota</CardTitle>
            <CardDescription>
              Kelola struktur tim kerja BPS Kab. Bangka Barat beserta Ketua Tim dan Anggota Tim.
            </CardDescription>
          </div>
          <Button onClick={openCreateTeam}>
            <Plus className="size-4" />
            <span>Tambah Tim Kerja</span>
          </Button>
        </CardHeader>
        <CardContent>
          {teamsRes.loading && (
            <p className="text-sm text-[#6B6B6B] py-6 text-center">Memuat daftar tim kerja...</p>
          )}
          {!teamsRes.loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {teams.map((tm) => (
                <div
                  key={tm.id}
                  className="rounded-[20px] bg-[#F5F5F5] p-5 ring-1 ring-black/5 flex flex-col justify-between gap-4 hover:bg-[#DDF1EC]/40 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="default" className="font-mono uppercase">
                        {tm.code}
                      </Badge>
                      <span className="text-[11px] font-mono text-[#6B6B6B]">
                        Urutan #{tm.sort_order ?? 0}
                      </span>
                    </div>
                    <h3 className="font-semibold text-[16px] text-[#1C1C1C] leading-snug">
                      {tm.name}
                    </h3>
                    <div className="flex items-center gap-3 text-[12px] text-[#6B6B6B]">
                      <span className="tabular-nums">
                        <strong className="text-[#1C1C1C]">{tm.admins_count ?? 0}</strong> Ketua Tim
                      </span>
                      <span>·</span>
                      <span className="tabular-nums">
                        <strong className="text-[#1C1C1C]">{tm.users_count ?? 0}</strong> Total
                        Anggota
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E6E6E6]">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setMemberTeam(tm)}
                      className="flex-1"
                    >
                      <UserGroup className="size-3.5" />
                      <span>Anggota</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      title="Edit tim"
                      aria-label={`Edit tim ${tm.name}`}
                      onClick={() => openEditTeam(tm)}
                    >
                      <Pencil className="size-3.5" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      title="Hapus tim"
                      aria-label={`Hapus tim ${tm.name}`}
                      onClick={() => handleDeleteTeam(tm)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Drawer Tambah / Edit Tim Kerja */}
      <Sheet
        open={Boolean(teamDrawer)}
        onClose={() => setTeamDrawer(null)}
        title={teamDrawer?.mode === 'edit' ? 'Edit Tim Kerja' : 'Tambah Tim Kerja Baru'}
        description="Kode tim digunakan sebagai identitas URL dan hak akses modul."
      >
        <form onSubmit={handleSaveTeam} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="team-code" className="text-xs font-semibold text-[#1C1C1C]">
              Kode Tim (huruf kecil, tanpa spasi)
            </label>
            <Input
              id="team-code"
              required
              maxLength={30}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="mis. umum, pti, nerwilis"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="team-name" className="text-xs font-semibold text-[#1C1C1C]">
              Nama Tim Kerja
            </label>
            <Input
              id="team-name"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="mis. Pengolahan & TI (PTI)"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="team-sort" className="text-xs font-semibold text-[#1C1C1C]">
              Urutan Tampil
            </label>
            <Input
              id="team-sort"
              type="number"
              min={0}
              max={255}
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-[#E6E6E6]">
            <Button type="button" variant="outline" onClick={() => setTeamDrawer(null)}>
              Batal
            </Button>
            <Button type="submit" disabled={savingTeam}>
              {savingTeam ? 'Menyimpan...' : 'Simpan Tim'}
            </Button>
          </div>
        </form>
      </Sheet>

      {/* Drawer Anggota Tim */}
      <Sheet
        open={Boolean(memberTeam)}
        onClose={() => setMemberTeam(null)}
        title={memberTeam ? `Anggota Tim: ${memberTeam.name}` : 'Anggota Tim'}
        description="Tambah atau ubah peran Ketua Tim (admin) dan Anggota Tim (member)."
      >
        <div className="space-y-5">
          <form
            onSubmit={handleSyncMember}
            className="rounded-2xl bg-[#F5F5F5] p-4 ring-1 ring-black/5 space-y-3"
          >
            <p className="text-xs font-semibold text-[#1C1C1C] flex items-center gap-1.5">
              <UserPlus className="size-4 text-[#0A6E61]" />
              <span>Tambah / Ubah Anggota</span>
            </p>
            <div className="space-y-2">
              <select
                required
                aria-label="Pilih pegawai"
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
                className="w-full h-11 rounded-xl border border-[#E6E6E6] bg-white px-3 text-sm text-[#1C1C1C]"
              >
                <option value="">-- Pilih Pegawai --</option>
                {sortedUsers.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.employee?.name || u.email} ({u.employee?.nip || u.email})
                  </option>
                ))}
              </select>
              <div className="flex flex-wrap items-center gap-3">
                <select
                  aria-label="Pilih peran"
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as 'admin' | 'member')}
                  className="h-10 rounded-xl border border-[#E6E6E6] bg-white px-3 text-xs font-medium text-[#1C1C1C]"
                >
                  <option value="member">Anggota Tim (member)</option>
                  <option value="admin">Ketua Tim (admin)</option>
                </select>
                <label className="inline-flex items-center gap-1.5 text-xs text-[#3D3D3D] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPrimary}
                    onChange={(e) => setIsPrimary(e.target.checked)}
                    className="rounded"
                  />
                  <span>Tim Utama</span>
                </label>
                <Button type="submit" size="sm" disabled={savingMember || !selectedUserId}>
                  {savingMember ? 'Menyimpan...' : 'Simpan'}
                </Button>
              </div>
            </div>
          </form>

          {membersRes.loading ? (
            <p className="text-xs text-[#6B6B6B] text-center py-4">Memuat anggota tim...</p>
          ) : members.length === 0 ? (
            <p className="text-xs text-[#6B6B6B] text-center py-6">
              Belum ada anggota pada tim ini.
            </p>
          ) : (
            <div className="rounded-2xl border border-[#E6E6E6] overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pegawai</TableHead>
                    <TableHead>Peran</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {members.map((m) => (
                    <TableRow key={m.user_id}>
                      <TableCell>
                        <p className="text-xs font-semibold text-[#1C1C1C]">
                          {m.name || m.email}
                        </p>
                        <p className="text-[11px] font-mono text-[#6B6B6B]">{m.nip || m.email}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant={m.role === 'admin' ? 'default' : 'secondary'}>
                          {m.role === 'admin' ? 'Ketua Tim' : 'Anggota'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="inline-flex items-center gap-1">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleToggleRole(m)}
                          >
                            {m.role === 'admin' ? 'Jadi Anggota' : 'Jadikan Ketua'}
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            title="Keluarkan dari tim"
                            aria-label={`Keluarkan ${m.name || m.email}`}
                            onClick={() => handleRemoveMember(m)}
                            className="text-red-600 hover:bg-red-50"
                          >
                            <UserMinus className="size-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </Sheet>
    </div>
  );
}
