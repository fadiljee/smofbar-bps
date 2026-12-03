import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId } from '../types/smofbar';
import { SubpageLayout } from '../components/SubpageLayout';

interface LegalPageProps {
  onNavigate: (page: PageId) => void;
  onOpenMore: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export function PrivacyPolicyPage(props: LegalPageProps) {
  return (
    <SubpageLayout
      pageId="privacy"
      badgeText="KEPATUHAN HUKUM & PRIVASI  |  UU PDP NO. 27 TAHUN 2022"
      title="Kebijakan Privasi (Privacy Policy)"
      subtitle="Komitmen Badan Pusat Statistik Kabupaten Bangka Barat dalam melindungi data pribadi pegawai organik, PPNPN, mitra statistik, dan pengguna layanan SMOFBAR."
      {...props}
    >
      <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[29px] space-y-5 font-jakarta text-[#3d5258] text-[14px] leading-relaxed">
        <div>
          <p className="font-fira font-bold text-[#134f5c] text-[11px] mb-1">
            01 / RUANG LINGKUP PELINDUNGAN DATA
          </p>
          <h2 className="font-jakarta font-bold text-[#0e1d21] text-[18px]">
            Pengumpulan &amp; Penggunaan Informasi Internal
          </h2>
          <p className="mt-1">
            Portal Smart Office (SMOFBAR) BPS Kabupaten Bangka Barat mengelola tautan direktori
            kinerja, matriks beban kerja, presensi KJK, serta database pegawai dan mitra statistik
            (KEPKA) semata-mata untuk penyelenggaraan tugas kedinasan dan pelayanan statistik resmi
            sesuai Undang-Undang Nomor 16 Tahun 1997 tentang Statistik dan Undang-Undang Nomor 27
            Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).
          </p>
        </div>

        <div>
          <p className="font-fira font-bold text-[#134f5c] text-[11px] mb-1">
            02 / KEAMANAN &amp; HAK AKSES DOKUMEN
          </p>
          <h2 className="font-jakarta font-bold text-[#0e1d21] text-[18px]">
            Kontrol Akses Berbasis Akun Resmi
          </h2>
          <p className="mt-1">
            Seluruh dokumen spreadsheet, folder Google Drive, aplikasi SRIKANDI, SAKTI, SPAN, dan
            Webmonitoring BPS yang ditautkan melalui SMOFBAR dilindungi oleh otentikasi akun
            masing-masing layanan (`@bps.go.id` / SSO BPS / Kemenkeu). SMOFBAR tidak menyimpan kata
            sandi pengguna di peramban.
          </p>
        </div>

        <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[10px] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <p className="font-jakarta font-bold text-[#0e1d21] text-[14px]">
              Butuh Pemutakhiran atau Penghapusan Data Pribadi?
            </p>
            <p className="font-jakarta text-[13px] text-[#354b45]">
              Gunakan halaman permohonan Hapus &amp; Koreksi Data Pengguna SMOFBAR.
            </p>
          </div>
          <button
            onClick={() => props.onNavigate('data-deletion')}
            className="group bg-[#134f5c] text-white font-jakarta font-bold text-[12px] px-4 py-2.5 rounded-[8px] cursor-pointer shrink-0 flex items-center gap-1.5"
          >
            <span>Buka Halaman Hapus Data</span>
            <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </SubpageLayout>
  );
}

export function TermsConditionsPage(props: LegalPageProps) {
  return (
    <SubpageLayout
      pageId="terms"
      badgeText="TATA KELOLA PORTAL INTERNAL  |  SYARAT & KETENTUAN PENGGUNAAN"
      title="Syarat & Ketentuan (Terms & Conditions)"
      subtitle="Pedoman etika, tata tertib akses, dan tanggung jawab penggunaan portal SMOFBAR BPS Kabupaten Bangka Barat."
      {...props}
    >
      <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[29px] space-y-5 font-jakarta text-[#3d5258] text-[14px] leading-relaxed">
        <div>
          <p className="font-fira font-bold text-[#134f5c] text-[11px] mb-1">
            01 / PENGGUNAAN RESMI KEDINASAN
          </p>
          <h2 className="font-jakarta font-bold text-[#0e1d21] text-[18px]">
            Integritas Data &amp; Dokumen Operasional
          </h2>
          <p className="mt-1">
            Setiap pegawai organik dan mitra statistik BPS Kabupaten Bangka Barat wajib menjaga
            kerahasiaan tautan administrasi internal, tidak membagikan dokumen berklasifikasi
            internal kepada pihak luar tanpa izin Kepala Satuan Kerja / Pejabat Pembuat Komitmen
            (PPK), serta memastikan keakuratan entri pada matriks kegiatan dan laporan daya serap.
          </p>
        </div>

        <div>
          <p className="font-fira font-bold text-[#134f5c] text-[11px] mb-1">
            02 / NILAI DASAR ASN BERAKHLAK
          </p>
          <h2 className="font-jakarta font-bold text-[#0e1d21] text-[18px]">
            Kepatuhan Zona Integritas (WBK / WBBM)
          </h2>
          <p className="mt-1">
            Pemanfaatan portal ini tunduk pada kode etik ASN BerAKHLAK dan standar pembangunan Zona
            Integritas BPS Kabupaten Bangka Barat. Segala bentuk kendala teknis teknologi informasi
            dapat dilaporkan melalui layanan Halo IPDS pada kanal PTI (Halaman 08).
          </p>
        </div>
      </div>
    </SubpageLayout>
  );
}

export function DataDeletionPage(props: LegalPageProps) {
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
              <label className="block font-jakarta font-bold text-[13px] text-[#0e1d21] mb-1">
                Nama Lengkap (Sesuai Direktori SDM / Mitra)
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Ahmad Fauzi"
                className="w-full bg-[#f7f9f8] border border-[#d6e0de] rounded-[8px] px-3.5 py-2.5 font-jakarta text-[14px] text-[#0e1d21] focus:outline-none focus:border-[#134f5c]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-jakarta font-bold text-[13px] text-[#0e1d21] mb-1">
                  NIP /Sobat ID Mitra / Email BPS
                </label>
                <input
                  type="text"
                  required
                  value={nipOrId}
                  onChange={(e) => setNipOrId(e.target.value)}
                  placeholder="1903xxxxxxxx / nama@bps.go.id"
                  className="w-full bg-[#f7f9f8] border border-[#d6e0de] rounded-[8px] px-3.5 py-2.5 font-jakarta text-[14px] text-[#0e1d21] focus:outline-none focus:border-[#134f5c]"
                />
              </div>

              <div>
                <label className="block font-jakarta font-bold text-[13px] text-[#0e1d21] mb-1">
                  Kategori Direktori Data
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#f7f9f8] border border-[#d6e0de] rounded-[8px] px-3.5 py-2.5 font-jakarta text-[14px] text-[#0e1d21] focus:outline-none focus:border-[#134f5c]"
                >
                  <option>Mitra Statistik (KEPKA / MITBAR)</option>
                  <option>Pegawai Organik / PPNPN (Pindah Satker / Purna Tugas)</option>
                  <option>Dokumentasi Foto POTD / Angket Evaluasi</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-jakarta font-bold text-[13px] text-[#0e1d21] mb-1">
                Alasan &amp; Rincian Data yang Dimohonkan untuk Dihapus
              </label>
              <textarea
                rows={3}
                required
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Jelaskan data atau tautan profil yang ingin dihapus dari portal SMOFBAR..."
                className="w-full bg-[#f7f9f8] border border-[#d6e0de] rounded-[8px] px-3.5 py-2.5 font-jakarta text-[14px] text-[#0e1d21] focus:outline-none focus:border-[#134f5c]"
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
