import React, { useMemo, useRef, useState } from 'react';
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
  AwardCardsSkeleton,
  CardGridSkeleton,
  DynamicTeamCardGrid,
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
import { getInitials } from '../../lib/format';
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
  const [discPage, setDiscPage] = useState(1);
  const [ppnpnPage, setPpnpnPage] = useState(1);
  const [showAllColumns, setShowAllColumns] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<ApiEmployee | null>(null);
  const [detailTab, setDetailTab] = useState<'kepegawaian' | 'bank' | 'kontak'>('kepegawaian');
  const [detailTabDir, setDetailTabDir] = useState(1);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const detailScrollRef = useRef<HTMLDivElement | null>(null);

  const DETAIL_TAB_ORDER: Array<'kepegawaian' | 'bank' | 'kontak'> = ['kepegawaian', 'bank', 'kontak'];

  const handleDetailTabChange = (next: 'kepegawaian' | 'bank' | 'kontak') => {
    const prevIdx = DETAIL_TAB_ORDER.indexOf(detailTab);
    const nextIdx = DETAIL_TAB_ORDER.indexOf(next);
    setDetailTabDir(nextIdx >= prevIdx ? 1 : -1);
    setDetailTab(next);
    detailScrollRef.current?.scrollTo({ top: 0 });
  };

  const openEmployeeDetail = (emp: ApiEmployee) => {
    setDetailTabDir(1);
    setDetailTab('kepegawaian');
    setSelectedEmployee(emp);
    detailScrollRef.current?.scrollTo({ top: 0 });
  };

  const pageRes = useApiQuery<ApiPageDetail>('/api/pages/manajemen-sdm');
  const employeesRes = useApiQuery<PaginatedResponse<ApiEmployee>>(
    `/api/employees?per_page=100${empQuery.trim() ? `&q=${encodeURIComponent(empQuery.trim())}` : ''}`
  );
  const awardsRes = useApiQuery<{ data: ApiAward[] }>('/api/hr/awards');
  const disciplineRes = useApiQuery<PaginatedResponse<ApiDisciplineRecord>>(
    canManageSdm ? `/api/hr/discipline?page=${discPage}` : null
  );
  const ppnpnRes = useApiQuery<PaginatedResponse<ApiPpnpnEvaluation>>(
    canManageSdm ? `/api/hr/ppnpn?page=${ppnpnPage}` : null
  );

  const cards = resolvePageCards(pageRes.data, {
    fallbackMeta: Object.fromEntries(
      Object.entries(SECTION_LABELS).map(([k, v]) => [k, { kicker: v.kicker, title: v.title }])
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
    return Array.from(unique).toSorted((a, b) => a.localeCompare(b, 'id'));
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
    const dim = size === 'lg' ? 56 : size === 'sm' ? 28 : 36;
    const sizeClasses =
      size === 'lg'
        ? 'size-14 text-[16px] ring-2 ring-white shadow-sm'
        : size === 'sm'
          ? 'size-7 text-[12px] ring-1 ring-black/6'
          : 'size-9 text-[12px] ring-1 ring-black/6';

    return (
      <span
        className={`${sizeClasses} rounded-full overflow-hidden bg-[#E8F3FF] text-[#0A58CA] font-bold flex items-center justify-center shrink-0`}
      >
        {emp.avatar_url ? (
          <img
            src={emp.avatar_url}
            alt={emp.name}
            width={dim}
            height={dim}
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
        className={`rounded-xl bg-[#F4F7FB] ring-1 ring-[#DCE5F0] px-3.5 py-2.5 flex items-center justify-between gap-2.5 ${
          options?.fullWidth ? 'sm:col-span-2' : ''
        }`}
      >
        <div className="min-w-0">
          <p className="text-[12px] font-medium text-[#526075]">
            {label}
          </p>
          <p
            className={`mt-0.5 text-[13px] font-semibold break-all ${
              options?.mono ? 'font-mono text-[12.5px] tabular-nums' : ''
            } ${!clean ? 'text-[#526075] font-normal' : 'text-[#0F172A]'}`}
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
            className="size-10 sm:size-8 rounded-lg shrink-0"
          >
            {isCopied ? (
              <CheckIcon aria-hidden="true" className="size-4" />
            ) : (
              <ClipboardDocumentIcon aria-hidden="true" className="size-4" />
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
        <DynamicTeamCardGrid cards={cards} />
      )}

      <article className="card flex flex-col gap-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="label-kartu">Pegawai teladan triwulanan</p>
            <h2 className="text-[20px] font-semibold text-[#0F172A] mt-1">
              Apresiasi Kinerja Pegawai
            </h2>
          </div>
          <span className="chip tabular-nums">{awards.length} catatan</span>
        </div>

        {awardsRes.loading ? (
          <AwardCardsSkeleton count={3} />
        ) : awardsRes.error ? (
          <ApiErrorCard message={awardsRes.error} onRetry={awardsRes.refetch} />
        ) : awards.length === 0 ? (
          <p className="text-[14px] text-[#334155]">
            Belum ada data pegawai teladan tercatat di database.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {awards.map((award) => (
              <div
                key={award.id}
                className="rounded-[20px] bg-[#F4F7FB] p-5 ring-1 ring-black/5 flex flex-col gap-1.5"
              >
                <span className="text-[12px] font-semibold text-[#0A58CA] tabular-nums">
                  TA {award.year} · Triwulan {award.quarter}
                  {award.rank ? ` · #${award.rank}` : ''}
                </span>
                <p className="font-semibold text-[15px] text-[#0F172A]">
                  {award.employee?.name || `Pegawai #${award.employee_id}`}
                </p>
                {award.score !== null && (
                  <p className="text-[13px] text-[#334155] tabular-nums">Skor: {award.score}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </article>

      <article id="panel-database-pegawai" className="card flex flex-col gap-5">
        <div className="flex flex-col gap-4 border-b border-[#DCE5F0] pb-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <p className="label-kartu">
                Direktori pegawai aktif (
                {divisionFilter !== '__all__'
                  ? `${filteredEmployees.length} dari ${employees.length}`
                  : employees.length}
                )
              </p>
              <h3 className="text-[20px] font-semibold text-[#0F172A] mt-1">Database Pegawai</h3>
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
                  className="size-4 text-[#526075] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  type="text"
                  aria-label="Cari nama, NIP, atau jabatan pegawai"
                  value={empQuery}
                  onChange={(e) => {
                    setEmpQuery(e.target.value);
                    setEmpPage(1);
                  }}
                  placeholder="Cari nama, NIP, jabatan..."
                  className="w-full h-11 bg-[#F4F7FB] ring-1 ring-[#7A8CA3]/60 focus:ring-2 focus:ring-[#0B63CE] focus:bg-white focus:outline-none rounded-[12px] pl-10 pr-10 text-[16px] sm:text-[13.5px] text-[#0F172A] placeholder:text-[#526075] transition"
                />
                {empQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setEmpQuery('');
                      setEmpPage(1);
                    }}
                    aria-label="Hapus pencarian"
                    className="absolute right-2 top-1/2 -translate-y-1/2 size-8 rounded-full flex items-center justify-center text-[#526075] hover:bg-[#E2E8F0] hover:text-[#0F172A] cursor-pointer"
                  >
                    <XMarkIcon aria-hidden="true" className="size-4" />
                  </button>
                )}
              </div>

              <Button
                variant={showAllColumns ? 'default' : 'outline'}
                onClick={() => setShowAllColumns((prev) => !prev)}
                aria-pressed={showAllColumns}
                className="hidden md:inline-flex h-11 rounded-[12px] px-3.5"
              >
                <TableCellsIcon aria-hidden="true" className="size-4 shrink-0" />
                <span>{showAllColumns ? 'Mode Ringkas' : 'Semua Kolom (19)'}</span>
              </Button>
            </div>
          </div>

          <p className="text-[12.5px] text-[#526075]">
            {showAllColumns
              ? 'Mode spreadsheet menampilkan seluruh 19 kolom database. Klik nama pegawai untuk melihat ringkasan dan salin data.'
              : 'Klik nama pegawai untuk membuka detail lengkap (kepegawaian, bank & pajak, kendaraan dinas, kontak) beserta tombol salin.'}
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
          ) : employeesRes.error ? (
            <motion.div
              key="emp-error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ApiErrorCard message={employeesRes.error} onRetry={employeesRes.refetch} />
            </motion.div>
          ) : filteredEmployees.length === 0 ? (
            <motion.p
              key="emp-empty"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="text-[14px] text-[#334155]"
            >
              {employees.length === 0
                ? 'Belum ada data pegawai. Super Admin dapat mengimpor data pegawai melalui menu Admin (CSV).'
                : 'Tidak ada pegawai yang cocok dengan filter atau pencarian saat ini.'}
            </motion.p>
          ) : (
            <motion.div
              key={showAllColumns ? 'emp-full' : 'emp-compact'}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3"
            >
              <div className="md:hidden space-y-2.5">
                {pagedEmployees.map((emp) => {
                  const rankGrade =
                    emp.rank_grade ||
                    [emp.rank, emp.grade].filter(Boolean).join(' / ') ||
                    '-';
                  return (
                    <button
                      key={emp.id}
                      type="button"
                      onClick={() => openEmployeeDetail(emp)}
                      className="w-full text-left rounded-2xl bg-white p-4 ring-1 ring-[#DCE5F0] hover:bg-[#F0F6FE] transition-colors flex flex-col gap-2.5 cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-center gap-3 min-w-0">
                          {renderAvatar(emp, 'md')}
                          <div className="min-w-0">
                            <p className="font-semibold text-[14px] text-[#0F172A] truncate">
                              {emp.name}
                            </p>
                            <p className="text-[12px] text-[#526075] truncate">
                              {emp.position || 'Jabatan belum diisi'}
                            </p>
                          </div>
                        </div>
                        <Badge variant={getStatusBadgeVariant(emp.status)}>
                          {formatStatusLabel(emp.status)}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[#334155]">
                        <span>{emp.division || '-'}</span>
                        {rankGrade !== '-' && <span>{rankGrade}</span>}
                        {emp.nip && <span className="font-mono tabular-nums">{emp.nip}</span>}
                      </div>
                    </button>
                  );
                })}
              </div>

              {!showAllColumns ? (
                <div
                  tabIndex={0}
                  role="region"
                  aria-label="Tabel direktori pegawai ringkas"
                  className="hidden md:block overflow-x-auto min-h-[360px] bg-white rounded-[20px] ring-1 ring-[#DCE5F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
                >
                  <table className="w-full text-left border-collapse text-[13px]">
                    <thead className="border-b border-[#DCE5F0] bg-[#F4F7FB] text-[#334155] font-semibold text-[12px]">
                      <tr>
                        <th scope="col" className="px-4 py-3.5">Pegawai</th>
                        <th scope="col" className="px-4 py-3.5">Fungsi / Subbag</th>
                        <th scope="col" className="px-4 py-3.5">NIP / NIP BPS</th>
                        <th scope="col" className="px-4 py-3.5">Pangkat / Gol</th>
                        <th scope="col" className="px-4 py-3.5">Kontak</th>
                        <th scope="col" className="px-4 py-3.5 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0] bg-white">
                      {pagedEmployees.map((emp) => {
                        const rankGrade =
                          emp.rank_grade ||
                          [emp.rank, emp.grade].filter(Boolean).join(' / ') ||
                          '-';
                        const primaryEmail = emp.email || emp.personal_email || null;
                        return (
                          <tr
                            key={emp.id}
                            className="group hover:bg-[#F0F6FE] transition-colors"
                          >
                            <td className="px-4 py-3.5">
                              <button
                                type="button"
                                onClick={() => openEmployeeDetail(emp)}
                                className="flex items-center gap-3 min-w-[210px] text-left cursor-pointer focus-visible:outline-none focus-visible:underline"
                              >
                                {renderAvatar(emp, 'md')}
                                <div className="min-w-0">
                                  <p className="font-semibold text-[#0F172A] group-hover:text-[#0A58CA] transition-colors truncate">
                                    {emp.name}
                                  </p>
                                  <p className="text-[12px] text-[#526075] truncate">
                                    {emp.position || 'Jabatan belum diisi'}
                                  </p>
                                </div>
                              </button>
                            </td>
                            <td className="px-4 py-3.5 text-[#334155] max-w-[200px]">
                              <span className="line-clamp-2">{emp.division || '-'}</span>
                            </td>
                            <td className="px-4 py-3.5 whitespace-nowrap">
                              <p className="font-mono text-[12.5px] text-[#0F172A] tabular-nums">
                                {emp.nip || '-'}
                              </p>
                              {emp.nip_bps && (
                                <p className="font-mono text-[12px] text-[#526075] tabular-nums mt-0.5">
                                  BPS: {emp.nip_bps}
                                </p>
                              )}
                            </td>
                            <td className="px-4 py-3.5 whitespace-nowrap">
                              <p className="text-[#0F172A] font-medium">{rankGrade}</p>
                              {emp.tmt_bps_babar && (
                                <p className="text-[12px] text-[#526075] tabular-nums mt-0.5">
                                  TMT: {emp.tmt_bps_babar}
                                </p>
                              )}
                            </td>
                            <td className="px-4 py-3.5 max-w-[220px]">
                              <p className="text-[#0F172A] truncate">{primaryEmail || '-'}</p>
                              {emp.phone && (
                                <p className="font-mono text-[12px] text-[#526075] tabular-nums mt-0.5">
                                  {emp.phone}
                                </p>
                              )}
                            </td>
                            <td className="px-4 py-3.5 whitespace-nowrap text-right">
                              <button
                                type="button"
                                onClick={() => openEmployeeDetail(emp)}
                                aria-label={`Lihat detail ${emp.name}`}
                                className="inline-flex items-center gap-2 justify-end cursor-pointer"
                              >
                                <Badge variant={getStatusBadgeVariant(emp.status)}>
                                  {formatStatusLabel(emp.status)}
                                </Badge>
                                <ChevronRightIcon
                                  aria-hidden="true"
                                  className="size-4 text-[#526075] group-hover:text-[#0A58CA] group-hover:translate-x-0.5 transition-transform"
                                />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div
                  tabIndex={0}
                  role="region"
                  aria-label="Tabel direktori pegawai lengkap 19 kolom"
                  className="hidden md:block overflow-auto min-h-[360px] max-h-[560px] bg-white rounded-[20px] ring-1 ring-[#DCE5F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
                >
                  <table className="w-full min-w-[1650px] text-left border-collapse text-[13px]">
                    <thead className="sticky top-0 z-20 border-b border-[#DCE5F0] bg-[#F4F7FB] text-[#334155] font-semibold text-[12px]">
                      <tr>
                        <th scope="col" className="sticky left-0 z-30 bg-[#F4F7FB] px-4 py-3.5 whitespace-nowrap shadow-[1px_0_0_#DCE5F0]">
                          Nama
                        </th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">Jabatan</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">Fungsi/Subbag</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">NIP</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">NIP BPS</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">Golongan</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">Pangkat</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">Pangkat/Gol Ruang</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">Nama Bank</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">Nomor Rekening</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">Kendaraan Dinas</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">Nomor Plat</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">NPWP</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">Email BPS</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">Gmail</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">NIK</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">TMT BPS Babar</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">No. HP</th>
                        <th scope="col" className="px-4 py-3.5 whitespace-nowrap">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0] bg-white">
                      {pagedEmployees.map((emp) => {
                        const rankGrade =
                          emp.rank_grade ||
                          [emp.rank, emp.grade].filter(Boolean).join(' / ') ||
                          '-';
                        return (
                          <tr
                            key={emp.id}
                            className="group hover:bg-[#F0F6FE] transition-colors"
                          >
                            <td className="sticky left-0 z-10 bg-white group-hover:bg-[#F0F6FE] px-4 py-3 font-semibold text-[#0F172A] whitespace-nowrap shadow-[1px_0_0_#DCE5F0]">
                              <button
                                type="button"
                                onClick={() => openEmployeeDetail(emp)}
                                className="flex items-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:underline"
                              >
                                {renderAvatar(emp, 'sm')}
                                <span className="group-hover:text-[#0A58CA] transition-colors">
                                  {emp.name}
                                </span>
                              </button>
                            </td>
                            <td className="px-4 py-3 text-[#334155] whitespace-nowrap">{emp.position || '-'}</td>
                            <td className="px-4 py-3 text-[#334155] whitespace-nowrap">{emp.division || '-'}</td>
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
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {!employeesRes.loading && !employeesRes.error && filteredEmployees.length > 0 && (
          <PaginationBar
            currentPage={safeEmpPage}
            lastPage={empLastPage}
            total={filteredEmployees.length}
            onPageChange={setEmpPage}
          />
        )}
      </article>

      <Sheet
        open={Boolean(selectedEmployee)}
        onClose={() => setSelectedEmployee(null)}
        title="Detail Pegawai"
        description="Informasi lengkap direktori kepegawaian BPS Kabupaten Bangka Barat."
        className="max-w-[580px] h-[min(640px,88dvh)]"
        bodyClassName="overflow-hidden flex flex-col"
      >
        {selectedEmployee && (
          <div className="flex flex-col flex-1 min-h-0 gap-4">
            <div className="rounded-2xl bg-[#F0F6FE] p-4 ring-1 ring-[#0B63CE]/15">
              <div className="flex items-center gap-4">
                {renderAvatar(selectedEmployee, 'lg')}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-semibold text-[16px] text-[#0F172A] leading-snug">
                      {selectedEmployee.name}
                    </h4>
                    <Badge variant={getStatusBadgeVariant(selectedEmployee.status)}>
                      {formatStatusLabel(selectedEmployee.status)}
                    </Badge>
                  </div>
                  <p className="text-[13px] text-[#334155] mt-0.5">
                    {selectedEmployee.position || 'Jabatan belum diisi'}
                  </p>
                  {selectedEmployee.division && (
                    <span className="mt-1.5 inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-[12px] font-medium text-[#0A58CA]">
                      {selectedEmployee.division}
                    </span>
                  )}
                </div>
              </div>

              {(selectedEmployee.nip || selectedEmployee.email) && (
                <div className="mt-3.5 pt-3 border-t border-[#0B63CE]/15 flex flex-wrap gap-2">
                  {selectedEmployee.nip && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCopy('quick_nip', selectedEmployee.nip)}
                      className="min-h-10 sm:min-h-8 rounded-lg px-2.5 text-[12px] font-mono"
                    >
                      {copiedKey === 'quick_nip' ? (
                        <CheckIcon aria-hidden="true" className="size-3.5 text-[#0A58CA]" />
                      ) : (
                        <ClipboardDocumentIcon aria-hidden="true" className="size-3.5 text-[#526075]" />
                      )}
                      <span>NIP: {selectedEmployee.nip}</span>
                    </Button>
                  )}
                  {selectedEmployee.email && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCopy('quick_email', selectedEmployee.email)}
                      className="min-h-10 sm:min-h-8 rounded-lg px-2.5 text-[12px]"
                    >
                      {copiedKey === 'quick_email' ? (
                        <CheckIcon aria-hidden="true" className="size-3.5 text-[#0A58CA]" />
                      ) : (
                        <EnvelopeIcon aria-hidden="true" className="size-3.5 text-[#526075]" />
                      )}
                      <span className="truncate max-w-[220px]">{selectedEmployee.email}</span>
                    </Button>
                  )}
                </div>
              )}
            </div>

            <Tabs
              value={detailTab}
              onValueChange={(v) => handleDetailTabChange(v as 'kepegawaian' | 'bank' | 'kontak')}
              className="w-full flex-1 min-h-0 flex flex-col gap-3"
            >
              <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 h-auto">
                <TabsTrigger
                  value="kepegawaian"
                  className="relative overflow-hidden data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:ring-0"
                >
                  {detailTab === 'kepegawaian' && (
                    <motion.span
                      layoutId="sdm-detail-active-tab"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-xs ring-1 ring-[#0B63CE]/15"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <IdentificationIcon aria-hidden="true" className="size-4 shrink-0" />
                    <span>Kepegawaian</span>
                  </span>
                </TabsTrigger>
                <TabsTrigger
                  value="bank"
                  className="relative overflow-hidden data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:ring-0"
                >
                  {detailTab === 'bank' && (
                    <motion.span
                      layoutId="sdm-detail-active-tab"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-xs ring-1 ring-[#0B63CE]/15"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <BanknotesIcon aria-hidden="true" className="size-4 shrink-0" />
                    <span>Bank &amp; Pajak</span>
                  </span>
                </TabsTrigger>
                <TabsTrigger
                  value="kontak"
                  className="relative overflow-hidden data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:ring-0"
                >
                  {detailTab === 'kontak' && (
                    <motion.span
                      layoutId="sdm-detail-active-tab"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-xs ring-1 ring-[#0B63CE]/15"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <TruckIcon aria-hidden="true" className="size-4 shrink-0" />
                    <span>Aset &amp; Kontak</span>
                  </span>
                </TabsTrigger>
              </TabsList>

              <div
                ref={detailScrollRef}
                className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden pr-1"
              >
                <AnimatePresence mode="wait" initial={false} custom={detailTabDir}>
                  {detailTab === 'kepegawaian' && (
                    <TabsContent key="tab-kepegawaian" value="kepegawaian" forceMount>
                      <motion.div
                        custom={detailTabDir}
                        variants={{
                          enter: (dir: number) => ({ opacity: 0, x: dir * 12 }),
                          center: { opacity: 1, x: 0 },
                          exit: (dir: number) => ({ opacity: 0, x: dir * -12 }),
                        }}
                        initial="enter"
                        animate="center"
                        exit="exit"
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
                        custom={detailTabDir}
                        variants={{
                          enter: (dir: number) => ({ opacity: 0, x: dir * 12 }),
                          center: { opacity: 1, x: 0 },
                          exit: (dir: number) => ({ opacity: 0, x: dir * -12 }),
                        }}
                        initial="enter"
                        animate="center"
                        exit="exit"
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
                        custom={detailTabDir}
                        variants={{
                          enter: (dir: number) => ({ opacity: 0, x: dir * 12 }),
                          center: { opacity: 1, x: 0 },
                          exit: (dir: number) => ({ opacity: 0, x: dir * -12 }),
                        }}
                        initial="enter"
                        animate="center"
                        exit="exit"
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
              <span className="chip tabular-nums">
                {disciplineRes.data?.meta?.total ?? disciplineRes.data?.total ?? disciplineRes.data?.data.length ?? 0}
              </span>
            </div>
            {disciplineRes.loading ? (
              <TableSkeleton rows={3} cols={2} />
            ) : disciplineRes.error ? (
              <ApiErrorCard message={disciplineRes.error} onRetry={disciplineRes.refetch} />
            ) : (disciplineRes.data?.data ?? []).length === 0 ? (
              <p className="text-[14px] text-[#334155]">Belum ada catatan KJK.</p>
            ) : (
              <>
                <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                  {(disciplineRes.data?.data ?? []).map((rec) => (
                    <div
                      key={rec.id}
                      className="rounded-[16px] bg-[#F4F7FB] px-4 py-3 text-[13px] ring-1 ring-black/5"
                    >
                      <p className="font-semibold text-[#0F172A]">
                        {rec.employee?.name || `Pegawai #${rec.employee_id}`} · {rec.type} ({rec.minutes} mnt)
                      </p>
                      <p className="text-[12px] text-[#526075] mt-0.5">
                        Periode: {rec.period} {rec.notes ? `| ${rec.notes}` : ''}
                      </p>
                    </div>
                  ))}
                </div>
                {(disciplineRes.data?.meta?.last_page ?? disciplineRes.data?.last_page ?? 1) > 1 && (
                  <PaginationBar
                    currentPage={disciplineRes.data?.meta?.current_page ?? disciplineRes.data?.current_page ?? discPage}
                    lastPage={disciplineRes.data?.meta?.last_page ?? disciplineRes.data?.last_page ?? 1}
                    total={disciplineRes.data?.meta?.total ?? disciplineRes.data?.total ?? 0}
                    onPageChange={setDiscPage}
                  />
                )}
              </>
            )}
          </article>

          <article className="card flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <p className="label-kartu">Khusus Admin SDM · Evaluasi PPNPN</p>
              <span className="chip tabular-nums">
                {ppnpnRes.data?.meta?.total ?? ppnpnRes.data?.total ?? ppnpnRes.data?.data.length ?? 0}
              </span>
            </div>
            {ppnpnRes.loading ? (
              <TableSkeleton rows={3} cols={2} />
            ) : ppnpnRes.error ? (
              <ApiErrorCard message={ppnpnRes.error} onRetry={ppnpnRes.refetch} />
            ) : (ppnpnRes.data?.data ?? []).length === 0 ? (
              <p className="text-[14px] text-[#334155]">Belum ada catatan evaluasi PPNPN.</p>
            ) : (
              <>
                <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                  {(ppnpnRes.data?.data ?? []).map((ev) => (
                    <div
                      key={ev.id}
                      className="rounded-[16px] bg-[#F4F7FB] px-4 py-3 text-[13px] ring-1 ring-black/5"
                    >
                      <p className="font-semibold text-[#0F172A]">
                        {ev.employee?.name || `Pegawai #${ev.employee_id}`} · TA {ev.year} Sem {ev.semester}
                      </p>
                      <p className="text-[12px] text-[#526075] mt-0.5 tabular-nums">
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
                {(ppnpnRes.data?.meta?.last_page ?? ppnpnRes.data?.last_page ?? 1) > 1 && (
                  <PaginationBar
                    currentPage={ppnpnRes.data?.meta?.current_page ?? ppnpnRes.data?.current_page ?? ppnpnPage}
                    lastPage={ppnpnRes.data?.meta?.last_page ?? ppnpnRes.data?.last_page ?? 1}
                    total={ppnpnRes.data?.meta?.total ?? ppnpnRes.data?.total ?? 0}
                    onPageChange={setPpnpnPage}
                  />
                )}
              </>
            )}
          </article>
        </div>
      )}
    </SubpageLayout>
  );
}
