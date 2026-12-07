import React from 'react';
import { ArrowRightIcon as ArrowRight } from '@heroicons/react/24/outline';
import { SubpageLayout } from '../../components';
import { PageNavigationProps } from '../../types';

export function PrivacyPolicyPage(props: PageNavigationProps) {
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
