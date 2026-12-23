import React from 'react';
import { SubpageLayout } from '../../components';
import { PageNavigationProps } from '../../types';

export function PrivacyPolicyPage(props: PageNavigationProps) {
  return (
    <SubpageLayout
      pageId="privacy"
      badgeText="Kepatuhan hukum dan privasi"
      title="Kebijakan Privasi (Privacy Policy)"
      subtitle="Komitmen BPS Kabupaten Bangka Barat dalam melindungi data pribadi pegawai organik, PPNPN, mitra statistik, dan pengguna SMOFBAR"
      {...props}
    >
      <div className="bg-white border border-[#DCE5F0] rounded-[20px] p-5 sm:p-7 space-y-6 text-[#334155] text-[14px] leading-relaxed">
        <div>
          <p className="text-[12px] font-semibold text-[#0A58CA] mb-1">
            01 · Ruang lingkup pelindungan data
          </p>
          <h2 className="font-display font-semibold text-[#0F172A] text-[18px]">
            Pengumpulan &amp; Penggunaan Informasi Internal
          </h2>
          <p className="mt-1.5">
            Portal Smart Office (SMOFBAR) BPS Kabupaten Bangka Barat mengelola tautan direktori
            kinerja, matriks beban kerja, presensi KJK, serta database pegawai dan mitra statistik
            (KEPKA) semata-mata untuk penyelenggaraan tugas kedinasan dan pelayanan statistik resmi
            sesuai Undang-Undang Nomor 16 Tahun 1997 tentang Statistik dan Undang-Undang Nomor 27
            Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).
          </p>
        </div>

        <div>
          <p className="text-[12px] font-semibold text-[#0A58CA] mb-1">
            02 · Keamanan dan hak akses dokumen
          </p>
          <h2 className="font-display font-semibold text-[#0F172A] text-[18px]">
            Kontrol Akses Berbasis Akun Resmi
          </h2>
          <p className="mt-1.5">
            Seluruh dokumen spreadsheet, folder Google Drive, aplikasi SRIKANDI, SAKTI, SPAN, dan
            Webmonitoring BPS yang ditautkan melalui SMOFBAR dilindungi oleh otentikasi akun
            masing-masing layanan (@bps.go.id / SSO BPS / Kemenkeu). SMOFBAR tidak menyimpan kata
            sandi pengguna di peramban.
          </p>
        </div>

        <div className="bg-[#E8F3FF] border border-[#93C5FD] rounded-[16px] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <p className="font-semibold text-[#0F172A] text-[14px]">
              Butuh pemutakhiran atau penghapusan data pribadi?
            </p>
            <p className="text-[13px] text-[#334155] mt-0.5">
              Buka halaman permohonan Hapus &amp; Koreksi Data SMOFBAR
            </p>
          </div>
          <button
            type="button"
            onClick={() => props.onNavigate('data-deletion')}
            className="btn-brand px-4 min-h-11 sm:min-h-10 text-[13px] shrink-0"
          >
            Buka Halaman Hapus Data
          </button>
        </div>
      </div>
    </SubpageLayout>
  );
}
