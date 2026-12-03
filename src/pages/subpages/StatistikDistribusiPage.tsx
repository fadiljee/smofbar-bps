import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  Database,
  FileSpreadsheet,
  Layers,
  Pause,
  Play,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { SubpageLayout } from '../../components';
import { DokumentasiSlideArtwork } from '../../components/distribusi/DokumentasiSlideArtwork';
import { InflasiSlideArtwork } from '../../components/distribusi/InflasiSlideArtwork';
import { DOKUMENTASI_SLIDES, INFLASI_SLIDES } from '../../data/distribusiData';
import { useAutoSlide } from '../../hooks';
import { PageNavigationProps } from '../../types';

export function StatistikDistribusiPage(props: PageNavigationProps) {
  const docSlider = useAutoSlide({
    total: DOKUMENTASI_SLIDES.length,
    intervalMs: 4500,
  });

  const inflasiSlider = useAutoSlide({
    total: INFLASI_SLIDES.length,
    intervalMs: 5200,
  });

  const currentDoc = DOKUMENTASI_SLIDES[docSlider.index] || DOKUMENTASI_SLIDES[0];
  const currentInflasi = INFLASI_SLIDES[inflasiSlider.index] || INFLASI_SLIDES[0];

  const hargaSurveys = [
    {
      code: 'SHPed',
      title: 'Survei Harga Pedesaan',
      desc: 'Pemantauan harga produsen pertanian & konsumsi rumah tangga perdesaan.',
      href: 'https://webentry.bps.go.id',
    },
    {
      code: 'SHPB',
      title: 'Perdagangan Pasar',
      desc: 'Survei harga perdagangan besar & dinamika pasokan komoditas pasar daerah.',
      href: 'https://webentry.bps.go.id',
    },
    {
      code: 'SHK',
      title: 'Konsumen',
      desc: 'Survei harga konsumen bulanan penyusun indikator inflasi daerah.',
      href: 'https://shk.bps.go.id/site/index',
    },
    {
      code: 'SHP',
      title: 'Harga Produsen',
      desc: 'Survei harga tingkat produsen lintas sektor komoditas utama.',
      href: 'https://webentry.bps.go.id',
    },
  ];

  return (
    <SubpageLayout
      pageId="06"
      badgeText="BERANDA / MORE / STATISTIK DISTRIBUSI  |  BRS, 3 SUBFUNGSI, SAMPEL, ANGGARAN, DOKUMENTASI & INFLASI"
      title="Statistik Distribusi"
      subtitle="Tim Statistik Distribusi: Diah Novita Sari, S.Tr.Stat  |  Muhammad Sefta Aquinaldo Muslimin, A.Md.  |  Aldi Rochman Nulkarim, S.Tr.Stat."
      {...props}
    >
      {/* SECTION 01 (DI ATAS): Berita Rilis Statistik (BRS) — Jadwal Piket Petugas */}
      <div
        className="bg-[#0c343d] border border-[#245866] rounded-[16px] w-full p-6 sm:px-[30px] sm:py-[26px] flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden shadow-sm"
        data-node-id="1:739-brs"
      >
        <div className="flex items-start gap-4">
          <div className="size-12 rounded-[12px] bg-[#134f5c] border border-[#facc15]/40 flex items-center justify-center shrink-0 mt-0.5">
            <CalendarClock className="size-6 text-[#facc15]" />
          </div>
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-fira font-bold text-[10.5px] text-[#facc15] tracking-wider uppercase">
                SEKSI 01 / BERITA RILIS STATISTIK (BRS)
              </span>
              <span className="bg-[#103e4a] border border-[#2b6b79] text-[#c2d8dc] font-fira text-[10px] px-2 py-0.5 rounded">
                SPREADSHEET TERPADU
              </span>
            </div>
            <h2 className="font-jakarta font-extrabold text-[22px] sm:text-[24px] text-[#f8faf9] tracking-tight">
              Berita Rilis Statistik
            </h2>
            <p className="font-jakarta text-[14px] text-[#c2d8dc] max-w-2xl leading-relaxed">
              Koordinasi jadwal piket petugas layanan rilis, pemantauan publikasi indikator
              strategis, dan kesiapan diseminasi Berita Resmi Statistik BPS Kabupaten Bangka Barat.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <a
            href="https://docs.google.com/spreadsheets/"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#facc15] hover:bg-[#fde047] text-[#0c343d] min-h-[48px] px-5 py-3 rounded-[10px] font-jakarta font-extrabold text-[13.5px] flex items-center justify-center gap-2.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
          >
            <FileSpreadsheet className="size-4 text-[#0c343d] shrink-0" />
            <span>Jadwal Piket Petugas</span>
            <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* SECTION 02: 3 Subfungsi Utama Statistik Distribusi */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[16px] w-full p-6 sm:px-[29px] sm:py-[26px] flex flex-col gap-[20px] shadow-2xs"
        data-node-id="1:739"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#eef3f1] pb-4">
          <div className="space-y-1">
            <p className="font-fira font-bold text-[#134f5c] text-[11px] tracking-wide">
              STATISTIK DISTRIBUSI &nbsp;|&nbsp; STATISTIK HARGA &nbsp;|&nbsp; STATISTIK KEUANGAN,
              TEKNOLOGI INFORMASI &amp; PARIWISATA
            </p>
            <h3 className="font-jakarta font-extrabold text-[#0e1d21] text-[20px]">
              Portal Aplikasi Entri &amp; Survei Terpadu (3 Subfungsi)
            </h3>
          </div>
          <span className="self-start sm:self-auto bg-[#eef3f1] border border-[#d6e0de] text-[#134f5c] font-fira font-bold text-[10.5px] px-3 py-1 rounded-full">
            6 KANAL SURVEI AKTIF
          </span>
        </div>

        {/* Bento 3-Column Subfunction Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Subfungsi 1: Statistik Distribusi (3 Col) */}
          <div className="lg:col-span-3 bg-[#f7f9f8] border border-[#d6e0de] rounded-[14px] p-5 flex flex-col gap-3.5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-fira font-bold text-[10px] text-[#134f5c] bg-white border border-[#d6e0de] px-2.5 py-1 rounded-[6px]">
                  01 / DISTRIBUSI (1 SURVEI)
                </span>
                <Database className="size-4 text-[#134f5c]" />
              </div>
              <div>
                <h4 className="font-jakarta font-extrabold text-[17px] text-[#0e1d21]">
                  Statistik Distribusi
                </h4>
                <p className="font-jakarta text-[12.5px] text-[#3d5258] mt-1 leading-relaxed">
                  Pengolahan data angkutan, logistik, dan arus distribusi perdagangan wilayah.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#e2eae8] flex-1 flex flex-col">
              <a
                href="https://webentry.bps.go.id"
                target="_blank"
                rel="noreferrer"
                className="group flex-1 bg-white hover:bg-[#134f5c] border border-[#d6e0de] hover:border-[#134f5c] rounded-[12px] p-4 flex flex-col justify-between gap-3.5 transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-fira font-bold text-[10px] text-[#134f5c] group-hover:text-[#facc15] bg-[#eef3f1] group-hover:bg-[#0c343d] px-2.5 py-0.5 rounded transition-colors">
                      FAX-AL
                    </span>
                    <span className="font-fira text-[10px] text-[#546a70] group-hover:text-[#c2d8dc] transition-colors">
                      WEBENTRY BPS
                    </span>
                  </div>
                  <div>
                    <p className="font-jakarta font-extrabold text-[15px] text-[#0e1d21] group-hover:text-white transition-colors">
                      Entri FAX-AL
                    </p>
                    <p className="font-jakarta text-[12px] text-[#546a70] group-hover:text-[#c2d8dc] mt-1 leading-relaxed transition-colors">
                      Kompilasi data angkutan laut, aktivitas bongkar muat pelabuhan, dan arus
                      distribusi barang antarwilayah.
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="font-fira text-[10px] bg-[#f7f9f8] group-hover:bg-[#0c343d]/80 text-[#3d5258] group-hover:text-[#c2d8dc] border border-[#e2eae8] group-hover:border-[#245866] px-2 py-0.5 rounded transition-colors">
                      Angkutan &amp; Logistik
                    </span>
                    <span className="font-fira text-[10px] bg-[#f7f9f8] group-hover:bg-[#0c343d]/80 text-[#3d5258] group-hover:text-[#c2d8dc] border border-[#e2eae8] group-hover:border-[#245866] px-2 py-0.5 rounded transition-colors">
                      Rutin Bulanan
                    </span>
                  </div>

                  <div className="bg-[#134f5c] group-hover:bg-[#0c343d] text-white w-full min-h-[42px] px-3.5 py-2.5 rounded-[9px] font-jakarta font-bold text-[12.5px] flex items-center justify-between transition-colors">
                    <span className="flex items-center gap-2">
                      <BarChart3 className="size-4 text-[#facc15] shrink-0" />
                      <span>Buka Entri RAX-AL</span>
                    </span>
                    <ArrowRight className="size-4 text-[#facc15] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Subfungsi 2: Statistik Harga (6 Col - 4 Isian) */}
          <div className="lg:col-span-6 bg-[#f7f9f8] border border-[#d6e0de] rounded-[14px] p-5 flex flex-col gap-3.5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-fira font-bold text-[10px] text-[#134f5c] bg-white border border-[#d6e0de] px-2.5 py-1 rounded-[6px]">
                  02 / HARGA (4 SURVEI)
                </span>
                <TrendingUp className="size-4 text-[#134f5c] shrink-0" />
              </div>
              <div>
                <h4 className="font-jakarta font-extrabold text-[17px] text-[#0e1d21]">
                  Statistik Harga
                </h4>
                <p className="font-jakarta text-[12.5px] text-[#3d5258] mt-1 leading-relaxed">
                  Pemantauan berkala indeks harga perdesaan, pasar, konsumen, dan produsen.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#e2eae8] flex-1">
              {hargaSurveys.map((srv) => (
                <a
                  key={srv.title}
                  href={srv.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-white hover:bg-[#134f5c] border border-[#d6e0de] hover:border-[#134f5c] rounded-[11px] p-4 flex flex-col justify-between gap-2.5 transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-fira font-bold text-[10px] text-[#134f5c] group-hover:text-[#facc15] bg-[#eef3f1] group-hover:bg-[#0c343d] px-2.5 py-0.5 rounded transition-colors">
                      {srv.code}
                    </span>
                    <ArrowUpRight className="size-3.5 text-[#546a70] group-hover:text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div>
                    <p className="font-jakarta font-bold text-[14px] text-[#0e1d21] group-hover:text-white transition-colors">
                      {srv.title}
                    </p>
                    <p className="font-jakarta text-[11.5px] text-[#546a70] group-hover:text-[#c2d8dc] line-clamp-2 mt-1 leading-relaxed transition-colors">
                      {srv.desc}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Subfungsi 3: Statistik Keuangan, Teknologi Informasi dan Pariwisata (3 Col) */}
          <div className="lg:col-span-3 bg-[#e7f0e4] border border-[#c5d9bf] rounded-[14px] p-5 flex flex-col gap-3.5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-fira font-bold text-[10px] text-[#0c343d] bg-white/90 border border-[#c5d9bf] px-2.5 py-1 rounded-[6px]">
                  03 / KTIP (1 SURVEI)
                </span>
                <Building2 className="size-4 text-[#0c343d]" />
              </div>
              <div>
                <h4 className="font-jakarta font-extrabold text-[16px] text-[#0e1d21] leading-snug">
                  Statistik Keuangan, Teknologi Informasi dan Pariwisata
                </h4>
                <p className="font-jakarta text-[12.5px] text-[#354b45] mt-1 leading-relaxed">
                  Pemantauan tingkat penghunian kamar hotel &amp; jasa akomodasi daerah.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#c5d9bf] flex-1 flex flex-col">
              <a
                href="https://webentry.bps.go.id"
                target="_blank"
                rel="noreferrer"
                className="group flex-1 bg-white/95 hover:bg-[#0c343d] border border-[#c5d9bf] hover:border-[#0c343d] rounded-[12px] p-4 flex flex-col justify-between gap-3.5 transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-fira font-bold text-[10px] text-[#0c343d] group-hover:text-[#facc15] bg-[#e7f0e4] group-hover:bg-[#134f5c] px-2.5 py-0.5 rounded transition-colors">
                      VHTS
                    </span>
                    <span className="font-fira text-[10px] text-[#546a70] group-hover:text-[#c2d8dc] transition-colors">
                      WEBENTRY BPS
                    </span>
                  </div>
                  <div>
                    <p className="font-jakarta font-extrabold text-[14.5px] text-[#0e1d21] group-hover:text-white leading-snug transition-colors">
                      Survei Jasa Akomodasi Bulanan (VHTS)
                    </p>
                    <p className="font-jakarta text-[12px] text-[#546a70] group-hover:text-[#c2d8dc] mt-1 leading-relaxed transition-colors">
                      Pendataan Tingkat Penghunian Kamar (TPK) hotel, jumlah tamu menginap, dan
                      rata-rata lama menginap.
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="font-fira text-[10px] bg-[#f4f8f2] group-hover:bg-[#134f5c]/80 text-[#354b45] group-hover:text-[#c2d8dc] border border-[#d5e4d0] group-hover:border-[#245866] px-2 py-0.5 rounded transition-colors">
                      TPK Hotel
                    </span>
                    <span className="font-fira text-[10px] bg-[#f4f8f2] group-hover:bg-[#134f5c]/80 text-[#354b45] group-hover:text-[#c2d8dc] border border-[#d5e4d0] group-hover:border-[#245866] px-2 py-0.5 rounded transition-colors">
                      Rutin Bulanan
                    </span>
                  </div>

                  <div className="bg-[#0c343d] group-hover:bg-[#134f5c] text-white w-full min-h-[42px] px-3.5 py-2.5 rounded-[9px] font-jakarta font-bold text-[12.5px] flex items-center justify-between gap-2 transition-colors">
                    <span className="truncate">Buka Survei VHTS</span>
                    <ArrowRight className="size-4 text-[#facc15] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 03: Kendali Operasional (Alokasi Sampel & Anggaran Distribusi) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full" data-node-id="1:770-ops">
        {/* Card 1: Alokasi Sampel */}
        <div className="bg-white border border-[#d6e0de] rounded-[16px] p-[25px] flex flex-col justify-between gap-5 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-fira font-bold text-[#134f5c] text-[10.5px]">
                OPERASIONAL 01 / MANAJEMEN SAMPEL
              </span>
              <div className="size-9 rounded-[9px] bg-[#eef3f1] border border-[#d6e0de] text-[#134f5c] flex items-center justify-center">
                <Layers className="size-4.5" />
              </div>
            </div>
            <h3 className="font-jakarta font-extrabold text-[#0e1d21] text-[21px]">
              Alokasi Sampel
            </h3>
            <p className="font-jakarta font-normal text-[#3d5258] text-[13.5px] leading-relaxed">
              Distribusi beban tugas pencacahan, daftar direktori sampel responden pasar/perusahaan,
              dan cakupan wilayah tugas tim Statistik Distribusi.
            </p>
          </div>

          <a
            href="https://docs.google.com/spreadsheets/"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#134f5c] hover:bg-[#0c343d] text-white min-h-[46px] rounded-[10px] px-5 py-3 font-jakarta font-bold text-[13.5px] flex items-center justify-between transition-colors"
          >
            <span>Buka Spreadsheet Alokasi Sampel</span>
            <ArrowUpRight className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Card 2: Anggaran Distribusi */}
        <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[16px] p-[25px] flex flex-col justify-between gap-5 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-fira font-bold text-[#134f5c] text-[10.5px]">
                OPERASIONAL 02 / ANGGARAN &amp; RPD
              </span>
              <div className="size-9 rounded-[9px] bg-white border border-[#c5d9bf] text-[#0c343d] flex items-center justify-center">
                <Wallet className="size-4.5" />
              </div>
            </div>
            <h3 className="font-jakarta font-extrabold text-[#0e1d21] text-[21px]">
              Anggaran Distribusi
            </h3>
            <p className="font-jakarta font-normal text-[#354b45] text-[13.5px] leading-relaxed">
              Monitoring realisasi anggaran fungsi distribusi, Rencana Penarikan Dana (RPD), serta
              alokasi belanja perjalanan dinas dan honorarium kegiatan.
            </p>
          </div>

          <a
            href="https://docs.google.com/spreadsheets/"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#0c343d] hover:bg-[#134f5c] text-white min-h-[46px] rounded-[10px] px-5 py-3 font-jakarta font-bold text-[13.5px] flex items-center justify-between transition-colors"
          >
            <span>Buka Monitoring Anggaran Distribusi</span>
            <ArrowUpRight className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* SECTION 04: 2 Auto-Sliding Showcases (Dokumentasi Foto & Inflasi Bangka Barat) */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-[20px] w-full" data-node-id="1:770-carousels">
        {/* Carousel 1: Dokumentasi Kegiatan (Auto-Slide) */}
        <div className="bg-white border border-[#d6e0de] rounded-[16px] p-5 sm:p-[24px] flex flex-col gap-4 shadow-2xs">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-fira font-bold text-[#134f5c] text-[10.5px]">
                GALERI VISUAL / AUTO-SLIDER
              </p>
              <h3 className="font-jakarta font-extrabold text-[#0e1d21] text-[20px]">
                Dokumentasi Kegiatan Distribusi
              </h3>
            </div>
            <a
              href="https://drive.google.com/"
              target="_blank"
              rel="noreferrer"
              className="group bg-[#eef3f1] hover:bg-[#134f5c] border border-[#d6e0de] text-[#0e1d21] hover:text-white rounded-[8px] px-3 py-1.5 font-jakarta font-bold text-[12px] flex items-center gap-1.5 transition-colors"
            >
              <span>Folder Drive</span>
              <ArrowUpRight className="size-3.5 text-[#134f5c] group-hover:text-[#facc15]" />
            </a>
          </div>

          {/* Photo Viewport */}
          <div className="border border-[#d6e0de] h-[290px] sm:h-[310px] rounded-[12px] w-full overflow-hidden relative">
            <DokumentasiSlideArtwork slide={currentDoc} />
          </div>

          {/* Carousel Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5">
              {DOKUMENTASI_SLIDES.map((s, idx) => {
                const active = idx === docSlider.index;
                return (
                  <button
                    key={s.id}
                    onClick={() => docSlider.setIndex(idx)}
                    className={`${
                      active
                        ? 'bg-[#0c343d] text-[#facc15] font-bold w-8'
                        : 'bg-[#eef3f1] hover:bg-[#dce6e3] text-[#3d5258] font-medium w-7'
                    } h-7 rounded-[6px] font-fira text-[11px] flex items-center justify-center cursor-pointer transition-all`}
                  >
                    {s.id}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={docSlider.prev}
                aria-label="Foto Sebelumnya"
                className="bg-[#eef3f1] hover:bg-[#dce6e3] border border-[#d6e0de] size-8 rounded-[8px] flex items-center justify-center text-[#0e1d21] cursor-pointer transition-colors"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                onClick={docSlider.next}
                className="group bg-[#134f5c] hover:bg-[#0c343d] text-white h-8 px-3 rounded-[8px] font-jakarta font-bold text-[12px] flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>Foto Berikutnya</span>
                <ChevronRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
              <button
                onClick={docSlider.togglePause}
                className="bg-white hover:bg-[#eef3f1] border border-[#134f5c]/35 h-8 px-2.5 rounded-full font-fira font-bold text-[#134f5c] text-[10px] flex items-center gap-1 cursor-pointer transition-colors"
              >
                {docSlider.paused ? (
                  <>
                    <Play className="size-2.5 fill-current" />
                    <span>Putar</span>
                  </>
                ) : (
                  <>
                    <Pause className="size-2.5 fill-current" />
                    <span>Jeda</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Carousel 2: Inflasi Bangka Barat (Auto-Slide) */}
        <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[16px] p-5 sm:p-[24px] flex flex-col gap-4 shadow-2xs">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-fira font-bold text-[#134f5c] text-[10.5px]">
                INDIKATOR HARGA DAERAH / AUTO-SLIDER
              </p>
              <h3 className="font-jakarta font-extrabold text-[#0e1d21] text-[20px]">
                Inflasi &amp; Perkembangan Harga
              </h3>
            </div>
            <a
              href="https://bangkabaratkab.bps.go.id"
              target="_blank"
              rel="noreferrer"
              className="group bg-white hover:bg-[#0c343d] border border-[#c5d9bf] text-[#0c343d] hover:text-white rounded-[8px] px-3 py-1.5 font-jakarta font-bold text-[12px] flex items-center gap-1.5 transition-colors"
            >
              <span>Data BRS Inflasi</span>
              <ArrowUpRight className="size-3.5 text-[#134f5c] group-hover:text-[#facc15]" />
            </a>
          </div>

          {/* Inflasi Slide Viewport */}
          <div className="border border-[#c5d9bf] h-[290px] sm:h-[310px] rounded-[12px] w-full overflow-hidden relative">
            <InflasiSlideArtwork slide={currentInflasi} />
          </div>

          {/* Carousel Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5">
              {INFLASI_SLIDES.map((s, idx) => {
                const active = idx === inflasiSlider.index;
                return (
                  <button
                    key={s.id}
                    onClick={() => inflasiSlider.setIndex(idx)}
                    className={`${
                      active
                        ? 'bg-[#0c343d] text-[#facc15] font-bold w-8'
                        : 'bg-white/80 hover:bg-white text-[#3d5258] font-medium w-7'
                    } h-7 rounded-[6px] font-fira text-[11px] flex items-center justify-center cursor-pointer transition-all`}
                  >
                    {s.id}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={inflasiSlider.prev}
                aria-label="Slide Inflasi Sebelumnya"
                className="bg-white hover:bg-[#f7f9f8] border border-[#c5d9bf] size-8 rounded-[8px] flex items-center justify-center text-[#0e1d21] cursor-pointer transition-colors"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                onClick={inflasiSlider.next}
                className="group bg-[#0c343d] hover:bg-[#134f5c] text-white h-8 px-3 rounded-[8px] font-jakarta font-bold text-[12px] flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>Slide Berikutnya</span>
                <ChevronRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
              <button
                onClick={inflasiSlider.togglePause}
                className="bg-white hover:bg-[#f7f9f8] border border-[#0c343d]/35 h-8 px-2.5 rounded-full font-fira font-bold text-[#0c343d] text-[10px] flex items-center gap-1 cursor-pointer transition-colors"
              >
                {inflasiSlider.paused ? (
                  <>
                    <Play className="size-2.5 fill-current" />
                    <span>Putar</span>
                  </>
                ) : (
                  <>
                    <Pause className="size-2.5 fill-current" />
                    <span>Jeda</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </SubpageLayout>
  );
}
