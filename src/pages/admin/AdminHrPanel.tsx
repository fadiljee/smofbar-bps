import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, Search, Trash2 } from 'lucide-react';
import { ApiErrorCard } from '../../components/common/ApiStateFeedback';
import { TableRowsSkeleton } from '../../components/common/PageSkeletons';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { PaginationBar } from '../../components/ui/pagination';
import { SelectField } from '../../components/ui/select';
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
import { getLocalIsoDate } from '../../lib/format';
import { ApiEmployee, PaginatedResponse } from '../../types';

interface DisciplineRow {
  id: number;
  employee_id: number;
  employee?: { id: number; nip: string; name: string };
  period: string;
  type: 'terlambat' | 'tidak_hadir' | 'pulang_cepat' | 'lainnya';
  minutes: number;
  notes: string | null;
}

interface AwardRow {
  id: number;
  employee_id: number;
  employee?: { id: number; name: string; position?: string | null };
  year: number;
  quarter: number;
  score: number | null;
  rank: number | null;
}

interface PpnpnRow {
  id: number;
  employee_id: number;
  employee?: { id: number; nip: string; name: string };
  year: number;
  semester: number;
  scores: Record<string, number>;
  final_score: number | null;
  notes: string | null;
}

interface AdminHrPanelProps {
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
  onRequestConfirm: (opts: {
    title: string;
    description: string;
    confirmLabel?: string;
    onConfirm: () => Promise<void> | void;
  }) => void;
}

export function AdminHrPanel({ onNotify, onError, onRequestConfirm }: AdminHrPanelProps) {
  const [subTab, setSubTab] = useState<'discipline' | 'awards' | 'ppnpn'>('discipline');
  const [tabDir, setTabDir] = useState(1);
  const HR_TAB_ORDER: Array<'discipline' | 'awards' | 'ppnpn'> = ['discipline', 'awards', 'ppnpn'];
  const handleSelectSubTab = (next: 'discipline' | 'awards' | 'ppnpn') => {
    setTabDir(HR_TAB_ORDER.indexOf(next) >= HR_TAB_ORDER.indexOf(subTab) ? 1 : -1);
    setSubTab(next);
  };
  const [search, setSearch] = useState('');
  const [disciplinePage, setDisciplinePage] = useState(1);
  const [ppnpnPage, setPpnpnPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const employeesRes = useApiQuery<PaginatedResponse<ApiEmployee>>('/api/employees?per_page=100');
  const trimmedSearch = search.trim();
  const disciplineRes = useApiQuery<PaginatedResponse<DisciplineRow>>(
    subTab === 'discipline'
      ? `/api/hr/discipline?page=${disciplinePage}${trimmedSearch ? `&q=${encodeURIComponent(trimmedSearch)}` : ''}`
      : null
  );
  const awardsRes = useApiQuery<{ data: AwardRow[] }>(subTab === 'awards' ? '/api/hr/awards' : null);
  const ppnpnRes = useApiQuery<PaginatedResponse<PpnpnRow>>(
    subTab === 'ppnpn'
      ? `/api/hr/ppnpn?page=${ppnpnPage}${trimmedSearch ? `&q=${encodeURIComponent(trimmedSearch)}` : ''}`
      : null
  );

  const employees = employeesRes.data?.data ?? [];

  const filteredDiscipline = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = disciplineRes.data?.data ?? [];
    if (!q) return list;
    return list.filter(
      (r) =>
        (r.employee?.name ?? '').toLowerCase().includes(q) ||
        (r.employee?.nip ?? '').toLowerCase().includes(q) ||
        r.period.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q) ||
        (r.notes ?? '').toLowerCase().includes(q)
    );
  }, [disciplineRes.data, search]);

  const filteredAwards = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = awardsRes.data?.data ?? [];
    if (!q) return list;
    return list.filter(
      (a) =>
        (a.employee?.name ?? '').toLowerCase().includes(q) ||
        String(a.year).includes(q) ||
        `tw ${a.quarter}`.includes(q)
    );
  }, [awardsRes.data, search]);

  const filteredPpnpn = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = ppnpnRes.data?.data ?? [];
    if (!q) return list;
    return list.filter(
      (p) =>
        (p.employee?.name ?? '').toLowerCase().includes(q) ||
        (p.employee?.nip ?? '').toLowerCase().includes(q) ||
        String(p.year).includes(q) ||
        (p.notes ?? '').toLowerCase().includes(q)
    );
  }, [ppnpnRes.data, search]);

  // Form states
  const [employeeId, setEmployeeId] = useState('');
  const [period, setPeriod] = useState(() => getLocalIsoDate());
  const [discType, setDiscType] = useState<'terlambat' | 'tidak_hadir' | 'pulang_cepat' | 'lainnya'>('terlambat');
  const [minutes, setMinutes] = useState('0');
  const [notes, setNotes] = useState('');

  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [quarter, setQuarter] = useState('1');
  const [score, setScore] = useState('');
  const [rank, setRank] = useState('1');

  const [semester, setSemester] = useState('1');
  const [scoreDisiplin, setScoreDisiplin] = useState('85');
  const [scoreKinerja, setScoreKinerja] = useState('85');
  const [scoreKerjasama, setScoreKerjasama] = useState('85');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!employeeId) {
      onError('Silakan pilih pegawai terlebih dahulu.');
      return;
    }
    setSaving(true);
    try {
      if (subTab === 'discipline') {
        await api('/api/hr/discipline', {
          method: 'POST',
          body: JSON.stringify({
            employee_id: Number(employeeId),
            period,
            type: discType,
            minutes: Number(minutes) || 0,
            notes: notes.trim() || null,
          }),
        });
        onNotify('Catatan disiplin pegawai berhasil disimpan.');
        disciplineRes.refetch();
      } else if (subTab === 'awards') {
        await api('/api/hr/awards', {
          method: 'POST',
          body: JSON.stringify({
            employee_id: Number(employeeId),
            year: Number(year),
            quarter: Number(quarter),
            score: score !== '' ? Number(score) : null,
            rank: rank !== '' ? Number(rank) : null,
          }),
        });
        onNotify('Penghargaan Pegawai Terbaik berhasil disimpan.');
        awardsRes.refetch();
      } else {
        const s1 = Number(scoreDisiplin) || 0;
        const s2 = Number(scoreKinerja) || 0;
        const s3 = Number(scoreKerjasama) || 0;
        const avg = Math.round(((s1 + s2 + s3) / 3) * 100) / 100;
        await api('/api/hr/ppnpn', {
          method: 'POST',
          body: JSON.stringify({
            employee_id: Number(employeeId),
            year: Number(year),
            semester: Number(semester),
            scores: { disiplin: s1, kinerja: s2, kerjasama: s3 },
            final_score: avg,
            notes: notes.trim() || null,
          }),
        });
        onNotify('Evaluasi PPNPN berhasil disimpan.');
        ppnpnRes.refetch();
      }
      setDrawerOpen(false);
      setNotes('');
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (endpoint: string, label: string, refetchFn: () => void) => {
    onRequestConfirm({
      title: `Hapus ${label}?`,
      description: 'Data yang dihapus tidak dapat dikembalikan.',
      confirmLabel: 'Ya, Hapus',
      onConfirm: async () => {
        try {
          await api(endpoint, { method: 'DELETE' });
          onNotify(`${label} berhasil dihapus.`);
          refetchFn();
        } catch (err) {
          onError(extractErrorMessage(err));
        }
      },
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <CardTitle>Modul SDM: Disiplin, Penghargaan &amp; PPNPN</CardTitle>
          <CardDescription>
            Kelola catatan disiplin pegawai, penghargaan Pegawai Terbaik, dan evaluasi PPNPN.
          </CardDescription>
        </div>
        <Button onClick={() => setDrawerOpen(true)}>
          <Plus className="size-4" />
          <span>
            {subTab === 'discipline'
              ? 'Catat Disiplin'
              : subTab === 'awards'
              ? 'Tambah Penghargaan'
              : 'Tambah Evaluasi PPNPN'}
          </span>
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Submenu data SDM"
            className="inline-flex items-center rounded-full bg-[#F0F0F0] p-1 self-start"
          >
            {(
              [
                { id: 'discipline', label: 'Disiplin Pegawai' },
                { id: 'awards', label: 'Pegawai Terbaik' },
                { id: 'ppnpn', label: 'Evaluasi PPNPN' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={subTab === t.id}
                onClick={() => handleSelectSubTab(t.id)}
                className={`relative overflow-hidden min-h-9 px-4 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                  subTab === t.id
                    ? 'text-[#0A58CA]'
                    : 'text-[#3D3D3D] hover:text-[#1C1C1C]'
                }`}
              >
                {subTab === t.id && (
                  <motion.span
                    layoutId="admin-hr-subtab-pill"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute inset-0 rounded-full bg-white shadow-xs"
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-[260px]">
            <Search
              aria-hidden="true"
              className="size-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <Input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setDisciplinePage(1);
                setPpnpnPage(1);
              }}
              placeholder="Cari nama pegawai, periode, catatan..."
              aria-label="Cari data SDM"
              className="h-9 pl-9 text-xs"
            />
          </div>
        </div>

        <div className="min-h-[420px] overflow-x-hidden">
          <AnimatePresence mode="wait" initial={false} custom={tabDir}>
            <motion.div
              key={subTab}
              custom={tabDir}
              variants={{
                enter: (dir: number) => ({ opacity: 0, x: dir * 12 }),
                center: { opacity: 1, x: 0 },
                exit: (dir: number) => ({ opacity: 0, x: dir * -12 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
        {/* Disiplin */}
        {subTab === 'discipline' && (
          <div className="space-y-3">
          <div className="rounded-2xl border border-[#E6E6E6] overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pegawai</TableHead>
                  <TableHead>Tanggal</TableHead>
                  <TableHead>Jenis</TableHead>
                  <TableHead>Menit</TableHead>
                  <TableHead>Catatan</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {disciplineRes.loading && !disciplineRes.data ? (
                  <TableRowsSkeleton rows={4} cols={6} />
                ) : disciplineRes.error ? (
                  <TableRow>
                    <TableCell colSpan={6} className="p-4">
                      <ApiErrorCard message={disciplineRes.error} onRetry={disciplineRes.refetch} />
                    </TableCell>
                  </TableRow>
                ) : filteredDiscipline.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-xs text-[#6B6B6B] py-6">
                      {search ? 'Tidak ada catatan disiplin yang cocok dengan pencarian.' : 'Belum ada catatan disiplin pegawai.'}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredDiscipline.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-medium text-xs">
                        {r.employee?.name || `#${r.employee_id}`}
                      </TableCell>
                      <TableCell className="font-mono text-xs">{r.period}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{r.type.replace(/_/g, ' ')}</Badge>
                      </TableCell>
                      <TableCell className="font-mono text-xs">{r.minutes} mnt</TableCell>
                      <TableCell className="text-xs text-[#6B6B6B]">{r.notes || '-'}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          size="sm"
                          variant="ghost"
                          aria-label={`Hapus catatan disiplin ${r.employee?.name || r.employee_id}`}
                          onClick={() =>
                            handleDelete(
                              `/api/hr/discipline/${r.id}`,
                              'catatan disiplin',
                              disciplineRes.refetch
                            )
                          }
                          className="text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="size-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
          <PaginationBar
            currentPage={disciplineRes.data?.meta?.current_page ?? disciplineRes.data?.current_page ?? disciplinePage}
            lastPage={disciplineRes.data?.meta?.last_page ?? disciplineRes.data?.last_page ?? 1}
            total={disciplineRes.data?.meta?.total ?? disciplineRes.data?.total}
            onPageChange={setDisciplinePage}
          />
          </div>
        )}

        {/* Penghargaan */}
        {subTab === 'awards' && (
          <div className="rounded-2xl border border-[#E6E6E6] overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pegawai</TableHead>
                  <TableHead>Periode</TableHead>
                  <TableHead>Peringkat</TableHead>
                  <TableHead>Skor</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {awardsRes.loading && !awardsRes.data ? (
                  <TableRowsSkeleton rows={4} cols={5} />
                ) : awardsRes.error ? (
                  <TableRow>
                    <TableCell colSpan={5} className="p-4">
                      <ApiErrorCard message={awardsRes.error} onRetry={awardsRes.refetch} />
                    </TableCell>
                  </TableRow>
                ) : filteredAwards.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-xs text-[#6B6B6B] py-6">
                      {search ? 'Tidak ada data penghargaan yang cocok dengan pencarian.' : 'Belum ada data penghargaan Pegawai Terbaik.'}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredAwards.map((a) => (
                    <TableRow key={a.id}>
                      <TableCell className="font-medium text-xs">
                        {a.employee?.name || `#${a.employee_id}`}
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        {a.year} · TW {a.quarter}
                      </TableCell>
                      <TableCell>
                        <Badge variant="default">Juara #{a.rank ?? '-'}</Badge>
                      </TableCell>
                      <TableCell className="font-mono text-xs">{a.score ?? '-'}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          size="sm"
                          variant="ghost"
                          aria-label={`Hapus penghargaan ${a.employee?.name || a.employee_id}`}
                          onClick={() =>
                            handleDelete(`/api/hr/awards/${a.id}`, 'penghargaan', awardsRes.refetch)
                          }
                          className="text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="size-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        )}

        {/* Evaluasi PPNPN */}
        {subTab === 'ppnpn' && (
          <div className="space-y-3">
          <div className="rounded-2xl border border-[#E6E6E6] overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pegawai</TableHead>
                  <TableHead>Periode</TableHead>
                  <TableHead>Nilai Akhir</TableHead>
                  <TableHead>Catatan</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ppnpnRes.loading && !ppnpnRes.data ? (
                  <TableRowsSkeleton rows={4} cols={5} />
                ) : ppnpnRes.error ? (
                  <TableRow>
                    <TableCell colSpan={5} className="p-4">
                      <ApiErrorCard message={ppnpnRes.error} onRetry={ppnpnRes.refetch} />
                    </TableCell>
                  </TableRow>
                ) : filteredPpnpn.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-xs text-[#6B6B6B] py-6">
                      {search ? 'Tidak ada data evaluasi PPNPN yang cocok dengan pencarian.' : 'Belum ada data evaluasi PPNPN.'}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredPpnpn.map((ev) => (
                    <TableRow key={ev.id}>
                      <TableCell className="font-medium text-xs">
                        {ev.employee?.name || `#${ev.employee_id}`}
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        {ev.year} · Smt {ev.semester}
                      </TableCell>
                      <TableCell>
                        <Badge variant="success">{ev.final_score ?? '-'}</Badge>
                      </TableCell>
                      <TableCell className="text-xs text-[#6B6B6B]">{ev.notes || '-'}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          size="sm"
                          variant="ghost"
                          aria-label={`Hapus evaluasi PPNPN ${ev.employee?.name || ev.employee_id}`}
                          onClick={() =>
                            handleDelete(
                              `/api/hr/ppnpn/${ev.id}`,
                              'evaluasi PPNPN',
                              ppnpnRes.refetch
                            )
                          }
                          className="text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="size-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
          <PaginationBar
            currentPage={ppnpnRes.data?.meta?.current_page ?? ppnpnRes.data?.current_page ?? ppnpnPage}
            lastPage={ppnpnRes.data?.meta?.last_page ?? ppnpnRes.data?.last_page ?? 1}
            total={ppnpnRes.data?.meta?.total ?? ppnpnRes.data?.total}
            onPageChange={setPpnpnPage}
          />
          </div>
        )}
            </motion.div>
          </AnimatePresence>
        </div>
      </CardContent>

      <Sheet
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={
          subTab === 'discipline'
            ? 'Tambah Catatan Disiplin'
            : subTab === 'awards'
            ? 'Tambah Pegawai Terbaik'
            : 'Tambah Evaluasi PPNPN'
        }
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="hr-emp" className="text-xs font-semibold text-[#1C1C1C]">
              Pegawai
            </label>
            <SelectField
              id="hr-emp"
              required
              value={employeeId}
              onValueChange={setEmployeeId}
              placeholder="-- Pilih Pegawai --"
              options={[
                { value: '', label: '-- Pilih Pegawai --' },
                ...employees.map((emp) => ({
                  value: String(emp.id),
                  label: `${emp.name} (${emp.nip})`,
                })),
              ]}
            />
          </div>

          {subTab === 'discipline' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="hr-date" className="text-xs font-semibold text-[#1C1C1C]">
                    Tanggal
                  </label>
                  <Input
                    id="hr-date"
                    type="date"
                    required
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="hr-min" className="text-xs font-semibold text-[#1C1C1C]">
                    Durasi (menit)
                  </label>
                  <Input
                    id="hr-min"
                    type="number"
                    min={0}
                    value={minutes}
                    onChange={(e) => setMinutes(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="hr-type" className="text-xs font-semibold text-[#1C1C1C]">
                  Jenis Pelanggaran
                </label>
                <SelectField
                  id="hr-type"
                  value={discType}
                  onValueChange={(v) => setDiscType(v as typeof discType)}
                  options={[
                    { value: 'terlambat', label: 'Terlambat' },
                    { value: 'tidak_hadir', label: 'Tidak Hadir' },
                    { value: 'pulang_cepat', label: 'Pulang Cepat' },
                    { value: 'lainnya', label: 'Lainnya' },
                  ]}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="hr-notes" className="text-xs font-semibold text-[#1C1C1C]">
                  Catatan
                </label>
                <Input
                  id="hr-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Keterangan tambahan..."
                />
              </div>
            </>
          )}

          {subTab === 'awards' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="aw-yr" className="text-xs font-semibold text-[#1C1C1C]">
                    Tahun
                  </label>
                  <Input
                    id="aw-yr"
                    type="number"
                    required
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="aw-q" className="text-xs font-semibold text-[#1C1C1C]">
                    Triwulan (1-4)
                  </label>
                  <Input
                    id="aw-q"
                    type="number"
                    min={1}
                    max={4}
                    required
                    value={quarter}
                    onChange={(e) => setQuarter(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="aw-rank" className="text-xs font-semibold text-[#1C1C1C]">
                    Peringkat
                  </label>
                  <Input
                    id="aw-rank"
                    type="number"
                    min={1}
                    value={rank}
                    onChange={(e) => setRank(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="aw-score" className="text-xs font-semibold text-[#1C1C1C]">
                    Skor (0-100)
                  </label>
                  <Input
                    id="aw-score"
                    type="number"
                    step="0.01"
                    min={0}
                    max={100}
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          {subTab === 'ppnpn' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="pp-yr" className="text-xs font-semibold text-[#1C1C1C]">
                    Tahun
                  </label>
                  <Input
                    id="pp-yr"
                    type="number"
                    required
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="pp-smt" className="text-xs font-semibold text-[#1C1C1C]">
                    Semester (1-2)
                  </label>
                  <Input
                    id="pp-smt"
                    type="number"
                    min={1}
                    max={2}
                    required
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="space-y-1">
                  <label htmlFor="pp-s1" className="text-[12px] font-semibold text-[#1C1C1C]">
                    Disiplin
                  </label>
                  <Input
                    id="pp-s1"
                    type="number"
                    min={0}
                    max={100}
                    value={scoreDisiplin}
                    onChange={(e) => setScoreDisiplin(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="pp-s2" className="text-[12px] font-semibold text-[#1C1C1C]">
                    Kinerja
                  </label>
                  <Input
                    id="pp-s2"
                    type="number"
                    min={0}
                    max={100}
                    value={scoreKinerja}
                    onChange={(e) => setScoreKinerja(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="pp-s3" className="text-[12px] font-semibold text-[#1C1C1C]">
                    Kerjasama
                  </label>
                  <Input
                    id="pp-s3"
                    type="number"
                    min={0}
                    max={100}
                    value={scoreKerjasama}
                    onChange={(e) => setScoreKerjasama(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="pp-notes" className="text-xs font-semibold text-[#1C1C1C]">
                  Catatan Evaluasi
                </label>
                <Input
                  id="pp-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </>
          )}

          <div className="flex justify-end gap-2 pt-3 border-t border-[#E6E6E6]">
            <Button type="button" variant="outline" onClick={() => setDrawerOpen(false)}>
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan'}
            </Button>
          </div>
        </form>
      </Sheet>
    </Card>
  );
}
