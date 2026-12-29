import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Archive,
  ArchiveRestore,
  Check,
  Download,
  FileSpreadsheet,
  Plus,
  Save,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  SocialSurveyCombobox,
  SocialSurveyScopeBar,
  SurveyScopeTab,
  collectSurveyYears,
  extractSurveyYear,
} from '../../components/sosial/SocialSurveyPicker';
import { ApiErrorCard } from '../../components/common/ApiStateFeedback';
import { TableRowsSkeleton } from '../../components/common/PageSkeletons';
import { Badge, StatusBadge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Dialog } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { SelectField } from '../../components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { clearApiQueryCache, useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import {
  downloadSocialSurveyTemplate,
  exportSocialSurveyToExcel,
  LoadedWorkbook,
  loadSocialSurveyWorkbook,
  ParsedSheetResult,
  parseSocialSurveySheet,
} from '../../lib/socialSurveyExcel';
import {
  ApiSocialSurvey,
  ApiSocialSurveyAssignment,
  ApiSocialSurveyDetailResponse,
} from '../../types';

interface AdminSocialSurveyPanelProps {
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
  onRequestConfirm: (opts: {
    title: string;
    description: string;
    confirmLabel: string;
    onConfirm: () => Promise<void>;
  }) => void;
}

interface RowDraft {
  target: number;
  realisasi: number;
  submitted_count: number;
  approved_count: number;
  notes: string;
}

export function AdminSocialSurveyPanel({
  onNotify,
  onError,
  onRequestConfirm,
}: AdminSocialSurveyPanelProps) {
  const surveysRes = useApiQuery<{ data: ApiSocialSurvey[] }>('/api/sosial/surveys?all=1');
  const surveys = surveysRes.data?.data ?? [];

  const [scope, setScope] = useState<SurveyScopeTab>('active');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedSurveyId, setSelectedSurveyId] = useState<number | null>(null);
  const [togglingArchive, setTogglingArchive] = useState(false);

  const activeSurveys = useMemo(
    () => surveys.filter((s) => s.is_active !== false),
    [surveys]
  );
  const archivedSurveys = useMemo(
    () => surveys.filter((s) => s.is_active === false),
    [surveys]
  );

  const scopedSurveys = scope === 'archived' ? archivedSurveys : activeSurveys;
  const availableYears = useMemo(
    () => collectSurveyYears(scopedSurveys),
    [scopedSurveys]
  );
  const safeYear =
    selectedYear && availableYears.includes(selectedYear) ? selectedYear : '';
  const visibleSurveys = useMemo(() => {
    if (!safeYear) return scopedSurveys;
    return scopedSurveys.filter((s) => extractSurveyYear(s) === safeYear);
  }, [scopedSurveys, safeYear]);

  const activeSurveyId =
    selectedSurveyId !== null && visibleSurveys.some((s) => s.id === selectedSurveyId)
      ? selectedSurveyId
      : visibleSurveys[0]?.id ?? null;

  const detailRes = useApiQuery<{ data: ApiSocialSurveyDetailResponse }>(
    activeSurveyId ? `/api/sosial/surveys/${activeSurveyId}` : null
  );
  const detail = detailRes.data?.data ?? null;
  const activeSurvey =
    (detail && detail.survey.id === activeSurveyId ? detail.survey : null) ??
    visibleSurveys.find((s) => s.id === activeSurveyId) ??
    null;
  const assignments = detail?.assignments ?? [];
  const isFasih = activeSurvey?.mode === 'fasih';

  const [search, setSearch] = useState('');
  const [kecFilter, setKecFilter] = useState('');
  const [drafts, setDrafts] = useState<Record<number, RowDraft>>({});
  const [savingBulk, setSavingBulk] = useState(false);

  // Create Survey Modal
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPeriod, setNewPeriod] = useState('');
  const [newMode, setNewMode] = useState<'simple' | 'fasih'>('simple');
  const [creatingSurvey, setCreatingSurvey] = useState(false);

  // Excel Import Modal
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [loadedWb, setLoadedWb] = useState<LoadedWorkbook | null>(null);
  const [selectedSheet, setSelectedSheet] = useState('');
  const [parsedSheet, setParsedSheet] = useState<ParsedSheetResult | null>(null);
  const [importStrategy, setImportStrategy] = useState<'replace' | 'upsert'>('replace');
  const [importing, setImporting] = useState(false);

  // Add single row modal
  const [addRowOpen, setAddRowOpen] = useState(false);
  const [rowKec, setRowKec] = useState('MENTOK');
  const [rowDesa, setRowDesa] = useState('');
  const [rowSls, setRowSls] = useState('');
  const [rowNks, setRowNks] = useState('');
  const [rowPpl, setRowPpl] = useState('');
  const [rowPml, setRowPml] = useState('');
  const [rowTarget, setRowTarget] = useState('10');
  const [rowRealisasi, setRowRealisasi] = useState('0');
  const [addingRow, setAddingRow] = useState(false);

  useEffect(() => {
    setDrafts({});
    setSearch('');
    setKecFilter('');
  }, [activeSurveyId]);

  const kecamatanOptions = useMemo(() => {
    const set = new Set<string>();
    for (const a of assignments) {
      if (a.kecamatan) set.add(a.kecamatan.toUpperCase());
    }
    return [
      { value: '', label: 'Semua Kecamatan' },
      ...Array.from(set)
        .toSorted()
        .map((k) => ({ value: k, label: k })),
    ];
  }, [assignments]);

  const filteredAssignments = useMemo(() => {
    const q = search.trim().toLowerCase();
    return assignments.filter((a) => {
      if (kecFilter && a.kecamatan.toUpperCase() !== kecFilter) return false;
      if (!q) return true;
      return (
        a.ppl_name.toLowerCase().includes(q) ||
        (a.pml_name ?? '').toLowerCase().includes(q) ||
        a.kecamatan.toLowerCase().includes(q) ||
        (a.desa ?? '').toLowerCase().includes(q) ||
        (a.sls_name ?? '').toLowerCase().includes(q) ||
        (a.nks ?? '').toLowerCase().includes(q)
      );
    });
  }, [assignments, search, kecFilter]);

  const dirtyCount = Object.keys(drafts).length;

  const getRowValues = (a: ApiSocialSurveyAssignment): RowDraft =>
    drafts[a.id] ?? {
      target: a.target,
      realisasi: a.realisasi,
      submitted_count: a.submitted_count,
      approved_count: a.approved_count,
      notes: a.notes ?? '',
    };

  const patchDraft = (a: ApiSocialSurveyAssignment, patch: Partial<RowDraft>) => {
    setDrafts((prev) => {
      const current = prev[a.id] ?? {
        target: a.target,
        realisasi: a.realisasi,
        submitted_count: a.submitted_count,
        approved_count: a.approved_count,
        notes: a.notes ?? '',
      };
      return { ...prev, [a.id]: { ...current, ...patch } };
    });
  };

  const handleSaveBulk = async () => {
    if (!activeSurveyId || dirtyCount === 0) return;
    setSavingBulk(true);
    try {
      const items = Object.entries(drafts).map(([id, vals]) => ({
        id: Number(id),
        target: Math.max(0, vals.target),
        realisasi: Math.max(0, vals.realisasi),
        submitted_count: Math.max(0, vals.submitted_count),
        approved_count: Math.max(0, vals.approved_count),
        notes: vals.notes.trim() || null,
      }));
      const res = await api<{ message: string }>(
        `/api/sosial/surveys/${activeSurveyId}/assignments/bulk`,
        {
          method: 'PUT',
          body: JSON.stringify({ items }),
        }
      );
      clearApiQueryCache();
      setDrafts({});
      detailRes.refetch();
      surveysRes.refetch();
      onNotify(res.message || 'Progres mitra berhasil disimpan.');
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setSavingBulk(false);
    }
  };

  const handleCreateSurvey = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreatingSurvey(true);
    try {
      const res = await api<{ data: ApiSocialSurvey }>('/api/sosial/surveys', {
        method: 'POST',
        body: JSON.stringify({
          name: newName.trim(),
          period: newPeriod.trim() || null,
          mode: newMode,
          is_active: true,
        }),
      });
      clearApiQueryCache();
      setCreateOpen(false);
      setNewName('');
      setNewPeriod('');
      setScope('active');
      setSelectedYear('');
      setSelectedSurveyId(res.data.id);
      surveysRes.refetch();
      onNotify(`Survei "${res.data.name}" berhasil dibuat.`);
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setCreatingSurvey(false);
    }
  };

  const handleToggleArchive = async (survey: ApiSocialSurvey) => {
    const nextActive = !survey.is_active;
    setTogglingArchive(true);
    try {
      await api(`/api/sosial/surveys/${survey.id}`, {
        method: 'PUT',
        body: JSON.stringify({ is_active: nextActive }),
      });
      clearApiQueryCache();
      if (nextActive) {
        setScope('active');
        setSelectedYear('');
        setSelectedSurveyId(survey.id);
        onNotify(`Survei "${survey.name}" diaktifkan kembali.`);
      } else {
        setSelectedSurveyId(null);
        onNotify(`Survei "${survey.name}" dipindahkan ke Arsip.`);
      }
      surveysRes.refetch();
      detailRes.refetch();
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setTogglingArchive(false);
    }
  };

  const handlePickFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const loaded = await loadSocialSurveyWorkbook(file);
      const parsed = await parseSocialSurveySheet(loaded.workbook, loaded.recommendedSheet);
      setLoadedWb(loaded);
      setSelectedSheet(loaded.recommendedSheet);
      setParsedSheet(parsed);
      setImportStrategy(assignments.length > 0 ? 'upsert' : 'replace');
      setImportOpen(true);
    } catch (err) {
      onError(extractErrorMessage(err));
    }
  };

  const handleChangeSheet = async (sheetName: string) => {
    setSelectedSheet(sheetName);
    if (!loadedWb) return;
    try {
      const parsed = await parseSocialSurveySheet(loadedWb.workbook, sheetName);
      setParsedSheet(parsed);
    } catch (err) {
      onError(extractErrorMessage(err, 'Gagal membaca sheet Excel yang dipilih.'));
    }
  };

  const handleApplyImport = async () => {
    if (!activeSurveyId || !parsedSheet || parsedSheet.rows.length === 0) return;
    setImporting(true);
    try {
      if (parsedSheet.detectedMode !== activeSurvey?.mode && importStrategy === 'replace') {
        await api(`/api/sosial/surveys/${activeSurveyId}`, {
          method: 'PUT',
          body: JSON.stringify({ mode: parsedSheet.detectedMode }),
        });
      }
      const res = await api<{ message: string }>(
        `/api/sosial/surveys/${activeSurveyId}/import`,
        {
          method: 'POST',
          body: JSON.stringify({
            strategy: importStrategy,
            rows: parsedSheet.rows,
          }),
        }
      );
      clearApiQueryCache();
      setImportOpen(false);
      setLoadedWb(null);
      setParsedSheet(null);
      setDrafts({});
      detailRes.refetch();
      surveysRes.refetch();
      onNotify(res.message || 'Data Excel berhasil diimpor.');
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setImporting(false);
    }
  };

  const handleAddSingleRow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSurveyId) return;
    setAddingRow(true);
    try {
      await api(`/api/sosial/surveys/${activeSurveyId}/assignments`, {
        method: 'POST',
        body: JSON.stringify({
          kecamatan: rowKec.trim().toUpperCase(),
          desa: rowDesa.trim() || null,
          sls_name: rowSls.trim() || null,
          nks: rowNks.trim() || null,
          ppl_name: rowPpl.trim(),
          pml_name: rowPml.trim() || null,
          target: Math.max(0, Number(rowTarget) || 0),
          realisasi: Math.max(0, Number(rowRealisasi) || 0),
        }),
      });
      clearApiQueryCache();
      setAddRowOpen(false);
      setRowDesa('');
      setRowSls('');
      setRowNks('');
      setRowPpl('');
      setRowPml('');
      setRowRealisasi('0');
      detailRes.refetch();
      surveysRes.refetch();
      onNotify('Baris mitra berhasil ditambahkan.');
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setAddingRow(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <CardTitle>Monitoring Survei &amp; Progres Mitra Sosial</CardTitle>
            <CardDescription>
              Impor Excel progres awal (.xlsx/.xls/.csv), ubah angka realisasi mitra langsung di tabel, lalu ekspor rekap ke Excel.
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" onClick={() => setCreateOpen(true)}>
              <Plus className="size-4" />
              <span>Survei Baru</span>
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Survey Selector Pills */}
          {surveys.length === 0 && !surveysRes.loading ? (
            <div className="rounded-2xl border border-dashed border-[#D1D5DB] bg-[#FAFAFA] p-6 text-center space-y-3">
              <p className="text-sm font-semibold text-[#1C1C1C]">
                Belum ada kegiatan survei Statistik Sosial
              </p>
              <p className="text-xs text-[#6B6B6B] max-w-md mx-auto">
                Buat survei baru (misal Susenas September 2026 atau Sakernas Agustus 2026), lalu impor file Excel progres awal dari tombol Impor Excel.
              </p>
              <Button size="sm" onClick={() => setCreateOpen(true)}>
                <Plus className="size-4" />
                <span>Buat Survei Pertama</span>
              </Button>
            </div>
          ) : (
            <>
              <SocialSurveyScopeBar
                scope={scope}
                onScopeChange={(nextScope) => {
                  setScope(nextScope);
                  setSelectedYear('');
                  setSelectedSurveyId(null);
                }}
                activeCount={activeSurveys.length}
                archivedCount={archivedSurveys.length}
                showScopeTabs={surveys.length > 0}
                years={availableYears}
                selectedYear={safeYear}
                onYearChange={(nextYear) => {
                  setSelectedYear(nextYear);
                  setSelectedSurveyId(null);
                }}
              />

              {visibleSurveys.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#D1D5DB] bg-[#FAFAFA] p-6 text-center space-y-3">
                  <p className="text-sm font-semibold text-[#1C1C1C]">
                    {scope === 'archived'
                      ? 'Belum ada kegiatan survei yang diarsipkan'
                      : 'Tidak ada survei aktif pada filter saat ini'}
                  </p>
                  <p className="text-xs text-[#6B6B6B] max-w-md mx-auto">
                    {scope === 'archived'
                      ? 'Gunakan tombol Arsipkan pada survei yang sudah selesai agar ringkasan aktif tetap fokus.'
                      : 'Lihat tab Arsip, ubah pilihan tahun, atau buat survei baru.'}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {safeYear && (
                      <Button size="sm" variant="outline" onClick={() => setSelectedYear('')}>
                        Semua Tahun
                      </Button>
                    )}
                    {scope === 'active' && archivedSurveys.length > 0 && (
                      <Button size="sm" variant="outline" onClick={() => setScope('archived')}>
                        <Archive className="size-3.5" />
                        <span>Lihat Arsip ({archivedSurveys.length})</span>
                      </Button>
                    )}
                    {scope === 'archived' && activeSurveys.length > 0 && (
                      <Button size="sm" variant="outline" onClick={() => setScope('active')}>
                        Lihat Survei Aktif ({activeSurveys.length})
                      </Button>
                    )}
                    {scope === 'active' && (
                      <Button size="sm" onClick={() => setCreateOpen(true)}>
                        <Plus className="size-3.5" />
                        <span>Survei Baru</span>
                      </Button>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-[#E6E6E6] pb-3">
                    <div className="flex-1 min-w-0">
                      <SocialSurveyCombobox
                        surveys={visibleSurveys}
                        activeId={activeSurveyId}
                        onSelectSurvey={setSelectedSurveyId}
                        ariaLabel="Pilih survei sosial admin"
                      />
                    </div>

                    {activeSurvey && (
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <input
                          ref={fileInputRef}
                          type="file"
                          aria-label="Pilih file Excel progres mitra sosial"
                          accept=".xlsx,.xls,.csv"
                          onChange={handlePickFile}
                          className="hidden"
                        />
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <Upload className="size-3.5" />
                          <span>Impor Excel</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={!detail || assignments.length === 0}
                          onClick={() => detail && exportSocialSurveyToExcel(detail)}
                        >
                          <Download className="size-3.5" />
                          <span>Ekspor Excel</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => downloadSocialSurveyTemplate(activeSurvey.mode)}
                        >
                          <FileSpreadsheet className="size-3.5" />
                          <span>Template</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setAddRowOpen(true)}
                        >
                          <Plus className="size-3.5" />
                          <span>Baris</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={togglingArchive}
                          onClick={() => handleToggleArchive(activeSurvey)}
                        >
                          {activeSurvey.is_active ? (
                            <>
                              <Archive className="size-3.5" />
                              <span>Arsipkan</span>
                            </>
                          ) : (
                            <>
                              <ArchiveRestore className="size-3.5" />
                              <span>Aktifkan</span>
                            </>
                          )}
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          aria-label={`Hapus survei ${activeSurvey.name}`}
                          onClick={() =>
                            onRequestConfirm({
                              title: 'Hapus Kegiatan Survei?',
                              description: `Survei "${activeSurvey.name}" beserta seluruh baris progres mitranya akan dihapus permanen.`,
                              confirmLabel: 'Ya, Hapus',
                              onConfirm: async () => {
                                try {
                                  await api(`/api/sosial/surveys/${activeSurvey.id}`, { method: 'DELETE' });
                                  clearApiQueryCache();
                                  setSelectedSurveyId(null);
                                  surveysRes.refetch();
                                  onNotify('Survei berhasil dihapus.');
                                } catch (err) {
                                  onError(extractErrorMessage(err));
                                }
                              },
                            })
                          }
                        >
                          <Trash2 className="size-4 text-red-600" />
                        </Button>
                      </div>
                    )}
                  </div>

                  {activeSurvey && !activeSurvey.is_active && (
                    <div className="rounded-xl border border-[#DCE5F0] bg-[#F4F7FB] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#334155]">
                      <span>
                        Status Arsip: tidak masuk ringkasan aktif di subpage Statistik Sosial.
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={togglingArchive}
                        onClick={() => handleToggleArchive(activeSurvey)}
                      >
                        <ArchiveRestore className="size-3.5" />
                        <span>Aktifkan Kembali</span>
                      </Button>
                    </div>
                  )}

              {/* Summary Strip */}
              {detail && (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="rounded-xl bg-[#F5F5F5] px-4 py-3">
                    <p className="text-[11px] font-medium text-[#6B6B6B]">Wilayah SLS</p>
                    <p className="text-xl font-bold text-[#1C1C1C] tabular-nums mt-0.5">
                      {detail.summary.total_sls}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F5F5F5] px-4 py-3">
                    <p className="text-[11px] font-medium text-[#6B6B6B]">Realisasi / Target</p>
                    <p className="text-xl font-bold text-[#1C1C1C] tabular-nums mt-0.5">
                      {detail.summary.total_realisasi}{' '}
                      <span className="text-xs font-medium text-[#6B6B6B]">
                        / {detail.summary.total_target}
                      </span>
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#E8F3FF]/65 px-4 py-3">
                    <p className="text-[11px] font-medium text-[#0A58CA]">Capaian Global</p>
                    <p className="text-xl font-bold text-[#0A58CA] tabular-nums mt-0.5">
                      {detail.summary.percent_realisasi.toFixed(1)}%
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F5F5F5] px-4 py-3">
                    <p className="text-[11px] font-medium text-[#6B6B6B]">SLS Selesai 100%</p>
                    <p className="text-xl font-bold text-[#1C1C1C] tabular-nums mt-0.5">
                      {detail.summary.completed_count}{' '}
                      <span className="text-xs font-medium text-[#6B6B6B]">
                        dari {detail.summary.total_sls}
                      </span>
                    </p>
                  </div>
                </div>
              )}

              {/* Filter + Save Bulk Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative w-full sm:w-64">
                    <Search
                      aria-hidden="true"
                      className="size-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <Input
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Cari PPL, PML, desa, SLS..."
                      aria-label="Cari mitra survei sosial"
                      className="h-9 pl-9 text-xs"
                    />
                  </div>
                  <div className="min-w-[170px]">
                    <SelectField
                      aria-label="Filter kecamatan"
                      value={kecFilter}
                      onValueChange={setKecFilter}
                      options={kecamatanOptions}
                    />
                  </div>
                </div>

                {dirtyCount > 0 && (
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={savingBulk}
                      onClick={() => setDrafts({})}
                    >
                      Batal ({dirtyCount})
                    </Button>
                    <Button size="sm" disabled={savingBulk} onClick={handleSaveBulk}>
                      <Save className="size-3.5" />
                      <span>{savingBulk ? 'Menyimpan...' : `Simpan ${dirtyCount} Perubahan`}</span>
                    </Button>
                  </div>
                )}
              </div>

              <div className="md:hidden space-y-2.5">
                {detailRes.error ? (
                  <ApiErrorCard message={detailRes.error} onRetry={detailRes.refetch} />
                ) : detailRes.loading && !detail ? (
                  <div className="space-y-2.5" role="status" aria-label="Memuat baris progres mitra">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="h-[116px] rounded-2xl border border-[#DCE5F0] bg-[#F4F7FB] skeleton-shimmer" />
                    ))}
                  </div>
                ) : filteredAssignments.length === 0 ? (
                  <p className="py-6 text-center text-xs text-[#526075]">
                    {assignments.length === 0
                      ? 'Belum ada data mitra. Klik Impor Excel untuk mengunggah file progres awal.'
                      : 'Tidak ada baris yang cocok dengan filter pencarian.'}
                  </p>
                ) : (
                  filteredAssignments.map((a) => {
                    const vals = getRowValues(a);
                    const pct =
                      vals.target > 0
                        ? Math.min(100, Math.round((vals.realisasi / vals.target) * 1000) / 10)
                        : 0;
                    return (
                      <div
                        key={a.id}
                        className={`rounded-2xl border border-[#DCE5F0] p-3.5 space-y-2.5 ${
                          drafts[a.id] ? 'bg-[#E8F3FF]/45' : 'bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold text-[#0F172A] truncate">
                              {a.ppl_name}
                            </p>
                            <p className="text-[12px] text-[#526075] truncate">
                              {a.kecamatan} {a.desa ? `· ${a.desa}` : ''}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <StatusBadge
                              status={
                                pct >= 100 ? 'completed' : pct > 0 ? 'in_progress' : 'draft'
                              }
                            >
                              {pct.toFixed(0)}%
                            </StatusBadge>
                            <Button
                              size="icon"
                              variant="ghost"
                              aria-label={`Hapus baris ${a.ppl_name}`}
                              onClick={() =>
                                onRequestConfirm({
                                  title: 'Hapus Baris Mitra?',
                                  description: `Data wilayah ${a.kecamatan} (${a.ppl_name}) akan dihapus.`,
                                  confirmLabel: 'Ya, Hapus',
                                  onConfirm: async () => {
                                    try {
                                      await api(`/api/sosial/assignments/${a.id}`, {
                                        method: 'DELETE',
                                      });
                                      setDrafts((prev) => {
                                        const next = { ...prev };
                                        delete next[a.id];
                                        return next;
                                      });
                                      clearApiQueryCache();
                                      detailRes.refetch();
                                      surveysRes.refetch();
                                      onNotify('Baris dihapus.');
                                    } catch (err) {
                                      onError(extractErrorMessage(err));
                                    }
                                  },
                                })
                              }
                            >
                              <Trash2 className="size-4 text-red-600" />
                            </Button>
                          </div>
                        </div>
                        <div className={`grid gap-2 ${isFasih ? 'grid-cols-3' : 'grid-cols-2'}`}>
                          <div className="space-y-1">
                            <label htmlFor={`mob-target-${a.id}`} className="text-[12px] font-medium text-[#526075]">
                              Target
                            </label>
                            <Input
                              id={`mob-target-${a.id}`}
                              type="number"
                              min={0}
                              value={vals.target}
                              onChange={(e) =>
                                patchDraft(a, { target: Math.max(0, Number(e.target.value) || 0) })
                              }
                            />
                          </div>
                          <div className="space-y-1">
                            <label htmlFor={`mob-real-${a.id}`} className="text-[12px] font-medium text-[#526075]">
                              Realisasi
                            </label>
                            <Input
                              id={`mob-real-${a.id}`}
                              type="number"
                              min={0}
                              value={vals.realisasi}
                              onChange={(e) =>
                                patchDraft(a, { realisasi: Math.max(0, Number(e.target.value) || 0) })
                              }
                            />
                          </div>
                          {isFasih && (
                            <div className="space-y-1">
                              <label htmlFor={`mob-appr-${a.id}`} className="text-[12px] font-medium text-[#526075]">
                                Approved
                              </label>
                              <Input
                                id={`mob-appr-${a.id}`}
                                type="number"
                                min={0}
                                value={vals.approved_count}
                                onChange={(e) =>
                                  patchDraft(a, {
                                    approved_count: Math.max(0, Number(e.target.value) || 0),
                                  })
                                }
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="hidden md:block overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Wilayah (Kec / Desa / SLS)</TableHead>
                      <TableHead>Mitra (PPL/PCL) &amp; PML</TableHead>
                      <TableHead className="w-24 text-center">Target</TableHead>
                      <TableHead className="w-44 text-center">Realisasi</TableHead>
                      {isFasih && <TableHead className="w-24 text-center">Approved</TableHead>}
                      <TableHead className="w-28 text-center">Progres</TableHead>
                      <TableHead className="w-14 text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {detailRes.loading && !detail ? (
                      <TableRowsSkeleton rows={5} cols={isFasih ? 7 : 6} />
                    ) : detailRes.error ? (
                      <TableRow>
                        <TableCell colSpan={isFasih ? 7 : 6} className="p-4">
                          <ApiErrorCard message={detailRes.error} onRetry={detailRes.refetch} />
                        </TableCell>
                      </TableRow>
                    ) : filteredAssignments.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={isFasih ? 7 : 6}
                          className="text-center text-xs text-slate-500 py-8"
                        >
                          {assignments.length === 0
                            ? 'Belum ada data mitra. Klik "Impor Excel" untuk mengunggah file progres awal.'
                            : 'Tidak ada baris yang cocok dengan filter pencarian.'}
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredAssignments.map((a) => {
                        const vals = getRowValues(a);
                        const isDirty = Boolean(drafts[a.id]);
                        const pct =
                          vals.target > 0
                            ? Math.min(100, Math.round((vals.realisasi / vals.target) * 1000) / 10)
                            : 0;
                        return (
                          <TableRow key={a.id} className={isDirty ? 'bg-[#E8F3FF]/35' : undefined}>
                            <TableCell className="max-w-[240px]">
                              <p className="text-xs font-semibold text-[#1C1C1C] truncate">
                                {a.kecamatan} {a.desa ? `· ${a.desa}` : ''}
                              </p>
                              <p className="text-[11px] text-[#6B6B6B] truncate">
                                {[a.sls_name, a.nks ? `NKS ${a.nks}` : null]
                                  .filter(Boolean)
                                  .join(' · ') || a.sls_code || '-'}
                              </p>
                            </TableCell>
                            <TableCell className="max-w-[200px]">
                              <p className="text-xs font-semibold text-[#1C1C1C] truncate">
                                {a.ppl_name}
                              </p>
                              {a.pml_name && (
                                <p className="text-[11px] text-[#6B6B6B] truncate">
                                  PML: {a.pml_name}
                                </p>
                              )}
                            </TableCell>
                            <TableCell className="text-center">
                              <Input
                                type="number"
                                min={0}
                                value={vals.target}
                                aria-label={`Target ${a.ppl_name}`}
                                onChange={(e) =>
                                  patchDraft(a, { target: Math.max(0, Number(e.target.value) || 0) })
                                }
                                className="h-8 w-20 text-center text-xs tabular-nums mx-auto"
                              />
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center justify-center gap-1">
                                <button
                                  type="button"
                                  aria-label={`Kurangi realisasi ${a.ppl_name}`}
                                  onClick={() =>
                                    patchDraft(a, { realisasi: Math.max(0, vals.realisasi - 1) })
                                  }
                                  className="size-7 rounded-lg bg-[#F0F0F0] hover:bg-[#E5E5E5] text-xs font-bold text-[#1C1C1C] cursor-pointer"
                                >
                                  -
                                </button>
                                <Input
                                  type="number"
                                  min={0}
                                  value={vals.realisasi}
                                  aria-label={`Realisasi ${a.ppl_name}`}
                                  onChange={(e) =>
                                    patchDraft(a, {
                                      realisasi: Math.max(0, Number(e.target.value) || 0),
                                    })
                                  }
                                  className="h-8 w-16 text-center text-xs font-semibold tabular-nums"
                                />
                                <button
                                  type="button"
                                  aria-label={`Tambah realisasi ${a.ppl_name}`}
                                  onClick={() =>
                                    patchDraft(a, { realisasi: vals.realisasi + 1 })
                                  }
                                  className="size-7 rounded-lg bg-[#F0F0F0] hover:bg-[#E8F3FF] text-xs font-bold text-[#0A58CA] cursor-pointer"
                                >
                                  +
                                </button>
                                {vals.target > 0 && vals.realisasi < vals.target && (
                                  <button
                                    type="button"
                                    title="Set 100% selesai"
                                    aria-label={`Set 100% selesai ${a.ppl_name}`}
                                    onClick={() =>
                                      patchDraft(a, {
                                        realisasi: vals.target,
                                        ...(isFasih ? { approved_count: vals.target } : {}),
                                      })
                                    }
                                    className="size-7 rounded-lg bg-[#E8F3FF] hover:bg-[#0B63CE] text-[#0A58CA] hover:text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                                  >
                                    <Check className="size-3.5" />
                                  </button>
                                )}
                              </div>
                            </TableCell>
                            {isFasih && (
                              <TableCell className="text-center">
                                <Input
                                  type="number"
                                  min={0}
                                  value={vals.approved_count}
                                  aria-label={`Approved PML ${a.ppl_name}`}
                                  onChange={(e) =>
                                    patchDraft(a, {
                                      approved_count: Math.max(0, Number(e.target.value) || 0),
                                    })
                                  }
                                  className="h-8 w-16 text-center text-xs tabular-nums mx-auto"
                                />
                              </TableCell>
                            )}
                            <TableCell className="text-center">
                              <StatusBadge
                                status={
                                  pct >= 100 ? 'completed' : pct > 0 ? 'in_progress' : 'draft'
                                }
                              >
                                {pct.toFixed(0)}%
                              </StatusBadge>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button
                                size="icon"
                                variant="ghost"
                                aria-label={`Hapus baris ${a.ppl_name}`}
                                onClick={() =>
                                  onRequestConfirm({
                                    title: 'Hapus Baris Mitra?',
                                    description: `Data wilayah ${a.kecamatan} (${a.ppl_name}) akan dihapus.`,
                                    confirmLabel: 'Ya, Hapus',
                                    onConfirm: async () => {
                                      try {
                                        await api(`/api/sosial/assignments/${a.id}`, {
                                          method: 'DELETE',
                                        });
                                        setDrafts((prev) => {
                                          const next = { ...prev };
                                          delete next[a.id];
                                          return next;
                                        });
                                        clearApiQueryCache();
                                        detailRes.refetch();
                                        surveysRes.refetch();
                                        onNotify('Baris dihapus.');
                                      } catch (err) {
                                        onError(extractErrorMessage(err));
                                      }
                                    },
                                  })
                                }
                              >
                                <Trash2 className="size-4 text-red-600" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </div>
                </>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Dialog: Buat Survei Baru */}
      <Dialog
        open={createOpen}
        onClose={() => !creatingSurvey && setCreateOpen(false)}
        title="Buat Kegiatan Survei Sosial"
        description="Buat wadah monitoring baru sebelum mengimpor Excel progres mitra."
        className="max-w-md"
      >
        <form onSubmit={handleCreateSurvey} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="new-survey-name">Nama Kegiatan Survei</Label>
            <Input
              id="new-survey-name"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Contoh: Susenas September 2026"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="new-survey-period">Periode</Label>
            <Input
              id="new-survey-period"
              value={newPeriod}
              onChange={(e) => setNewPeriod(e.target.value)}
              placeholder="Contoh: September 2026"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Format Progres</Label>
            <SelectField
              aria-label="Format progres survei"
              value={newMode}
              onValueChange={(v) => setNewMode(v as 'simple' | 'fasih')}
              options={[
                { value: 'simple', label: 'Target & Realisasi (Susenas / Umum)' },
                { value: 'fasih', label: 'FASIH (Target, Realisasi PPL & Approved PML)' },
              ]}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E6E6]">
            <Button
              type="button"
              variant="outline"
              disabled={creatingSurvey}
              onClick={() => setCreateOpen(false)}
            >
              Batal
            </Button>
            <Button type="submit" disabled={creatingSurvey}>
              {creatingSurvey ? 'Menyimpan...' : 'Buat Survei'}
            </Button>
          </div>
        </form>
      </Dialog>

      {/* Dialog: Impor Excel */}
      <Dialog
        open={importOpen}
        onClose={() => !importing && setImportOpen(false)}
        title="Impor Excel Progres Mitra"
        description={loadedWb ? `File: ${loadedWb.fileName}` : undefined}
        className="max-w-2xl"
      >
        <div className="space-y-4">
          {loadedWb && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Pilih Sheet Excel</Label>
                <SelectField
                  aria-label="Pilih sheet Excel"
                  value={selectedSheet}
                  onValueChange={handleChangeSheet}
                  options={loadedWb.sheetNames.map((name) => ({ value: name, label: name }))}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Mode Impor</Label>
                <SelectField
                  aria-label="Mode impor data"
                  value={importStrategy}
                  onValueChange={(v) => setImportStrategy(v as 'replace' | 'upsert')}
                  options={[
                    { value: 'replace', label: 'Ganti Semua Data (Upload Awal)' },
                    { value: 'upsert', label: 'Update Progres Saja (Upsert)' },
                  ]}
                />
              </div>
            </div>
          )}

          {parsedSheet && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <Badge variant="secondary">
                  {parsedSheet.rows.length} baris valid
                </Badge>
                <Badge variant="secondary">
                  Format: {parsedSheet.detectedMode === 'fasih' ? 'FASIH (Sakernas)' : 'Target & Realisasi'}
                </Badge>
                {parsedSheet.skippedRows > 0 && (
                  <span className="text-[#6B6B6B]">
                    ({parsedSheet.skippedRows} baris kosong/total diabaikan)
                  </span>
                )}
              </div>

              {parsedSheet.rows.length === 0 ? (
                <p className="text-xs text-red-600 bg-red-50 rounded-xl p-3">
                  Sheet &ldquo;{selectedSheet}&rdquo; tidak memiliki kolom wajib (Kecamatan, PPL/PCL, Target). Pilih sheet lain seperti Alok Petugas / Tarel.
                </p>
              ) : (
                <div className="rounded-xl border border-[#E6E6E6] overflow-x-auto max-h-64">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Kecamatan / Desa</TableHead>
                        <TableHead>PPL / PCL</TableHead>
                        <TableHead>PML</TableHead>
                        <TableHead className="text-right">Target</TableHead>
                        <TableHead className="text-right">Realisasi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {parsedSheet.rows.slice(0, 6).map((r, i) => (
                        <TableRow key={i}>
                          <TableCell className="text-xs">
                            {r.kecamatan} {r.desa ? `· ${r.desa}` : ''}
                          </TableCell>
                          <TableCell className="text-xs font-medium">{r.ppl_name}</TableCell>
                          <TableCell className="text-xs text-[#6B6B6B]">{r.pml_name || '-'}</TableCell>
                          <TableCell className="text-xs text-right tabular-nums">{r.target}</TableCell>
                          <TableCell className="text-xs text-right tabular-nums font-semibold">
                            {r.realisasi}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {parsedSheet.rows.length > 6 && (
                    <p className="text-[11px] text-center text-[#6B6B6B] py-2 bg-[#FAFAFA] border-t border-[#E6E6E6]">
                      + {parsedSheet.rows.length - 6} baris lainnya...
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E6E6]">
            <Button
              type="button"
              variant="outline"
              disabled={importing}
              onClick={() => setImportOpen(false)}
            >
              Batal
            </Button>
            <Button
              type="button"
              disabled={importing || !parsedSheet || parsedSheet.rows.length === 0}
              onClick={handleApplyImport}
            >
              <Upload className="size-4" />
              <span>{importing ? 'Mengimpor...' : `Impor ${parsedSheet?.rows.length ?? 0} Baris`}</span>
            </Button>
          </div>
        </div>
      </Dialog>

      {/* Dialog: Tambah Baris Manual */}
      <Dialog
        open={addRowOpen}
        onClose={() => !addingRow && setAddRowOpen(false)}
        title="Tambah Baris Wilayah Mitra"
        className="max-w-lg"
      >
        <form onSubmit={handleAddSingleRow} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label htmlFor="row-kec">Kecamatan</Label>
              <Input id="row-kec" required value={rowKec} onChange={(e) => setRowKec(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="row-desa">Desa / Kelurahan</Label>
              <Input id="row-desa" value={rowDesa} onChange={(e) => setRowDesa(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="row-sls">Nama / Kode SLS</Label>
              <Input id="row-sls" value={rowSls} onChange={(e) => setRowSls(e.target.value)} placeholder="RT 01 Dusun..." />
            </div>
            <div className="space-y-1">
              <Label htmlFor="row-nks">NKS (opsional)</Label>
              <Input id="row-nks" value={rowNks} onChange={(e) => setRowNks(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="row-ppl">Nama Mitra (PPL / PCL)</Label>
              <Input id="row-ppl" required value={rowPpl} onChange={(e) => setRowPpl(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="row-pml">Nama Pengawas (PML)</Label>
              <Input id="row-pml" value={rowPml} onChange={(e) => setRowPml(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="row-target">Target</Label>
              <Input id="row-target" type="number" min={0} required value={rowTarget} onChange={(e) => setRowTarget(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="row-realisasi">Realisasi Awal</Label>
              <Input id="row-realisasi" type="number" min={0} value={rowRealisasi} onChange={(e) => setRowRealisasi(e.target.value)} />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E6E6]">
            <Button type="button" variant="outline" disabled={addingRow} onClick={() => setAddRowOpen(false)}>
              Batal
            </Button>
            <Button type="submit" disabled={addingRow}>
              {addingRow ? 'Menyimpan...' : 'Simpan Baris'}
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
