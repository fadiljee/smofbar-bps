import React, { useState } from 'react';
import { Download, KeyRound, Plus, Shield, Trash2, Upload } from 'lucide-react';
import { ApiErrorCard, ApiLoadingCard, SubpageLayout } from '../../components';
import { useAuth } from '../../context/AuthContext';
import { useApiQuery } from '../../hooks';
import { API_BASE_URL, api, extractErrorMessage } from '../../lib/api';
import {
  ApiActivityLog,
  ApiAdminTeam,
  ApiAdminUser,
  ApiImportBatch,
  ApiLink,
  ApiPage,
  PageNavigationProps,
  PaginatedResponse,
} from '../../types';

type AdminTab = 'links' | 'users' | 'imports' | 'teams' | 'pages' | 'logs';

export function AdminDashboardPage(props: PageNavigationProps) {
  const { user, isSuperAdmin } = useAuth();
  const [tab, setTab] = useState<AdminTab>('links');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [actionErr, setActionErr] = useState<string | null>(null);

  // Links CRUD state
  const [linkTeamId, setLinkTeamId] = useState<string>('');
  const [linkSection, setLinkSection] = useState('');
  const [linkTitle, setLinkTitle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkBadge, setLinkBadge] = useState('');

  // CSV Import state
  const [csvFile, setCsvFile] = useState<File | null>(null);

  // Queries
  const linksRes = useApiQuery<{ data: ApiLink[] }>(
    tab === 'links' ? `/api/links${linkTeamId ? `?team_id=${linkTeamId}` : ''}` : null
  );
  const usersRes = useApiQuery<PaginatedResponse<ApiAdminUser>>(
    isSuperAdmin && tab === 'users' ? '/api/admin/users?per_page=50' : null
  );
  const importsRes = useApiQuery<PaginatedResponse<ApiImportBatch>>(
    isSuperAdmin && tab === 'imports' ? '/api/admin/imports' : null
  );
  const teamsRes = useApiQuery<{ data: ApiAdminTeam[] }>(
    isSuperAdmin && (tab === 'teams' || tab === 'links') ? '/api/admin/teams' : null
  );
  const pagesRes = useApiQuery<{ data: ApiPage[] }>(
    isSuperAdmin && tab === 'pages' ? '/api/admin/pages' : null
  );
  const logsRes = useApiQuery<PaginatedResponse<ApiActivityLog>>(
    isSuperAdmin && tab === 'logs' ? '/api/admin/activity-logs?per_page=30' : null
  );

  if (!user?.can_access_admin) {
    return (
      <SubpageLayout
        pageId="admin"
        badgeText="DASHBOARD ADMIN SMOFBAR"
        title="Akses Ditolak"
        subtitle="Halaman ini hanya dapat diakses oleh Admin Tim atau Super Admin."
        {...props}
      >
        <ApiErrorCard message="Akun Anda tidak memiliki peran Admin Tim atau Super Admin." />
      </SubpageLayout>
    );
  }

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
    const targetTeam = Number(linkTeamId || teamsRes.data?.data[0]?.id || 1);
    await runAction(async () => {
      await api('/api/links', {
        method: 'POST',
        body: JSON.stringify({
          team_id: targetTeam,
          section: linkSection.trim(),
          title: linkTitle.trim(),
          url: linkUrl.trim(),
          badge: linkBadge.trim() || null,
          is_active: true,
        }),
      });
      setLinkTitle('');
      setLinkUrl('');
      setLinkBadge('');
      linksRes.refetch();
    }, 'Tautan berhasil ditambahkan.');
  };

  const handleDeleteLink = async (id: number) => {
    await runAction(async () => {
      await api(`/api/links/${id}`, { method: 'DELETE' });
      linksRes.refetch();
    }, 'Tautan berhasil dihapus.');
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
    }, 'CSV berhasil diunggah & dipratinjau. Klik Terapkan jika error = 0.');
  };

  const tabs: { id: AdminTab; label: string; superOnly?: boolean }[] = [
    { id: 'links', label: 'Kelola Tautan' },
    { id: 'users', label: 'Pengguna', superOnly: true },
    { id: 'imports', label: 'Impor CSV Pegawai', superOnly: true },
    { id: 'teams', label: 'Tim', superOnly: true },
    { id: 'pages', label: 'Halaman', superOnly: true },
    { id: 'logs', label: 'Log Aktivitas', superOnly: true },
  ];

  return (
    <SubpageLayout
      pageId="admin"
      badgeText={`DASHBOARD ADMIN SMOFBAR  |  ${isSuperAdmin ? 'SUPER ADMIN' : 'ADMIN TIM'}`}
      title="Panel Administrasi SMOFBAR"
      subtitle={`Login sebagai ${user.name} (${user.nip}). Kelola tautan tim, pengguna, impor CSV, dan log aktivitas.`}
      {...props}
    >
      {/* Tab Bar */}
      <div className="bg-white border border-[#d6e0de] rounded-[14px] p-3 flex flex-wrap gap-2">
        {tabs
          .filter((t) => !t.superOnly || isSuperAdmin)
          .map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setFeedback(null);
                setActionErr(null);
              }}
              className={`min-h-[40px] px-4 rounded-[8px] font-jakarta text-[13px] font-bold flex items-center gap-1.5 ${
                tab === t.id
                  ? 'bg-[#0c343d] text-[#facc15]'
                  : 'bg-[#eef3f1] hover:bg-[#dce6e3] text-[#0e1d21]'
              }`}
            >
              {t.superOnly && <Shield aria-hidden="true" className="size-3.5" />}
              <span>{t.label}</span>
            </button>
          ))}
      </div>

      {feedback && (
        <div className="bg-[#e7f0e4] border border-[#c5d9bf] text-[#0c343d] rounded-[10px] px-4 py-3 font-jakarta text-[13px] font-semibold">
          {feedback}
        </div>
      )}
      {actionErr && <ApiErrorCard message={actionErr} />}

      {/* TAB: KELOLA TAUTAN */}
      {tab === 'links' && (
        <div className="flex flex-col gap-5">
          <form
            onSubmit={handleCreateLink}
            className="bg-white border border-[#d6e0de] rounded-[14px] p-5 grid grid-cols-1 md:grid-cols-5 gap-3 items-end"
          >
            {isSuperAdmin && (
              <div className="flex flex-col gap-1">
                <label className="font-jakarta font-bold text-[12px]">Tim</label>
                <select
                  value={linkTeamId}
                  onChange={(e) => setLinkTeamId(e.target.value)}
                  className="min-h-[40px] bg-[#f7f9f8] border border-[#d6e0de] rounded-[8px] px-2.5 text-[12.5px]"
                >
                  {(teamsRes.data?.data ?? []).map((tm) => (
                    <option key={tm.id} value={tm.id}>
                      {tm.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="flex flex-col gap-1">
              <label className="font-jakarta font-bold text-[12px]">Section</label>
              <input
                required
                value={linkSection}
                onChange={(e) => setLinkSection(e.target.value)}
                placeholder="persuratan / layanan"
                className="min-h-[40px] bg-[#f7f9f8] border border-[#d6e0de] rounded-[8px] px-3 text-[12.5px]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-jakarta font-bold text-[12px]">Judul Tautan</label>
              <input
                required
                value={linkTitle}
                onChange={(e) => setLinkTitle(e.target.value)}
                placeholder="Nama tombol/tautan"
                className="min-h-[40px] bg-[#f7f9f8] border border-[#d6e0de] rounded-[8px] px-3 text-[12.5px]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-jakarta font-bold text-[12px]">URL</label>
              <input
                required
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://..."
                className="min-h-[40px] bg-[#f7f9f8] border border-[#d6e0de] rounded-[8px] px-3 text-[12.5px]"
              />
            </div>
            <button
              type="submit"
              className="bg-[#134f5c] hover:bg-[#0c343d] text-white min-h-[40px] px-4 rounded-[8px] font-jakarta font-bold text-[12.5px] inline-flex items-center justify-center gap-1.5"
            >
              <Plus aria-hidden="true" className="size-4 text-[#facc15]" />
              <span>Tambah</span>
            </button>
          </form>

          {linksRes.loading ? (
            <ApiLoadingCard label="Memuat daftar tautan..." />
          ) : (
            <div className="bg-white border border-[#d6e0de] rounded-[14px] overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px] font-jakarta">
                <thead className="bg-[#eef3f1] text-[12px] font-bold">
                  <tr>
                    <th className="px-4 py-3">Section</th>
                    <th className="px-4 py-3">Judul</th>
                    <th className="px-4 py-3">URL</th>
                    <th className="px-4 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2eae8]">
                  {(linksRes.data?.data ?? []).map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-2.5 font-fira text-[11.5px]">{item.section}</td>
                      <td className="px-4 py-2.5 font-semibold">{item.title}</td>
                      <td className="px-4 py-2.5 font-fira text-[11px] max-w-[260px] truncate">
                        {item.url}
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteLink(item.id)}
                          aria-label={`Hapus ${item.title}`}
                          className="text-red-700 hover:bg-red-50 p-1.5 rounded-[6px]"
                        >
                          <Trash2 aria-hidden="true" className="size-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB: PENGGUNA (SUPER ADMIN) */}
      {isSuperAdmin && tab === 'users' && (
        <div className="bg-white border border-[#d6e0de] rounded-[14px] overflow-x-auto">
          {usersRes.loading ? (
            <ApiLoadingCard label="Memuat daftar pengguna..." />
          ) : (
            <table className="w-full text-left border-collapse text-[13px] font-jakarta">
              <thead className="bg-[#eef3f1] text-[12px] font-bold">
                <tr>
                  <th className="px-4 py-3">Pegawai</th>
                  <th className="px-4 py-3">NIP</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2eae8]">
                {(usersRes.data?.data ?? []).map((u) => (
                  <tr key={u.id}>
                    <td className="px-4 py-2.5">
                      <p className="font-semibold">{u.employee?.name || u.email || `User #${u.id}`}</p>
                      <p className="font-fira text-[11px] text-[#546a70]">
                        {u.is_super_admin ? 'SUPER ADMIN' : 'PEGAWAI'}
                      </p>
                    </td>
                    <td className="px-4 py-2.5 font-fira text-[12px]">{u.employee?.nip || '-'}</td>
                    <td className="px-4 py-2.5 font-fira text-[11px]">
                      {u.is_active ? 'AKTIF' : 'NONAKTIF'}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <div className="inline-flex gap-1.5">
                        <button
                          type="button"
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
                          className="bg-[#eef3f1] hover:bg-[#dce6e3] px-2.5 py-1.5 rounded text-[11.5px] font-semibold inline-flex items-center gap-1"
                        >
                          <KeyRound aria-hidden="true" className="size-3.5" />
                          <span>Reset</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            runAction(async () => {
                              await api(
                                `/api/admin/users/${u.id}/${u.is_active ? 'deactivate' : 'activate'}`,
                                { method: 'POST' }
                              );
                              usersRes.refetch();
                            }, `Akun berhasil ${u.is_active ? 'dinonaktifkan' : 'diaktifkan'}.`)
                          }
                          className="bg-[#0c343d] text-white px-2.5 py-1.5 rounded text-[11.5px] font-semibold"
                        >
                          {u.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* TAB: IMPOR CSV (SUPER ADMIN) */}
      {isSuperAdmin && tab === 'imports' && (
        <div className="flex flex-col gap-4">
          <form
            onSubmit={handleUploadCsv}
            className="bg-white border border-[#d6e0de] rounded-[14px] p-5 flex flex-wrap items-center gap-3"
          >
            <input
              type="file"
              accept=".csv,text/csv"
              onChange={(e) => setCsvFile(e.target.files?.[0] || null)}
              className="font-jakarta text-[13px]"
            />
            <button
              type="submit"
              disabled={!csvFile}
              className="bg-[#134f5c] hover:bg-[#0c343d] disabled:opacity-50 text-white min-h-[40px] px-4 rounded-[8px] font-jakarta font-bold text-[12.5px] inline-flex items-center gap-1.5"
            >
              <Upload aria-hidden="true" className="size-4 text-[#facc15]" />
              <span>Unggah &amp; Pratinjau CSV</span>
            </button>
          </form>

          {importsRes.loading ? (
            <ApiLoadingCard label="Memuat riwayat impor CSV..." />
          ) : (
            <div className="bg-white border border-[#d6e0de] rounded-[14px] overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px] font-jakarta">
                <thead className="bg-[#eef3f1] text-[12px] font-bold">
                  <tr>
                    <th className="px-4 py-3">File</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Baris / Baru / Error</th>
                    <th className="px-4 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2eae8]">
                  {(importsRes.data?.data ?? []).map((b) => (
                    <tr key={b.id}>
                      <td className="px-4 py-2.5 font-semibold">{b.filename}</td>
                      <td className="px-4 py-2.5 font-fira text-[11px] uppercase">{b.status}</td>
                      <td className="px-4 py-2.5 font-fira text-[12px]">
                        {b.total_rows} / +{b.new_count} / {b.error_count} err
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        <div className="inline-flex gap-2">
                          {b.status === 'previewed' && b.error_count === 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                runAction(async () => {
                                  await api(`/api/admin/imports/${b.id}/apply`, { method: 'POST' });
                                  importsRes.refetch();
                                }, 'Batch CSV berhasil diterapkan.')
                              }
                              className="bg-[#134f5c] text-white px-3 py-1.5 rounded text-[11.5px] font-bold"
                            >
                              Terapkan
                            </button>
                          )}
                          {b.has_credentials && (
                            <a
                              href={`${API_BASE_URL}/api/admin/imports/${b.id}/credentials`}
                              className="bg-[#e7f0e4] text-[#0c343d] px-3 py-1.5 rounded text-[11.5px] font-bold inline-flex items-center gap-1"
                            >
                              <Download aria-hidden="true" className="size-3.5" />
                              <span>Unduh Kredensial (1x)</span>
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB: TIM */}
      {isSuperAdmin && tab === 'teams' && (
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-5">
          {teamsRes.loading ? (
            <ApiLoadingCard label="Memuat daftar tim..." />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {(teamsRes.data?.data ?? []).map((tm) => (
                <div key={tm.id} className="bg-[#f7f9f8] border border-[#e2eae8] rounded-[10px] p-4">
                  <p className="font-fira text-[11px] font-bold text-[#134f5c] uppercase">
                    {tm.code}
                  </p>
                  <p className="font-jakarta font-bold text-[15px] text-[#0e1d21]">{tm.name}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: HALAMAN */}
      {isSuperAdmin && tab === 'pages' && (
        <div className="bg-white border border-[#d6e0de] rounded-[14px] overflow-x-auto">
          {pagesRes.loading ? (
            <ApiLoadingCard label="Memuat daftar halaman..." />
          ) : (
            <table className="w-full text-left border-collapse text-[13px] font-jakarta">
              <thead className="bg-[#eef3f1] text-[12px] font-bold">
                <tr>
                  <th className="px-4 py-3">Kode</th>
                  <th className="px-4 py-3">Slug</th>
                  <th className="px-4 py-3">Judul</th>
                  <th className="px-4 py-3">Menu Lainnya</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2eae8]">
                {(pagesRes.data?.data ?? []).map((p) => (
                  <tr key={p.code}>
                    <td className="px-4 py-2.5 font-fira font-bold">{p.code}</td>
                    <td className="px-4 py-2.5 font-fira text-[12px]">{p.slug}</td>
                    <td className="px-4 py-2.5 font-semibold">{p.title}</td>
                    <td className="px-4 py-2.5 font-fira text-[11px]">
                      {p.in_more_menu ? 'YA' : 'UTAMA'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* TAB: LOG AKTIVITAS */}
      {isSuperAdmin && tab === 'logs' && (
        <div className="bg-white border border-[#d6e0de] rounded-[14px] overflow-x-auto">
          {logsRes.loading ? (
            <ApiLoadingCard label="Memuat log aktivitas..." />
          ) : (
            <table className="w-full text-left border-collapse text-[12.5px] font-jakarta">
              <thead className="bg-[#eef3f1] text-[12px] font-bold">
                <tr>
                  <th className="px-4 py-3">Waktu</th>
                  <th className="px-4 py-3">Aksi</th>
                  <th className="px-4 py-3">Pengguna</th>
                  <th className="px-4 py-3">IP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2eae8]">
                {(logsRes.data?.data ?? []).map((log) => (
                  <tr key={log.id}>
                    <td className="px-4 py-2 font-fira text-[11px]">{log.created_at}</td>
                    <td className="px-4 py-2 font-fira font-bold text-[#134f5c]">{log.action}</td>
                    <td className="px-4 py-2">
                      {log.user?.employee?.name || log.user?.email || '-'}
                    </td>
                    <td className="px-4 py-2 font-fira text-[11px]">{log.ip || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </SubpageLayout>
  );
}
