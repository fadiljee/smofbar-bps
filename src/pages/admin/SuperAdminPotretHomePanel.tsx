import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { safeHref } from '../../lib/utils';
import {
  ExternalLink,
  BarChart3 as ChartBarIcon,
  SquarePen as Pencil,
  Image as PhotoIcon,
  Plus,
  Trash2,
} from 'lucide-react';
import { ApiErrorCard } from '../../components/common/ApiStateFeedback';
import { CardGridSkeleton } from '../../components/common/PageSkeletons';
import { Badge, StatusBadge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Dialog } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { SelectField } from '../../components/ui/select';
import { Switch } from '../../components/ui/switch';
import { clearApiQueryCache, useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import { ApiMacroIndicator } from '../../types';
import { AdminSlidesPanel } from './AdminSlidesPanel';

interface SuperAdminPotretHomePanelProps {
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
  onRequestConfirm: (opts: {
    title: string;
    description: string;
    confirmLabel?: string;
    onConfirm: () => Promise<void> | void;
  }) => void;
}

export function SuperAdminPotretHomePanel({
  onNotify,
  onError,
  onRequestConfirm,
}: SuperAdminPotretHomePanelProps) {
  const [subTab, setSubTab] = useState<'indicators' | 'slides'>('indicators');

  const indicatorsRes = useApiQuery<{ data: ApiMacroIndicator[] }>(
    subTab === 'indicators' ? '/api/admin/macro-indicators' : null
  );

  const indicators = useMemo(
    () =>
      (indicatorsRes.data?.data ?? []).toSorted(
        (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || a.id - b.id
      ),
    [indicatorsRes.data]
  );

  const [modal, setModal] = useState<
    { mode: 'create' } | { mode: 'edit'; item: ApiMacroIndicator } | null
  >(null);
  const [code, setCode] = useState('');
  const [value, setValue] = useState('');
  const [label, setLabel] = useState('');
  const [note, setNote] = useState('');
  const [period, setPeriod] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [tone, setTone] = useState<'success' | 'brand'>('brand');
  const [sortOrder, setSortOrder] = useState('1');
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setCode('');
    setValue('');
    setLabel('');
    setNote('');
    setPeriod('');
    setSourceUrl('');
    setTone('brand');
    setSortOrder(String(indicators.length + 1));
    setIsActive(true);
    setModal({ mode: 'create' });
  };

  const openEdit = (item: ApiMacroIndicator) => {
    setCode(item.code);
    setValue(item.value);
    setLabel(item.label);
    setNote(item.note);
    setPeriod(item.period || '');
    setSourceUrl(item.source_url || '');
    setTone(item.tone === 'success' ? 'success' : 'brand');
    setSortOrder(String(item.sort_order ?? 0));
    setIsActive(item.is_active !== false);
    setModal({ mode: 'edit', item });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modal) return;
    setSaving(true);
    try {
      const payload = {
        code: code.trim().toUpperCase(),
        value: value.trim(),
        label: label.trim(),
        note: note.trim(),
        period: period.trim() || null,
        source_url: sourceUrl.trim() || null,
        tone,
        sort_order: Number(sortOrder) || 0,
        is_active: isActive,
      };
      if (modal.mode === 'create') {
        await api('/api/admin/macro-indicators', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        onNotify(`Indikator "${payload.code}" berhasil ditambahkan.`);
      } else {
        await api(`/api/admin/macro-indicators/${modal.item.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        onNotify(`Indikator "${payload.code}" berhasil diperbarui.`);
      }
      clearApiQueryCache();
      setModal(null);
      indicatorsRes.refetch();
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (item: ApiMacroIndicator) => {
    onRequestConfirm({
      title: `Hapus indikator "${item.code} (${item.label})"?`,
      description: 'Kartu indikator makro ini akan dihapus dari bagian Potret Statistik di Beranda.',
      confirmLabel: 'Ya, Hapus',
      onConfirm: async () => {
        try {
          await api(`/api/admin/macro-indicators/${item.id}`, { method: 'DELETE' });
          clearApiQueryCache();
          indicatorsRes.refetch();
          onNotify(`Indikator "${item.code}" berhasil dihapus.`);
        } catch (err) {
          onError(extractErrorMessage(err));
        }
      },
    });
  };

  return (
    <div className="space-y-5">
      {/* Segmented 2-Sub-Tab Switcher */}
      <div
        className="inline-flex rounded-2xl bg-[#EBEBEB] p-1 ring-1 ring-black/5"
        role="tablist"
        aria-label="Submenu Potret Statistik Home"
      >
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'indicators'}
          onClick={() => setSubTab('indicators')}
          className={`relative overflow-hidden inline-flex items-center gap-2 h-9 px-4 rounded-xl text-xs sm:text-[13px] font-semibold transition-colors ${
            subTab === 'indicators'
              ? 'text-[#0A58CA]'
              : 'text-[#595959] hover:text-[#1C1C1C]'
          }`}
        >
          {subTab === 'indicators' && (
            <motion.span
              layoutId="potret-home-subtab-pill"
              aria-hidden="true"
              transition={{ type: 'spring', stiffness: 460, damping: 36 }}
              className="absolute inset-0 rounded-xl bg-white shadow-xs"
            />
          )}
          <span className="relative z-10 inline-flex items-center gap-2">
            <ChartBarIcon className="size-4 shrink-0" aria-hidden="true" />
            <span>Indikator Makro</span>
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'slides'}
          onClick={() => setSubTab('slides')}
          className={`relative overflow-hidden inline-flex items-center gap-2 h-9 px-4 rounded-xl text-xs sm:text-[13px] font-semibold transition-colors ${
            subTab === 'slides'
              ? 'text-[#0A58CA]'
              : 'text-[#595959] hover:text-[#1C1C1C]'
          }`}
        >
          {subTab === 'slides' && (
            <motion.span
              layoutId="potret-home-subtab-pill"
              aria-hidden="true"
              transition={{ type: 'spring', stiffness: 460, damping: 36 }}
              className="absolute inset-0 rounded-xl bg-white shadow-xs"
            />
          )}
          <span className="relative z-10 inline-flex items-center gap-2">
            <PhotoIcon className="size-4 shrink-0" aria-hidden="true" />
            <span>Slide Foto Potret</span>
          </span>
        </button>
      </div>

      <div className="min-h-[360px] overflow-x-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={subTab}
            initial={{ opacity: 0, x: subTab === 'slides' ? 12 : -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: subTab === 'slides' ? -12 : 12 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            {subTab === 'indicators' ? (
        <Card>
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle>Indikator Makro Daerah (Home)</CardTitle>
              <CardDescription>
                Kelola kartu indikator makro (IPM, Penduduk, Kemiskinan, Lapangan Usaha, dll.) pada seksi Potret Statistik Beranda.
              </CardDescription>
            </div>
            <Button onClick={openCreate} size="sm" className="gap-1.5 shrink-0">
              <Plus className="size-4" aria-hidden="true" />
              <span>Tambah Indikator</span>
            </Button>
          </CardHeader>

          <CardContent>
            {indicatorsRes.loading ? (
              <CardGridSkeleton count={4} cols={2} pills={1} />
            ) : indicatorsRes.error ? (
              <ApiErrorCard message={indicatorsRes.error} onRetry={indicatorsRes.refetch} />
            ) : indicators.length === 0 ? (
              <div className="rounded-2xl bg-[#F5F5F5] py-10 px-5 text-center space-y-3">
                <p className="text-sm font-semibold text-[#1C1C1C]">
                  Belum ada indikator makro di database.
                </p>
                <p className="text-xs text-[#526075] max-w-md mx-auto">
                  Beranda menampilkan 4 indikator bawaan hingga Anda menambahkan data di sini.
                </p>
                <Button size="sm" onClick={openCreate}>
                  <Plus className="size-3.5" aria-hidden="true" />
                  <span>Tambah Indikator Pertama</span>
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {indicators.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[24px] bg-[#F5F5F5]/80 hover:bg-white p-5 ring-1 ring-black/6 hover:shadow-sm transition-colors flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-medium text-[#526075] truncate">
                          {item.note}
                          {item.period ? ` · ${item.period}` : ''}
                        </p>
                        <span className="rounded-full bg-white px-2 py-0.5 text-[12px] font-semibold text-[#3D3D3D] ring-1 ring-black/5 tabular-nums shrink-0">
                          {item.code}
                        </span>
                      </div>

                      <p className="text-[28px] font-bold leading-none tracking-tight text-[#1C1C1C] tabular-nums">
                        {item.value}
                      </p>

                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-medium ${
                          item.tone === 'success'
                            ? 'bg-[#D6F5DC] text-[#166534]'
                            : 'bg-[#E8F3FF] text-[#0A58CA]'
                        }`}
                      >
                        {item.label}
                      </span>

                      {item.source_url && (
                        <a
                          href={safeHref(item.source_url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[12px] text-[#0A58CA] hover:underline truncate max-w-full"
                        >
                          <span className="truncate">{item.source_url}</span>
                          <ExternalLink className="size-3 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[#E6E6E6]">
                      <div className="flex items-center gap-1.5">
                        <Badge variant="outline" className="tabular-nums text-[12px]">
                          #{item.sort_order ?? 0}
                        </Badge>
                        <StatusBadge
                          status={item.is_active !== false ? 'completed' : 'draft'}
                          className="text-[12px]"
                        >
                          {item.is_active !== false ? 'Aktif' : 'Nonaktif'}
                        </StatusBadge>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => openEdit(item)}
                          className="h-8 px-2 text-xs gap-1"
                        >
                          <Pencil className="size-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          aria-label={`Hapus ${item.code}`}
                          onClick={() => handleDelete(item)}
                          className="size-8 text-[#B91C1C] hover:bg-red-50"
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>

          <Dialog
            open={modal !== null}
            onClose={() => setModal(null)}
            title={modal?.mode === 'edit' ? `Edit Indikator: ${modal.item.code}` : 'Tambah Indikator Makro'}
            description="Perubahan angka, periode, atau tautan BRS akan langsung diperbarui di Beranda."
            footer={
              <>
                <Button type="button" variant="outline" onClick={() => setModal(null)}>
                  Batal
                </Button>
                <Button type="submit" form="macro-indicator-form" disabled={saving}>
                  {saving ? 'Menyimpan...' : 'Simpan Indikator'}
                </Button>
              </>
            }
          >
            <form id="macro-indicator-form" onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="mi-code" className="text-xs font-semibold text-[#1C1C1C]">
                    Kode Singkat
                  </label>
                  <Input
                    id="mi-code"
                    required
                    maxLength={16}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="IPM"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="mi-value" className="text-xs font-semibold text-[#1C1C1C]">
                    Nilai / Angka
                  </label>
                  <Input
                    id="mi-value"
                    required
                    maxLength={40}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="69,60"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="mi-label" className="text-xs font-semibold text-[#1C1C1C]">
                  Nama Indikator (Pill Bawah)
                </label>
                <Input
                  id="mi-label"
                  required
                  maxLength={120}
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="Indeks Pembangunan Manusia"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="mi-note" className="text-xs font-semibold text-[#1C1C1C]">
                    Kategori / Catatan Atas
                  </label>
                  <Input
                    id="mi-note"
                    required
                    maxLength={80}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Kualitas Hidup"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="mi-period" className="text-xs font-semibold text-[#1C1C1C]">
                    Periode / Tahun (opsional)
                  </label>
                  <Input
                    id="mi-period"
                    maxLength={40}
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    placeholder="2025 atau Mar 2026"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="mi-url" className="text-xs font-semibold text-[#1C1C1C]">
                  Tautan Rujukan BRS / Publikasi (opsional)
                </label>
                <Input
                  id="mi-url"
                  type="url"
                  maxLength={1000}
                  value={sourceUrl}
                  onChange={(e) => setSourceUrl(e.target.value)}
                  placeholder="https://bangkabaratkab.bps.go.id/..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                <div className="space-y-1.5 sm:col-span-1">
                  <label htmlFor="mi-tone" className="text-xs font-semibold text-[#1C1C1C]">
                    Warna Pill
                  </label>
                  <SelectField
                    id="mi-tone"
                    value={tone}
                    onValueChange={(v) => setTone(v === 'success' ? 'success' : 'brand')}
                    options={[
                      { value: 'success', label: 'Hijau / Positif' },
                      { value: 'brand', label: 'Mint / Netral' },
                    ]}
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-1">
                  <label htmlFor="mi-sort" className="text-xs font-semibold text-[#1C1C1C]">
                    Urutan
                  </label>
                  <Input
                    id="mi-sort"
                    type="number"
                    min={0}
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                  />
                </div>
                <div className="flex items-end sm:col-span-1">
                  <Switch
                    checked={isActive}
                    onCheckedChange={setIsActive}
                    label="Tampilkan di Beranda"
                  />
                </div>
              </div>
            </form>
          </Dialog>
        </Card>
      ) : (
        <AdminSlidesPanel
          key="slides-home-potret"
          allowedContexts={['potret']}
          title="Slide Potret Statistik (Home)"
          description="Kelola foto slide untuk carousel Potret Statistik pada halaman Beranda."
          onNotify={onNotify}
          onError={onError}
          onRequestConfirm={onRequestConfirm}
        />
      )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
