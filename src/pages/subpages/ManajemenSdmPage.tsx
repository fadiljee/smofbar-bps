import React, { useMemo, useState } from 'react';
import {
  BanknotesIcon,
  CheckIcon,
  ChevronRightIcon,
  ClipboardDocumentIcon,
  EnvelopeIcon,
  IdentificationIcon,
  MagnifyingGlassIcon as Search,
  TruckIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import {
  ApiErrorCard,
  ApiLinkButton,
  AwardCardsSkeleton,
  CardGridSkeleton,
  SubpageLayout,
  TableSkeleton,
} from '../../components';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { Sheet } from '../../components/ui/sheet';
import { Switch } from '../../components/ui/switch';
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

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'P';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getStatusBadgeClass(status: ApiEmployee['status']): string {
  switch (status) {
    case 'pns':
      return 'bg-[#D6F5DC] text-[#146C2E]';
    case 'pppk':
      return 'bg-[#DBEAFE] text-[#1D4ED8]';
    case 'ppnpn':
      return 'bg-[#FEF3C7] text-[#92400E]';
    case 'tenaga_ahli':
      return 'bg-[#F3E8FF] text-[#6B21A8]';
    default:
      return 'bg-[#F0F0F0] text-[#3D3D3D]';
  }
}

function formatStatusLabel(status: ApiEmployee['status']): string {
  return status.replace(/_/g, ' ').toUpperCase();
}

export function ManajemenSdmPage(props: PageNavigationProps) {
  const { isTeamAdmin } = useAuth();
  const canManageSdm = isTeamAdmin('sdm');
  const [empQuery, setEmpQuery] = useState('');
  const [divisionFilter, setDivisionFilter] = useState('__all__');
  const [showAllColumns, setShowAllColumns] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<ApiEmployee | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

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

  const divisionOptions = useMemo(() => {
    const unique = new Set<string>();
    for (const emp of employees) {
      const div = emp.division?.trim();
      if (div) unique.add(div);
    }
    return Array.from(unique).sort((a, b) => a.localeCompare(b, 'id'));
  }, [employees]);

  const filteredEmployees = useMemo(() => {
    if (divisionFilter === '__all__') return employees;
    return employees.filter((emp) => (emp.division?.trim() || '') === divisionFilter);
  }, [employees, divisionFilter]);

  const handleCopy = (key: string, value?: string | null) => {
    const text = value?.trim();
    if (!text) return;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const renderDetailField = (
    key: string,
    label: string,
    value?: string | null,
    options?: { mono?: boolean; copyable?: boolean }
  ) => {
    const clean = value?.trim() || '';
    const isCopied = copiedKey === key;
    return (
      <div
        key={key}
        className="flex items-start justify-between gap-3 py-2.5 border-b border-[#EFEFEF] last:border-b-0"
      >
        <span className="text-[12.5px] text-[#595959] shrink-0">{label}</span>
        <div className="flex items-center gap-1.5 min-w-0 justify-end text-right">
          <span
            className={`text-[13px] font-medium text-[#1C1C1C] break-all ${
              options?.mono ? 'font-mono text-[12.5px] tabular-nums' : ''
            }`}
          >
            {clean || '-'}
          </span>
          {options?.copyable && clean && (
            <button
              type="button"
              onClick={() => handleCopy(key, clean)}
              title={isCopied ? 'Tersalin' : `Salin ${label}`}
              aria-label={`Salin ${label}`}
              className={`size-7 rounded-lg inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                isCopied
                  ? 'bg-[#DDF1EC] text-[#0A6E61]'
                  : 'text-[#6B6B6B] hover:bg-[#EFEFEF] hover:text-[#1C1C1C]'
              }`}
            >
              {isCopied ? (
                <CheckIcon aria-hidden="true" className="size-3.5" />
              ) : (
                <ClipboardDocumentIcon aria-hidden="true" className="size-3.5" />
              )}
            </button>
          )}
        </div>
      </div>
    );
  };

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
        <div className="flex flex-col gap-4 border-b border-[#E6E6E6] pb-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <p className="label-kartu">
                Direktori pegawai aktif (
                {divisionFilter !== '__all__'
                  ? `${filteredEmployees.length} dari ${employees.length}`
                  : employees.length}
                )
              </p>
              <h3 className="text-[20px] font-semibold text-[#1C1C1C] mt-1">Database Pegawai</h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {divisionOptions.length > 0 && (
                <div className="w-full sm:w-[210px]">
                  <Select value={divisionFilter} onValueChange={setDivisionFilter}>
                    <SelectTrigger aria-label="Filter fungsi atau subbag">
                      <SelectValue placeholder="Semua Fungsi/Subbag" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="__all__">Semua Fungsi/Subbag</SelectItem>
                      {divisionOptions.map((div) => (
                        <SelectItem key={div} value={div}>
                          {div}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="relative w-full sm:w-[260px]">
                <Search
                  aria-hidden="true"
                  className="size-4 text-[#6B6B6B] absolute left-3.5 top-1/2 -translate-y-1/2"
                />
                <input
                  type="text"
                  value={empQuery}
                  onChange={(e) => setEmpQuery(e.target.value)}
                  placeholder="Cari nama, NIP, jabatan..."
                  className="w-full h-11 bg-[#F5F5F5] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0A6E61] focus:bg-white focus:outline-none rounded-[12px] pl-10 pr-9 text-[13.5px] text-[#1C1C1C] placeholder:text-[#6B6B6B] transition"
                />
                {empQuery && (
                  <button
                    type="button"
                    onClick={() => setEmpQuery('')}
                    aria-label="Hapus pencarian"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 size-6 rounded-full flex items-center justify-center text-[#6B6B6B] hover:bg-[#E6E6E6] hover:text-[#1C1C1C] cursor-pointer"
                  >
                    <XMarkIcon aria-hidden="true" className="size-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5 h-11 px-3.5 rounded-[12px] bg-[#F5F5F5] ring-1 ring-[#E6E6E6]">
                <Switch
                  id="toggle-all-employee-cols"
                  checked={showAllColumns}
                  onCheckedChange={setShowAllColumns}
                  label="Semua Kolom (19)"
                />
              </div>
            </div>
          </div>

          <p className="text-[12.5px] text-[#595959]">
            {showAllColumns
              ? 'Mode spreadsheet menampilkan seluruh 19 kolom database. Klik baris pegawai untuk melihat ringkasan & salin data.'
              : 'Klik baris pegawai untuk membuka detail lengkap (19 field: kepegawaian, bank & pajak, kendaraan dinas, kontak) + salin 1-klik.'}
          </p>
        </div>

        {employeesRes.loading ? (
          <TableSkeleton rows={5} cols={6} />
        ) : filteredEmployees.length === 0 ? (
          <p className="text-[14px] text-[#3D3D3D]">
            {employees.length === 0
              ? 'Belum ada data pegawai. Super Admin dapat mengimpor data pegawai melalui menu Admin (CSV).'
              : 'Tidak ada pegawai yang cocok dengan filter atau pencarian saat ini.'}
          </p>
        ) : !showAllColumns ? (
          <div className="overflow-x-auto rounded-[20px] ring-1 ring-[#E6E6E6]">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead className="border-b border-[#E6E6E6] bg-[#FAFAFA] text-[#525252] font-semibold text-[11.5px] uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-3.5">Pegawai</th>
                  <th className="px-4 py-3.5">Fungsi / Subbag</th>
                  <th className="px-4 py-3.5">NIP / NIP BPS</th>
                  <th className="px-4 py-3.5">Pangkat / Gol</th>
                  <th className="px-4 py-3.5">Kontak</th>
                  <th className="px-4 py-3.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEFEF] bg-white">
                {filteredEmployees.map((emp) => {
                  const rankGrade =
                    emp.rank_grade ||
                    [emp.rank, emp.grade].filter(Boolean).join(' / ') ||
                    '-';
                  const primaryEmail = emp.email || emp.personal_email || null;
                  return (
                    <tr
                      key={emp.id}
                      onClick={() => setSelectedEmployee(emp)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedEmployee(emp);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Lihat detail ${emp.name}`}
                      className="group cursor-pointer hover:bg-[#F5FAF8] focus-visible:outline-none focus-visible:bg-[#DDF1EC]/45 transition-colors"
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3 min-w-[210px]">
                          <span className="size-9 rounded-full bg-[#DDF1EC] text-[#0A6E61] font-bold text-[12px] flex items-center justify-center shrink-0">
                            {getInitials(emp.name)}
                          </span>
                          <div className="min-w-0">
                            <p className="font-semibold text-[#1C1C1C] group-hover:text-[#0A6E61] transition-colors truncate">
                              {emp.name}
                            </p>
                            <p className="text-[12px] text-[#595959] truncate">
                              {emp.position || 'Jabatan belum diisi'}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-[#3D3D3D] max-w-[200px]">
                        <span className="line-clamp-2">{emp.division || '-'}</span>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <p className="font-mono text-[12.5px] text-[#1C1C1C] tabular-nums">
                          {emp.nip || '-'}
                        </p>
                        {emp.nip_bps && (
                          <p className="font-mono text-[11.5px] text-[#595959] tabular-nums mt-0.5">
                            BPS: {emp.nip_bps}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <p className="text-[#1C1C1C] font-medium">{rankGrade}</p>
                        {emp.tmt_bps_babar && (
                          <p className="text-[11.5px] text-[#595959] tabular-nums mt-0.5">
                            TMT: {emp.tmt_bps_babar}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3.5 max-w-[220px]">
                        <p className="text-[#1C1C1C] truncate">{primaryEmail || '-'}</p>
                        {emp.phone && (
                          <p className="font-mono text-[11.5px] text-[#595959] tabular-nums mt-0.5">
                            {emp.phone}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap text-right">
                        <div className="inline-flex items-center gap-2 justify-end">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${getStatusBadgeClass(
                              emp.status
                            )}`}
                          >
                            {formatStatusLabel(emp.status)}
                          </span>
                          <ChevronRightIcon
                            aria-hidden="true"
                            className="size-4 text-[#8C8C8C] group-hover:text-[#0A6E61] group-hover:translate-x-0.5 transition-all"
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-auto max-h-[560px] rounded-[20px] ring-1 ring-[#E6E6E6]">
            <table className="w-full min-w-[1650px] text-left border-collapse text-[13px]">
              <thead className="sticky top-0 z-20 border-b border-[#E6E6E6] bg-[#FAFAFA] text-[#525252] font-semibold text-[11.5px] uppercase tracking-wide">
                <tr>
                  <th className="sticky left-0 z-30 bg-[#FAFAFA] px-4 py-3.5 whitespace-nowrap shadow-[1px_0_0_#E6E6E6]">
                    Nama
                  </th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Jabatan</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Fungsi/Subbag</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">NIP</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">NIP BPS</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Golongan</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Pangkat</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Pangkat/Gol Ruang</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Nama Bank</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Nomor Rekening</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Kendaraan Dinas</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Nomor Plat</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">NPWP</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Email BPS</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Gmail</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">NIK</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">TMT BPS Babar</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">No. HP</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEFEF] bg-white">
                {filteredEmployees.map((emp) => {
                  const rankGrade =
                    emp.rank_grade ||
                    [emp.rank, emp.grade].filter(Boolean).join(' / ') ||
                    '-';
                  return (
                    <tr
                      key={emp.id}
                      onClick={() => setSelectedEmployee(emp)}
                      className="group cursor-pointer hover:bg-[#F5FAF8] transition-colors"
                    >
                      <td className="sticky left-0 z-10 bg-white group-hover:bg-[#F5FAF8] px-4 py-3 font-semibold text-[#1C1C1C] whitespace-nowrap shadow-[1px_0_0_#E6E6E6]">
                        <div className="flex items-center gap-2.5">
                          <span className="size-7 rounded-full bg-[#DDF1EC] text-[#0A6E61] font-bold text-[11px] flex items-center justify-center shrink-0">
                            {getInitials(emp.name)}
                          </span>
                          <span className="group-hover:text-[#0A6E61] transition-colors">
                            {emp.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[#3D3D3D] whitespace-nowrap">{emp.position || '-'}</td>
                      <td className="px-4 py-3 text-[#3D3D3D] whitespace-nowrap">{emp.division || '-'}</td>
                      <td className="px-4 py-3 font-mono text-[12.5px] tabular-nums whitespace-nowrap">{emp.nip || '-'}</td>
                      <td className="px-4 py-3 font-mono text-[12.5px] tabular-nums whitespace-nowrap">{emp.nip_bps || '-'}</td>
                      <td className="px-4 py-3 tabular-nums whitespace-nowrap">{emp.grade || '-'}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{emp.rank || '-'}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{rankGrade}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{emp.bank_name || '-'}</td>
                      <td className="px-4 py-3 font-mono text-[12.5px] tabular-nums whitespace-nowrap">{emp.bank_account_number || '-'}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{emp.official_vehicle || '-'}</td>
                      <td className="px-4 py-3 font-mono text-[12.5px] whitespace-nowrap">{emp.vehicle_plate || '-'}</td>
                      <td className="px-4 py-3 font-mono text-[12.5px] tabular-nums whitespace-nowrap">{emp.npwp || '-'}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{emp.email || '-'}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{emp.personal_email || '-'}</td>
                      <td className="px-4 py-3 font-mono text-[12.5px] tabular-nums whitespace-nowrap">{emp.nik || '-'}</td>
                      <td className="px-4 py-3 tabular-nums whitespace-nowrap">{emp.tmt_bps_babar || '-'}</td>
                      <td className="px-4 py-3 font-mono text-[12.5px] tabular-nums whitespace-nowrap">{emp.phone || '-'}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${getStatusBadgeClass(
                            emp.status
                          )}`}
                        >
                          {formatStatusLabel(emp.status)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </article>

      {/* Sheet Detail Pegawai (19 Field + 1-Klik Copy) */}
      <Sheet
        open={Boolean(selectedEmployee)}
        onClose={() => setSelectedEmployee(null)}
        title={selectedEmployee?.name || 'Detail Pegawai'}
        description={
          selectedEmployee
            ? [selectedEmployee.position, selectedEmployee.division].filter(Boolean).join(' · ') ||
              'Informasi lengkap pegawai'
            : undefined
        }
        className="max-w-[540px]"
      >
        {selectedEmployee && (
          <div className="space-y-5">
            <div className="flex items-center gap-3.5 rounded-2xl bg-[#F5FAF8] p-4 ring-1 ring-[#0A6E61]/15">
              <span className="size-12 rounded-full bg-[#0A6E61] text-white font-bold text-[15px] flex items-center justify-center shrink-0">
                {getInitials(selectedEmployee.name)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-[15px] text-[#1C1C1C] truncate">
                    {selectedEmployee.name}
                  </p>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wide ${getStatusBadgeClass(
                      selectedEmployee.status
                    )}`}
                  >
                    {formatStatusLabel(selectedEmployee.status)}
                  </span>
                </div>
                <p className="text-[12.5px] text-[#595959] mt-0.5 truncate">
                  {selectedEmployee.position || 'Jabatan belum diisi'}
                </p>
                {selectedEmployee.division && (
                  <p className="text-[12px] text-[#0A6E61] font-medium mt-0.5 truncate">
                    {selectedEmployee.division}
                  </p>
                )}
              </div>
            </div>

            <section className="rounded-2xl bg-[#FAFAFA] ring-1 ring-[#E6E6E6] px-4 py-3">
              <div className="flex items-center gap-2 pb-2 border-b border-[#E6E6E6]">
                <IdentificationIcon aria-hidden="true" className="size-4 text-[#0A6E61]" />
                <h4 className="text-[12px] font-semibold uppercase tracking-wide text-[#525252]">
                  Kepegawaian
                </h4>
              </div>
              <div>
                {renderDetailField('nip', 'NIP', selectedEmployee.nip, { mono: true, copyable: true })}
                {renderDetailField('nip_bps', 'NIP BPS', selectedEmployee.nip_bps, { mono: true, copyable: true })}
                {renderDetailField('position', 'Jabatan', selectedEmployee.position)}
                {renderDetailField('division', 'Fungsi / Subbag', selectedEmployee.division)}
                {renderDetailField('grade', 'Golongan', selectedEmployee.grade)}
                {renderDetailField('rank', 'Pangkat', selectedEmployee.rank)}
                {renderDetailField(
                  'rank_grade',
                  'Pangkat / Gol Ruang',
                  selectedEmployee.rank_grade ||
                    [selectedEmployee.rank, selectedEmployee.grade].filter(Boolean).join(' / ') ||
                    null
                )}
                {renderDetailField('tmt_bps_babar', 'TMT BPS Babar', selectedEmployee.tmt_bps_babar, { mono: true })}
                {renderDetailField('status', 'Status Pegawai', formatStatusLabel(selectedEmployee.status))}
              </div>
            </section>

            <section className="rounded-2xl bg-[#FAFAFA] ring-1 ring-[#E6E6E6] px-4 py-3">
              <div className="flex items-center gap-2 pb-2 border-b border-[#E6E6E6]">
                <BanknotesIcon aria-hidden="true" className="size-4 text-[#0A6E61]" />
                <h4 className="text-[12px] font-semibold uppercase tracking-wide text-[#525252]">
                  Bank & Pajak
                </h4>
              </div>
              <div>
                {renderDetailField('bank_name', 'Nama Bank', selectedEmployee.bank_name)}
                {renderDetailField('bank_account_number', 'Nomor Rekening', selectedEmployee.bank_account_number, {
                  mono: true,
                  copyable: true,
                })}
                {renderDetailField('npwp', 'NPWP', selectedEmployee.npwp, { mono: true, copyable: true })}
                {renderDetailField('nik', 'NIK', selectedEmployee.nik, { mono: true, copyable: true })}
              </div>
            </section>

            <section className="rounded-2xl bg-[#FAFAFA] ring-1 ring-[#E6E6E6] px-4 py-3">
              <div className="flex items-center gap-2 pb-2 border-b border-[#E6E6E6]">
                <TruckIcon aria-hidden="true" className="size-4 text-[#0A6E61]" />
                <h4 className="text-[12px] font-semibold uppercase tracking-wide text-[#525252]">
                  Kendaraan Dinas
                </h4>
              </div>
              <div>
                {renderDetailField('official_vehicle', 'Kendaraan Dinas', selectedEmployee.official_vehicle)}
                {renderDetailField('vehicle_plate', 'Nomor Plat', selectedEmployee.vehicle_plate, {
                  mono: true,
                  copyable: true,
                })}
              </div>
            </section>

            <section className="rounded-2xl bg-[#FAFAFA] ring-1 ring-[#E6E6E6] px-4 py-3">
              <div className="flex items-center gap-2 pb-2 border-b border-[#E6E6E6]">
                <EnvelopeIcon aria-hidden="true" className="size-4 text-[#0A6E61]" />
                <h4 className="text-[12px] font-semibold uppercase tracking-wide text-[#525252]">
                  Kontak
                </h4>
              </div>
              <div>
                {renderDetailField('email', 'Email BPS', selectedEmployee.email, { copyable: true })}
                {renderDetailField('personal_email', 'Gmail', selectedEmployee.personal_email, { copyable: true })}
                {renderDetailField('phone', 'No. HP', selectedEmployee.phone, { mono: true, copyable: true })}
              </div>
            </section>
          </div>
        )}
      </Sheet>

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
