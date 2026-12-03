import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId } from '../types/smofbar';
import { SubpageLayout } from '../components/SubpageLayout';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onOpenMore: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export function SubbagianUmum02(props: PageProps) {
  return (
    <SubpageLayout
      pageId="02"
      badgeText="BERANDA / SUBBAGIAN UMUM  |  13 SEKSI LAYANAN & 51 TAUTAN AKTIF"
      title="Subbagian Umum"
      subtitle="Tim Umum: Ardian Arriyanto, SP  |  Naufal Asykarulloh, SST.  |  Amri Rezaldi, A.Md.Stat  |  Dinta Lutfiani, A.Md.Stat"
      {...props}
    >
      {/* Card / Surat Menyurat & SK KPA */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[16px]"
        data-node-id="1:351"
      >
        <p className="font-fira font-bold text-[#134f5c] text-[11px]">
          SEKSI 01-03  /  PERSURATAN &amp; SURAT KEPUTUSAN KPA
        </p>
        <h2 className="font-jakarta font-bold text-[#0e1d21] text-[22px]">
          Surat Menyurat (SRIKANDI, SIMORAT 2025) &amp; Surat Keputusan (SK) KPA
        </h2>
        <div className="flex flex-wrap gap-[10px] items-start w-full">
          <a
            href="http://srikandi.arsip.go.id"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[16px] py-[11px] font-jakarta font-bold text-[13px] text-white flex items-center gap-2 transition-colors"
          >
            <span>KLIK DISINI UNTUK AKSES SRIKANDI</span>
            <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
          <a
            href="#persuratan-2023"
            onClick={(e) => e.preventDefault()}
            className="bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[16px] py-[11px] font-jakarta font-semibold text-[13px] text-white"
          >
            2023 - Administrasi Persuratan
          </a>
          <a
            href="#surat-masuk-2024"
            onClick={(e) => e.preventDefault()}
            className="bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[16px] py-[11px] font-jakarta font-semibold text-[13px] text-white"
          >
            2024 - Nomor Surat Masuk
          </a>
          <a
            href="#simorat-2025"
            onClick={(e) => e.preventDefault()}
            className="bg-[#0c343d] border border-[rgba(250,204,21,0.6)] rounded-[8px] px-[17px] py-[12px] font-jakarta font-bold text-[#facc15] text-[13px]"
          >
            SIMORAT 2025
          </a>
          <a
            href="#template-surat-2024"
            onClick={(e) => e.preventDefault()}
            className="bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[16px] py-[11px] font-jakarta font-semibold text-[13px] text-white"
          >
            2024 - Template Surat Terbaru
          </a>
          <a
            href="#akun-srikandi"
            onClick={(e) => e.preventDefault()}
            className="bg-[#eef3f1] hover:bg-[#e1ebe8] border border-[#d6e0de] rounded-[8px] px-[17px] py-[12px] font-jakarta font-semibold text-[#0e1d21] text-[13px]"
          >
            2024 - Username dan Password SRIKANDI
          </a>
        </div>

        <div className="bg-[#f7f9f8] border border-[#e2eae8] rounded-[10px] w-full px-[15px] py-[13px] flex flex-wrap gap-[10px] items-center">
          <span className="font-fira font-bold text-[#0e1d21] text-[11px]">SK KPA:</span>
          {['2024 - Format SK', '2024 - Nomor SK', '2024 - Softfile SK'].map((item) => (
            <button
              key={item}
              className="bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[14px] py-[9px] font-jakarta font-semibold text-[12px] text-white cursor-pointer"
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Card / CKP & Management SDM */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[14px]"
        data-node-id="1:375"
      >
        <p className="font-fira font-bold text-[#134f5c] text-[11px]">
          SEKSI 04  /  CAPAIAN KINERJA PEGAWAI (CKP) &amp; MANAGEMENT SDM
        </p>
        <h2 className="font-jakarta font-bold text-[#0e1d21] text-[20px]">
          Capaian Kinerja Pegawai (CKP), Evaluasi PPNPN &amp; Pegawai Teladan
        </h2>
        <div className="flex flex-wrap gap-[10px] items-start w-full">
          {[
            'Format CKP',
            'Upload CKP',
            'Database Pegawai',
            'Database Mitra',
            'Form Evaluasi PPNPN',
            'Reward & Punishment Pegawai',
          ].map((btn) => (
            <button
              key={btn}
              onClick={() => {
                if (btn === 'Database Pegawai') props.onNavigate('03');
                if (btn === 'Database Mitra') props.onNavigate('09');
              }}
              className="bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[16px] py-[10px] font-jakarta font-semibold text-[13px] text-white cursor-pointer transition-colors"
            >
              {btn}
            </button>
          ))}
        </div>
        <p className="font-jakarta font-medium text-[#3d5258] text-[13px]">
          Tautan Folder Drive: Capaian Kinerja Pegawai (CKP) &nbsp;|&nbsp; Program: Evaluasi Kinerja
          PPNPN &amp; Pegawai Teladan
        </p>
      </div>

      {/* Card / Anggaran LDS, DIPA POK, FRA & E-Monev */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[14px]"
        data-node-id="1:392"
      >
        <p className="font-fira font-bold text-[#134f5c] text-[11px]">
          SEKSI 05  /  LAPORAN DAYA SERAP (LDS), DIPA &amp; POK, FRA 2022-2025 &amp; E-MONEV (14
          TAUTAN)
        </p>
        <div className="flex flex-wrap gap-y-[10px] gap-x-[8px] items-start w-full">
          {[
            { label: 'Monitoring RPD', variant: 'primary' },
            { label: '2024 - Realisasi Anggaran (LDS)', variant: 'primary' },
            { label: 'Input RPD & Perjadin 2024', variant: 'primary' },
            { label: '2024 - Download POK', variant: 'primary' },
            { label: '2024 - Revisi POK 04.02', variant: 'primary' },
            { label: 'Perawas RPD', variant: 'primary' },
            { label: '2022 - FRA', variant: 'sunken' },
            { label: '2023 - FRA', variant: 'sunken' },
            { label: '2024 - FRA', variant: 'primary' },
            { label: '2025 - FRA', variant: 'gold' },
            { label: 'E-Monev BPS', variant: 'primary' },
            { label: 'E-Monev Menpan RB', variant: 'primary' },
            { label: 'E-Monev Bappenas', variant: 'primary' },
            { label: 'E-Monev Kemenkeu', variant: 'primary' },
          ].map((item) => (
            <button
              key={item.label}
              className={
                item.variant === 'gold'
                  ? 'bg-[#0c343d] border border-[rgba(250,204,21,0.6)] rounded-[8px] px-[15px] py-[10px] font-jakarta font-bold text-[#facc15] text-[12px] cursor-pointer'
                  : item.variant === 'sunken'
                  ? 'bg-[#eef3f1] hover:bg-[#e1ebe8] border border-[#d6e0de] rounded-[8px] px-[15px] py-[10px] font-jakarta font-semibold text-[#0e1d21] text-[12px] cursor-pointer'
                  : 'bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[14px] py-[9px] font-jakarta font-semibold text-white text-[12px] cursor-pointer'
              }
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2-Col Operational & Akuntansi */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full" data-node-id="1:423">
        {/* Card / ATK, SEKAR, BOS, KiPApp & Drive */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[14px]">
          <p className="font-fira font-bold text-[#134f5c] text-[11px]">
            SEKSI 06-07  /  ATK, ARSIP SEKAR, BOS, KIPAPP &amp; DRIVE UMUM
          </p>
          <div className="flex flex-wrap gap-y-[10px] gap-x-[8px] items-start">
            {[
              { label: 'Form Pengambilan ATK', sunken: false },
              { label: 'Pengarsipan (SEKAR)', sunken: false },
              { label: 'BOS (BackOffice Selindo)', sunken: false },
              { label: 'Materi BOS', sunken: false },
              { label: 'KIP App (CKP & SKP Online)', sunken: false },
              { label: 'Drive khusus Umum', sunken: true },
              { label: 'Drive Notulensi Rapat', sunken: true },
            ].map((btn) => (
              <button
                key={btn.label}
                className={
                  btn.sunken
                    ? 'bg-[#eef3f1] hover:bg-[#e1ebe8] border border-[#d6e0de] rounded-[8px] px-[15px] py-[10px] font-jakarta font-semibold text-[#0e1d21] text-[12px] cursor-pointer'
                    : 'bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[14px] py-[9px] font-jakarta font-semibold text-white text-[12px] cursor-pointer'
                }
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Card / Akuntansi (14 Sistem Kemenkeu & BPS) */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[14px]">
          <p className="font-fira font-bold text-[#134f5c] text-[11px]">
            SEKSI 08  /  AKUNTANSI &amp; PERBENDAHARAAN (14 APLIKASI)
          </p>
          <div className="flex flex-wrap gap-y-[10px] gap-x-[8px] items-start">
            <a
              href="https://sakti.kemenkeu.go.id/"
              target="_blank"
              rel="noreferrer"
              className="bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[12px] py-[8px] font-jakarta font-bold text-white text-[12px]"
            >
              SAKTI
            </a>
            {[
              'SPAN',
              'SPRINT',
              'DIGIT',
              'Gaji Pegawai PNS',
              'Gaji PPNPN',
              'Digital Payment Kemenkeu',
              'Virtual Account',
              'CMS BRI',
              'DJP-online',
              'BPJS-PPNPN',
              'E-Calk LK',
              'Simponi-PNBP',
              'MPN G3-pengembalian belanja',
            ].map((sys) => (
              <button
                key={sys}
                className="bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[12px] py-[8px] font-jakarta font-semibold text-white text-[12px] cursor-pointer"
              >
                {sys}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2-Col SPJ & Kelengkapan Apel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full" data-node-id="1:472">
        {/* Card / Kekurangan SPJ 2022 & 2023 */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[12px]">
          <p className="font-fira font-bold text-[#134f5c] text-[11px]">
            SEKSI 09-10  /  KEKURANGAN KELENGKAPAN SPJ 2022 &amp; 2023
          </p>
          <p className="font-jakarta font-normal text-[#3d5258] text-[13px]">
            Apabila terdapat perbedaan rekap antara Fungsi dengan tabel di bawah ini, dapat
            dikomunikasikan dengan Bendahara.
          </p>
          <a
            href="https://drive.google.com/file/d/1w5aj60_j_OZaZvLDmDB2wkyPMDsSp25R/preview"
            target="_blank"
            rel="noreferrer"
            className="bg-[#eef3f1] hover:bg-[#e3ece9] border border-[#d6e0de] h-[140px] rounded-[10px] w-full px-[21px] py-[17px] flex flex-col gap-[6px] items-center justify-center text-center transition-colors"
          >
            <p className="font-jakarta font-bold text-[#0e1d21] text-[14px]">
              Pratinjau Dokumen Rekap SPJ 2022 (Google Drive Embed)
            </p>
            <p className="font-fira font-normal text-[#546a70] text-[11px]">
              drive.google.com/file/d/1w5aj60_j_OZaZvLDmDB2wkyPMDsSp25R/preview
            </p>
          </a>
        </div>

        {/* Card / Kelengkapan Apel */}
        <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[14px] p-[25px] flex flex-col gap-[12px] items-start justify-between">
          <div className="space-y-2">
            <p className="font-fira font-bold text-[#134f5c] text-[11px]">
              SEKSI 11  /  KELENGKAPAN APEL (SOFTCOPY)
            </p>
            <h3 className="font-jakarta font-bold text-[#0e1d21] text-[18px]">
              Kelengkapan Pelaksanaan Apel BPS Kab. Bangka Barat
            </h3>
            <p className="font-jakarta font-normal leading-[21px] text-[#3d5258] text-[13px]">
              Susunan Acara &nbsp;|&nbsp; Pancasila &nbsp;|&nbsp; Pembukaan UUD '45 &nbsp;|&nbsp;
              Core Value ASN &nbsp;|&nbsp; Panca Prasetya Korpri &nbsp;|&nbsp; Visi Misi BPS
              &nbsp;|&nbsp; Doa
            </p>
          </div>
          <button className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[16px] py-[10px] font-jakarta font-bold text-white text-[13px] cursor-pointer flex items-center gap-2 transition-colors">
            <span>Buka Folder Kelengkapan Pelaksanaan Apel</span>
            <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      {/* Banner / Closing Quote Subbagian Umum */}
      <div
        className="bg-[#141c1e] rounded-[14px] w-full px-[32px] py-[26px] flex flex-col gap-[8px] items-center text-center"
        data-node-id="1:485"
      >
        <p className="font-jakarta font-bold text-[#facc15] text-[22px]">
          "Time's never turn back, use it wisely"
        </p>
        <p className="font-jakarta font-normal text-[#c2d8dc] text-[13px]">
          by "pejuang rupiah yang sudah bersusah payah tak pernah menyerah meskipun lelah dan selalu
          pasrah akan keadaan yang tak kunjung berubah"
        </p>
      </div>
    </SubpageLayout>
  );
}
