import React, { useMemo, useState } from 'react';
import {
  Users as UserGroup,
  UserMinus,
  UserPlus,
} from 'lucide-react';
import { ApiErrorCard } from '../../components/common/ApiStateFeedback';
import { CardGridSkeleton, ListItemsSkeleton } from '../../components/common/PageSkeletons';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { SelectField } from '../../components/ui/select';
import { Switch } from '../../components/ui/switch';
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
  onTeamsChanged?: () => void;
}

export function SuperAdminTeamsPanel({
  onNotify,
  onError,
  onRequestConfirm,
}: SuperAdminTeamsPanelProps) {
  const teamsRes = useApiQuery<{ data: TeamWithCounts[] }>('/api/admin/teams');
  const usersRes = useApiQuery<PaginatedResponse<ApiAdminUser>>('/api/admin/users?per_page=100');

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
      allUsers.toSorted((a, b) =>
        (a.employee?.name || a.email || '').localeCompare(b.employee?.name || b.email || '')
      ),
    [allUsers]
  );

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
        <CardHeader>
          <CardTitle>Tim Kerja &amp; Anggota</CardTitle>
          <CardDescription>
            Struktur tim kerja BPS Kab. Bangka Barat bersifat baku. Anda dapat mengelola Ketua Tim dan Anggota Tim pada setiap tim kerja.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {teamsRes.loading && <CardGridSkeleton count={6} cols={2} pills={2} />}
          {!teamsRes.loading && teamsRes.error && (
            <ApiErrorCard message={teamsRes.error} onRetry={teamsRes.refetch} />
          )}
          {!teamsRes.loading && !teamsRes.error && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {teams.map((tm) => (
                <div
                  key={tm.id}
                  className="rounded-[20px] bg-[#F5F5F5] p-5 ring-1 ring-black/5 flex flex-col justify-between gap-4 hover:bg-[#E8F3FF]/45 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="default" className="font-mono uppercase">
                        {tm.code}
                      </Badge>
                      <span className="text-[12px] font-mono text-[#526075]">
                        Urutan #{tm.sort_order ?? 0}
                      </span>
                    </div>
                    <h3 className="font-semibold text-[16px] text-[#1C1C1C] leading-snug">
                      {tm.name}
                    </h3>
                    <div className="flex items-center gap-3 text-[12px] text-[#526075]">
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

                  <div className="flex items-center pt-2 border-t border-[#E6E6E6]">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setMemberTeam(tm)}
                      className="w-full"
                    >
                      <UserGroup className="size-3.5" aria-hidden="true" />
                      <span>Kelola Anggota</span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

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
              <UserPlus className="size-4 text-[#0A58CA]" aria-hidden="true" />
              <span>Tambah / Ubah Anggota</span>
            </p>
            <div className="space-y-2">
              <SelectField
                required
                aria-label="Pilih pegawai"
                value={selectedUserId}
                onValueChange={setSelectedUserId}
                placeholder="-- Pilih Pegawai --"
                options={[
                  { value: '', label: '-- Pilih Pegawai --' },
                  ...sortedUsers.map((u) => ({
                    value: String(u.id),
                    label: `${u.employee?.name || u.email} (${u.employee?.nip || u.email})`,
                  })),
                ]}
              />
              <div className="flex flex-wrap items-center gap-3">
                <SelectField
                  aria-label="Pilih peran"
                  value={selectedRole}
                  onValueChange={(v) => setSelectedRole(v as 'admin' | 'member')}
                  className="h-10 w-full sm:w-52 text-xs font-medium"
                  options={[
                    { value: 'member', label: 'Anggota Tim (member)' },
                    { value: 'admin', label: 'Ketua Tim (admin)' },
                  ]}
                />
                <Switch
                  checked={isPrimary}
                  onCheckedChange={setIsPrimary}
                  label="Tim Utama"
                  className="h-10"
                />
                <Button type="submit" size="sm" disabled={savingMember || !selectedUserId}>
                  {savingMember ? 'Menyimpan...' : 'Simpan'}
                </Button>
              </div>
            </div>
          </form>

          {membersRes.loading ? (
            <ListItemsSkeleton count={4} />
          ) : membersRes.error ? (
            <ApiErrorCard message={membersRes.error} onRetry={membersRes.refetch} />
          ) : members.length === 0 ? (
            <p className="text-xs text-[#526075] text-center py-6">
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
                        <p className="text-[12px] font-mono text-[#526075]">{m.nip || m.email}</p>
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
                            className="text-[#B91C1C] hover:bg-red-50"
                          >
                            <UserMinus className="size-3.5" aria-hidden="true" />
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
