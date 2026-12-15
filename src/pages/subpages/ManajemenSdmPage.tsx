import React, { useState } from 'react';
import { MagnifyingGlassIcon as Search } from '@heroicons/react/24/outline';
import {
  ApiErrorCard,
  ApiLinkButton,
  AwardCardsSkeleton,
  CardGridSkeleton,
  SubpageLayout,
  TableSkeleton,
} from '../../components';
import { useAuth } from '../../context/AuthContext';
import { useApiQuery } from '../../hooks';
import { resolvePageCards } from '../../lib/pageCards';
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
    kicker: 'Akses Cepat · Database & Evaluasi PPNPN',
    title: 'Database Pegawai, Database Mitra & Evaluasi PPNPN',
  },
  tenaga_ahli_daya: {
    kicker: 'Tenaga Ahli Daya · Outsourcing & Kinerja',
    title: 'Manajemen Tenaga Ahli Daya',
  },
  monitoring: {
    kicker: 'Panel Monitoring Embed',
    title: 'Struktur Tim, Monitoring Administrasi & Disiplin KJK',
  },
  pegawai_teladan: {
    kicker: 'Apresiasi Kinerja & Penilaian Triwulanan',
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

  const cards = resolvePageCards(pageRes.data, {
    fallbackMeta: Object.fromEntries(
      Object.entries(SECTION_LABELS).map(([k, v]) => [k, { title: v.title }])
    ),
  });
  const employees = employeesRes.data?.data ?? [];
  const awards = awardsRes.data?.data ?? [];

  return (
    <SubpageLayout
      pageId="03"
      badgeText="Manajemen SDM · Kepegawaian & Disiplin"
      title={pageRes.data?.page.title || 'Manajemen SDM'}
      subtitle={
        pageRes.data?.page.subtitle ||
        'Monitoring SDM, KJK, Pegawai Teladan, Tenaga Ahli Daya, Evaluasi PPNPN & Direktori Pegawai.'
      }
      {...props}
    >
      {pageRes.loading && <CardGridSkeleton count={4} cols={2} pills={2} />}
      {pageRes.error && <ApiErrorCard message={pageRes.error} onRetry={pageRes.refetch} />}

      {!pageRes.loading && !pageRes.error && cards.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {cards.map((card) => {
            const kicker = SECTION_LABELS[card.section]?.kicker ?? card.section.replace(/_/g, ' ');
            const items = card.links;
            return (
              <article
                key={card.section}
                className="card flex flex-col gap-4 h-full min-w-0 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] transition-shadow"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="label-kartu">{kicker}</p>
                  <span className="chip tabular-nums shrink-0">{items.length} tautan</span>
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C] leading-snug">
                    {card.title}
                  </h2>
                  {card.description && (
                    <p className="text-[14px] text-[#3D3D3D] leading-relaxed">{card.description}</p>
                  )}
                </div>
                <div className="mt-auto pt-2 flex flex-wrap gap-2.5">
                  {items.length > 0 ? (
                    items.map((link) => (
                      <ApiLinkButton key={link.id} link={link} variant="sunken" />
                    ))
                  ) : (
                    <p className="text-[13px] text-[#6B6B6B]">Belum ada tautan pada kartu ini.</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Pegawai Teladan */}
      <article className="card flex flex-col gap-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="label-kartu">Pegawai teladan triwulanan</p>
            <h2 className="text-[20px] font-semibold text-[#1C1C1C] mt-1">
              Apresiasi Kinerja Pegawai
            </h2>
          </div>
          <span className="chip tabular-nums">{awards.length} catatan</span>
        </div>

        {awardsRes.loading ? (
          <AwardCardsSkeleton count={3} />
        ) : awards.length === 0 ? (
          <p className="text-[14px] text-[#3D3D3D]">
            Belum ada data pegawai teladan tercatat di database.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {awards.map((award) => (
              <div
                key={award.id}
                className="rounded-[20px] bg-[#F5F5F5] p-5 ring-1 ring-black/5 flex flex-col gap-1.5"
              >
                <span className="text-[12px] font-semibold text-[#0A6E61] tabular-nums">
                  TA {award.year} · Triwulan {award.quarter}
                  {award.rank ? ` · #${award.rank}` : ''}
                </span>
                <p className="font-semibold text-[15px] text-[#1C1C1C]">
                  {award.employee?.name || `Pegawai #${award.employee_id}`}
                </p>
                {award.score !== null && (
                  <p className="text-[13px] text-[#3D3D3D] tabular-nums">Skor: {award.score}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </article>

      {/* Direktori Pegawai */}
      <article id="panel-database-pegawai" className="card flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E6E6E6] pb-4">
          <div>
            <p className="label-kartu">Direktori pegawai aktif ({employees.length})</p>
            <h3 className="text-[20px] font-semibold text-[#1C1C1C] mt-1">Database Pegawai</h3>
          </div>
          <div className="relative w-full sm:w-[280px]">
            <Search
              aria-hidden="true"
              className="size-4 text-[#6B6B6B] absolute left-3.5 top-1/2 -translate-y-1/2"
            />
            <input
              type="text"
              value={empQuery}
              onChange={(e) => setEmpQuery(e.target.value)}
              placeholder="Cari nama pegawai..."
              className="w-full h-11 bg-[#F5F5F5] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0F9D8A] focus:bg-white focus:outline-none rounded-xl pl-10 pr-4 text-[14px] text-[#1C1C1C] placeholder:text-[#6B6B6B] transition"
            />
          </div>
        </div>

        {employeesRes.loading ? (
          <TableSkeleton rows={5} cols={4} />
        ) : employees.length === 0 ? (
          <p className="text-[14px] text-[#3D3D3D]">
            Belum ada data pegawai. Super Admin dapat mengimpor data pegawai melalui menu Admin (CSV).
          </p>
        ) : (
          <div className="overflow-x-auto rounded-[20px] ring-1 ring-[#E6E6E6]">
            <table className="w-full text-left border-collapse text-[14px]">
              <thead className="border-b border-[#E6E6E6] text-[#6B6B6B] font-semibold text-[12px] uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-3.5">Nama</th>
                  <th className="px-4 py-3.5">Jabatan</th>
                  <th className="px-4 py-3.5">Golongan</th>
                  <th className="px-4 py-3.5">Status</th>
                  {canManageSdm && <th className="px-4 py-3.5">NIP</th>}
                  {canManageSdm && <th className="px-4 py-3.5">Email</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E6E6]">
                {employees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-[#F5F5F5] transition-colors">
                    <td className="px-4 py-3 font-semibold text-[#1C1C1C]">{emp.name}</td>
                    <td className="px-4 py-3 text-[#3D3D3D]">{emp.position || '-'}</td>
                    <td className="px-4 py-3 text-[13px] tabular-nums">{emp.grade || '-'}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-[#D6F5DC] px-2.5 py-0.5 text-[12px] font-medium text-[#2E9E4F]">
                        {emp.status}
                      </span>
                    </td>
                    {canManageSdm && (
                      <td className="px-4 py-3 text-[13px] tabular-nums">{emp.nip || '-'}</td>
                    )}
                    {canManageSdm && (
                      <td className="px-4 py-3 text-[13px]">{emp.email || '-'}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </article>

      {canManageSdm && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <article className="card flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <p className="label-kartu">Khusus Admin SDM · Disiplin KJK</p>
              <span className="chip tabular-nums">{disciplineRes.data?.data.length ?? 0}</span>
            </div>
            {(disciplineRes.data?.data ?? []).length === 0 ? (
              <p className="text-[14px] text-[#3D3D3D]">Belum ada catatan KJK.</p>
            ) : (
              <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                {(disciplineRes.data?.data ?? []).map((rec) => (
                  <div
                    key={rec.id}
                    className="rounded-[16px] bg-[#F5F5F5] px-4 py-3 text-[13px] ring-1 ring-black/5"
                  >
                    <p className="font-semibold text-[#1C1C1C]">
                      {rec.employee?.name || `Pegawai #${rec.employee_id}`} · {rec.type} ({rec.minutes} mnt)
                    </p>
                    <p className="text-[12px] text-[#3D3D3D] mt-0.5">
                      Periode: {rec.period} {rec.notes ? `| ${rec.notes}` : ''}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </article>

          <article className="card flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <p className="label-kartu">Khusus Admin SDM · Evaluasi PPNPN</p>
              <span className="chip tabular-nums">{ppnpnRes.data?.data.length ?? 0}</span>
            </div>
            {(ppnpnRes.data?.data ?? []).length === 0 ? (
              <p className="text-[14px] text-[#3D3D3D]">Belum ada catatan evaluasi PPNPN.</p>
            ) : (
              <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                {(ppnpnRes.data?.data ?? []).map((ev) => (
                  <div
                    key={ev.id}
                    className="rounded-[16px] bg-[#F5F5F5] px-4 py-3 text-[13px] ring-1 ring-black/5"
                  >
                    <p className="font-semibold text-[#1C1C1C]">
                      {ev.employee?.name || `Pegawai #${ev.employee_id}`} · TA {ev.year} Sem {ev.semester}
                    </p>
                    <p className="text-[12px] text-[#3D3D3D] mt-0.5 tabular-nums">
                      Nilai Akhir: {ev.final_score ?? '-'}
                      {ev.scores && Object.keys(ev.scores).length > 0
                        ? ` (${Object.entries(ev.scores)
                            .map(([k, v]) => `${k}: ${v}`)
                            .join(', ')})`
                        : ''}
                      {ev.notes ? ` | ${ev.notes}` : ''}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </article>
        </div>
      )}
    </SubpageLayout>
  );
}
