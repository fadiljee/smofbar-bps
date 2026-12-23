import React from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  Pencil,
} from 'lucide-react';
import { formatDateTimeId } from '../../lib/format';
import {
  COLLECTION_METHOD_LABELS,
  METADATA_STEPS,
  ROMANTIK_STEPS,
  UTILIZATION_LABELS,
} from '../../lib/sektoralActivityExcel';
import { isValidActionHref, safeHref } from '../../lib/utils';
import { ApiSektoralActivity } from '../../types';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';

interface SektoralActivityDetailModalProps {
  item: ApiSektoralActivity | null;
  canManage: boolean;
  onClose: () => void;
  onEdit: (item: ApiSektoralActivity) => void;
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="space-y-0.5">
      <dt className="text-[12px] font-medium text-[#526075]">
        {label}
      </dt>
      <dd className="text-[13.5px] text-[#0F172A] leading-snug">
        {value || <span className="text-[#526075]">-</span>}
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

  const updatedAtLabel = item.updated_at ? formatDateTimeId(item.updated_at, '') : '';
  const hasMetaUrl = isValidActionHref(item.metadata_url);
  const safeMetaUrl = safeHref(item.metadata_url);

  return (
    <Dialog
      open={Boolean(item)}
      onClose={onClose}
      title={item.title}
      description={`${item.producer_unit} · ${item.kl_pemda}`}
      className="max-w-2xl"
      footer={
        <div className="flex flex-wrap items-center justify-end gap-2">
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
      }
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#EDF3FA] px-2.5 py-0.5 text-[12px] font-semibold text-[#334155] tabular-nums">
            {item.row_number ? `No. ${item.row_number}` : 'Kegiatan Baru'}
          </span>
          <span className="rounded-full bg-[#E8F3FF] px-2.5 py-0.5 text-[12px] font-semibold text-[#0A58CA]">
            {item.kl_category === 'pemda' ? 'OPD Pemda Babar' : 'Instansi Vertikal / Provinsi'}
          </span>
          {item.is_priority === true && (
            <span className="rounded-full bg-[#FEF5D2] border border-[#92400E]/20 px-2.5 py-0.5 text-[12px] font-semibold text-[#92400E]">
              Data Prioritas
            </span>
          )}
          {item.active_2026 === 'Duplikat' && (
            <span className="rounded-full bg-[#FDE8E8] border border-[#B91C1C]/20 px-2.5 py-0.5 text-[12px] font-semibold text-[#B91C1C]">
              Duplikat
            </span>
          )}
          {item.planned_2027 === true && (
            <span className="rounded-full bg-[#E8F3FF] px-2.5 py-0.5 text-[12px] font-semibold text-[#0A58CA]">
              Target Tahun {item.batch_year}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="rounded-2xl bg-[#F4F7FB] border border-[#DCE5F0] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-[#0F172A]">
                Romantik
              </span>
              <span className="rounded-full bg-[#E8F3FF] px-2.5 py-0.5 text-[12px] font-semibold tabular-nums text-[#0A58CA]">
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
                      done ? 'text-[#0A58CA] font-medium' : 'text-[#526075]'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />
                    ) : (
                      <Circle aria-hidden="true" className="size-4 shrink-0" />
                    )}
                    <span>
                      {s.num}. {s.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#F4F7FB] border border-[#DCE5F0] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-[#0F172A]">
                Metadata (INDAH BPS)
              </span>
              <span className="rounded-full bg-[#E8F3FF] px-2.5 py-0.5 text-[12px] font-semibold tabular-nums text-[#0A58CA]">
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
                      done ? 'text-[#0A58CA] font-medium' : 'text-[#526075]'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />
                    ) : (
                      <Circle aria-hidden="true" className="size-4 shrink-0" />
                    )}
                    <span>
                      {s.num}. {s.label}
                    </span>
                  </li>
                );
              })}
            </ul>
            {hasMetaUrl ? (
              <a
                href={safeMetaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0A58CA] hover:underline"
              >
                <ExternalLink aria-hidden="true" className="size-3.5" />
                <span>Buka Link INDAH BPS</span>
              </a>
            ) : (
              <p className="text-[12px] text-[#526075]">
                Link INDAH BPS belum ditambahkan
              </p>
            )}
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3.5 rounded-2xl bg-white border border-[#DCE5F0] p-4">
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
          <DetailRow label="Masih Dilaksanakan 2026" value={item.active_2026} />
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
          <p className="flex items-center gap-1.5 text-[12px] text-[#526075]">
            <Clock aria-hidden="true" className="size-3.5 shrink-0" />
            <span>
              Terakhir diperbarui
              {item.updated_by_name ? ` oleh ${item.updated_by_name}` : ''}
              {updatedAtLabel ? ` pada ${updatedAtLabel}` : ''}
            </span>
          </p>
        )}
      </div>
    </Dialog>
  );
}
