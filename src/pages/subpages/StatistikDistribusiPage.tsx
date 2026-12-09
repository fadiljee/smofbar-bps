import React from 'react';
import {
  ArrowUpRight,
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

const HARGA_SURVEYS = [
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

  return (
    <SubpageLayout
      pageId="06"
      badgeText="BERANDA / MORE / STATISTIK DISTRIBUSI  |  BRS, 3 SUBFUNGSI, SAMPEL, ANGGARAN, DOKUMENTASI & INFLASI"
      title="Statistik Distribusi"
      subtitle="Tim Statistik Distribusi: Diah Novita Sari, S.Tr.Stat  |  Muhammad Sefta Aquinaldo Muslimin, A.Md.  |  Aldi Rochman Nulkarim, S.Tr.Stat."
      {...props}
    >
      {/* SECTION 01: Berita Rilis Statistik (BRS) - Grounded Sage Strip */}
      <div
        className="bg-[#DDF1EC] border border-[#4DB6AC] rounded-[28px] shadow-sm ring-1 ring-black/5 w-full p-5 sm:px-[28px] sm:py-[22px] flex flex-col lg:flex-row lg:items-center justify-between gap-5"
        data-node-id="1:739-brs"
      >
        <div className="flex items-start gap-4">
          <div className="size-11 rounded-[20px] bg-white border border-[#4DB6AC] flex items-center justify-center shrink-0 mt-0.5 text-[#1C1C1C]">
            <CalendarClock className="size-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="font-fira font-bold text-[10.5px] text-[#1C1C1C] tracking-wider uppercase">
              BERITA RILIS STATISTIK (BRS)
            </p>
            <h2 className="font-jakarta font-extrabold text-[21px] sm:text-[23px] text-[#1C1C1C] tracking-tight">
              Berita Rilis Statistik
            </h2>
            <p className="font-jakarta text-[13.5px] text-[#3D3D3D] max-w-2xl leading-relaxed">
              Koordinasi jadwal piket petugas layanan rilis, pemantauan publikasi indikator
              strategis, dan kesiapan diseminasi Berita Resmi Statistik BPS Kabupaten Bangka Barat.
            </p>
          </div>
        </div>

        <a
          href="https://docs.google.com/spreadsheets/"
          target="_blank"
          rel="noreferrer"
          className="group bg-[#1C1C1C] hover:bg-[#0F9D8A] text-white min-h-[46px] px-5 py-2.5 rounded-xl font-jakarta font-bold text-[13.5px] inline-flex items-center justify-center gap-2.5 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1C1C1C]"
        >
          <FileSpreadsheet className="size-4 text-[#86CDB9] shrink-0" aria-hidden="true" />
          <span>Jadwal Piket Petugas</span>
          <ArrowUpRight
            className="size-4 text-[#86CDB9] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>

      {/* SECTION 02: 3 Subfungsi Utama (Unified 12-Col Hairline-Divided Directory) */}
      <div
        className="bg-white border border-[#E6E6E6] rounded-[28px] shadow-sm ring-1 ring-black/5 w-full overflow-hidden"
        data-node-id="1:739"
      >
        <div className="px-5 sm:px-7 py-4 border-b border-[#E6E6E6] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <p className="font-fira font-bold text-[#0F9D8A] text-[10.5px] tracking-wide uppercase">
              3 SUBFUNGSI STATISTIK DISTRIBUSI
            </p>
            <h2 className="font-jakarta font-extrabold text-[#1C1C1C] text-[20px]">
              Portal Aplikasi Entri &amp; Survei
            </h2>
          </div>
          <span className="font-fira font-bold text-[11px] text-[#3D3D3D] tabular-nums">
            6 kanal aktif
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E6E6E6]">
          {/* Col 1: Statistik Distribusi */}
          <div className="lg:col-span-3 flex flex-col">
            <div className="p-5 border-b border-[#F0F0F0] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-fira font-bold text-[10px] text-[#0F9D8A] uppercase">
                  01 / DISTRIBUSI
                </span>
                <Database className="size-4 text-[#0F9D8A]" aria-hidden="true" />
              </div>
              <h3 className="font-jakarta font-extrabold text-[17px] text-[#1C1C1C]">
                Statistik Distribusi
              </h3>
              <p className="font-jakarta text-[12.5px] text-[#3D3D3D] leading-relaxed">
                Pengolahan data angkutan, logistik, dan arus distribusi perdagangan wilayah.
              </p>
            </div>

            <a
              href="https://webentry.bps.go.id"
              target="_blank"
              rel="noreferrer"
              className="group flex-1 p-5 bg-[#F5F5F5] hover:bg-[#0F9D8A] flex flex-col justify-between gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F9D8A]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-fira font-bold text-[10.5px] text-[#0F9D8A] group-hover:text-[#86CDB9] transition-colors">
                    FAX-AL / WEBENTRY BPS
                  </span>
                  <ArrowUpRight
                    className="size-4 text-[#3D3D3D] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#86CDB9] transition-all duration-150"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-jakarta font-extrabold text-[16px] text-[#1C1C1C] group-hover:text-white transition-colors">
                  Entri FAX-AL
                </p>
                <p className="font-jakarta text-[12.5px] text-[#3D3D3D] group-hover:text-[#DDF1EC] leading-relaxed transition-colors">
                  Kompilasi data angkutan laut, aktivitas bongkar muat pelabuhan, dan arus
                  distribusi barang antarwilayah.
                </p>
              </div>
              <span className="font-fira font-semibold text-[11px] text-[#0F9D8A] group-hover:text-[#86CDB9] transition-colors">
                Angkutan &amp; Logistik • Rutin Bulanan
              </span>
            </a>
          </div>

          {/* Col 2: Statistik Harga (4 Survei) */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="p-5 border-b border-[#F0F0F0] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-fira font-bold text-[10px] text-[#0F9D8A] uppercase">
                  02 / HARGA (4 SURVEI)
                </span>
                <TrendingUp className="size-4 text-[#0F9D8A]" aria-hidden="true" />
              </div>
              <h3 className="font-jakarta font-extrabold text-[17px] text-[#1C1C1C]">
                Statistik Harga
              </h3>
              <p className="font-jakarta text-[12.5px] text-[#3D3D3D] leading-relaxed">
                Pemantauan berkala indeks harga perdesaan, pasar, konsumen, dan produsen.
              </p>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#F0F0F0]">
              {HARGA_SURVEYS.map((srv, idx) => (
                <a
                  key={srv.code}
                  href={srv.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`group p-5 hover:bg-[#0F9D8A] flex flex-col justify-between gap-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F9D8A] ${
                    idx < 2 ? 'sm:border-b sm:border-[#F0F0F0]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-fira font-bold text-[10.5px] text-[#0F9D8A] group-hover:text-[#86CDB9] transition-colors">
                      {srv.code}
                    </span>
                    <ArrowUpRight
                      className="size-4 text-[#3D3D3D] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#86CDB9] transition-all duration-150"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="font-jakarta font-bold text-[14.5px] text-[#1C1C1C] group-hover:text-white transition-colors">
                      {srv.title}
                    </p>
                    <p className="font-jakarta text-[12px] text-[#3D3D3D] group-hover:text-[#DDF1EC] leading-relaxed transition-colors">
                      {srv.desc}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Statistik Keuangan, Teknologi Informasi dan Pariwisata */}
          <div className="lg:col-span-3 flex flex-col">
            <div className="p-5 border-b border-[#F0F0F0] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-fira font-bold text-[10px] text-[#1C1C1C] uppercase">
                  03 / KTIP
                </span>
                <Building2 className="size-4 text-[#1C1C1C]" aria-hidden="true" />
              </div>
              <h3 className="font-jakarta font-extrabold text-[16px] text-[#1C1C1C] leading-snug">
                Statistik Keuangan, Teknologi Informasi dan Pariwisata
              </h3>
              <p className="font-jakarta text-[12.5px] text-[#3D3D3D] leading-relaxed">
                Pemantauan tingkat penghunian kamar hotel &amp; jasa akomodasi daerah.
              </p>
            </div>

            <a
              href="https://webentry.bps.go.id"
              target="_blank"
              rel="noreferrer"
              className="group flex-1 p-5 bg-[#DDF1EC]/70 hover:bg-[#1C1C1C] flex flex-col justify-between gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1C1C1C]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-fira font-bold text-[10.5px] text-[#1C1C1C] group-hover:text-[#86CDB9] transition-colors">
                    VHTS / WEBENTRY BPS
                  </span>
                  <ArrowUpRight
                    className="size-4 text-[#1C1C1C] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#86CDB9] transition-all duration-150"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-jakarta font-extrabold text-[15.5px] text-[#1C1C1C] group-hover:text-white leading-snug transition-colors">
                  Survei Jasa Akomodasi Bulanan (VHTS)
                </p>
                <p className="font-jakarta text-[12.5px] text-[#3D3D3D] group-hover:text-[#DDF1EC] leading-relaxed transition-colors">
                  Pendataan Tingkat Penghunian Kamar (TPK) hotel, jumlah tamu menginap, dan
                  rata-rata lama menginap.
                </p>
              </div>
              <span className="font-fira font-semibold text-[11px] text-[#1C1C1C] group-hover:text-[#86CDB9] transition-colors">
                TPK Hotel • Rutin Bulanan
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* SECTION 03: Kendali Operasional (Unified 2-Col Panel) */}
      <div
        className="bg-white border border-[#E6E6E6] rounded-[28px] shadow-sm ring-1 ring-black/5 w-full overflow-hidden grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#E6E6E6]"
        data-node-id="1:770-ops"
      >
        {/* Alokasi Sampel */}
        <div className="p-6 flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-fira font-bold text-[#0F9D8A] text-[10.5px]">
                OPERASIONAL 01 / MANAJEMEN SAMPEL
              </span>
              <Layers className="size-4.5 text-[#0F9D8A]" aria-hidden="true" />
            </div>
            <h2 className="font-jakarta font-extrabold text-[#1C1C1C] text-[20px]">
              Alokasi Sampel
            </h2>
            <p className="font-jakarta font-normal text-[#3D3D3D] text-[13.5px] leading-relaxed">
              Distribusi beban tugas pencacahan, daftar direktori sampel responden pasar/perusahaan,
              dan cakupan wilayah tugas tim Statistik Distribusi.
            </p>
          </div>

          <a
            href="https://docs.google.com/spreadsheets/"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#0F9D8A] hover:bg-[#1C1C1C] text-white min-h-[44px] rounded-xl px-4 py-2.5 font-jakarta font-bold text-[13px] flex items-center justify-between transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F9D8A]"
          >
            <span>Buka Spreadsheet Alokasi Sampel</span>
            <ArrowUpRight
              className="size-4 text-[#86CDB9] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Anggaran Distribusi */}
        <div className="p-6 bg-[#F5F5F5] flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-fira font-bold text-[#1C1C1C] text-[10.5px]">
                OPERASIONAL 02 / ANGGARAN &amp; RPD
              </span>
              <Wallet className="size-4.5 text-[#1C1C1C]" aria-hidden="true" />
            </div>
            <h2 className="font-jakarta font-extrabold text-[#1C1C1C] text-[20px]">
              Anggaran Distribusi
            </h2>
            <p className="font-jakarta font-normal text-[#3D3D3D] text-[13.5px] leading-relaxed">
              Monitoring realisasi anggaran fungsi distribusi, Rencana Penarikan Dana (RPD), serta
              alokasi belanja perjalanan dinas dan honorarium kegiatan.
            </p>
          </div>

          <a
            href="https://docs.google.com/spreadsheets/"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#1C1C1C] hover:bg-[#0F9D8A] text-white min-h-[44px] rounded-xl px-4 py-2.5 font-jakarta font-bold text-[13px] flex items-center justify-between transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1C1C1C]"
          >
            <span>Buka Monitoring Anggaran Distribusi</span>
            <ArrowUpRight
              className="size-4 text-[#86CDB9] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* SECTION 04: 2 Auto-Sliding Showcases (Dokumentasi Lapangan & Inflasi Bangka Barat) */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-[20px] w-full" data-node-id="1:770-carousels">
        {/* Carousel 1: Dokumentasi Kegiatan */}
        <div className="bg-white border border-[#E6E6E6] rounded-[28px] shadow-sm ring-1 ring-black/5 p-5 sm:p-[22px] flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-fira font-bold text-[#0F9D8A] text-[10.5px]">
                DOKUMENTASI LAPANGAN
              </p>
              <h2 className="font-jakarta font-extrabold text-[#1C1C1C] text-[20px]">
                Dokumentasi Kegiatan Distribusi
              </h2>
            </div>
            <a
              href="https://drive.google.com/"
              target="_blank"
              rel="noreferrer"
              className="group bg-[#F0F0F0] hover:bg-[#0F9D8A] border border-[#E6E6E6] text-[#1C1C1C] hover:text-white min-h-[38px] rounded-xl px-3 py-1.5 font-jakarta font-bold text-[12px] flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A]"
            >
              <span>Folder Drive</span>
              <ArrowUpRight
                className="size-3.5 text-[#0F9D8A] group-hover:text-[#86CDB9]"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="border border-[#E6E6E6] h-[290px] sm:h-[310px] rounded-[20px] w-full overflow-hidden relative">
            <DokumentasiSlideArtwork slide={currentDoc} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Pilih slide dokumentasi kegiatan"
            >
              {DOKUMENTASI_SLIDES.map((s, idx) => {
                const active = idx === docSlider.index;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Dokumentasi ${s.id}: ${s.title}`}
                    onClick={() => docSlider.setIndex(idx)}
                    className={`${
                      active
                        ? 'bg-[#1C1C1C] text-[#86CDB9] font-bold'
                        : 'bg-[#F0F0F0] hover:bg-[#DDF1EC] text-[#3D3D3D] font-medium'
                    } min-h-[36px] min-w-[36px] rounded-xl font-fira text-[11px] tabular-nums flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A]`}
                  >
                    {s.id}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={docSlider.prev}
                aria-label="Foto Sebelumnya"
                className="bg-[#F0F0F0] hover:bg-[#DDF1EC] border border-[#E6E6E6] min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-[#1C1C1C] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A]"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={docSlider.next}
                className="group bg-[#0F9D8A] hover:bg-[#1C1C1C] text-white min-h-[40px] px-3.5 rounded-xl font-jakarta font-bold text-[12px] flex items-center gap-1 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F9D8A]"
              >
                <span>Berikutnya</span>
                <ChevronRight
                  className="size-3.5 text-[#86CDB9] transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={docSlider.togglePause}
                aria-label={docSlider.paused ? 'Putar slide dokumentasi' : 'Jeda slide dokumentasi'}
                className="bg-white hover:bg-[#F0F0F0] border border-[#9B9B9B] min-h-[40px] px-3 rounded-xl font-fira font-bold text-[#0F9D8A] text-[11px] flex items-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A]"
              >
                {docSlider.paused ? (
                  <>
                    <Play className="size-3 fill-current" aria-hidden="true" />
                    <span>Putar</span>
                  </>
                ) : (
                  <>
                    <Pause className="size-3 fill-current" aria-hidden="true" />
                    <span>Jeda</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Carousel 2: Inflasi Bangka Barat */}
        <div className="bg-[#DDF1EC] border border-[#4DB6AC] rounded-[28px] shadow-sm ring-1 ring-black/5 p-5 sm:p-[22px] flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-fira font-bold text-[#1C1C1C] text-[10.5px]">
                INDIKATOR HARGA DAERAH
              </p>
              <h2 className="font-jakarta font-extrabold text-[#1C1C1C] text-[20px]">
                Inflasi &amp; Perkembangan Harga
              </h2>
            </div>
            <a
              href="https://bangkabaratkab.bps.go.id"
              target="_blank"
              rel="noreferrer"
              className="group bg-white hover:bg-[#1C1C1C] border border-[#4DB6AC] text-[#1C1C1C] hover:text-white min-h-[38px] rounded-xl px-3 py-1.5 font-jakarta font-bold text-[12px] flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1C1C]"
            >
              <span>Data BRS Inflasi</span>
              <ArrowUpRight
                className="size-3.5 text-[#0F9D8A] group-hover:text-[#86CDB9]"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="border border-[#4DB6AC] h-[290px] sm:h-[310px] rounded-[20px] w-full overflow-hidden relative">
            <InflasiSlideArtwork slide={currentInflasi} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Pilih slide indikator inflasi"
            >
              {INFLASI_SLIDES.map((s, idx) => {
                const active = idx === inflasiSlider.index;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Inflasi ${s.id}: ${s.title}`}
                    onClick={() => inflasiSlider.setIndex(idx)}
                    className={`${
                      active
                        ? 'bg-[#1C1C1C] text-[#86CDB9] font-bold'
                        : 'bg-white/85 hover:bg-white text-[#3D3D3D] font-medium'
                    } min-h-[36px] min-w-[36px] rounded-xl font-fira text-[11px] tabular-nums flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1C1C]`}
                  >
                    {s.id}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={inflasiSlider.prev}
                aria-label="Slide Inflasi Sebelumnya"
                className="bg-white hover:bg-[#F5F5F5] border border-[#4DB6AC] min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-[#1C1C1C] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1C1C]"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={inflasiSlider.next}
                className="group bg-[#1C1C1C] hover:bg-[#0F9D8A] text-white min-h-[40px] px-3.5 rounded-xl font-jakarta font-bold text-[12px] flex items-center gap-1 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1C1C1C]"
              >
                <span>Berikutnya</span>
                <ChevronRight
                  className="size-3.5 text-[#86CDB9] transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={inflasiSlider.togglePause}
                aria-label={inflasiSlider.paused ? 'Putar slide inflasi' : 'Jeda slide inflasi'}
                className="bg-white hover:bg-[#F5F5F5] border border-[#9B9B9B] min-h-[40px] px-3 rounded-xl font-fira font-bold text-[#1C1C1C] text-[11px] flex items-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1C1C]"
              >
                {inflasiSlider.paused ? (
                  <>
                    <Play className="size-3 fill-current" aria-hidden="true" />
                    <span>Putar</span>
                  </>
                ) : (
                  <>
                    <Pause className="size-3 fill-current" aria-hidden="true" />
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
