import React from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  Pencil,
} from 'lucide-react';
import {
  COLLECTION_METHOD_LABELS,
  METADATA_STEPS,
  ROMANTIK_STEPS,
  UTILIZATION_LABELS,
} from '../../lib/sektoralActivityExcel';
import { safeHref } from '../../lib/utils';
import { ApiSektoralActivity } from '../../types';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';

interface SektoralActivityDetailModalProps {
  item: ApiSektoralActivity | null;
  canManage: boolean;
  onClose: () => void;
  onEdit: (item: ApiSektoralActivity) => void;
}

function formatUpdatedAt(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="space-y-0.5">
      <dt className="text-[11px] font-semibold uppercase tracking-wide text-[#526075] dark:text-[#8EA3C0]">
        {label}
      </dt>
      <dd className="text-[13.5px] text-[#0F172A] dark:text-[#F0F6FC] leading-snug">
        {value || <span className="text-[#64748B] dark:text-[#8EA3C0]">-</span>}
      </dd>
    </div>
  );
}

export function SektoralActivityDetailModal({
  item,
  canManage,
  onClose,
  onEdit,
}: SektoralActivityDetailModalProps) {
  if (!item) return null;

  const updatedAtLabel = formatUpdatedAt(item.updated_at);
  const safeMetaUrl = item.metadata_url ? safeHref(item.metadata_url) : null;

  return (
    <Dialog
      open={Boolean(item)}
      onClose={onClose}
      title={item.title}
      description={`${item.producer_unit} · ${item.kl_pemda}`}
      className="max-w-2xl"
    >
      <div className="space-y-5 max-h-[72vh] overflow-y-auto pr-1">
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#EDF3FA] dark:bg-[#17233B] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#334155] dark:text-[#C5D4E8] tabular-nums">
            {item.row_number ? `No. ${item.row_number}` : 'Kegiatan Baru'}
          </span>
          <span className="rounded-full bg-[#E8F3FF] dark:bg-[#132945] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#0A58CA] dark:text-[#7DD3FC]">
            {item.kl_category === 'pemda' ? 'OPD Pemda Babar' : 'Instansi Vertikal / Provinsi'}
          </span>
          {item.is_priority === true && (
            <span className="rounded-full bg-amber-50 dark:bg-amber-950/50 ring-1 ring-amber-200 dark:ring-amber-700/60 px-2.5 py-0.5 text-[11.5px] font-semibold text-amber-800 dark:text-amber-300">
              Data Prioritas
            </span>
          )}
          {item.active_2026 === 'Duplikat' && (
            <span className="rounded-full bg-rose-50 dark:bg-rose-950/50 ring-1 ring-rose-200 dark:ring-rose-700/60 px-2.5 py-0.5 text-[11.5px] font-semibold text-rose-700 dark:text-rose-300">
              Duplikat
            </span>
          )}
          {item.planned_2027 === true && (
            <span className="rounded-full bg-[#E0F2FE] dark:bg-[#0C2D4A] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#075985] dark:text-[#7DD3FC]">
              Target Tahun {item.batch_year} ✓
            </span>
          )}
        </div>

        {/* Checklist Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="rounded-2xl bg-[#F4F7FB] dark:bg-[#17233B] ring-1 ring-black/6 dark:ring-white/10 p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                Romantik
              </span>
              <span className="rounded-full bg-[#E8F3FF] dark:bg-[#132945] px-2 py-0.5 text-[11.5px] font-semibold tabular-nums text-[#0A58CA] dark:text-[#7DD3FC]">
                {item.romantik_progress}/3
              </span>
            </div>
            <ul className="space-y-1.5">
              {ROMANTIK_STEPS.map((s) => {
                const done = item[s.key];
                return (
                  <li
                    key={s.key}
                    className={`flex items-center gap-2 text-[13px] ${
                      done
                        ? 'text-[#0A58CA] dark:text-[#7DD3FC] font-medium'
                        : 'text-[#526075] dark:text-[#8EA3C0]'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />
                    ) : (
                      <Circle aria-hidden="true" className="size-4 shrink-0 opacity-60" />
                    )}
                    <span>
                      {s.num}. {s.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#F4F7FB] dark:bg-[#17233B] ring-1 ring-black/6 dark:ring-white/10 p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                Metadata (INDAH BPS)
              </span>
              <span className="rounded-full bg-[#E8F3FF] dark:bg-[#132945] px-2 py-0.5 text-[11.5px] font-semibold tabular-nums text-[#0A58CA] dark:text-[#7DD3FC]">
                {item.metadata_progress}/3
              </span>
            </div>
            <ul className="space-y-1.5">
              {METADATA_STEPS.map((s) => {
                const done = item[s.key];
                return (
                  <li
                    key={s.key}
                    className={`flex items-center gap-2 text-[13px] ${
                      done
                        ? 'text-[#0A58CA] dark:text-[#7DD3FC] font-medium'
                        : 'text-[#526075] dark:text-[#8EA3C0]'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />
                    ) : (
                      <Circle aria-hidden="true" className="size-4 shrink-0 opacity-60" />
                    )}
                    <span>
                      {s.num}. {s.label}
                    </span>
                  </li>
                );
              })}
            </ul>
            {safeMetaUrl ? (
              <a
                href={safeMetaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0A58CA] dark:text-[#7DD3FC] hover:underline"
              >
                <ExternalLink aria-hidden="true" className="size-3.5" />
                <span>Buka Link INDAH BPS</span>
              </a>
            ) : (
              <p className="text-[12px] text-[#526075] dark:text-[#8EA3C0]">
                Link INDAH BPS belum ditambahkan.
              </p>
            )}
          </div>
        </div>

        {/* All 17 CSV Fields */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3.5 rounded-2xl bg-white dark:bg-[#111B2E] ring-1 ring-black/6 dark:ring-white/10 p-4">
          <DetailRow label="K/L/Pemda" value={item.kl_pemda} />
          <DetailRow label="OPD / Unit Kerja Produsen Data" value={item.producer_unit} />
          <DetailRow label="Bidang / Bagian Penyelenggara" value={item.division} />
          <DetailRow label="Periode Kegiatan" value={item.period} />
          <DetailRow
            label="Cara Pengumpulan Data"
            value={
              item.collection_method
                ? `${item.collection_method}. ${COLLECTION_METHOD_LABELS[item.collection_method]}`
                : null
            }
          />
          <DetailRow
            label="Pemanfaatan Data"
            value={
              item.data_utilization
                ? `${item.data_utilization}. ${UTILIZATION_LABELS[item.data_utilization]}`
                : null
            }
          />
          <DetailRow label="Data / Indikator Utama" value={item.main_indicator} />
          <DetailRow
            label="Data Prioritas"
            value={item.is_priority === true ? 'Ya' : item.is_priority === false ? 'Tidak' : null}
          />
          <DetailRow
            label="Waktu Kegiatan Terakhir (Awal)"
            value={item.last_activity_year ? String(item.last_activity_year) : null}
          />
          <DetailRow
            label="Masih Dilaksanakan 2026"
            value={item.active_2026}
          />
          <DetailRow
            label="Tahun Terakhir Kegiatan"
            value={item.latest_year ? String(item.latest_year) : null}
          />
          <DetailRow
            label="Dilaksanakan Kembali Tahun 2027"
            value={item.planned_2027 === true ? 'Ya' : item.planned_2027 === false ? 'Tidak' : null}
          />
          <div className="sm:col-span-2">
            <DetailRow label="Catatan" value={item.notes} />
          </div>
        </dl>

        {(item.updated_by_name || updatedAtLabel) && (
          <p className="flex items-center gap-1.5 text-[12px] text-[#526075] dark:text-[#8EA3C0]">
            <Clock aria-hidden="true" className="size-3.5 shrink-0" />
            <span>
              Terakhir diperbarui
              {item.updated_by_name ? ` oleh ${item.updated_by_name}` : ''}
              {updatedAtLabel ? ` pada ${updatedAtLabel}` : ''}
            </span>
          </p>
        )}

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-black/8 dark:border-white/10">
          <Button type="button" variant="outline" onClick={onClose}>
            Tutup
          </Button>
          {canManage && (
            <Button
              type="button"
              onClick={() => {
                onClose();
                onEdit(item);
              }}
            >
              <Pencil aria-hidden="true" className="size-4" />
              <span>Edit Kegiatan</span>
            </Button>
          )}
        </div>
      </div>
    </Dialog>
  );
}
