import React, { useEffect, useState } from 'react';
import { Check, ExternalLink } from 'lucide-react';
import {
  COLLECTION_METHOD_LABELS,
  METADATA_STEPS,
  PERIOD_OPTIONS,
  ROMANTIK_STEPS,
  UTILIZATION_LABELS,
} from '../../lib/sektoralActivityExcel';
import { ApiSektoralActivity, SektoralActivityPayload } from '../../types';
import { Button } from '../ui/button';
import { Checkbox } from '../ui/checkbox';
import { Dialog } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { SelectField } from '../ui/select';
import { Textarea } from '../ui/textarea';

interface SektoralActivityFormModalProps {
  open: boolean;
  batchYear: number;
  editing: ApiSektoralActivity | null;
  prefillOpd?: { kl_pemda: string; producer_unit: string } | null;
  opdSuggestions: string[];
  klSuggestions: string[];
  saving: boolean;
  onClose: () => void;
  onSubmit: (payload: SektoralActivityPayload, existingId?: number) => Promise<void>;
}

const DEFAULT_KL = 'Pemerintah Daerah Kabupaten Bangka Barat';

export function SektoralActivityFormModal({
  open,
  batchYear,
  editing,
  prefillOpd,
  opdSuggestions,
  klSuggestions,
  saving,
  onClose,
  onSubmit,
}: SektoralActivityFormModalProps) {
  const [klPemda, setKlPemda] = useState(DEFAULT_KL);
  const [producerUnit, setProducerUnit] = useState('');
  const [division, setDivision] = useState('');
  const [title, setTitle] = useState('');
  const [rowNumber, setRowNumber] = useState('');
  const [period, setPeriod] = useState('Tahunan');
  const [lastActivityYear, setLastActivityYear] = useState('');
  const [latestYear, setLatestYear] = useState('');
  const [collectionMethod, setCollectionMethod] = useState('');
  const [mainIndicator, setMainIndicator] = useState('');
  const [isPriority, setIsPriority] = useState('');
  const [dataUtilization, setDataUtilization] = useState('');
  const [active2026, setActive2026] = useState('');
  const [planned2027, setPlanned2027] = useState('');
  const [romPengajuan, setRomPengajuan] = useState(false);
  const [romRekomendasi, setRomRekomendasi] = useState(false);
  const [romKomitmen, setRomKomitmen] = useState(false);
  const [metaInput, setMetaInput] = useState(false);
  const [metaPerinda, setMetaPerinda] = useState(false);
  const [metaSirusa, setMetaSirusa] = useState(false);
  const [metadataUrl, setMetadataUrl] = useState('');
  const [isNewRomantik, setIsNewRomantik] = useState(false);
  const [notes, setNotes] = useState('');
  const [formErr, setFormErr] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setFormErr(null);

    if (editing) {
      setKlPemda(editing.kl_pemda);
      setProducerUnit(editing.producer_unit);
      setDivision(editing.division ?? '');
      setTitle(editing.title);
      setRowNumber(editing.row_number ? String(editing.row_number) : '');
      setPeriod(editing.period ?? '');
      setLastActivityYear(editing.last_activity_year ? String(editing.last_activity_year) : '');
      setLatestYear(editing.latest_year ? String(editing.latest_year) : '');
      setCollectionMethod(editing.collection_method ? String(editing.collection_method) : '');
      setMainIndicator(editing.main_indicator ?? '');
      setIsPriority(
        editing.is_priority === true ? '1' : editing.is_priority === false ? '0' : ''
      );
      setDataUtilization(editing.data_utilization ? String(editing.data_utilization) : '');
      setActive2026(editing.active_2026 ?? '');
      setPlanned2027(
        editing.planned_2027 === true ? '1' : editing.planned_2027 === false ? '0' : ''
      );
      setRomPengajuan(editing.romantik_pengajuan);
      setRomRekomendasi(editing.romantik_rekomendasi);
      setRomKomitmen(editing.romantik_komitmen);
      setMetaInput(editing.metadata_input);
      setMetaPerinda(editing.metadata_perinda);
      setMetaSirusa(editing.metadata_sirusa);
      setMetadataUrl(editing.metadata_url ?? '');
      setIsNewRomantik(editing.is_new_romantik);
      setNotes(editing.notes ?? '');
      return;
    }

    setKlPemda(prefillOpd?.kl_pemda || DEFAULT_KL);
    setProducerUnit(prefillOpd?.producer_unit || '');
    setDivision('');
    setTitle('');
    setRowNumber('');
    setPeriod('Tahunan');
    setLastActivityYear(String(batchYear - 1));
    setLatestYear(String(batchYear - 1));
    setCollectionMethod('');
    setMainIndicator('');
    setIsPriority('1');
    setDataUtilization('3');
    setActive2026('Ya');
    setPlanned2027('1');
    setRomPengajuan(false);
    setRomRekomendasi(false);
    setRomKomitmen(false);
    setMetaInput(false);
    setMetaPerinda(false);
    setMetaSirusa(false);
    setMetadataUrl('');
    setIsNewRomantik(true);
    setNotes('');
  }, [open, editing, prefillOpd, batchYear]);

  const romantikCount = Number(romPengajuan) + Number(romRekomendasi) + Number(romKomitmen);
  const metadataCount = Number(metaInput) + Number(metaPerinda) + Number(metaSirusa);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErr(null);

    if (!producerUnit.trim()) {
      setFormErr('Nama OPD / Unit Kerja Produsen Data wajib diisi.');
      return;
    }
    if (!title.trim()) {
      setFormErr('Judul kegiatan statistik wajib diisi.');
      return;
    }
    const cleanUrl = metadataUrl.trim();
    if (cleanUrl) {
      try {
        const parsed = new URL(cleanUrl);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          setFormErr('Link INDAH BPS harus diawali http:// atau https://.');
          return;
        }
      } catch {
        setFormErr('Format Link INDAH BPS tidak valid.');
        return;
      }
    }

    const payload: SektoralActivityPayload = {
      batch_year: editing?.batch_year ?? batchYear,
      row_number: rowNumber.trim() ? Number(rowNumber) : null,
      kl_pemda: klPemda.trim() || DEFAULT_KL,
      producer_unit: producerUnit.trim(),
      division: division.trim() || null,
      title: title.trim(),
      period: period.trim() || null,
      last_activity_year: lastActivityYear.trim() ? Number(lastActivityYear) : null,
      latest_year: latestYear.trim() ? Number(latestYear) : null,
      collection_method: collectionMethod
        ? (Number(collectionMethod) as 1 | 2 | 3 | 4)
        : null,
      main_indicator: mainIndicator.trim() || null,
      is_priority: isPriority === '1' ? true : isPriority === '0' ? false : null,
      data_utilization: dataUtilization
        ? (Number(dataUtilization) as 1 | 2 | 3)
        : null,
      active_2026: active2026
        ? (active2026 as 'Ya' | 'Tidak' | 'Duplikat')
        : null,
      planned_2027: planned2027 === '1' ? true : planned2027 === '0' ? false : null,
      romantik_pengajuan: romPengajuan,
      romantik_rekomendasi: romRekomendasi,
      romantik_komitmen: romKomitmen,
      metadata_input: metaInput,
      metadata_perinda: metaPerinda,
      metadata_sirusa: metaSirusa,
      metadata_url: cleanUrl || null,
      is_new_romantik: isNewRomantik,
      notes: notes.trim() || null,
    };

    try {
      await onSubmit(payload, editing?.id);
    } catch (err) {
      setFormErr(err instanceof Error ? err.message : 'Gagal menyimpan kegiatan.');
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={editing ? 'Edit Kegiatan Sektoral' : 'Tambah Kegiatan Sektoral'}
      description={`Batch identifikasi tahun ${editing?.batch_year ?? batchYear}. Lengkapi identitas kegiatan dan ceklis progres Romantik / Metadata.`}
      className="max-w-3xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5 max-h-[75vh] overflow-y-auto pr-1">
        {formErr && (
          <div className="rounded-2xl bg-red-50 dark:bg-red-950/40 ring-1 ring-red-200 dark:ring-red-800/60 px-4 py-2.5 text-[13px] text-red-700 dark:text-red-300">
            {formErr}
          </div>
        )}

        {/* Identitas OPD & Kegiatan */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <Label htmlFor="sek-kl">K/L/Pemda</Label>
            <Input
              id="sek-kl"
              list="sek-kl-options"
              value={klPemda}
              onChange={(e) => setKlPemda(e.target.value)}
              placeholder="Pemerintah Daerah Kabupaten Bangka Barat"
              required
            />
            <datalist id="sek-kl-options">
              {klSuggestions.map((k) => (
                <option key={k} value={k} />
              ))}
            </datalist>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="sek-opd">OPD / Unit Kerja Produsen Data *</Label>
            <Input
              id="sek-opd"
              list="sek-opd-options"
              value={producerUnit}
              onChange={(e) => setProducerUnit(e.target.value)}
              placeholder="Contoh: Dinas Kesehatan Kabupaten Bangka Barat"
              required
            />
            <datalist id="sek-opd-options">
              {opdSuggestions.map((u) => (
                <option key={u} value={u} />
              ))}
            </datalist>
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="sek-title">Judul Kegiatan Statistik *</Label>
            <Input
              id="sek-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Survei Kepuasan Masyarakat (SKM)"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="sek-division">Bidang / Bagian Penyelenggara</Label>
            <Input
              id="sek-division"
              value={division}
              onChange={(e) => setDivision(e.target.value)}
              placeholder="Contoh: Bidang Sekretariat"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="sek-indicator">Data / Indikator Utama</Label>
            <Input
              id="sek-indicator"
              value={mainIndicator}
              onChange={(e) => setMainIndicator(e.target.value)}
              placeholder="Contoh: Indeks Kepuasan Masyarakat"
            />
          </div>
        </div>

        {/* Metodologi & Tahun */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="space-y-1.5">
            <Label>Periode Kegiatan</Label>
            <SelectField
              value={period}
              onValueChange={setPeriod}
              options={[
                { value: '', label: 'Belum ditentukan' },
                ...PERIOD_OPTIONS.map((p) => ({ value: p, label: p })),
              ]}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Cara Pengumpulan Data</Label>
            <SelectField
              value={collectionMethod}
              onValueChange={setCollectionMethod}
              options={[
                { value: '', label: 'Belum ditentukan' },
                { value: '1', label: `1. ${COLLECTION_METHOD_LABELS[1]}` },
                { value: '2', label: `2. ${COLLECTION_METHOD_LABELS[2]}` },
                { value: '3', label: `3. ${COLLECTION_METHOD_LABELS[3]}` },
                { value: '4', label: `4. ${COLLECTION_METHOD_LABELS[4]}` },
              ]}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Pemanfaatan Data</Label>
            <SelectField
              value={dataUtilization}
              onValueChange={setDataUtilization}
              options={[
                { value: '', label: 'Belum ditentukan' },
                { value: '1', label: `1. ${UTILIZATION_LABELS[1]}` },
                { value: '2', label: `2. ${UTILIZATION_LABELS[2]}` },
                { value: '3', label: `3. ${UTILIZATION_LABELS[3]}` },
              ]}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Data Prioritas?</Label>
            <SelectField
              value={isPriority}
              onValueChange={setIsPriority}
              options={[
                { value: '', label: 'Belum ditentukan' },
                { value: '1', label: '1. Ya (Data Prioritas)' },
                { value: '0', label: '2. Tidak' },
              ]}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Masih Dilaksanakan 2026?</Label>
            <SelectField
              value={active2026}
              onValueChange={setActive2026}
              options={[
                { value: '', label: 'Belum diisi' },
                { value: 'Ya', label: 'Ya' },
                { value: 'Tidak', label: 'Tidak' },
                { value: 'Duplikat', label: 'Duplikat' },
              ]}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Rencana Tahun 2027</Label>
            <SelectField
              value={planned2027}
              onValueChange={setPlanned2027}
              options={[
                { value: '', label: 'Belum diisi' },
                { value: '1', label: 'Ya (Dilaksanakan 2027)' },
                { value: '0', label: 'Tidak' },
              ]}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="sek-last-year">Waktu Terakhir (Sheet Awal)</Label>
            <Input
              id="sek-last-year"
              type="number"
              min={2000}
              max={2100}
              value={lastActivityYear}
              onChange={(e) => setLastActivityYear(e.target.value)}
              placeholder="2025"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="sek-latest-year">Tahun Terakhir Kegiatan</Label>
            <Input
              id="sek-latest-year"
              type="number"
              min={2000}
              max={2100}
              value={latestYear}
              onChange={(e) => setLatestYear(e.target.value)}
              placeholder="2026"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="sek-rownum">Nomor Identifikasi (Opsional)</Label>
            <Input
              id="sek-rownum"
              type="number"
              min={1}
              value={rowNumber}
              onChange={(e) => setRowNumber(e.target.value)}
              placeholder="Kosongkan jika baru"
            />
          </div>
        </div>

        {/* Progres Romantik & Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-[#F4F7FB] dark:bg-[#17233B] ring-1 ring-black/6 dark:ring-white/10 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                Progres Romantik
              </span>
              <span className="rounded-full bg-[#E8F3FF] dark:bg-[#132945] px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#0A58CA] dark:text-[#7DD3FC]">
                {romantikCount}/3
              </span>
            </div>
            <div className="space-y-2.5">
              {ROMANTIK_STEPS.map((step) => {
                const checked =
                  step.key === 'romantik_pengajuan'
                    ? romPengajuan
                    : step.key === 'romantik_rekomendasi'
                      ? romRekomendasi
                      : romKomitmen;
                const setter =
                  step.key === 'romantik_pengajuan'
                    ? setRomPengajuan
                    : step.key === 'romantik_rekomendasi'
                      ? setRomRekomendasi
                      : setRomKomitmen;
                return (
                  <label
                    key={step.key}
                    className="flex items-center gap-2.5 cursor-pointer text-[13px] text-[#334155] dark:text-[#C5D4E8]"
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={(v) => setter(v === true)}
                    />
                    <span>
                      {step.num}. {step.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-[#F4F7FB] dark:bg-[#17233B] ring-1 ring-black/6 dark:ring-white/10 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-[#0F172A] dark:text-[#F0F6FC]">
                Progres Metadata (INDAH)
              </span>
              <span className="rounded-full bg-[#E8F3FF] dark:bg-[#132945] px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#0A58CA] dark:text-[#7DD3FC]">
                {metadataCount}/3
              </span>
            </div>
            <div className="space-y-2.5">
              {METADATA_STEPS.map((step) => {
                const checked =
                  step.key === 'metadata_input'
                    ? metaInput
                    : step.key === 'metadata_perinda'
                      ? metaPerinda
                      : metaSirusa;
                const setter =
                  step.key === 'metadata_input'
                    ? setMetaInput
                    : step.key === 'metadata_perinda'
                      ? setMetaPerinda
                      : setMetaSirusa;
                return (
                  <label
                    key={step.key}
                    className="flex items-center gap-2.5 cursor-pointer text-[13px] text-[#334155] dark:text-[#C5D4E8]"
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={(v) => setter(v === true)}
                    />
                    <span>
                      {step.num}. {step.label}
                    </span>
                  </label>
                );
              })}
            </div>
            <div className="pt-1 space-y-1">
              <Label htmlFor="sek-meta-url" className="flex items-center gap-1.5 text-[12px]">
                <ExternalLink aria-hidden="true" className="size-3.5 text-[#0A58CA] dark:text-[#7DD3FC]" />
                <span>Link Metadata (Website INDAH BPS)</span>
              </Label>
              <Input
                id="sek-meta-url"
                type="url"
                value={metadataUrl}
                onChange={(e) => setMetadataUrl(e.target.value)}
                placeholder="https://indah.bps.go.id/..."
              />
            </div>
          </div>
        </div>

        {/* Flag Baru & Catatan */}
        <div className="space-y-3">
          <label className="flex items-center gap-2.5 cursor-pointer text-[13px] text-[#334155] dark:text-[#C5D4E8]">
            <Checkbox
              checked={isNewRomantik}
              onCheckedChange={(v) => setIsNewRomantik(v === true)}
            />
            <span>Tandai sebagai kegiatan baru (belum ada di identifikasi awal / pengajuan Romantik baru)</span>
          </label>

          <div className="space-y-1.5">
            <Label htmlFor="sek-notes">Catatan Pembinaan</Label>
            <Textarea
              id="sek-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Catatan tambahan, perubahan nama kegiatan, atau tindak lanjut OPD."
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-black/8 dark:border-white/10">
          <Button type="button" variant="outline" onClick={onClose} disabled={saving}>
            Batal
          </Button>
          <Button type="submit" disabled={saving}>
            <Check aria-hidden="true" className="size-4" />
            <span>{saving ? 'Menyimpan...' : editing ? 'Simpan Perubahan' : 'Simpan Kegiatan'}</span>
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
