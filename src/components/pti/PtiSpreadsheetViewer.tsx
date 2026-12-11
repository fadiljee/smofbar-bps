import React, { useMemo, useState } from 'react';
import {
  ArrowsPointingInIcon as Minimize2,
  ArrowsPointingOutIcon as Maximize2,
  DocumentChartBarIcon as FileSpreadsheet,
  MagnifyingGlassIcon as Search,
  TableCellsIcon as Table2,
  XMarkIcon as X,
} from '@heroicons/react/24/outline';
import { PTI_SPREADSHEETS, PtiSpreadsheetId } from '../../data/ptiData';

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
    return 'bg-[#DDF1EC] text-[#1C1C1C] border-[#4DB6AC]';
  }
  if (
    ['proses', 'terjadwal', 'perawatan', 'pemeliharaan', 'verifikasi batas'].includes(normalized)
  ) {
    return 'bg-[#DDF1EC] text-[#0F9D8A] border-[#86CDB9]';
  }
  return null;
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

  const hasLiveEmbed = Boolean(activeSheet.embedUrl && activeSheet.embedUrl.trim().length > 0);

  return (
    <div className="bg-white border border-[#E6E6E6] rounded-[28px] shadow-sm ring-1 ring-black/5 w-full overflow-hidden flex flex-col">
      {/* Top Toolbar */}
      <div className="bg-[#1C1C1C] px-5 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#3D3D3D]">
        <div className="flex items-start gap-3">
          <div className="size-10 rounded-xl bg-[#0F9D8A] border border-[#3D3D3D] flex items-center justify-center text-[#4DB6AC] shrink-0 mt-0.5">
            <Table2 className="size-5" aria-hidden="true" />
          </div>
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-fira font-bold text-[10px] text-[#4DB6AC] uppercase tracking-wider">
                LIVE SPREADSHEET • TAMPIL LANGSUNG DI HALAMAN
              </span>
              <span className="font-fira text-[10px] bg-[#0F9D8A] border border-[#3D3D3D] text-[#DDF1EC] px-2 py-0.5 rounded">
                {activeSheet.pilar}
              </span>
            </div>
            <h2 className="font-jakarta font-extrabold text-[18px] sm:text-[20px] text-white leading-snug">
              {activeSheet.title}
            </h2>
            <p className="font-jakarta text-[12.5px] text-[#DDF1EC]">
              {activeSheet.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!hasLiveEmbed && (
            <div className="relative flex-1 sm:flex-initial sm:w-[240px]">
              <Search
                className="size-3.5 text-[#DDF1EC] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter isi tabel..."
                aria-label="Filter isi tabel spreadsheet"
                className="w-full min-h-[40px] bg-[#262626]/85 border border-[#3D3D3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DB6AC] rounded-xl pl-8 pr-8 py-1.5 text-[12.5px] font-jakarta text-white placeholder:text-[#9B9B9B]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus filter tabel"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 size-7 rounded-[6px] flex items-center justify-center text-[#DDF1EC] hover:text-white hover:bg-[#0F9D8A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DB6AC]"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="min-h-[40px] bg-[#0F9D8A] hover:bg-[#0F9D8A] border border-[#3D3D3D] text-white rounded-xl px-3.5 py-1.5 font-jakarta font-bold text-[12px] flex items-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DB6AC]"
          >
            {expanded ? (
              <>
                <Minimize2 className="size-3.5 text-[#4DB6AC]" aria-hidden="true" />
                <span>Ringkas</span>
              </>
            ) : (
              <>
                <Maximize2 className="size-3.5 text-[#4DB6AC]" aria-hidden="true" />
                <span>Perluas</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Sheet Tabs Bar */}
      <div
        className="bg-[#F5F5F5] border-b border-[#E6E6E6] px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto"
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
              className={`shrink-0 min-h-[40px] rounded-xl px-3.5 py-2 font-jakarta font-bold text-[12px] flex items-center gap-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A] ${
                isActive
                  ? 'bg-[#0F9D8A] text-white'
                  : 'bg-white hover:bg-[#F0F0F0] text-[#3D3D3D] border border-[#E6E6E6]'
              }`}
            >
              <FileSpreadsheet
                className={`size-3.5 shrink-0 ${isActive ? 'text-[#4DB6AC]' : 'text-[#0F9D8A]'}`}
                aria-hidden="true"
              />
              <span>{sheet.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Main Spreadsheet Viewport */}
      <div className={`${expanded ? 'h-[520px]' : 'min-h-[300px]'} w-full bg-white overflow-auto`}>
        {hasLiveEmbed ? (
          <iframe
            src={activeSheet.embedUrl}
            title={activeSheet.title}
            loading="lazy"
            className="w-full h-full min-h-[380px] border-0 bg-white"
          />
        ) : (
          <table className="w-full border-collapse text-left min-w-[680px]">
            <thead>
              <tr className="bg-[#F0F0F0] border-b border-[#E6E6E6]">
                <th className="w-11 px-2 py-2.5 text-center font-fira font-bold text-[10.5px] text-[#3D3D3D] border-r border-[#E6E6E6]">
                  #
                </th>
                {activeSheet.columns.map((col, colIdx) => (
                  <th
                    key={col}
                    className="px-3.5 py-2.5 font-jakarta font-extrabold text-[12px] text-[#1C1C1C] border-r border-[#E6E6E6] last:border-r-0"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="font-fira text-[10px] text-[#3D3D3D] font-semibold">
                        {getColumnLetter(colIdx)}
                      </span>
                      <span>{col}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={activeSheet.columns.length + 1}
                    className="px-4 py-10 text-center"
                  >
                    <div className="space-y-3">
                      <p className="font-jakarta text-[13px] text-[#3D3D3D]">
                        Tidak ada baris yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="min-h-[40px] bg-[#0F9D8A] hover:bg-[#1C1C1C] text-white font-jakarta font-bold text-[12px] px-4 py-2 rounded-xl cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A]"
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
                    className="border-b border-[#E6E6E6] hover:bg-[#F5F5F5] transition-colors"
                  >
                    <td className="px-2 py-2.5 text-center font-fira text-[11px] text-[#3D3D3D] bg-[#F5F5F5] border-r border-[#E6E6E6] tabular-nums">
                      {rowIdx + 1}
                    </td>
                    {row.map((cell, cellIdx) => {
                      const statusPill =
                        cellIdx === row.length - 1 ? getStatusPillClass(cell) : null;
                      return (
                        <td
                          key={`${activeSheet.id}-cell-${rowIdx}-${cellIdx}`}
                          className={`px-3.5 py-2.5 font-jakarta text-[12.5px] border-r border-[#E6E6E6] last:border-r-0 tabular-nums ${
                            cellIdx === 0
                              ? 'font-semibold text-[#1C1C1C]'
                              : 'text-[#3D3D3D]'
                          }`}
                        >
                          {statusPill ? (
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-[6px] border font-fira font-bold text-[10.5px] ${statusPill}`}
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

      {/* Footer Status Bar */}
      <div className="bg-[#F5F5F5] border-t border-[#E6E6E6] px-5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11.5px] font-jakarta text-[#3D3D3D]">
        <div className="flex items-center gap-3">
          <span className="font-fira font-bold text-[#0F9D8A] tabular-nums">
            {filteredRows.length} BARIS DITAMPILKAN
          </span>
          <span className="text-[#9B9B9B]" aria-hidden="true">
            •
          </span>
          <span>{activeSheet.lastUpdated}</span>
        </div>
        <span className="font-fira text-[10.5px] text-[#3D3D3D]">
          Siap Live Embed: tempel URL Google Sheets (htmlembed / pubhtml) pada properti embedUrl
          di src/data/ptiData.ts
        </span>
      </div>
    </div>
  );
}
