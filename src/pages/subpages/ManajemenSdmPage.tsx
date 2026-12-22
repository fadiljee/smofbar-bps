import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Banknote as BanknotesIcon,
  Check as CheckIcon,
  ChevronRight as ChevronRightIcon,
  Clipboard as ClipboardDocumentIcon,
  Mail as EnvelopeIcon,
  IdCard as IdentificationIcon,
  Search,
  Table2 as TableCellsIcon,
  Truck as TruckIcon,
  X as XMarkIcon,
} from 'lucide-react';
import {
  ApiErrorCard,
  ApiLinkButton,
  AwardCardsSkeleton,
  CardGridSkeleton,
  SubpageLayout,
  TableSkeleton,
} from '../../components';
import { Badge, type BadgeProps } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { PaginationBar } from '../../components/ui/pagination';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { Sheet } from '../../components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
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

function getStatusBadgeVariant(status: ApiEmployee['status']): BadgeProps['variant'] {
  switch (status) {
    case 'pns':
      return 'success';
    case 'pppk':
      return 'info';
    case 'ppnpn':
      return 'warning';
    case 'tenaga_ahli':
      return 'purple';
    default:
      return 'secondary';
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
  const [empPage, setEmpPage] = useState(1);
  const [showAllColumns, setShowAllColumns] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<ApiEmployee | null>(null);
  const [detailTab, setDetailTab] = useState<'kepegawaian' | 'bank' | 'kontak'>('kepegawaian');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const openEmployeeDetail = (emp: ApiEmployee) => {
    setDetailTab('kepegawaian');
    setSelectedEmployee(emp);
  };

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

  const EMP_PER_PAGE = 15;
  const empLastPage = Math.max(1, Math.ceil(filteredEmployees.length / EMP_PER_PAGE));
  const safeEmpPage = Math.min(empPage, empLastPage);
  const pagedEmployees = useMemo(() => {
    const start = (safeEmpPage - 1) * EMP_PER_PAGE;
    return filteredEmployees.slice(start, start + EMP_PER_PAGE);
  }, [filteredEmployees, safeEmpPage]);

  const handleCopy = (key: string, value?: string | null) => {
    const text = value?.trim();
    if (!text) return;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const renderAvatar = (
    emp: ApiEmployee,
    size: 'sm' | 'md' | 'lg' = 'md'
  ) => {
    const sizeClasses =
      size === 'lg'
        ? 'size-14 text-[16px] ring-2 ring-white shadow-sm'
        : size === 'sm'
          ? 'size-7 text-[11px] ring-1 ring-black/6'
          : 'size-9 text-[12px] ring-1 ring-black/6';

    return (
      <span
        className={`${sizeClasses} rounded-full overflow-hidden bg-[#DDF1EC] text-[#0A6E61] font-bold flex items-center justify-center shrink-0`}
      >
        {emp.avatar_url ? (
          <img
            src={emp.avatar_url}
            alt={emp.name}
            loading="lazy"
            className="size-full object-cover"
          />
        ) : (
          getInitials(emp.name)
        )}
      </span>
    );
  };

  const renderDetailField = (
    key: string,
    label: string,
    value?: string | null,
    options?: { mono?: boolean; copyable?: boolean; fullWidth?: boolean }
  ) => {
    const clean = value?.trim() || '';
    const isCopied = copiedKey === key;
    return (
      <div
        key={key}
        className={`rounded-xl bg-[#FAFAFA] ring-1 ring-[#EAEAEA] px-3.5 py-2.5 flex items-center justify-between gap-2.5 ${
          options?.fullWidth ? 'sm:col-span-2' : ''
        }`}
      >
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-[#6B6B6B]">
            {label}
          </p>
          <p
            className={`mt-0.5 text-[13px] font-semibold text-[#1C1C1C] break-all ${
              options?.mono ? 'font-mono text-[12.5px] tabular-nums' : ''
            } ${!clean ? 'text-[#9A9A9A] font-normal' : ''}`}
          >
            {clean || 'Belum diisi'}
          </p>
        </div>
        {options?.copyable && clean && (
          <Button
            variant={isCopied ? 'secondary' : 'ghost'}
            size="icon"
            onClick={() => handleCopy(key, clean)}
            title={isCopied ? 'Tersalin' : `Salin ${label}`}
            aria-label={`Salin ${label}`}
            className="size-8 rounded-lg shrink-0"
          >
            {isCopied ? (
              <CheckIcon aria-hidden="true" className="size-3.5" />
            ) : (
              <ClipboardDocumentIcon aria-hidden="true" className="size-3.5" />
            )}
          </Button>
        )}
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
                  <Select
                    value={divisionFilter}
                    onValueChange={(v) => {
                      setDivisionFilter(v);
                      setEmpPage(1);
                    }}
                  >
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
                  onChange={(e) => {
                    setEmpQuery(e.target.value);
                    setEmpPage(1);
                  }}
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

              <Button
                variant={showAllColumns ? 'default' : 'outline'}
                onClick={() => setShowAllColumns((prev) => !prev)}
                aria-pressed={showAllColumns}
                className="h-11 rounded-[12px] px-3.5"
              >
                <TableCellsIcon aria-hidden="true" className="size-4 shrink-0" />
                <span>{showAllColumns ? 'Mode Ringkas' : 'Semua Kolom (19)'}</span>
              </Button>
            </div>
          </div>

          <p className="text-[12.5px] text-[#595959]">
            {showAllColumns
              ? 'Mode spreadsheet menampilkan seluruh 19 kolom database. Klik baris pegawai untuk melihat ringkasan & salin data.'
              : 'Klik baris pegawai untuk membuka detail lengkap (19 field: kepegawaian, bank & pajak, kendaraan dinas, kontak) + salin 1-klik.'}
          </p>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {employeesRes.loading ? (
            <motion.div
              key="emp-loading"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              <TableSkeleton rows={5} cols={showAllColumns ? 8 : 6} />
            </motion.div>
          ) : filteredEmployees.length === 0 ? (
            <motion.p
              key="emp-empty"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="text-[14px] text-[#3D3D3D]"
            >
              {employees.length === 0
                ? 'Belum ada data pegawai. Super Admin dapat mengimpor data pegawai melalui menu Admin (CSV).'
                : 'Tidak ada pegawai yang cocok dengan filter atau pencarian saat ini.'}
            </motion.p>
          ) : !showAllColumns ? (
            <motion.div
              key="emp-compact"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-x-auto min-h-[360px] bg-white rounded-[20px] ring-1 ring-[#E6E6E6]"
            >
              <table className="w-full text-left border-collapse text-[13px]">
                <thead className="border-b border-[#E6E6E6] bg-[#FAFAFA] text-[#525252] font-semibold text-[11.5px] ">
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
                  {pagedEmployees.map((emp) => {
                    const rankGrade =
                      emp.rank_grade ||
                      [emp.rank, emp.grade].filter(Boolean).join(' / ') ||
                      '-';
                    const primaryEmail = emp.email || emp.personal_email || null;
                    return (
                      <tr
                        key={emp.id}
                        onClick={() => openEmployeeDetail(emp)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            openEmployeeDetail(emp);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-label={`Lihat detail ${emp.name}`}
                        className="group cursor-pointer hover:bg-[#F5FAF8] focus-visible:outline-none focus-visible:bg-[#DDF1EC]/45 transition-colors"
                      >
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3 min-w-[210px]">
                            {renderAvatar(emp, 'md')}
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
                            <Badge variant={getStatusBadgeVariant(emp.status)}>
                              {formatStatusLabel(emp.status)}
                            </Badge>
                            <ChevronRightIcon
                              aria-hidden="true"
                              className="size-4 text-[#8C8C8C] group-hover:text-[#0A6E61] group-hover:translate-x-0.5 transition-[background-color,border-color,color,box-shadow,transform,opacity]"
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </motion.div>
          ) : (
            <motion.div
              key="emp-full"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-auto min-h-[360px] max-h-[560px] bg-white rounded-[20px] ring-1 ring-[#E6E6E6]"
            >
              <table className="w-full min-w-[1650px] text-left border-collapse text-[13px]">
                <thead className="sticky top-0 z-20 border-b border-[#E6E6E6] bg-[#FAFAFA] text-[#525252] font-semibold text-[11.5px] ">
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
                  {pagedEmployees.map((emp) => {
                    const rankGrade =
                      emp.rank_grade ||
                      [emp.rank, emp.grade].filter(Boolean).join(' / ') ||
                      '-';
                    return (
                      <tr
                        key={emp.id}
                        onClick={() => openEmployeeDetail(emp)}
                        className="group cursor-pointer hover:bg-[#F5FAF8] transition-colors"
                      >
                        <td className="sticky left-0 z-10 bg-white group-hover:bg-[#F5FAF8] px-4 py-3 font-semibold text-[#1C1C1C] whitespace-nowrap shadow-[1px_0_0_#E6E6E6]">
                          <div className="flex items-center gap-2.5">
                            {renderAvatar(emp, 'sm')}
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
                          <Badge variant={getStatusBadgeVariant(emp.status)}>
                            {formatStatusLabel(emp.status)}
                          </Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </motion.div>
          )}
        </AnimatePresence>
        {!employeesRes.loading && filteredEmployees.length > 0 && (
          <PaginationBar
            currentPage={safeEmpPage}
            lastPage={empLastPage}
            total={filteredEmployees.length}
            onPageChange={setEmpPage}
          />
        )}
      </article>

      {/* Sheet Detail Pegawai (19 Field + 1-Klik Copy) */}
      <Sheet
        open={Boolean(selectedEmployee)}
        onClose={() => setSelectedEmployee(null)}
        title="Detail Pegawai"
        description="Informasi lengkap direktori kepegawaian BPS Kabupaten Bangka Barat."
        className="max-w-[580px] h-[640px] max-h-[88vh]"
        bodyClassName="overflow-hidden flex flex-col"
      >
        {selectedEmployee && (
          <div className="flex flex-col flex-1 min-h-0 gap-4">
            <div className="rounded-2xl bg-gradient-to-br from-[#F4FAF8] to-white dark:from-[#162C28] dark:to-[#161F1D] p-4 ring-1 ring-[#0A6E61]/15">
              <div className="flex items-center gap-4">
                {renderAvatar(selectedEmployee, 'lg')}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-semibold text-[16px] text-[#1C1C1C] leading-snug">
                      {selectedEmployee.name}
                    </h4>
                    <Badge variant={getStatusBadgeVariant(selectedEmployee.status)}>
                      {formatStatusLabel(selectedEmployee.status)}
                    </Badge>
                  </div>
                  <p className="text-[13px] text-[#4B5563] mt-0.5">
                    {selectedEmployee.position || 'Jabatan belum diisi'}
                  </p>
                  {selectedEmployee.division && (
                    <span className="mt-1.5 inline-flex items-center rounded-full bg-[#DDF1EC]/80 px-2.5 py-0.5 text-[11.5px] font-medium text-[#0A6E61]">
                      {selectedEmployee.division}
                    </span>
                  )}
                </div>
              </div>

              {(selectedEmployee.nip || selectedEmployee.email) && (
                <div className="mt-3.5 pt-3 border-t border-[#0A6E61]/10 flex flex-wrap gap-2">
                  {selectedEmployee.nip && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCopy('quick_nip', selectedEmployee.nip)}
                      className="min-h-8 h-8 rounded-lg px-2.5 text-[11.5px] font-mono"
                    >
                      {copiedKey === 'quick_nip' ? (
                        <CheckIcon aria-hidden="true" className="size-3.5 text-[#0A6E61]" />
                      ) : (
                        <ClipboardDocumentIcon aria-hidden="true" className="size-3.5 text-[#6B6B6B]" />
                      )}
                      <span>NIP: {selectedEmployee.nip}</span>
                    </Button>
                  )}
                  {selectedEmployee.email && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCopy('quick_email', selectedEmployee.email)}
                      className="min-h-8 h-8 rounded-lg px-2.5 text-[11.5px]"
                    >
                      {copiedKey === 'quick_email' ? (
                        <CheckIcon aria-hidden="true" className="size-3.5 text-[#0A6E61]" />
                      ) : (
                        <EnvelopeIcon aria-hidden="true" className="size-3.5 text-[#6B6B6B]" />
                      )}
                      <span className="truncate max-w-[220px]">{selectedEmployee.email}</span>
                    </Button>
                  )}
                </div>
              )}
            </div>

            <Tabs
              value={detailTab}
              onValueChange={(v) => setDetailTab(v as 'kepegawaian' | 'bank' | 'kontak')}
              className="w-full flex-1 min-h-0 flex flex-col gap-3"
            >
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="kepegawaian">
                  <IdentificationIcon aria-hidden="true" className="size-4 shrink-0" />
                  <span>Kepegawaian</span>
                </TabsTrigger>
                <TabsTrigger value="bank">
                  <BanknotesIcon aria-hidden="true" className="size-4 shrink-0" />
                  <span>Bank & Pajak</span>
                </TabsTrigger>
                <TabsTrigger value="kontak">
                  <TruckIcon aria-hidden="true" className="size-4 shrink-0" />
                  <span>Aset & Kontak</span>
                </TabsTrigger>
              </TabsList>

              <div className="flex-1 min-h-0 overflow-y-auto pr-1">
                <AnimatePresence mode="wait" initial={false}>
                  {detailTab === 'kepegawaian' && (
                    <TabsContent key="tab-kepegawaian" value="kepegawaian" forceMount>
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                      >
                        {renderDetailField('nip', 'NIP', selectedEmployee.nip, { mono: true, copyable: true })}
                        {renderDetailField('nip_bps', 'NIP BPS', selectedEmployee.nip_bps, { mono: true, copyable: true })}
                        {renderDetailField('position', 'Jabatan', selectedEmployee.position, { fullWidth: true })}
                        {renderDetailField('division', 'Fungsi / Subbag', selectedEmployee.division, { fullWidth: true })}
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
                        {renderDetailField('status', 'Status Pegawai', formatStatusLabel(selectedEmployee.status), {
                          fullWidth: true,
                        })}
                      </motion.div>
                    </TabsContent>
                  )}

                  {detailTab === 'bank' && (
                    <TabsContent key="tab-bank" value="bank" forceMount>
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                      >
                        {renderDetailField('bank_name', 'Nama Bank', selectedEmployee.bank_name)}
                        {renderDetailField('bank_account_number', 'Nomor Rekening', selectedEmployee.bank_account_number, {
                          mono: true,
                          copyable: true,
                        })}
                        {renderDetailField('npwp', 'NPWP', selectedEmployee.npwp, { mono: true, copyable: true })}
                        {renderDetailField('nik', 'NIK', selectedEmployee.nik, { mono: true, copyable: true })}
                      </motion.div>
                    </TabsContent>
                  )}

                  {detailTab === 'kontak' && (
                    <TabsContent key="tab-kontak" value="kontak" forceMount>
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                      >
                        {renderDetailField('official_vehicle', 'Kendaraan Dinas', selectedEmployee.official_vehicle)}
                        {renderDetailField('vehicle_plate', 'Nomor Plat', selectedEmployee.vehicle_plate, {
                          mono: true,
                          copyable: true,
                        })}
                        {renderDetailField('email', 'Email BPS', selectedEmployee.email, {
                          copyable: true,
                          fullWidth: true,
                        })}
                        {renderDetailField('personal_email', 'Gmail', selectedEmployee.personal_email, {
                          copyable: true,
                          fullWidth: true,
                        })}
                        {renderDetailField('phone', 'No. HP', selectedEmployee.phone, {
                          mono: true,
                          copyable: true,
                          fullWidth: true,
                        })}
                      </motion.div>
                    </TabsContent>
                  )}
                </AnimatePresence>
              </div>
            </Tabs>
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
