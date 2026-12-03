import React from 'react';
import { SubpageLayout } from '../../components';
import { PageNavigationProps } from '../../types';

export function TermsConditionsPage(props: PageNavigationProps) {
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
