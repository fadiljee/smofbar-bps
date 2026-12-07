import React, { useState } from 'react';
import { MagnifyingGlassIcon as Search } from '@heroicons/react/24/outline';
import { ApiErrorCard, ApiLinkButton, ApiLoadingCard, SubpageLayout } from '../../components';
import { useAuth } from '../../context/AuthContext';
import { formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
import {
  ApiAward,
  ApiDisciplineRecord,
  ApiEmployee,
  ApiPageDetail,
  ApiPpnpnEvaluation,
  PageNavigationProps,
  PaginatedResponse,
} from '../../types';

const SECTION_LABELS: Record<string, { kicker: string; title: string }> = {
  akses_cepat: {
    kicker: 'AKSES CEPAT / DATABASE & EVALUASI PPNPN',
    title: 'Database Pegawai, Database Mitra & Evaluasi PPNPN',
  },
  tenaga_ahli_daya: {
    kicker: 'TENAGA AHLI DAYA / OUTSOURCING & KINERJA',
    title: 'Manajemen Tenaga Ahli Daya',
  },
  monitoring: {
    kicker: 'PANEL MONITORING EMBED',
    title: 'Struktur Tim, Monitoring Administrasi & Disiplin KJK',
  },
  pegawai_teladan: {
    kicker: 'APRESIASI KINERJA & PENILAIAN TRIWULANAN',
    title: 'Pegawai Teladan Triwulanan',
  },
};

export function ManajemenSdmPage(props: PageNavigationProps) {
  const { isTeamAdmin } = useAuth();
  const canManageSdm = isTeamAdmin('sdm');
  const [empQuery, setEmpQuery] = useState('');

  const pageRes = useApiQuery<ApiPageDetail>('/api/pages/manajemen-sdm');
  const employeesRes = useApiQuery<PaginatedResponse<ApiEmployee>>(
    `/api/employees?per_page=100${empQuery.trim() ? `&q=${encodeURIComponent(empQuery.trim())}` : ''}`
  );
  const awardsRes = useApiQuery<{ data: ApiAward[] }>('/api/hr/awards');
  const disciplineRes = useApiQuery<{ data: ApiDisciplineRecord[] }>(
    canManageSdm ? '/api/hr/discipline' : null
  );
  const ppnpnRes = useApiQuery<{ data: ApiPpnpnEvaluation[] }>(
    canManageSdm ? '/api/hr/ppnpn' : null
  );

  const linksBySection = pageRes.data?.links ?? {};
  const employees = employeesRes.data?.data ?? [];
  const awards = awardsRes.data?.data ?? [];

  return (
    <SubpageLayout
      pageId="03"
      badgeText="BERANDA / MANAJEMEN SDM  |  DATA LANGSUNG DARI REST API"
      title={pageRes.data?.page.title || 'Manajemen SDM'}
      subtitle={
        pageRes.data?.page.subtitle ||
        'Monitoring SDM, KJK, Pegawai Teladan, Tenaga Ahli Daya, Evaluasi PPNPN & Direktori Pegawai.'
      }
      {...props}
    >
      {pageRes.loading && <ApiLoadingCard label="Memuat layanan Manajemen SDM..." />}
      {pageRes.error && <ApiErrorCard message={pageRes.error} onRetry={pageRes.refetch} />}

      {!pageRes.loading && !pageRes.error && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full">
          {Object.entries(linksBySection).map(([sectionKey, items]) => {
            const meta = SECTION_LABELS[sectionKey] ?? {
              kicker: sectionKey.replace(/_/g, ' ').toUpperCase(),
              title: formatSectionTitle(sectionKey),
            };
            return (
              <div
                key={sectionKey}
                className="bg-white border border-[#aec3b0] rounded-[14px] p-[25px] flex flex-col gap-[14px]"
              >
                <p className="font-fira font-bold text-[#375534] text-[11px]">{meta.kicker}</p>
                <h2 className="font-jakarta font-bold text-[#0f2a1d] text-[20px]">{meta.title}</h2>
                <div className="flex flex-wrap gap-[10px]">
                  {items.map((link) => (
                    <ApiLinkButton key={link.id} link={link} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pegawai Teladan dari API */}
      <div className="bg-white border border-[#aec3b0] rounded-[14px] p-[25px] flex flex-col gap-[14px]">
        <p className="font-fira font-bold text-[#375534] text-[11px]">
          PEGAWAI TELADAN TRIWULANAN ({awards.length} CATATAN)
        </p>
        {awardsRes.loading ? (
          <ApiLoadingCard label="Memuat daftar pegawai teladan..." />
        ) : awards.length === 0 ? (
          <p className="font-jakarta text-[13px] text-[#375534]">
            Belum ada data pegawai teladan tercatat di database.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {awards.map((award) => (
              <div
                key={award.id}
                className="bg-[#f5f8f1] border border-[#aec3b0] rounded-[10px] p-4 flex flex-col gap-1"
              >
                <span className="font-fira text-[10.5px] font-bold text-[#375534]">
                  TA {award.year} • TRIWULAN {award.quarter}
                  {award.rank ? ` • PERINGKAT #${award.rank}` : ''}
                </span>
                <p className="font-jakarta font-bold text-[14px] text-[#0f2a1d]">
                  {award.employee?.name || `Pegawai #${award.employee_id}`}
                </p>
                {award.score !== null && (
                  <p className="font-fira text-[12px] text-[#375534]">Skor: {award.score}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Direktori Pegawai dari API */}
      <div
        id="panel-database-pegawai"
        className="bg-white border border-[#aec3b0] rounded-[14px] p-[25px] flex flex-col gap-[14px]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="font-fira font-bold text-[#375534] text-[11px]">
              DIREKTORI PEGAWAI AKTIF ({employees.length})
            </p>
            <h3 className="font-jakarta font-bold text-[#0f2a1d] text-[20px]">Database Pegawai</h3>
          </div>
          <div className="relative w-full sm:w-[280px]">
            <Search
              aria-hidden="true"
              className="size-4 text-[#375534] absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              type="text"
              value={empQuery}
              onChange={(e) => setEmpQuery(e.target.value)}
              placeholder="Cari nama pegawai..."
              className="w-full min-h-[42px] bg-[#f5f8f1] border border-[#aec3b0] rounded-[8px] pl-9 pr-3 text-[13px] font-jakarta text-[#0f2a1d]"
            />
          </div>
        </div>

        {employeesRes.loading ? (
          <ApiLoadingCard label="Memuat direktori pegawai..." />
        ) : employees.length === 0 ? (
          <p className="font-jakarta text-[13px] text-[#375534]">
            Belum ada data pegawai. Super Admin dapat mengimpor data pegawai melalui menu Admin (CSV).
          </p>
        ) : (
          <div className="overflow-x-auto border border-[#aec3b0] rounded-[10px]">
            <table className="w-full text-left border-collapse text-[13px] font-jakarta">
              <thead className="bg-[#e3eed4] text-[#0f2a1d] font-bold text-[12px]">
                <tr>
                  <th className="px-4 py-3">Nama</th>
                  <th className="px-4 py-3">Jabatan</th>
                  <th className="px-4 py-3">Golongan</th>
                  <th className="px-4 py-3">Status</th>
                  {canManageSdm && <th className="px-4 py-3">NIP</th>}
                  {canManageSdm && <th className="px-4 py-3">Email</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#aec3b0]">
                {employees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-[#f5f8f1]">
                    <td className="px-4 py-2.5 font-semibold text-[#0f2a1d]">{emp.name}</td>
                    <td className="px-4 py-2.5 text-[#375534]">{emp.position || '-'}</td>
                    <td className="px-4 py-2.5 font-fira text-[12px]">{emp.grade || '-'}</td>
                    <td className="px-4 py-2.5 uppercase font-fira text-[11px] font-bold text-[#375534]">
                      {emp.status}
                    </td>
                    {canManageSdm && (
                      <td className="px-4 py-2.5 font-fira text-[12px]">{emp.nip || '-'}</td>
                    )}
                    {canManageSdm && (
                      <td className="px-4 py-2.5 text-[12px]">{emp.email || '-'}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Ringkasan KJK & Evaluasi PPNPN khusus Admin SDM / Super Admin */}
      {canManageSdm && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px]">
          <div className="bg-white border border-[#aec3b0] rounded-[14px] p-[25px] flex flex-col gap-3">
            <p className="font-fira font-bold text-[#375534] text-[11px]">
              KHUSUS ADMIN SDM / CATATAN DISIPLIN KJK ({disciplineRes.data?.data.length ?? 0})
            </p>
            {(disciplineRes.data?.data ?? []).length === 0 ? (
              <p className="font-jakarta text-[13px] text-[#375534]">Belum ada catatan KJK.</p>
            ) : (
              <div className="space-y-2">
                {(disciplineRes.data?.data ?? []).slice(0, 8).map((rec) => (
                  <div
                    key={rec.id}
                    className="bg-[#f5f8f1] border border-[#aec3b0] rounded-[8px] px-3.5 py-2.5 text-[12.5px]"
                  >
                    <p className="font-bold text-[#0f2a1d]">
                      {rec.employee?.name || `Pegawai #${rec.employee_id}`} — {rec.type} ({rec.minutes} mnt)
                    </p>
                    <p className="font-fira text-[11px] text-[#375534]">
                      Periode: {rec.period} {rec.notes ? `| ${rec.notes}` : ''}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white border border-[#aec3b0] rounded-[14px] p-[25px] flex flex-col gap-3">
            <p className="font-fira font-bold text-[#375534] text-[11px]">
              KHUSUS ADMIN SDM / EVALUASI PPNPN ({ppnpnRes.data?.data.length ?? 0})
            </p>
            {(ppnpnRes.data?.data ?? []).length === 0 ? (
              <p className="font-jakarta text-[13px] text-[#375534]">
                Belum ada catatan evaluasi PPNPN.
              </p>
            ) : (
              <div className="space-y-2">
                {(ppnpnRes.data?.data ?? []).slice(0, 8).map((ev) => (
                  <div
                    key={ev.id}
                    className="bg-[#f5f8f1] border border-[#aec3b0] rounded-[8px] px-3.5 py-2.5 text-[12.5px]"
                  >
                    <p className="font-bold text-[#0f2a1d]">
                      {ev.employee?.name || `Pegawai #${ev.employee_id}`} — TA {ev.year} Sem {ev.semester}
                    </p>
                    <p className="font-fira text-[11px] text-[#375534]">
                      Nilai Akhir: {ev.final_score ?? '-'} {ev.notes ? `| ${ev.notes}` : ''}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </SubpageLayout>
  );
}
