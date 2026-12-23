import React, { useMemo, useState } from 'react';
import {
  Minimize2,
  Maximize2,
  FileBarChart2 as FileSpreadsheet,
  Search,
  Table2,
  X,
} from 'lucide-react';
import { PTI_SPREADSHEETS, PtiSpreadsheetId } from '../../data/ptiData';
import { safeHref } from '../../lib/utils';
import { LiquidGlassIcon } from '../ui/liquid-glass-icon';

interface PtiSpreadsheetViewerProps {
  activeSheetId: PtiSpreadsheetId;
  onSelectSheet: (id: PtiSpreadsheetId) => void;
}

function getColumnLetter(index: number): string {
  return String.fromCharCode(65 + (index % 26));
}

function getStatusPillClass(value: string): string | null {
  const normalized = value.trim().toLowerCase();
  if (['aktif', 'selesai', 'terbit', 'siap', 'sinkron', 'baik'].includes(normalized)) {
    return 'bg-[#E8F3FF] text-[#0F172A] border-[#2294F2]';
  }
  if (
    ['proses', 'terjadwal', 'perawatan', 'pemeliharaan', 'verifikasi batas'].includes(normalized)
  ) {
    return 'bg-[#E8F3FF] text-[#0A58CA] border-[#7DC4FF]';
  }
  return null;
}

function isSafeHttpsEmbedUrl(raw: string | undefined): string | null {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) return null;
  const cleaned = safeHref(trimmed);
  if (cleaned === '#') return null;
  try {
    const parsed = new URL(cleaned);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export function PtiSpreadsheetViewer({
  activeSheetId,
  onSelectSheet,
}: PtiSpreadsheetViewerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const activeSheet = useMemo(
    () => PTI_SPREADSHEETS.find((s) => s.id === activeSheetId) ?? PTI_SPREADSHEETS[0],
    [activeSheetId]
  );

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeSheet.rows;
    return activeSheet.rows.filter((row) =>
      row.some((cell) => cell.toLowerCase().includes(q))
    );
  }, [activeSheet, searchQuery]);

  const safeEmbedUrl = isSafeHttpsEmbedUrl(activeSheet.embedUrl);
  const hasLiveEmbed = Boolean(safeEmbedUrl);

  return (
    <div className="bg-white border border-[#DCE5F0] rounded-[28px] shadow-sm ring-1 ring-black/5 w-full overflow-hidden flex flex-col">
      <div className="bg-[#0F1E36] px-5 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10">
        <div className="flex items-start gap-3">
          <LiquidGlassIcon tone="brand" size="md" className="mt-0.5">
            <Table2 className="size-5" aria-hidden="true" />
          </LiquidGlassIcon>
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-fira font-semibold text-[12px] text-[#7DD3FC]">
                {hasLiveEmbed ? 'Spreadsheet Tersemat' : 'Tabel Ringkasan PTI'}
              </span>
              <span className="font-fira text-[12px] bg-[#0B63CE] text-white px-2 py-0.5 rounded">
                {activeSheet.pilar}
              </span>
            </div>
            <h2 className="font-jakarta font-semibold text-[18px] sm:text-[20px] text-white leading-snug">
              {activeSheet.title}
            </h2>
            <p className="font-jakarta text-[12.5px] text-[#E2E8F0]">
              {activeSheet.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!hasLiveEmbed && activeSheet.rows.length > 0 && (
            <div className="relative flex-1 sm:flex-initial sm:w-[240px]">
              <Search
                className="size-4 text-[#E2E8F0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter isi tabel..."
                aria-label="Filter isi tabel spreadsheet"
                className="w-full min-h-[44px] sm:min-h-[40px] bg-[#262626] border border-[#475569] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] rounded-xl pl-9 pr-9 py-1.5 text-[16px] sm:text-[13px] font-jakarta text-white placeholder:text-[#A3B3C6]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus filter tabel"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 size-8 rounded-[6px] flex items-center justify-center text-[#E2E8F0] hover:text-white hover:bg-[#0B63CE] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="btn-brand min-h-[44px] sm:min-h-[40px] px-3.5 py-1.5 font-jakarta font-bold text-[12px] gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
          >
            {expanded ? (
              <>
                <Minimize2 className="size-3.5 text-[#BAE6FD]" aria-hidden="true" />
                <span>Ringkas</span>
              </>
            ) : (
              <>
                <Maximize2 className="size-3.5 text-[#BAE6FD]" aria-hidden="true" />
                <span>Perluas</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div
        className="bg-[#F4F7FB] border-b border-[#DCE5F0] px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto"
        role="tablist"
        aria-label="Pilih tab spreadsheet PTI"
      >
        {PTI_SPREADSHEETS.map((sheet) => {
          const isActive = sheet.id === activeSheet.id;
          return (
            <button
              key={sheet.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                onSelectSheet(sheet.id);
                setSearchQuery('');
              }}
              className={`shrink-0 min-h-[44px] sm:min-h-[40px] rounded-xl px-3.5 py-2 font-jakarta font-bold text-[12px] flex items-center gap-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE] ${
                isActive
                  ? 'bg-[#0B63CE] text-white'
                  : 'bg-white hover:bg-[#E8F3FF] text-[#1E293B] border border-[#CBD5E1]'
              }`}
            >
              <FileSpreadsheet
                className={`size-3.5 shrink-0 ${isActive ? 'text-[#BAE6FD]' : 'text-[#0A58CA]'}`}
                aria-hidden="true"
              />
              <span>{sheet.tabLabel}</span>
            </button>
          );
        })}
      </div>

      <div
        tabIndex={hasLiveEmbed ? undefined : 0}
        role={hasLiveEmbed ? undefined : 'region'}
        aria-label={hasLiveEmbed ? undefined : activeSheet.title}
        className={`${expanded ? 'h-[520px]' : 'h-[380px]'} w-full bg-white overflow-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B63CE]`}
      >
        {hasLiveEmbed && safeEmbedUrl ? (
          <iframe
            src={safeEmbedUrl}
            title={activeSheet.title}
            width="100%"
            height="100%"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-popups"
            referrerPolicy="no-referrer"
            className="w-full h-full border-0 bg-white"
          />
        ) : (
          <table className="w-full border-collapse text-left min-w-[680px]">
            <thead>
              <tr className="bg-[#EDF3FA] border-b border-[#DCE5F0]">
                <th scope="col" className="w-11 px-2 py-2.5 text-center font-fira font-bold text-[12px] text-[#334155] border-r border-[#DCE5F0]">
                  #
                </th>
                {activeSheet.columns.map((col, colIdx) => (
                  <th
                    scope="col"
                    key={col}
                    className="px-3.5 py-2.5 font-jakarta font-semibold text-[12px] text-[#0F172A] border-r border-[#DCE5F0] last:border-r-0"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="font-fira text-[12px] text-[#526075] font-semibold">
                        {getColumnLetter(colIdx)}
                      </span>
                      <span>{col}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {activeSheet.rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={activeSheet.columns.length + 1}
                    className="px-4 py-12 text-center text-[13.5px] text-[#526075]"
                  >
                    Belum ada baris data tersemat untuk tab ini. Hubungi Tim PTI untuk tautan spreadsheet resmi.
                  </td>
                </tr>
              ) : filteredRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={activeSheet.columns.length + 1}
                    className="px-4 py-10 text-center"
                  >
                    <div className="space-y-3">
                      <p className="font-jakarta text-[13px] text-[#334155]">
                        Tidak ada baris yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="btn-brand min-h-[40px] font-jakarta font-bold text-[12px] px-4 py-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
                      >
                        Reset filter
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredRows.map((row, rowIdx) => (
                  <tr
                    key={`${activeSheet.id}-row-${rowIdx}`}
                    className="border-b border-[#E2E8F0] hover:bg-[#F4F7FB] transition-colors"
                  >
                    <td className="px-2 py-2.5 text-center font-fira text-[12px] text-[#526075] bg-[#F4F7FB] border-r border-[#DCE5F0] tabular-nums">
                      {rowIdx + 1}
                    </td>
                    {row.map((cell, cellIdx) => {
                      const statusPill =
                        cellIdx === row.length - 1 ? getStatusPillClass(cell) : null;
                      return (
                        <td
                          key={`${activeSheet.id}-cell-${rowIdx}-${cellIdx}`}
                          className={`px-3.5 py-2.5 font-jakarta text-[12.5px] border-r border-[#E2E8F0] last:border-r-0 tabular-nums ${
                            cellIdx === 0
                              ? 'font-semibold text-[#0F172A]'
                              : 'text-[#334155]'
                          }`}
                        >
                          {statusPill ? (
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-[6px] border font-fira font-bold text-[12px] ${statusPill}`}
                            >
                              {cell}
                            </span>
                          ) : (
                            cell
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      <div className="bg-[#F4F7FB] border-t border-[#DCE5F0] px-5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] font-jakarta text-[#526075]">
        <div className="flex items-center gap-3">
          <span className="font-fira font-semibold text-[#0A58CA] tabular-nums">
            {filteredRows.length} baris ditampilkan
          </span>
          <span aria-hidden="true">•</span>
          <span>{activeSheet.lastUpdated}</span>
        </div>
        <span>Data referensi internal Tim PTI BPS Kab. Bangka Barat</span>
      </div>
    </div>
  );
}
