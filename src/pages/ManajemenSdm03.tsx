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

export function ManajemenSdm03(props: PageProps) {
  return (
    <SubpageLayout
      pageId="03"
      badgeText="BERANDA / MANAJEMEN SDM  |  5 PANEL MONITORING EMBED & PENILAIAN PEGAWAI"
      title="Manajemen SDM"
      subtitle="Struktur Tim Kerja 2025, Monitoring Administrasi SDM, Disiplin Pegawai [KJK], Pegawai Teladan Triwulanan, dan Database Pegawai."
      {...props}
    >
      {/* Panel 01 / Section Sage: Struktur Tim Kerja Tahun 2025 */}
      <div
        className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[14px]"
        data-node-id="1:523"
      >
        <p className="font-fira font-bold text-[#134f5c] text-[11px]">
          PANEL 01  /  SECTION SAGE (EMBED GOOGLE SHEETS)
        </p>
        <h2 className="font-jakarta font-bold text-[#0e1d21] text-[22px]">
          STRUKTUR TIM KERJA TAHUN 2025
        </h2>
        <a
          href="https://docs.google.com/spreadsheets/d/1anoM3zQ1JOQMz-zfN9XDYqt7SjqlK-Zfo6oreMeI4rU/htmlembed?gid=0"
          target="_blank"
          rel="noreferrer"
          className="bg-white hover:border-[#134f5c] border border-[#c5d9bf] min-h-[190px] rounded-[10px] w-full px-[23px] py-[19px] flex flex-col gap-[10px] justify-between transition-colors"
        >
          <p className="font-fira font-bold text-[#134f5c] text-[11px]">
            GOOGLE SHEETS LIVE EMBED  |  gid=0
          </p>
          <div className="font-jakarta text-[#3d5258] text-[13px] space-y-1">
            <p>Daftar Penugasan Ketua &amp; Anggota Tim Kerja Tahun Anggaran 2025:</p>
            <p className="font-semibold text-[#0e1d21]">
              Subbagian Umum &nbsp;|&nbsp; Statistik Sosial &nbsp;|&nbsp; Statistik Produksi
              &nbsp;|&nbsp; Statistik Distribusi &nbsp;|&nbsp; Nerwilis &nbsp;|&nbsp; PTI (IPDS)
              &nbsp;|&nbsp; Manajemen SDM &amp; ZI
            </p>
          </div>
          <p className="font-fira text-[#546a70] text-[10px]">
            docs.google.com/spreadsheets/d/1anoM3zQ1JOQMz-zfN9XDYqt7SjqlK-Zfo6oreMeI4rU/htmlembed?gid=0
          </p>
        </a>
      </div>

      {/* 2-Col Monitoring Admin & Disiplin KJK */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full" data-node-id="1:530">
        {/* Panel 02 / Monitoring Administrasi SDM */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[12px]">
          <p className="font-fira font-bold text-[#134f5c] text-[11px]">
            PANEL 02  /  GOOGLE SHEETS EMBED
          </p>
          <h3 className="font-jakarta font-bold text-[#0e1d21] text-[20px]">
            MONITORING ADMINISTRASI SDM
          </h3>
          <a
            href="https://docs.google.com/spreadsheets/d/1GdQIuznVJN1viOiMlyTSzJ3TXoqEqQdKKJT2__GlzxU/htmlembed"
            target="_blank"
            rel="noreferrer"
            className="bg-[#f7f9f8] hover:bg-[#eef3f1] border border-[#d6e0de] min-h-[160px] rounded-[10px] w-full px-[19px] py-[17px] flex flex-col gap-[8px] justify-between transition-colors"
          >
            <p className="font-jakarta font-semibold text-[#0e1d21] text-[13px]">
              Rekap Kelengkapan Berkas, Cuti, Kenaikan Pangkat &amp; Administrasi Kepegawaian
            </p>
            <p className="font-fira text-[#546a70] text-[10px] break-all">
              docs.google.com/spreadsheets/d/1GdQIuznVJN1viOiMlyTSzJ3TXoqEqQdKKJT2__GlzxU/htmlembed
            </p>
          </a>
        </div>

        {/* Panel 03 / Disiplin Pegawai [KJK] */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[12px]">
          <p className="font-fira font-bold text-[#134f5c] text-[11px]">
            PANEL 03  /  GOOGLE SHEETS EMBED
          </p>
          <h3 className="font-jakarta font-bold text-[#0e1d21] text-[20px]">
            DISIPLIN PEGAWAI [ KJK ]
          </h3>
          <a
            href="https://docs.google.com/spreadsheets/d/1ahspkaq376_5z50D4gxNqwzOT_MIGQAexYWZYnL0MBg/htmlembed"
            target="_blank"
            rel="noreferrer"
            className="bg-[#f7f9f8] hover:bg-[#eef3f1] border border-[#d6e0de] min-h-[160px] rounded-[10px] w-full px-[19px] py-[17px] flex flex-col gap-[8px] justify-between transition-colors"
          >
            <p className="font-jakarta font-semibold text-[#0e1d21] text-[13px]">
              Rekapitulasi Kekurangan Jam Kerja (KJK) &amp; Presensi Bulanan Organik BPS Bangka
              Barat
            </p>
            <p className="font-fira text-[#546a70] text-[10px] break-all">
              docs.google.com/spreadsheets/d/1ahspkaq376_5z50D4gxNqwzOT_MIGQAexYWZYnL0MBg/htmlembed
            </p>
          </a>
        </div>
      </div>

      {/* Panel 04 / Pegawai Teladan Triwulanan */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[16px]"
        data-node-id="1:543"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 w-full">
          <div className="flex flex-col gap-[4px]">
            <p className="font-fira font-bold text-[#134f5c] text-[11px]">
              PANEL 04  /  APRESIASI KINERJA &amp; PENILAIAN TRIWULANAN
            </p>
            <h3 className="font-jakarta font-bold text-[#0e1d21] text-[22px]">
              PEGAWAI TELADAN TRIWULANAN
            </h3>
          </div>
          <div className="flex flex-wrap gap-[10px] items-start">
            <a
              href="https://docs.google.com/spreadsheets/d/1MCszK9z_u2BQHaU_DE_7-8PvnQUiKTtPiHZ1twceeKU/edit?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[16px] py-[11px] font-jakarta font-bold text-[13px] text-white flex items-center gap-2 transition-colors"
            >
              <span>Input Penilaian Pegawai (Khusus Tim Penilai)</span>
              <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>
            <a
              href="http://s.bps.go.id/penilaianpegawai_1903"
              target="_blank"
              rel="noreferrer"
              className="group bg-[#eef3f1] hover:bg-[#e1ebe8] border border-[#134f5c] rounded-[8px] px-[17px] py-[12px] font-jakarta font-bold text-[#0c343d] text-[13px] flex items-center gap-2 transition-colors"
            >
              <span>Link Dasboard Penilaian Pegawai Terbaik</span>
              <ArrowRight className="size-3.5 text-[#134f5c] transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <div className="bg-[#f7f9f8] border border-[#d6e0de] min-h-[150px] rounded-[10px] w-full px-[23px] py-[19px] flex flex-col gap-[6px] items-center justify-center text-center">
          <p className="font-jakarta font-bold text-[#0e1d21] text-[14px]">
            Dashboard Interaktif Penilaian Pegawai Teladan Triwulanan (Custom Embed)
          </p>
          <p className="font-fira text-[#546a70] text-[11px]">
            Menampilkan skor evaluasi tim penilai &amp; nominasi pegawai terbaik per triwulan.
          </p>
        </div>
      </div>

      {/* Panel 05 / Database Pegawai */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[12px]"
        data-node-id="1:556"
      >
        <p className="font-fira font-bold text-[#134f5c] text-[11px]">
          PANEL 05  /  GOOGLE SHEETS EMBED
        </p>
        <h3 className="font-jakarta font-bold text-[#0e1d21] text-[20px]">DATABASE PEGAWAI</h3>
        <a
          href="https://docs.google.com/spreadsheets/d/1ZhZBNB4kKd0xv_wTXqXKJJnERzVnF1VlIcmq8YLcuEI/htmlembed"
          target="_blank"
          rel="noreferrer"
          className="bg-[#f7f9f8] hover:bg-[#eef3f1] border border-[#d6e0de] min-h-[140px] rounded-[10px] w-full px-[21px] py-[17px] flex flex-col gap-[6px] justify-between transition-colors"
        >
          <p className="font-jakarta font-semibold text-[#0e1d21] text-[13px]">
            Direktori Induk Pegawai Organik &amp; PPNPN BPS Kabupaten Bangka Barat (NIP, Jabatan,
            Golongan, Pendidikan)
          </p>
          <p className="font-fira text-[#546a70] text-[10px] break-all">
            docs.google.com/spreadsheets/d/1ZhZBNB4kKd0xv_wTXqXKJJnERzVnF1VlIcmq8YLcuEI/htmlembed
          </p>
        </a>
      </div>
    </SubpageLayout>
  );
}
