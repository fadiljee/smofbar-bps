import React, { useMemo, useState } from 'react';
import { FileSpreadsheet, Maximize2, Minimize2, Search, Table2 } from 'lucide-react';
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
    return 'bg-[#e7f0e4] text-[#0c343d] border-[#c5d9bf]';
  }
  if (
    ['proses', 'terjadwal', 'perawatan', 'pemeliharaan', 'verifikasi batas'].includes(normalized)
  ) {
    return 'bg-[#fef9c3] text-[#854d0e] border-[#fde047]';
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
    <div className="bg-white border border-[#d6e0de] rounded-[16px] w-full overflow-hidden shadow-2xs flex flex-col">
      {/* Top Toolbar */}
      <div className="bg-[#0c343d] px-5 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#1d4d59]">
        <div className="flex items-start gap-3">
          <div className="size-10 rounded-[10px] bg-[#134f5c] border border-[#2d6d7c] flex items-center justify-center text-[#facc15] shrink-0 mt-0.5">
            <Table2 className="size-5" />
          </div>
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-fira font-bold text-[10px] text-[#facc15] uppercase tracking-wider">
                LIVE SPREADSHEET • TAMPIL LANGSUNG DI HALAMAN
              </span>
              <span className="font-fira text-[10px] bg-[#134f5c] border border-[#2d6d7c] text-[#c2d8dc] px-2 py-0.5 rounded">
                {activeSheet.pilar}
              </span>
            </div>
            <h2 className="font-jakarta font-extrabold text-[18px] sm:text-[20px] text-white leading-snug">
              {activeSheet.title}
            </h2>
            <p className="font-jakarta text-[12.5px] text-[#c2d8dc]">
              {activeSheet.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!hasLiveEmbed && (
            <div className="relative flex-1 sm:flex-initial sm:w-[230px]">
              <Search className="size-3.5 text-[#c2d8dc] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter isi tabel..."
                className="w-full bg-[#09252c]/85 border border-[#2b6b79] focus:border-[#facc15] rounded-[8px] pl-8 pr-3 py-1.5 text-[12px] font-jakarta text-white placeholder:text-[#8eb2b9] outline-none transition-colors"
              />
            </div>
          )}

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="bg-[#134f5c] hover:bg-[#196170] border border-[#2d6d7c] text-white rounded-[8px] px-3 py-1.5 font-jakarta font-bold text-[12px] flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            {expanded ? (
              <>
                <Minimize2 className="size-3.5 text-[#facc15]" />
                <span>Ringkas</span>
              </>
            ) : (
              <>
                <Maximize2 className="size-3.5 text-[#facc15]" />
                <span>Perluas</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Sheet Tabs Bar */}
      <div className="bg-[#f4f7f6] border-b border-[#d6e0de] px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto">
        {PTI_SPREADSHEETS.map((sheet) => {
          const isActive = sheet.id === activeSheet.id;
          return (
            <button
              key={sheet.id}
              type="button"
              onClick={() => {
                onSelectSheet(sheet.id);
                setSearchQuery('');
              }}
              className={`shrink-0 rounded-[8px] px-3.5 py-2 font-jakarta font-bold text-[12px] flex items-center gap-2 cursor-pointer transition-all duration-150 ${
                isActive
                  ? 'bg-[#134f5c] text-white shadow-2xs'
                  : 'bg-white hover:bg-[#eef3f1] text-[#3d5258] border border-[#d6e0de]'
              }`}
            >
              <FileSpreadsheet
                className={`size-3.5 shrink-0 ${isActive ? 'text-[#facc15]' : 'text-[#134f5c]'}`}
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
              <tr className="bg-[#eef3f1] border-b border-[#d6e0de]">
                <th className="w-11 px-2 py-2 text-center font-fira font-bold text-[10.5px] text-[#546a70] border-r border-[#d6e0de]">
                  #
                </th>
                {activeSheet.columns.map((col, colIdx) => (
                  <th
                    key={col}
                    className="px-3.5 py-2.5 font-jakarta font-extrabold text-[12px] text-[#0e1d21] border-r border-[#d6e0de] last:border-r-0"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="font-fira text-[10px] text-[#546a70] font-semibold">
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
                    className="px-4 py-10 text-center font-jakarta text-[13px] text-[#546a70]"
                  >
                    Tidak ada baris yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row, rowIdx) => (
                  <tr
                    key={`${activeSheet.id}-row-${rowIdx}`}
                    className="border-b border-[#e2eae8] hover:bg-[#f7f9f8] transition-colors"
                  >
                    <td className="px-2 py-2.5 text-center font-fira text-[11px] text-[#546a70] bg-[#f7f9f8] border-r border-[#e2eae8] tabular-nums">
                      {rowIdx + 1}
                    </td>
                    {row.map((cell, cellIdx) => {
                      const statusPill =
                        cellIdx === row.length - 1 ? getStatusPillClass(cell) : null;
                      return (
                        <td
                          key={`${activeSheet.id}-cell-${rowIdx}-${cellIdx}`}
                          className={`px-3.5 py-2.5 font-jakarta text-[12.5px] border-r border-[#e2eae8] last:border-r-0 tabular-nums ${
                            cellIdx === 0
                              ? 'font-semibold text-[#0e1d21]'
                              : 'text-[#3d5258]'
                          }`}
                        >
                          {statusPill ? (
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full border font-fira font-bold text-[10.5px] ${statusPill}`}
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
      <div className="bg-[#f4f7f6] border-t border-[#d6e0de] px-5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11.5px] font-jakarta text-[#3d5258]">
        <div className="flex items-center gap-3">
          <span className="font-fira font-bold text-[#134f5c] tabular-nums">
            {filteredRows.length} BARIS DITAMPILKAN
          </span>
          <span className="text-[#8fa4a8]">•</span>
          <span>{activeSheet.lastUpdated}</span>
        </div>
        <span className="font-fira text-[10.5px] text-[#546a70]">
          Siap Live Embed — tempel URL Google Sheets (htmlembed / pubhtml) pada properti embedUrl
          di src/data/ptiData.ts
        </span>
      </div>
    </div>
  );
}
