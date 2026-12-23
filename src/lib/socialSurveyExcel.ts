import type { WorkBook } from 'xlsx';
import type { ApiSocialSurveyDetailResponse } from '../types';
import { getLocalIsoDate } from './format';

export interface ParsedSocialAssignmentRow {
  kecamatan: string;
  desa: string | null;
  sls_code: string | null;
  sls_name: string | null;
  nks: string | null;
  ppl_name: string;
  pml_name: string | null;
  target: number;
  realisasi: number;
  open_count: number;
  draft_count: number;
  submitted_count: number;
  rejected_count: number;
  approved_count: number;
  notes: string | null;
}

export interface LoadedWorkbook {
  fileName: string;
  sheetNames: string[];
  recommendedSheet: string;
  workbook: WorkBook;
}

export interface ParsedSheetResult {
  sheetName: string;
  detectedMode: 'simple' | 'fasih';
  rows: ParsedSocialAssignmentRow[];
  skippedRows: number;
}

function normalizeHeader(value: unknown): string {
  return String(value ?? '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[^a-z0-9 %/]/g, '')
    .trim();
}

function toInt(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return Math.max(0, Math.round(value));
  }
  const cleaned = String(value ?? '')
    .replace(/,/g, '.')
    .replace(/[^0-9.-]/g, '')
    .trim();
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) ? Math.max(0, Math.round(parsed)) : 0;
}

function toText(value: unknown): string {
  const text = String(value ?? '').replace(/\s+/g, ' ').trim();
  if (/^err:\d+/i.test(text) || /^#(ref|name|value|n\/a|div\/0)!?$/i.test(text)) {
    return '';
  }
  return text;
}

interface ColumnMap {
  kecamatan: number;
  desa: number;
  sls_code: number;
  sls_name: number;
  nks: number;
  ppl_name: number;
  pml_name: number;
  target: number;
  realisasi: number;
  open_count: number;
  draft_count: number;
  submitted_count: number;
  rejected_count: number;
  approved_count: number;
  notes: number;
}

function findHeaderRowAndColumns(matrix: unknown[][]): { headerRowIdx: number; cols: ColumnMap } | null {
  const maxScan = Math.min(matrix.length, 10);
  for (let r = 0; r < maxScan; r++) {
    const row = matrix[r];
    if (!Array.isArray(row)) continue;
    const headers = row.map(normalizeHeader);

    const findCol = (matchers: RegExp[]): number => {
      for (const rx of matchers) {
        const idx = headers.findIndex((h) => rx.test(h));
        if (idx !== -1) return idx;
      }
      return -1;
    };

    const kecamatan = findCol([/^kecamatan$/, /^nama kecamatan$/]);
    const ppl = findCol([/^ppl$/, /^pcl$/, /^nama ppl$/, /^nama pcl$/, /^mitra$/, /^nama mitra$/]);
    const target = findCol([/^target$/, /^target ruta$/]);

    if (kecamatan !== -1 && ppl !== -1 && target !== -1) {
      return {
        headerRowIdx: r,
        cols: {
          kecamatan,
          desa: findCol([/^desa/, /^kelurahan/, /^desa \/ kelurahan/]),
          sls_code: findCol([/^kode sls$/, /^identitas$/, /^sls$/]),
          sls_name: findCol([/^nama sls$/, /^wilayah$/]),
          nks: findCol([/^nks$/, /^kode nks$/]),
          ppl_name: ppl,
          pml_name: findCol([/^pml$/, /^nama pml$/, /^pengawas$/]),
          target,
          realisasi: findCol([/^paspor$/, /^proges ppl$/, /^progres ppl$/, /^realisasi$/]),
          open_count: findCol([/^open$/]),
          draft_count: findCol([/^draft$/]),
          submitted_count: findCol([/^submitted$/]),
          rejected_count: findCol([/^rejected$/]),
          approved_count: findCol([/^approved$/]),
          notes: findCol([/^catatan$/, /^keterangan$/, /^notes$/]),
        },
      };
    }
  }
  return null;
}

export async function loadSocialSurveyWorkbook(file: File): Promise<LoadedWorkbook> {
  const XLSX = await import('xlsx');
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array' });
  const sheetNames = workbook.SheetNames;

  // Cari sheet yang paling cocok (punya kolom Kecamatan + PPL/PCL + Target), utamakan sheet terakhir yang valid
  let recommendedSheet = sheetNames[0] ?? '';
  for (const name of sheetNames) {
    if (name.startsWith('_')) continue;
    const sheet = workbook.Sheets[name];
    if (!sheet) continue;
    const matrix = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, defval: '' });
    if (findHeaderRowAndColumns(matrix)) {
      recommendedSheet = name;
    }
  }

  return {
    fileName: file.name,
    sheetNames,
    recommendedSheet,
    workbook,
  };
}

export async function parseSocialSurveySheet(
  workbook: WorkBook,
  sheetName: string
): Promise<ParsedSheetResult> {
  const XLSX = await import('xlsx');
  const sheet = workbook.Sheets[sheetName];
  if (!sheet) {
    return { sheetName, detectedMode: 'simple', rows: [], skippedRows: 0 };
  }

  const matrix = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, defval: '' });
  const found = findHeaderRowAndColumns(matrix);
  if (!found) {
    return { sheetName, detectedMode: 'simple', rows: [], skippedRows: 0 };
  }

  const { headerRowIdx, cols } = found;
  const isFasih = cols.submitted_count !== -1 || cols.approved_count !== -1 || cols.open_count !== -1;

  const rows: ParsedSocialAssignmentRow[] = [];
  let skippedRows = 0;

  for (let r = headerRowIdx + 1; r < matrix.length; r++) {
    const line = matrix[r];
    if (!Array.isArray(line)) continue;

    const kecamatan = toText(line[cols.kecamatan]);
    const pplName = toText(line[cols.ppl_name]);

    if (!kecamatan || !pplName) {
      if (line.some((cell) => toText(cell) !== '')) skippedRows++;
      continue;
    }
    if (/^(total|jumlah|rata-rata|realisasi)$/i.test(kecamatan) || /^(total|jumlah|realisasi)$/i.test(pplName)) {
      skippedRows++;
      continue;
    }

    const target = toInt(line[cols.target]);
    const openCount = cols.open_count !== -1 ? toInt(line[cols.open_count]) : 0;
    const draftCount = cols.draft_count !== -1 ? toInt(line[cols.draft_count]) : 0;
    const submittedCount = cols.submitted_count !== -1 ? toInt(line[cols.submitted_count]) : 0;
    const rejectedCount = cols.rejected_count !== -1 ? toInt(line[cols.rejected_count]) : 0;
    const approvedCount = cols.approved_count !== -1 ? toInt(line[cols.approved_count]) : 0;

    let realisasi = cols.realisasi !== -1 ? toInt(line[cols.realisasi]) : 0;
    if (isFasih && cols.realisasi === -1) {
      realisasi = submittedCount + approvedCount + rejectedCount;
    }

    rows.push({
      kecamatan,
      desa: cols.desa !== -1 ? toText(line[cols.desa]) || null : null,
      sls_code: cols.sls_code !== -1 ? toText(line[cols.sls_code]) || null : null,
      sls_name: cols.sls_name !== -1 ? toText(line[cols.sls_name]) || null : null,
      nks: cols.nks !== -1 ? toText(line[cols.nks]) || null : null,
      ppl_name: pplName,
      pml_name: cols.pml_name !== -1 ? toText(line[cols.pml_name]) || null : null,
      target,
      realisasi,
      open_count: openCount,
      draft_count: draftCount,
      submitted_count: submittedCount,
      rejected_count: rejectedCount,
      approved_count: approvedCount,
      notes: cols.notes !== -1 ? toText(line[cols.notes]) || null : null,
    });
  }

  return {
    sheetName,
    detectedMode: isFasih ? 'fasih' : 'simple',
    rows,
    skippedRows,
  };
}

export async function exportSocialSurveyToExcel(detail: ApiSocialSurveyDetailResponse): Promise<void> {
  const XLSX = await import('xlsx');
  const { survey, summary, assignments } = detail;
  const isFasih = survey.mode === 'fasih';

  const sheet1Rows = assignments.map((a, idx) => {
    const base: Record<string, string | number> = {
      No: idx + 1,
      Kecamatan: a.kecamatan,
      'Desa / Kelurahan': a.desa ?? '',
      'Kode SLS': a.sls_code ?? '',
      'Nama SLS': a.sls_name ?? '',
      NKS: a.nks ?? '',
      'PPL / Mitra': a.ppl_name,
      PML: a.pml_name ?? '',
      Target: a.target,
      Realisasi: a.realisasi,
      '% Realisasi': Number(a.percent.toFixed(2)),
    };

    if (isFasih) {
      base.Open = a.open_count;
      base.Draft = a.draft_count;
      base.Submitted = a.submitted_count;
      base.Rejected = a.rejected_count;
      base.Approved = a.approved_count;
      base['% Approved PML'] = Number(a.percent_approved.toFixed(2));
    }

    base.Catatan = a.notes ?? '';
    return base;
  });

  const sheet2Rows = summary.by_kecamatan.map((k, idx) => ({
    No: idx + 1,
    Kecamatan: k.kecamatan,
    'Jumlah SLS': k.sls_count,
    'Total Target': k.target,
    'Total Realisasi': k.realisasi,
    '% Realisasi': Number(k.percent.toFixed(2)),
    ...(isFasih ? { 'Total Approved PML': k.approved } : {}),
  }));

  sheet2Rows.push({
    No: sheet2Rows.length + 1,
    Kecamatan: 'TOTAL KABUPATEN BANGKA BARAT',
    'Jumlah SLS': summary.total_sls,
    'Total Target': summary.total_target,
    'Total Realisasi': summary.total_realisasi,
    '% Realisasi': Number(summary.percent_realisasi.toFixed(2)),
    ...(isFasih ? { 'Total Approved PML': summary.total_approved } : {}),
  });

  const wb = XLSX.utils.book_new();
  const ws1 = XLSX.utils.json_to_sheet(sheet1Rows);
  const ws2 = XLSX.utils.json_to_sheet(sheet2Rows);
  XLSX.utils.book_append_sheet(wb, ws1, 'Progres Mitra');
  XLSX.utils.book_append_sheet(wb, ws2, 'Rekap Kecamatan');

  const safeSlug = survey.code.replace(/[^a-z0-9-_]/gi, '_') || 'survei_sosial';
  const dateTag = getLocalIsoDate();
  XLSX.writeFile(wb, `progres_${safeSlug}_${dateTag}.xlsx`);
}

export async function downloadSocialSurveyTemplate(mode: 'simple' | 'fasih'): Promise<void> {
  const XLSX = await import('xlsx');
  const sample =
    mode === 'fasih'
      ? [
          {
            Kecamatan: 'MENTOK',
            Kelurahan: 'BELO LAUT',
            'Kode SLS': '0002',
            'Nama SLS': 'RT 02 DUSUN I',
            NKS: '',
            PPL: 'Nama Mitra PPL',
            PML: 'Nama Pengawas PML',
            Target: 10,
            Open: 2,
            Draft: 0,
            Submitted: 5,
            Rejected: 0,
            Approved: 3,
            'Proges PPL': 8,
            Catatan: '',
          },
        ]
      : [
          {
            Kecamatan: 'KELAPA',
            Desa: 'MANCUNG',
            'Kode SLS': '0005',
            'Nama SLS': 'RT 05 RW 03 DUSUN MANCUNG',
            NKS: '00015',
            PCL: 'Nama Mitra PCL',
            PML: 'Nama Pengawas PML',
            Target: 10,
            Realisasi: 8,
            Catatan: '',
          },
        ];

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(sample);
  XLSX.utils.book_append_sheet(wb, ws, 'Template Progres');
  XLSX.writeFile(wb, `template_progres_sosial_${mode}.xlsx`);
}
