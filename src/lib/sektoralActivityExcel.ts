import type { ApiSektoralActivity, SektoralActivityPayload } from '../types';

export const COLLECTION_METHOD_LABELS: Record<1 | 2 | 3 | 4, string> = {
  1: 'Pendataan Lengkap / Sensus',
  2: 'Survei',
  3: 'Kompilasi Produk Administrasi',
  4: 'Cara Lain Sesuai Perkembangan TI',
};

export const UTILIZATION_LABELS: Record<1 | 2 | 3, string> = {
  1: 'Khusus Internal Instansi',
  2: 'Terbatas (Akses Eksternal Terbatas)',
  3: 'Terbuka (untuk Publik)',
};

export const PERIOD_OPTIONS = ['Tahunan', 'Semesteran', 'Triwulanan', 'Bulanan', 'Harian'] as const;

export const ROMANTIK_STEPS = [
  { key: 'romantik_pengajuan', num: 1, shortLabel: 'Pengajuan', label: 'Pengajuan Romantik' },
  { key: 'romantik_rekomendasi', num: 2, shortLabel: 'Rekomendasi', label: 'Surat Rekomendasi' },
  { key: 'romantik_komitmen', num: 3, shortLabel: 'Komitmen', label: 'Surat Komitmen' },
] as const;

export const METADATA_STEPS = [
  { key: 'metadata_input', num: 1, shortLabel: 'Input', label: 'Input' },
  { key: 'metadata_perinda', num: 2, shortLabel: 'Perinda', label: 'Perinda' },
  { key: 'metadata_sirusa', num: 3, shortLabel: 'SIRUSA', label: 'Terbit SIRUSA' },
] as const;

export interface ParsedSektoralImportResult {
  fileName: string;
  sheetName: string;
  rows: SektoralActivityPayload[];
  skippedRows: number;
  warnings: string[];
}

function cleanText(value: unknown): string {
  return String(value ?? '')
    .replace(/^\uFEFF/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeHeader(value: unknown): string {
  return cleanText(value)
    .toLowerCase()
    .replace(/[^a-z0-9 /]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeKlPemda(raw: string): string {
  const clean = cleanText(raw);
  if (!clean) return 'Pemerintah Daerah Kabupaten Bangka Barat';
  return clean.replace(/komandoo distrik militer/gi, 'Komando Distrik Militer');
}

function inferKlCategory(klPemda: string): 'pemda' | 'vertikal' {
  return klPemda.toLowerCase().includes('pemerintah daerah kabupaten bangka barat')
    ? 'pemda'
    : 'vertikal';
}

function normalizePeriod(raw: string): string | null {
  const lower = cleanText(raw).toLowerCase();
  if (!lower) return null;
  if (lower === 'tahunan') return 'Tahunan';
  if (lower === 'semester' || lower === 'semesteran') return 'Semesteran';
  if (lower === 'triwulan' || lower === 'triwulanan') return 'Triwulanan';
  if (lower === 'bulanan') return 'Bulanan';
  if (lower === 'harian') return 'Harian';
  return cleanText(raw);
}

function normalizeProducerUnit(raw: string, fallback: string): string {
  const base = cleanText(raw) || cleanText(fallback);
  const key = base.toLowerCase();
  const aliases: Record<string, string> = {
    'satpolpppk kabupaten bangka barat':
      'Satuan Polisi Pamong Praja dan Pemadam Kebakaran Kabupaten Bangka Barat',
    'satuan polisi pamong praja dan pemadam kebakaran':
      'Satuan Polisi Pamong Praja dan Pemadam Kebakaran Kabupaten Bangka Barat',
    'dinas pengendalian penduduk dan keluarga berencana pemberdayaan perempuan dan perlindungan anak kabupaten bangka barat':
      'Dinas Pemberdayaan Perempuan dan Perlindungan Anak, Pengendalian Penduduk dan Keluarga Berencana Kabupaten Bangka Barat',
    'komandoo distrik militer (kodim) 0431/bangka barat':
      'Komando Distrik Militer (KODIM) 0431/Bangka Barat',
  };
  if (aliases[key]) return aliases[key];
  return base.replace(/komandoo distrik militer/gi, 'Komando Distrik Militer');
}

function parseYear(raw: unknown): number | null {
  const m = cleanText(raw).match(/^(20\d{2})$/);
  return m ? Number(m[1]) : null;
}

function parseBoolNullable(raw: unknown): boolean | null {
  const v = cleanText(raw).toUpperCase();
  if (!v) return null;
  if (['TRUE', '1', 'YA', 'YES', 'V', '✓', 'CEKLIS', 'CHECKED'].includes(v)) return true;
  if (['FALSE', '0', 'TIDAK', 'NO', 'X', '×'].includes(v)) return false;
  return null;
}

function parseBoolDefaultFalse(raw: unknown): boolean {
  return parseBoolNullable(raw) === true;
}

function parseHttpUrl(raw: unknown): string | null {
  const val = cleanText(raw);
  if (!val) return null;
  try {
    const parsed = new URL(val);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}

export function indexToAlpha(index: number): string {
  let n = index;
  let out = '';
  while (n >= 0) {
    out = String.fromCharCode((n % 26) + 97) + out;
    n = Math.floor(n / 26) - 1;
  }
  return out;
}

export function computeSummaryFromItems(items: ApiSektoralActivity[]) {
  const total_activities = items.length;
  const duplicates = items.filter((i) => i.active_2026 === 'Duplikat');
  const effective = items.filter((i) => i.active_2026 !== 'Duplikat');
  const effective_activities = effective.length;

  const opdSet = new Set(effective.map((i) => i.producer_unit));
  const pemda_count = effective.filter((i) => i.kl_category === 'pemda').length;
  const vertikal_count = effective.filter((i) => i.kl_category === 'vertikal').length;
  const priority_count = effective.filter((i) => i.is_priority === true).length;
  const priority_incomplete_count = effective.filter(
    (i) => i.is_priority === true && (i.romantik_progress < 3 || i.metadata_progress < 3)
  ).length;

  const planned_2027_yes = effective.filter((i) => i.planned_2027 === true).length;
  const planned_2027_no = effective.filter((i) => i.planned_2027 === false).length;
  const planned_2027_unset = effective.filter((i) => i.planned_2027 === null).length;

  const romantik_done = effective.filter((i) => i.romantik_progress === 3).length;
  const romantik_progress = effective.filter(
    (i) => i.romantik_progress > 0 && i.romantik_progress < 3
  ).length;
  const romantik_none = effective.filter((i) => i.romantik_progress === 0).length;
  const romantik_steps_done = effective.reduce((acc, i) => acc + i.romantik_progress, 0);
  const romantik_steps_total = effective_activities * 3;

  const metadata_done = effective.filter((i) => i.metadata_progress === 3).length;
  const metadata_progress = effective.filter(
    (i) => i.metadata_progress > 0 && i.metadata_progress < 3
  ).length;
  const metadata_none = effective.filter((i) => i.metadata_progress === 0).length;
  const metadata_steps_done = effective.reduce((acc, i) => acc + i.metadata_progress, 0);
  const metadata_steps_total = effective_activities * 3;
  const metadata_with_link = effective.filter((i) => Boolean(i.metadata_url)).length;

  return {
    total_activities,
    effective_activities,
    duplicate_count: duplicates.length,
    total_opd: opdSet.size,
    pemda_count,
    vertikal_count,
    priority_count,
    priority_incomplete_count,
    planned_2027_yes,
    planned_2027_no,
    planned_2027_unset,
    romantik_done,
    romantik_progress,
    romantik_none,
    romantik_steps_done,
    romantik_steps_total,
    romantik_percent:
      romantik_steps_total > 0
        ? Math.round((romantik_steps_done / romantik_steps_total) * 1000) / 10
        : 0,
    metadata_done,
    metadata_progress,
    metadata_none,
    metadata_steps_done,
    metadata_steps_total,
    metadata_percent:
      metadata_steps_total > 0
        ? Math.round((metadata_steps_done / metadata_steps_total) * 1000) / 10
        : 0,
    metadata_with_link,
  };
}

export async function parseSektoralWorkbook(
  file: File,
  batchYear: number
): Promise<ParsedSektoralImportResult> {
  const XLSX = await import('xlsx');
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array' });

  const sheetName = workbook.SheetNames[0] ?? '';
  const sheet = workbook.Sheets[sheetName];
  if (!sheet) {
    return {
      fileName: file.name,
      sheetName: '',
      rows: [],
      skippedRows: 0,
      warnings: ['File tidak memiliki sheet yang dapat dibaca.'],
    };
  }

  const matrix = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, defval: '' });
  const maxScan = Math.min(matrix.length, 10);
  let headerRowIdx = -1;
  let headers: string[] = [];

  for (let r = 0; r < maxScan; r++) {
    const row = matrix[r];
    if (!Array.isArray(row)) continue;
    const norm = row.map(normalizeHeader);
    const hasTitle = norm.some((h) => h.includes('judul kegiatan'));
    const hasOpd = norm.some((h) => h.includes('unit kerja') || h === 'opd' || h.includes('produsen data'));
    if (hasTitle && (hasOpd || norm.some((h) => h.includes('romantik')))) {
      headerRowIdx = r;
      headers = norm;
      break;
    }
  }

  if (headerRowIdx === -1) {
    return {
      fileName: file.name,
      sheetName,
      rows: [],
      skippedRows: matrix.length,
      warnings: ['Header kolom "Judul Kegiatan Statistik" tidak ditemukan di 10 baris pertama.'],
    };
  }

  const findCol = (matchers: RegExp[]): number => {
    for (const rx of matchers) {
      const idx = headers.findIndex((h) => rx.test(h));
      if (idx !== -1) return idx;
    }
    return -1;
  };

  const cols = {
    no: findCol([/^no$/]),
    kl: findCol([/k.*pemda/, /^klpemda$/]),
    title: findCol([/judul kegiatan/]),
    period: findCol([/periode kegiatan/, /^periode$/]),
    lastYear: findCol([/waktu kegiatan terakhir/]),
    unit: findCol([/unit kerja/, /produsen data/, /^opd$/]),
    method: findCol([/cara pengumpulan/]),
    indicator: findCol([/indikator utama/]),
    priority: findCol([/data prioritas/, /^prioritas$/]),
    util: findCol([/pemanfaatan data/, /^pemanfaatan$/]),
    romantikLegacy: findCol([/^romantik$/]),
    romantik1: findCol([/pengajuan romantik/, /romantik 1/, /romantik pengajuan/]),
    romantik2: findCol([/surat rekomendasi/, /romantik 2/, /romantik rekomendasi/]),
    romantik3: findCol([/surat komitmen/, /romantik 3/, /romantik komitmen/]),
    metadataLegacy: findCol([/^metadata$/]),
    metadata1: findCol([/metadata 1/, /metadata input/, /^input$/]),
    metadata2: findCol([/metadata 2/, /metadata perinda/, /perinda/]),
    metadata3: findCol([/metadata 3/, /terbit sirusa/, /sirusa/]),
    metadataUrl: findCol([/link indah/, /link metadata/, /metadata url/]),
    active2026: findCol([/masih dilaksanakan tahun 2026/, /aktif 2026/]),
    latestYear: findCol([/tahun terakhir kegiatan/, /^tahun terakhir$/]),
    planned2027: findCol([/dilaksanakan kembali tahun 2027/, /target 2027/, /rencana 2027/]),
    division: findCol([/bidang/]),
    notes: findCol([/^catatan$/, /keterangan/]),
  };

  const rows: SektoralActivityPayload[] = [];
  const warnings: string[] = [];
  let skippedRows = 0;
  let lastUnit = '';

  const getCell = (row: unknown[], idx: number): string =>
    idx >= 0 ? cleanText(row[idx] ?? '') : '';

  for (let r = headerRowIdx + 1; r < matrix.length; r++) {
    const rawRow = matrix[r];
    if (!Array.isArray(rawRow)) {
      skippedRows++;
      continue;
    }

    const title = getCell(rawRow, cols.title);
    if (!title) {
      skippedRows++;
      continue;
    }

    const rawNo = getCell(rawRow, cols.no);
    const noMatch = rawNo.match(/(\d+)/);
    const rowNumber = noMatch ? Number(noMatch[1]) : null;

    const klPemda = normalizeKlPemda(getCell(rawRow, cols.kl));
    const klCategory = inferKlCategory(klPemda);

    const rawUnit = getCell(rawRow, cols.unit);
    const producerUnit = normalizeProducerUnit(rawUnit, lastUnit || klPemda);
    if (rawUnit) {
      lastUnit = producerUnit;
    } else if (lastUnit) {
      warnings.push(`Baris ${r + 1}: Unit Kerja kosong, diisi otomatis "${lastUnit}".`);
    }

    const rawMethod = getCell(rawRow, cols.method);
    const collectionMethod = ['1', '2', '3', '4'].includes(rawMethod)
      ? (Number(rawMethod) as 1 | 2 | 3 | 4)
      : null;

    const rawPriority = getCell(rawRow, cols.priority);
    const isPriority =
      rawPriority === '1' || rawPriority.toLowerCase() === 'ya'
        ? true
        : rawPriority === '2' || rawPriority.toLowerCase() === 'tidak'
          ? false
          : null;

    const rawUtil = getCell(rawRow, cols.util);
    let dataUtilization: 1 | 2 | 3 | null = null;
    if (['1', '2', '3'].includes(rawUtil)) {
      dataUtilization = Number(rawUtil) as 1 | 2 | 3;
    } else if (rawUtil) {
      warnings.push(`Baris ${r + 1}: Kode Pemanfaatan "${rawUtil}" di luar 1-3, dikosongkan.`);
    }

    const rawActive2026 = getCell(rawRow, cols.active2026).toLowerCase();
    const active2026: 'Ya' | 'Tidak' | 'Duplikat' | null =
      rawActive2026 === 'ya'
        ? 'Ya'
        : rawActive2026 === 'tidak'
          ? 'Tidak'
          : rawActive2026 === 'duplikat'
            ? 'Duplikat'
            : null;

    const hasSplitRom = cols.romantik1 >= 0 || cols.romantik2 >= 0 || cols.romantik3 >= 0;
    const romLegacy = cols.romantikLegacy >= 0 && parseBoolDefaultFalse(rawRow[cols.romantikLegacy]);
    const romantik_pengajuan = hasSplitRom ? parseBoolDefaultFalse(rawRow[cols.romantik1]) : romLegacy;
    const romantik_rekomendasi = hasSplitRom ? parseBoolDefaultFalse(rawRow[cols.romantik2]) : romLegacy;
    const romantik_komitmen = hasSplitRom ? parseBoolDefaultFalse(rawRow[cols.romantik3]) : romLegacy;

    const hasSplitMeta = cols.metadata1 >= 0 || cols.metadata2 >= 0 || cols.metadata3 >= 0;
    const metaLegacy = cols.metadataLegacy >= 0 && parseBoolDefaultFalse(rawRow[cols.metadataLegacy]);
    const metadata_input = hasSplitMeta ? parseBoolDefaultFalse(rawRow[cols.metadata1]) : metaLegacy;
    const metadata_perinda = hasSplitMeta ? parseBoolDefaultFalse(rawRow[cols.metadata2]) : metaLegacy;
    const metadata_sirusa = hasSplitMeta ? parseBoolDefaultFalse(rawRow[cols.metadata3]) : metaLegacy;

    let division: string | null = getCell(rawRow, cols.division) || null;
    let notes: string | null = getCell(rawRow, cols.notes) || null;
    if (division && division.toLowerCase() === '2027 tidak') {
      notes = notes ? `${notes}; ${division}` : division;
      division = null;
      warnings.push(`Baris ${r + 1}: "2027 tidak" dipindahkan dari Bidang ke Catatan.`);
    }

    const rawUrl = getCell(rawRow, cols.metadataUrl);
    const metadataUrl = parseHttpUrl(rawUrl);
    if (rawUrl && !metadataUrl) {
      warnings.push(`Baris ${r + 1}: Link INDAH "${rawUrl}" tidak valid, dikosongkan.`);
    }

    rows.push({
      batch_year: batchYear,
      row_number: rowNumber,
      kl_pemda: klPemda.slice(0, 200),
      kl_category: klCategory,
      producer_unit: producerUnit.slice(0, 240),
      division: division ? division.slice(0, 200) : null,
      title: title.slice(0, 320),
      period: normalizePeriod(getCell(rawRow, cols.period)),
      last_activity_year: parseYear(getCell(rawRow, cols.lastYear)),
      collection_method: collectionMethod,
      main_indicator: getCell(rawRow, cols.indicator).slice(0, 300) || null,
      is_priority: isPriority,
      data_utilization: dataUtilization,
      active_2026: active2026,
      latest_year: parseYear(getCell(rawRow, cols.latestYear)),
      planned_2027: cols.planned2027 >= 0 ? parseBoolNullable(rawRow[cols.planned2027]) : null,
      romantik_pengajuan,
      romantik_rekomendasi,
      romantik_komitmen,
      metadata_input,
      metadata_perinda,
      metadata_sirusa,
      metadata_url: metadataUrl,
      is_new_romantik: rowNumber === null,
      notes,
    });
  }

  return {
    fileName: file.name,
    sheetName,
    rows,
    skippedRows,
    warnings: warnings.slice(0, 12),
  };
}

export async function exportSektoralActivitiesToExcel(
  items: ApiSektoralActivity[],
  batchYear: number
): Promise<void> {
  const XLSX = await import('xlsx');

  const detailRows = items.map((item, idx) => ({
    No: item.row_number ?? `Baru ${idx + 1}`,
    'K/L/Pemda': item.kl_pemda,
    Kategori: item.kl_category === 'pemda' ? 'OPD Pemda Babar' : 'Vertikal / Provinsi',
    'Unit Kerja Produsen Data': item.producer_unit,
    'Bidang/Bagian Penyelenggara': item.division ?? '',
    'Judul Kegiatan Statistik': item.title,
    'Periode Kegiatan': item.period ?? '',
    'Waktu Kegiatan Terakhir': item.last_activity_year ?? '',
    'Cara Pengumpulan Data': item.collection_method
      ? `${item.collection_method}. ${COLLECTION_METHOD_LABELS[item.collection_method]}`
      : '',
    'Data/Indikator Utama': item.main_indicator ?? '',
    'Data Prioritas': item.is_priority === true ? 'Ya' : item.is_priority === false ? 'Tidak' : '',
    'Pemanfaatan Data': item.data_utilization
      ? `${item.data_utilization}. ${UTILIZATION_LABELS[item.data_utilization]}`
      : '',
    'Masih Dilaksanakan 2026': item.active_2026 ?? '',
    'Tahun Terakhir Kegiatan': item.latest_year ?? '',
    'Akan Dilaksanakan Tahun 2027':
      item.planned_2027 === true ? 'Ya' : item.planned_2027 === false ? 'Tidak' : '',
    'Romantik 1: Pengajuan Romantik': item.romantik_pengajuan ? 'TRUE' : 'FALSE',
    'Romantik 2: Surat Rekomendasi': item.romantik_rekomendasi ? 'TRUE' : 'FALSE',
    'Romantik 3: Surat Komitmen': item.romantik_komitmen ? 'TRUE' : 'FALSE',
    'Progres Romantik': `${item.romantik_progress}/3`,
    'Metadata 1: Input': item.metadata_input ? 'TRUE' : 'FALSE',
    'Metadata 2: Perinda': item.metadata_perinda ? 'TRUE' : 'FALSE',
    'Metadata 3: Terbit SIRUSA': item.metadata_sirusa ? 'TRUE' : 'FALSE',
    'Progres Metadata': `${item.metadata_progress}/3`,
    'Link INDAH BPS': item.metadata_url ?? '',
    Catatan: item.notes ?? '',
    'Terakhir Diperbarui Oleh': item.updated_by_name ?? '',
  }));

  const grouped = new Map<string, ApiSektoralActivity[]>();
  for (const item of items) {
    if (item.active_2026 === 'Duplikat') continue;
    const list = grouped.get(item.producer_unit) ?? [];
    list.push(item);
    grouped.set(item.producer_unit, list);
  }

  const rekapRows = Array.from(grouped.entries()).map(([opd, list], idx) => {
    const total = list.length;
    const priority = list.filter((i) => i.is_priority === true).length;
    const target2027 = list.filter((i) => i.planned_2027 === true).length;
    const romDone = list.filter((i) => i.romantik_progress === 3).length;
    const romSteps = list.reduce((a, b) => a + b.romantik_progress, 0);
    const metaDone = list.filter((i) => i.metadata_progress === 3).length;
    const metaSteps = list.reduce((a, b) => a + b.metadata_progress, 0);
    const withLink = list.filter((i) => Boolean(i.metadata_url)).length;

    return {
      No: idx + 1,
      'Unit Kerja Produsen Data': opd,
      'K/L/Pemda': list[0]?.kl_pemda ?? '',
      'Jumlah Kegiatan': total,
      'Data Prioritas': priority,
      'Rencana 2027 (Ya)': target2027,
      'Romantik Selesai (3/3)': romDone,
      'Progres Romantik (%)': total > 0 ? Math.round((romSteps / (total * 3)) * 1000) / 10 : 0,
      'Metadata Terbit (3/3)': metaDone,
      'Progres Metadata (%)': total > 0 ? Math.round((metaSteps / (total * 3)) * 1000) / 10 : 0,
      'Jumlah Link INDAH': withLink,
    };
  });

  const wb = XLSX.utils.book_new();
  const wsDetail = XLSX.utils.json_to_sheet(detailRows);
  const wsRekap = XLSX.utils.json_to_sheet(rekapRows);
  XLSX.utils.book_append_sheet(wb, wsDetail, 'Identifikasi Kegiatan');
  XLSX.utils.book_append_sheet(wb, wsRekap, 'Rekap Per OPD');
  XLSX.writeFile(wb, `Identifikasi-Sektoral-${batchYear}.xlsx`);
}

export async function downloadSektoralTemplate(): Promise<void> {
  const XLSX = await import('xlsx');
  const rows = [
    {
      No: '1',
      'K/L/Pemda': 'Pemerintah Daerah Kabupaten Bangka Barat',
      'Judul Kegiatan Statistik': 'Contoh Survei Kepuasan Layanan 2027',
      'Periode Kegiatan': 'Tahunan',
      'Waktu Kegiatan Terakhir': 2026,
      'Unit Kerja Produsen Data': 'Dinas Contoh Kabupaten Bangka Barat',
      'Cara Pengumpulan Data': 2,
      'Data/Indikator Utama': 'Indeks Kepuasan Layanan',
      'Data Prioritas': 1,
      'Pemanfaatan Data': 3,
      'Romantik 1: Pengajuan Romantik': 'TRUE',
      'Romantik 2: Surat Rekomendasi': 'FALSE',
      'Romantik 3: Surat Komitmen': 'FALSE',
      'Metadata 1: Input': 'TRUE',
      'Metadata 2: Perinda': 'FALSE',
      'Metadata 3: Terbit SIRUSA': 'FALSE',
      'Link INDAH BPS': 'https://indah.bps.go.id/',
      'Apakah masih dilaksanakan tahun 2026': 'Ya',
      'Tahun Terakhir kegiatan': 2026,
      'Akan dilaksanakan kembali tahun 2027': 'TRUE',
      'Bidang/Bagian Penyelenggara Kegiatan Statistik': 'Bidang Data',
      CATATAN: '',
    },
  ];
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(rows);
  XLSX.utils.book_append_sheet(wb, ws, 'Template Identifikasi');
  XLSX.writeFile(wb, 'Template-Identifikasi-Sektoral-SMOFBAR.xlsx');
}
