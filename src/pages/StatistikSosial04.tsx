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

export function StatistikSosial04(props: PageProps) {
  return (
    <SubpageLayout
      pageId="04"
      badgeText="BERANDA / STATISTIK SOSIAL  |  SAKERNAS, SUSENAS, PODES & SP2020"
      title="Statistik Sosial"
      subtitle="Tim Statistik Sosial: Kristin Verahditiya, S.Si  |  Hussein Adi P, S.Tr.Stat  |  Monitoring Survei, Dokumentasi & Administrasi Sosial."
      {...props}
    >
      <p className="font-fira font-bold text-[#134f5c] text-[11px]">
        SEKSI 01  /  SURVEI UTAMA STATISTIK SOSIAL (3 SURVEI, 5 TAUTAN)
      </p>

      {/* Row 3 Survei Sosial */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[20px] w-full" data-node-id="1:598">
        {/* Card / Sakernas */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[14px]">
          <p className="font-fira font-bold text-[#134f5c] text-[10px]">
            KETENAGAKERJAAN / SAKERNAS
          </p>
          <h2 className="font-jakarta font-bold text-[#0e1d21] text-[20px]">
            Survei Angkatan Kerja Nasional
          </h2>
          <a
            href="https://webmonitoring.bps.go.id/sak/site/index"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] w-full px-[16px] py-[11px] flex items-center justify-center gap-2 font-jakarta font-bold text-[13px] text-white transition-colors"
          >
            <span>Monitoring (webmonitoring.bps.go.id/sak)</span>
            <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
          <button className="bg-[#eef3f1] hover:bg-[#e1ebe8] border border-[#d6e0de] rounded-[8px] w-full px-[17px] py-[12px] flex items-center justify-center font-jakarta font-semibold text-[#0e1d21] text-[13px] cursor-pointer">
            Dokumentasi Kegiatan (Drive Sakernas)
          </button>
        </div>

        {/* Card / Susenas */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[14px]">
          <p className="font-fira font-bold text-[#134f5c] text-[10px]">
            SOSIAL EKONOMI / SUSENAS
          </p>
          <h2 className="font-jakarta font-bold text-[#0e1d21] text-[20px]">
            Survei Ekonomi Sosial Nasional
          </h2>
          <a
            href="https://webmonitoring.bps.go.id/sen/site/index"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] w-full px-[16px] py-[11px] flex items-center justify-center gap-2 font-jakarta font-bold text-[13px] text-white transition-colors"
          >
            <span>Monitoring (webmonitoring.bps.go.id/sen)</span>
            <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
          <button className="bg-[#eef3f1] hover:bg-[#e1ebe8] border border-[#d6e0de] rounded-[8px] w-full px-[17px] py-[12px] flex items-center justify-center font-jakarta font-semibold text-[#0e1d21] text-[13px] cursor-pointer">
            Dokumentasi Kegiatan (Drive Susenas)
          </button>
        </div>

        {/* Card / Survei Potensi Desa */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[14px]">
          <p className="font-fira font-bold text-[#134f5c] text-[10px]">KEWILAYAHAN / PODES</p>
          <h2 className="font-jakarta font-bold text-[#0e1d21] text-[20px]">
            Survei Potensi Desa
          </h2>
          <button className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] w-full px-[16px] py-[11px] flex items-center justify-center gap-2 font-jakarta font-bold text-[13px] text-white cursor-pointer">
            <span>Dokumentasi Kegiatan (Drive Podes)</span>
            <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      <p className="font-fira font-bold text-[#134f5c] text-[11px]">
        SEKSI 02  /  KINERJA, PERSURATAN &amp; SENSUS PENDUDUK 2020 (3 TAUTAN)
      </p>

      {/* Row Kinerja & SP2020 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[20px] w-full" data-node-id="1:619">
        <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[14px] p-[25px] flex flex-col gap-[14px]">
          <h3 className="font-jakarta font-bold text-[#0e1d21] text-[19px]">
            Kinerja Statistik Sosial
          </h3>
          <a
            href="https://webmonitoring.bps.go.id"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] w-full px-[16px] py-[11px] flex items-center justify-center gap-2 font-jakarta font-bold text-[13px] text-white"
          >
            <span>Monitoring Kegiatan (webmonitoring.bps.go.id)</span>
            <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[14px]">
          <h3 className="font-jakarta font-bold text-[#0e1d21] text-[19px]">Link Nomor Surat</h3>
          <button className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] w-full px-[16px] py-[11px] flex items-center justify-center gap-2 font-jakarta font-bold text-[13px] text-white cursor-pointer">
            <span>Link Nomor Surat (Google Sheets)</span>
            <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[14px]">
          <h3 className="font-jakarta font-bold text-[#0e1d21] text-[19px]">
            Sensus Penduduk 2020
          </h3>
          <a
            href="https://sensus.bps.go.id/main/index/sp2020"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] w-full px-[16px] py-[11px] flex items-center justify-center gap-2 font-jakarta font-bold text-[13px] text-white"
          >
            <span>Dashboard Sensus Penduduk 2020</span>
            <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </SubpageLayout>
  );
}
