import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SubpageLayout } from '../../components';
import { SelectField } from '../../components/ui/select';
import { Textarea } from '../../components/ui/textarea';
import { PageNavigationProps } from '../../types';

export function DataDeletionPage(props: PageNavigationProps) {
  const [name, setName] = useState('');
  const [nipOrId, setNipOrId] = useState('');
  const [category, setCategory] = useState('Mitra Statistik (KEPKA / MITBAR)');
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !nipOrId.trim()) return;
    setSubmitted(true);
  };

  return (
    <SubpageLayout
      pageId="data-deletion"
      badgeText="HAK SUBJEK DATA | ALUR & PERMOHONAN HAPUS DATA PENGGUNA"
      title="Permohonan Hapus & Koreksi Data"
      subtitle="Formulir resmi penghapusan atau pencabutan data profil pegawai/mitra pada direktori internal SMOFBAR BPS Kabupaten Bangka Barat."
      {...props}
    >
      <div className="bg-white border border-[#CBDDF5] rounded-[14px] p-[29px] max-w-3xl">
        {submitted ? (
          <div className="bg-[#E8F3FF] border border-[#93C5FD] rounded-[12px] p-6 space-y-3">
            <p className="font-fira font-bold text-[#0A58CA] text-[11px]">
              TIKET PERMOHONAN TERCATAT • TIM PTI &amp; SUBBAGIAN UMUM
            </p>
            <h3 className="font-jakarta font-semibold text-[#0B1D3A] text-[20px]">
              Permohonan Penghapusan / Pemutakhiran Data Berhasil Dikirim
            </h3>
            <p className="font-jakarta text-[14px] text-[#334155]">
              Permohonan atas nama <strong>{name}</strong> (ID/NIP: <strong>{nipOrId}</strong>) pada
              kategori <strong>{category}</strong> telah direkam untuk diverifikasi oleh Admin PTI
              (IPDS) dan Subbagian Umum BPS Kabupaten Bangka Barat dalam waktu maksimal 3x24 jam
              kerja.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setName('');
                setNipOrId('');
                setReason('');
              }}
              className="btn-brand px-4 py-2 font-jakarta font-bold text-[13px] cursor-pointer"
            >
              Buat Permohonan Lain
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="font-fira font-bold text-[#0A58CA] text-[11px]">
              FORMULIR PENGHAPUSAN / ANONIMISASI DATA DIREKTORI SMOFBAR
            </p>

            <div>
              <label className="block font-jakarta font-bold text-[13px] text-[#0B1D3A] mb-1">
                Nama Lengkap (Sesuai Direktori SDM / Mitra)
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Ahmad Fauzi"
                className="w-full bg-[#F4F7FB] border border-[#CBDDF5] rounded-[8px] px-3.5 py-2.5 font-jakarta text-[14px] text-[#0B1D3A] focus-visible:outline-none focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-jakarta font-bold text-[13px] text-[#0B1D3A] mb-1">
                  NIP /Sobat ID Mitra / Email BPS
                </label>
                <input
                  type="text"
                  required
                  value={nipOrId}
                  onChange={(e) => setNipOrId(e.target.value)}
                  placeholder="1903xxxxxxxx / nama@bps.go.id"
                  className="w-full bg-[#F4F7FB] border border-[#CBDDF5] rounded-[8px] px-3.5 py-2.5 font-jakarta text-[14px] text-[#0B1D3A] focus-visible:outline-none focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF]"
                />
              </div>

              <div>
                <label className="block font-jakarta font-bold text-[13px] text-[#0B1D3A] mb-1">
                  Kategori Direktori Data
                </label>
                <SelectField
                  aria-label="Kategori Direktori Data"
                  value={category}
                  onValueChange={setCategory}
                  options={[
                    { value: 'Mitra Statistik (KEPKA / MITBAR)', label: 'Mitra Statistik (KEPKA / MITBAR)' },
                    { value: 'Pegawai Organik / PPNPN (Pindah Satker / Purna Tugas)', label: 'Pegawai Organik / PPNPN (Pindah Satker / Purna Tugas)' },
                    { value: 'Dokumentasi Foto POTD / Angket Evaluasi', label: 'Dokumentasi Foto POTD / Angket Evaluasi' },
                  ]}
                />
              </div>
            </div>

            <div>
              <label className="block font-jakarta font-bold text-[13px] text-[#0B1D3A] mb-1">
                Alasan &amp; Rincian Data yang Dimohonkan untuk Dihapus
              </label>
              <Textarea
                rows={3}
                required
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Jelaskan data atau tautan profil yang ingin dihapus dari portal SMOFBAR..."
              />
            </div>

            <button
              type="submit"
              className="group btn-brand px-6 py-3 font-jakarta font-bold text-[13px] cursor-pointer gap-2"
            >
              <span>Kirim Permohonan Penghapusan Data</span>
              <ArrowRight className="size-4 text-white transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
          </form>
        )}
      </div>
    </SubpageLayout>
  );
}
