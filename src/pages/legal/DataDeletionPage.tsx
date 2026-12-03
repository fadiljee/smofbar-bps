import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SubpageLayout } from '../../components';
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
      badgeText="HAK SUBJEK DATA  |  ALUR & PERMOHONAN HAPUS DATA PENGGUNA"
      title="Permohonan Hapus & Koreksi Data"
      subtitle="Formulir resmi penghapusan atau pencabutan data profil pegawai/mitra pada direktori internal SMOFBAR BPS Kabupaten Bangka Barat."
      {...props}
    >
      <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[29px] max-w-3xl">
        {submitted ? (
          <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[12px] p-6 space-y-3">
            <p className="font-fira font-bold text-[#134f5c] text-[11px]">
              TIKET PERMOHONAN TERCATAT • TIM PTI &amp; SUBBAGIAN UMUM
            </p>
            <h3 className="font-jakarta font-extrabold text-[#0e1d21] text-[20px]">
              Permohonan Penghapusan / Pemutakhiran Data Berhasil Dikirim
            </h3>
            <p className="font-jakarta text-[14px] text-[#3d5258]">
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
              className="bg-[#134f5c] text-white font-jakarta font-bold text-[13px] px-4 py-2 rounded-[8px] cursor-pointer"
            >
              Buat Permohonan Lain
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="font-fira font-bold text-[#134f5c] text-[11px]">
              FORMULIR PENGHAPUSAN / ANONIMISASI DATA DIREKTORI SMOFBAR
            </p>

            <div>
              <label htmlFor="deletion-name" className="block font-jakarta font-bold text-[13px] text-[#1e2f34] mb-1">
                Nama Lengkap (Sesuai Direktori SDM / Mitra)
              </label>
              <input
                id="deletion-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Ahmad Fauzi"
                className="w-full bg-[#f4f7f6] border border-[#d2ddda] rounded-[8px] px-3.5 py-2.5 font-jakarta text-[14px] text-[#1e2f34] focus:border-[#235c69] focus-visible:outline-2 focus-visible:outline-[#235c69]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="deletion-id" className="block font-jakarta font-bold text-[13px] text-[#1e2f34] mb-1">
                  NIP / Sobat ID Mitra / Email BPS
                </label>
                <input
                  id="deletion-id"
                  type="text"
                  required
                  value={nipOrId}
                  onChange={(e) => setNipOrId(e.target.value)}
                  placeholder="1903xxxxxxxx / nama@bps.go.id"
                  className="w-full bg-[#f4f7f6] border border-[#d2ddda] rounded-[8px] px-3.5 py-2.5 font-jakarta text-[14px] text-[#1e2f34] focus:border-[#235c69] focus-visible:outline-2 focus-visible:outline-[#235c69]"
                />
              </div>

              <div>
                <label htmlFor="deletion-category" className="block font-jakarta font-bold text-[13px] text-[#1e2f34] mb-1">
                  Kategori Direktori Data
                </label>
                <select
                  id="deletion-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#f4f7f6] border border-[#d2ddda] rounded-[8px] px-3.5 py-2.5 font-jakarta text-[14px] text-[#1e2f34] focus:border-[#235c69] focus-visible:outline-2 focus-visible:outline-[#235c69]"
                >
                  <option>Mitra Statistik (KEPKA / MITBAR)</option>
                  <option>Pegawai Organik / PPNPN (Pindah Satker / Purna Tugas)</option>
                  <option>Dokumentasi Foto POTD / Angket Evaluasi</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="deletion-reason" className="block font-jakarta font-bold text-[13px] text-[#1e2f34] mb-1">
                Alasan &amp; Rincian Data yang Dimohonkan untuk Dihapus
              </label>
              <textarea
                id="deletion-reason"
                rows={3}
                required
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Jelaskan data atau tautan profil yang ingin dihapus dari portal SMOFBAR..."
                className="w-full bg-[#f4f7f6] border border-[#d2ddda] rounded-[8px] px-3.5 py-2.5 font-jakarta text-[14px] text-[#1e2f34] focus:border-[#235c69] focus-visible:outline-2 focus-visible:outline-[#235c69]"
              />
            </div>

            <button
              type="submit"
              className="group bg-[#134f5c] hover:bg-[#195f6f] text-white font-jakarta font-bold text-[13px] px-6 py-3 rounded-[8px] cursor-pointer flex items-center gap-2 transition-colors"
            >
              <span>Kirim Permohonan Penghapusan Data</span>
              <ArrowRight className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
          </form>
        )}
      </div>
    </SubpageLayout>
  );
}
