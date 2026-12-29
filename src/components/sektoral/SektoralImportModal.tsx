import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Check, Download, FileSpreadsheet, Upload, X } from 'lucide-react';
import {
  downloadSektoralTemplate,
  ParsedSektoralImportResult,
  parseSektoralWorkbook,
} from '../../lib/sektoralActivityExcel';
import { SektoralActivityPayload } from '../../types';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { SelectField } from '../ui/select';

interface SektoralImportModalProps {
  open: boolean;
  defaultBatchYear: number;
  importing: boolean;
  onClose: () => void;
  onConfirmImport: (opts: {
    batch_year: number;
    strategy: 'replace' | 'append';
    rows: SektoralActivityPayload[];
  }) => Promise<void>;
}

export function SektoralImportModal({
  open,
  defaultBatchYear,
  importing,
  onClose,
  onConfirmImport,
}: SektoralImportModalProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [batchYear, setBatchYear] = useState(String(defaultBatchYear));
  const [strategy, setStrategy] = useState<'replace' | 'append'>('replace');
  const [parsed, setParsed] = useState<ParsedSektoralImportResult | null>(null);
  const [parseErr, setParseErr] = useState<string | null>(null);
  const [parsing, setParsing] = useState(false);

  useEffect(() => {
    if (open) {
      setBatchYear(String(defaultBatchYear));
    }
  }, [open, defaultBatchYear]);

  const resetAndClose = () => {
    setParsed(null);
    setParseErr(null);
    setStrategy('replace');
    setBatchYear(String(defaultBatchYear));
    if (fileRef.current) fileRef.current.value = '';
    onClose();
  };

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    setParsing(true);
    setParseErr(null);
    try {
      const yearNum = Number(batchYear) || defaultBatchYear;
      const result = await parseSektoralWorkbook(file, yearNum);
      if (result.rows.length === 0) {
        setParseErr(result.warnings[0] ?? 'Tidak ada baris kegiatan valid di file ini.');
        setParsed(null);
      } else {
        setParsed(result);
      }
    } catch (err) {
      setParseErr(err instanceof Error ? err.message : 'Gagal membaca file CSV/Excel.');
      setParsed(null);
    } finally {
      setParsing(false);
    }
  };

  const handleImport = async () => {
    if (!parsed || parsed.rows.length === 0) return;
    const yearNum = Math.min(2100, Math.max(2020, Number(batchYear) || defaultBatchYear));
    try {
      await onConfirmImport({
        batch_year: yearNum,
        strategy,
        rows: parsed.rows,
      });
      resetAndClose();
    } catch {
      // Pesan error sudah ditampilkan oleh komponen induk
    }
  };

  return (
    <Dialog
      open={open}
      onClose={resetAndClose}
      title="Impor CSV / Excel Identifikasi Kegiatan"
      description="Mendukung format CSV BPS 17 kolom maupun file Excel hasil ekspor SMOFBAR"
      className="max-w-3xl"
      footer={
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button type="button" variant="outline" onClick={resetAndClose} disabled={importing}>
            Batal
          </Button>
          <Button
            type="button"
            onClick={handleImport}
            disabled={!parsed || parsed.rows.length === 0 || importing}
          >
            <Upload aria-hidden="true" className="size-4" />
            <span>
              {importing
                ? 'Mengimpor...'
                : parsed
                  ? `Impor ${parsed.rows.length} Kegiatan`
                  : 'Impor Data'}
            </span>
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <Label htmlFor="sek-imp-year">Tahun Batch</Label>
            <Input
              id="sek-imp-year"
              type="number"
              min={2020}
              max={2100}
              value={batchYear}
              onChange={(e) => setBatchYear(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="sek-imp-mode">Mode Impor</Label>
            <SelectField
              id="sek-imp-mode"
              value={strategy}
              onValueChange={(v) => setStrategy(v as 'replace' | 'append')}
              options={[
                { value: 'replace', label: 'Ganti semua data batch tahun ini' },
                { value: 'append', label: 'Tambahkan ke data yang sudah ada' },
              ]}
            />
          </div>
        </div>

        <div className="rounded-2xl border-2 border-dashed border-[#93C5FD] bg-[#F4F9FF] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <FileSpreadsheet aria-hidden="true" className="size-8 text-[#0A58CA] shrink-0" />
            <div className="space-y-0.5 min-w-0">
              <p className="text-[13.5px] font-semibold text-[#0F172A] break-words">
                {parsed ? parsed.fileName : 'Pilih file .csv, .xlsx, atau .xls'}
              </p>
              <p className="text-[12px] text-[#526075]">
                Baris kosong dan legenda dilewati otomatis; ejaan periode dirapikan saat impor
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => downloadSektoralTemplate()}
              className="btn-white min-h-11 sm:min-h-9 px-3 text-[12px] gap-1.5"
            >
              <Download aria-hidden="true" className="size-3.5 text-[#0A58CA]" />
              <span>Template</span>
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".csv,.xlsx,.xls"
              aria-label="Pilih file CSV atau Excel kegiatan sektoral"
              className="hidden"
              onChange={(e) => handleFileChange(e.target.files?.[0])}
            />
            <Button
              type="button"
              size="sm"
              onClick={() => fileRef.current?.click()}
              disabled={parsing}
            >
              <Upload aria-hidden="true" className="size-3.5" />
              <span>{parsing ? 'Membaca...' : 'Pilih File'}</span>
            </Button>
          </div>
        </div>

        {parseErr && (
          <div role="alert" className="rounded-xl bg-[#FDE8E8] border border-[#B91C1C]/25 px-4 py-3 text-[13px] text-[#B91C1C]">
            {parseErr}
          </div>
        )}

        {parsed && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-[12px]">
              <span className="rounded-full bg-[#E8F3FF] px-3 py-1 font-semibold text-[#0A58CA] tabular-nums">
                {parsed.rows.length} kegiatan valid
              </span>
              <span className="rounded-full bg-[#EDF3FA] px-3 py-1 font-medium text-[#526075] tabular-nums">
                {parsed.skippedRows} baris dilewati
              </span>
              <span className="rounded-full bg-[#EDF3FA] px-3 py-1 font-medium text-[#526075]">
                Sheet: {parsed.sheetName}
              </span>
            </div>

            {parsed.warnings.length > 0 && (
              <div className="rounded-xl bg-[#FEF5D2] border border-[#92400E]/25 p-3.5 space-y-1">
                <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#92400E]">
                  <AlertTriangle aria-hidden="true" className="size-3.5" />
                  <span>Penyesuaian otomatis ({parsed.warnings.length})</span>
                </p>
                <ul className="text-[12px] text-[#92400E] space-y-0.5 list-disc pl-4">
                  {parsed.warnings.map((w, idx) => (
                    <li key={idx}>{w}</li>
                  ))}
                </ul>
              </div>
            )}

            <div
              tabIndex={0}
              role="region"
              aria-label="Pratinjau baris impor kegiatan sektoral"
              className="rounded-xl border border-[#DCE5F0] overflow-x-auto"
            >
              <table className="w-full text-left text-[12px]">
                <thead className="bg-[#EDF3FA] text-[#334155]">
                  <tr>
                    <th scope="col" className="px-3 py-2 font-semibold">No</th>
                    <th scope="col" className="px-3 py-2 font-semibold">OPD</th>
                    <th scope="col" className="px-3 py-2 font-semibold">Judul Kegiatan</th>
                    <th scope="col" className="px-3 py-2 font-semibold">2027</th>
                    <th scope="col" className="px-3 py-2 font-semibold">Romantik</th>
                    <th scope="col" className="px-3 py-2 font-semibold">Metadata</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE5F0] bg-white">
                  {parsed.rows.slice(0, 8).map((row, idx) => {
                    const rCount =
                      Number(Boolean(row.romantik_pengajuan)) +
                      Number(Boolean(row.romantik_rekomendasi)) +
                      Number(Boolean(row.romantik_komitmen));
                    const mCount =
                      Number(Boolean(row.metadata_input)) +
                      Number(Boolean(row.metadata_perinda)) +
                      Number(Boolean(row.metadata_sirusa));
                    return (
                      <tr key={idx}>
                        <td className="px-3 py-2 tabular-nums text-[#526075]">
                          {row.row_number ?? 'Baru'}
                        </td>
                        <td className="px-3 py-2 max-w-[180px] truncate text-[#334155]">
                          {row.producer_unit}
                        </td>
                        <td className="px-3 py-2 max-w-[240px] truncate font-medium text-[#0F172A]">
                          {row.title}
                        </td>
                        <td className="px-3 py-2 text-[#334155]">
                          {row.planned_2027 === true ? (
                            <Check className="size-3.5 text-[#166534]" aria-label="Ya" />
                          ) : row.planned_2027 === false ? (
                            <X className="size-3.5 text-[#B91C1C]" aria-label="Tidak" />
                          ) : (
                            '-'
                          )}
                        </td>
                        <td className="px-3 py-2 tabular-nums">{rCount}/3</td>
                        <td className="px-3 py-2 tabular-nums">{mCount}/3</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {parsed.rows.length > 8 && (
                <p className="px-3 py-2 text-[12px] text-[#526075] bg-[#F4F7FB] border-t border-[#DCE5F0]">
                  Dan {parsed.rows.length - 8} kegiatan lainnya
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </Dialog>
  );
}
