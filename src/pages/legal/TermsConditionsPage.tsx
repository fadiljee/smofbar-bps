import React from 'react';
import { SubpageLayout } from '../../components';
import { PageNavigationProps } from '../../types';

export function TermsConditionsPage(props: PageNavigationProps) {
  return (
    <SubpageLayout
      pageId="terms"
      badgeText="Tata kelola portal internal"
      title="Syarat & Ketentuan (Terms & Conditions)"
      subtitle="Pedoman etika, tata tertib akses, dan tanggung jawab penggunaan portal SMOFBAR BPS Kabupaten Bangka Barat"
      {...props}
    >
      <div className="bg-white border border-[#DCE5F0] rounded-[20px] p-5 sm:p-7 space-y-6 text-[#334155] text-[14px] leading-relaxed">
        <div>
          <p className="text-[12px] font-semibold text-[#0A58CA] mb-1">
            01 · Penggunaan resmi kedinasan
          </p>
          <h2 className="font-display font-semibold text-[#0F172A] text-[18px]">
            Integritas Data &amp; Dokumen Operasional
          </h2>
          <p className="mt-1.5">
            Setiap pegawai organik dan mitra statistik BPS Kabupaten Bangka Barat wajib menjaga
            kerahasiaan tautan administrasi internal, tidak membagikan dokumen berklasifikasi
            internal kepada pihak luar tanpa izin Kepala Satuan Kerja / Pejabat Pembuat Komitmen
            (PPK), serta memastikan keakuratan entri pada matriks kegiatan dan laporan daya serap.
          </p>
        </div>

        <div>
          <p className="text-[12px] font-semibold text-[#0A58CA] mb-1">
            02 · Nilai dasar ASN BerAKHLAK
          </p>
          <h2 className="font-display font-semibold text-[#0F172A] text-[18px]">
            Kepatuhan Zona Integritas (WBK / WBBM)
          </h2>
          <p className="mt-1.5">
            Pemanfaatan portal ini tunduk pada kode etik ASN BerAKHLAK dan standar pembangunan Zona
            Integritas BPS Kabupaten Bangka Barat. Segala bentuk kendala teknis teknologi informasi
            dapat dilaporkan melalui layanan Halo IPDS pada kanal PTI (Halaman 08).
          </p>
        </div>
      </div>
    </SubpageLayout>
  );
}
