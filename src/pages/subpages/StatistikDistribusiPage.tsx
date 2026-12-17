import React, { useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  TrendingUp,
  ArrowUpRight,
  Building2,
  CalendarDays as CalendarClock,
  ChevronLeft,
  ChevronRight,
  Database,
  FileBarChart2 as FileSpreadsheet,
  Layers,
  Wallet,
} from 'lucide-react';
import { ApiLinkButton, SubpageLayout } from '../../components';
import { DokumentasiSlideArtwork } from '../../components/distribusi/DokumentasiSlideArtwork';
import { InflasiSlideArtwork } from '../../components/distribusi/InflasiSlideArtwork';
import { DOKUMENTASI_SLIDES, INFLASI_SLIDES } from '../../data/distribusiData';
import { useApiQuery, useAutoSlide } from '../../hooks';
import { getCardMeta, resolvePageCards } from '../../lib/pageCards';
import { ApiPageDetail, ApiSlide, PageNavigationProps } from '../../types';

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
  const pageRes = useApiQuery<ApiPageDetail>('/api/pages/statistik-distribusi');
  const docSlidesRes = useApiQuery<{ data: ApiSlide[] }>('/api/slides?context=distribusi_dokumentasi');
  const inflasiSlidesRes = useApiQuery<{ data: ApiSlide[] }>('/api/slides?context=distribusi_inflasi');

  const apiDocSlides = useMemo(
    () => (docSlidesRes.data?.data ?? []).filter((s) => s.is_active !== false),
    [docSlidesRes.data]
  );
  const apiInflasiSlides = useMemo(
    () => (inflasiSlidesRes.data?.data ?? []).filter((s) => s.is_active !== false),
    [inflasiSlidesRes.data]
  );

  const docSlidesLoaded = docSlidesRes.data !== null && !docSlidesRes.error;
  const inflasiSlidesLoaded = inflasiSlidesRes.data !== null && !inflasiSlidesRes.error;
  const pageLoaded = pageRes.data !== null && !pageRes.error;

  const docCount = apiDocSlides.length > 0 ? apiDocSlides.length : docSlidesLoaded ? 0 : DOKUMENTASI_SLIDES.length;
  const inflasiCount = apiInflasiSlides.length > 0 ? apiInflasiSlides.length : inflasiSlidesLoaded ? 0 : INFLASI_SLIDES.length;

  const docSlider = useAutoSlide({
    total: Math.max(docCount, 1),
    intervalMs: 4500,
  });

  const inflasiSlider = useAutoSlide({
    total: Math.max(inflasiCount, 1),
    intervalMs: 5200,
  });

  const safeDocIndex = docCount > 0 && docSlider.index < docCount ? docSlider.index : 0;
  const safeInflasiIndex = inflasiCount > 0 && inflasiSlider.index < inflasiCount ? inflasiSlider.index : 0;

  const currentApiDoc = apiDocSlides[safeDocIndex] ?? null;
  const currentApiInflasi = apiInflasiSlides[safeInflasiIndex] ?? null;
  const currentDoc = docSlidesLoaded && apiDocSlides.length === 0 ? null : DOKUMENTASI_SLIDES[safeDocIndex] || DOKUMENTASI_SLIDES[0];
  const currentInflasi = inflasiSlidesLoaded && apiInflasiSlides.length === 0 ? null : INFLASI_SLIDES[safeInflasiIndex] || INFLASI_SLIDES[0];

  const linksBySection = pageRes.data?.links ?? {};
  const brsLinks = linksBySection.brs ?? [];
  const hargaLinks = linksBySection.harga ?? [];
  const pariwisataLinks = linksBySection.pariwisata ?? [];
  const operasionalLinks = linksBySection.operasional ?? [];
  const dokumentasiLinks = linksBySection.dokumentasi_distribusi ?? [];

  const driveDocLink =
    dokumentasiLinks.find((l) => /drive|dokumentasi/i.test(l.title)) ?? dokumentasiLinks[0];
  const brsInflasiLink =
    dokumentasiLinks.find((l) => /inflasi|brs/i.test(l.title) && l !== driveDocLink) ??
    dokumentasiLinks[1];

  const resolveLinkUrl = (url: string | undefined, fallback: string) =>
    url && /^https?:\/\//i.test(url) ? url : fallback;

  const brsMeta = getCardMeta(pageRes.data, 'brs', 'Berita Rilis Statistik');
  const brsPrimary = brsLinks[0];
  const brsExtras = brsLinks.slice(1);
  const brsUrl = resolveLinkUrl(brsPrimary?.url, 'https://docs.google.com/spreadsheets/');

  const faxAlLink = hargaLinks.find((l) => /fax-?al|rax-?al/i.test(l.title));
  const faxAlUrl = resolveLinkUrl(faxAlLink?.url, 'https://webentry.bps.go.id');

  const hargaSurveyCards = useMemo(() => {
    const apiSurveys = hargaLinks.filter((l) => l !== faxAlLink);
    if (apiSurveys.length === 0) return pageLoaded ? [] : HARGA_SURVEYS;
    return apiSurveys.map((l, idx) => {
      const codeMatch = l.title.match(/\(([^)]+)\)/);
      const fallback = HARGA_SURVEYS[idx];
      return {
        code: l.badge || codeMatch?.[1] || fallback?.code || `SURVEI ${idx + 1}`,
        title: l.title,
        desc: l.description || fallback?.desc || 'Portal monitoring & entri survei harga BPS.',
        href: resolveLinkUrl(l.url, fallback?.href || 'https://webentry.bps.go.id'),
      };
    });
  }, [hargaLinks, faxAlLink, pageLoaded]);

  const vhtsLink = pariwisataLinks[0];
  const pariwisataExtras = pariwisataLinks.slice(1);
  const vhtsUrl = resolveLinkUrl(vhtsLink?.url, 'https://webentry.bps.go.id');

  const sampelLink =
    operasionalLinks.find((l) => /sampel/i.test(l.title)) ?? operasionalLinks[0];
  const anggaranLink =
    operasionalLinks.find((l) => /anggaran|rpd/i.test(l.title) && l !== sampelLink) ??
    operasionalLinks.find((l) => l !== sampelLink) ??
    null;
  const operasionalExtras = operasionalLinks.filter(
    (l) => l !== sampelLink && l !== anggaranLink
  );
  const sampelUrl = resolveLinkUrl(sampelLink?.url, 'https://docs.google.com/spreadsheets/');
  const anggaranUrl = resolveLinkUrl(anggaranLink?.url, 'https://docs.google.com/spreadsheets/');

  const customCards = useMemo(
    () =>
      resolvePageCards(pageRes.data, {
        excludeSections: [
          'brs',
          'harga',
          'pariwisata',
          'operasional',
          'dokumentasi_distribusi',
        ],
      }),
    [pageRes.data]
  );

  return (
    <SubpageLayout
      pageId="06"
      badgeText="BERANDA / MORE / STATISTIK DISTRIBUSI | BRS, 3 SUBFUNGSI, SAMPEL, ANGGARAN, DOKUMENTASI & INFLASI"
      title={pageRes.data?.page.title || 'Statistik Distribusi'}
      subtitle={
        pageRes.data?.page.subtitle ||
        'Tim Statistik Distribusi: Diah Novita Sari, S.Tr.Stat | Muhammad Sefta Aquinaldo Muslimin, A.Md. | Aldi Rochman Nulkarim, S.Tr.Stat.'
      }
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
            <p className="font-fira font-bold text-[10.5px] text-[#1C1C1C] ">
              BERITA RILIS STATISTIK (BRS)
            </p>
            <h2 className="font-jakarta font-semibold text-[21px] sm:text-[23px] text-[#1C1C1C] tracking-tight">
              {brsMeta.title}
            </h2>
            <p className="font-jakarta text-[13.5px] text-[#3D3D3D] max-w-2xl leading-relaxed">
              {brsMeta.description ||
                'Koordinasi jadwal piket petugas layanan rilis, pemantauan publikasi indikator strategis, dan kesiapan diseminasi Berita Resmi Statistik BPS Kabupaten Bangka Barat.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {(brsPrimary || !pageLoaded) && (
            <a
              href={brsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#1C1C1C] hover:bg-[#0A6E61] text-white min-h-[46px] px-5 py-2.5 rounded-xl font-jakarta font-bold text-[13.5px] inline-flex items-center justify-center gap-2.5 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1C1C1C]"
            >
              <FileSpreadsheet className="size-4 text-[#86CDB9] shrink-0" aria-hidden="true" />
              <span>{brsPrimary?.title || 'Jadwal Piket Petugas'}</span>
              <ArrowUpRight
                className="size-4 text-[#86CDB9] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          )}
          {brsExtras.map((link) => (
            <ApiLinkButton key={link.id} link={link} variant="sunken" />
          ))}
        </div>
      </div>

      {/* SECTION 02: 3 Subfungsi Utama (Unified 12-Col Hairline-Divided Directory) */}
      <div
        className="bg-white border border-[#E6E6E6] rounded-[28px] shadow-sm ring-1 ring-black/5 w-full overflow-hidden"
        data-node-id="1:739"
      >
        <div className="px-5 sm:px-7 py-4 border-b border-[#E6E6E6] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <p className="font-fira font-bold text-[#0A6E61] text-[10.5px] ">
              3 SUBFUNGSI STATISTIK DISTRIBUSI
            </p>
            <h2 className="font-jakarta font-semibold text-[#1C1C1C] text-[20px]">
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
                <span className="font-fira font-bold text-[10px] text-[#0A6E61] uppercase">
                  01 / DISTRIBUSI
                </span>
                <Database className="size-4 text-[#0A6E61]" aria-hidden="true" />
              </div>
              <h3 className="font-jakarta font-semibold text-[17px] text-[#1C1C1C]">
                Statistik Distribusi
              </h3>
              <p className="font-jakarta text-[12.5px] text-[#3D3D3D] leading-relaxed">
                Pengolahan data angkutan, logistik, dan arus distribusi perdagangan wilayah.
              </p>
            </div>

            <a
              href={faxAlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-1 p-5 bg-[#F5F5F5] hover:bg-[#0A6E61] flex flex-col justify-between gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F9D8A]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-fira font-bold text-[10.5px] text-[#0A6E61] group-hover:text-[#86CDB9] transition-colors">
                    {faxAlLink?.badge || 'FAX-AL / WEBENTRY BPS'}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-[#3D3D3D] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#86CDB9] transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-jakarta font-semibold text-[16px] text-[#1C1C1C] group-hover:text-white transition-colors">
                  {faxAlLink?.title || 'Entri FAX-AL'}
                </p>
                <p className="font-jakarta text-[12.5px] text-[#3D3D3D] group-hover:text-[#DDF1EC] leading-relaxed transition-colors">
                  {faxAlLink?.description ||
                    'Kompilasi data angkutan laut, aktivitas bongkar muat pelabuhan, dan arus distribusi barang antarwilayah.'}
                </p>
              </div>
              <span className="font-fira font-semibold text-[11px] text-[#0A6E61] group-hover:text-[#86CDB9] transition-colors">
                Angkutan &amp; Logistik • Rutin Bulanan
              </span>
            </a>
          </div>

          {/* Col 2: Statistik Harga (4 Survei) */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="p-5 border-b border-[#F0F0F0] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-fira font-bold text-[10px] text-[#0A6E61] uppercase">
                  02 / HARGA (4 SURVEI)
                </span>
                <TrendingUp className="size-4 text-[#0A6E61]" aria-hidden="true" />
              </div>
              <h3 className="font-jakarta font-semibold text-[17px] text-[#1C1C1C]">
                Statistik Harga
              </h3>
              <p className="font-jakarta text-[12.5px] text-[#3D3D3D] leading-relaxed">
                Pemantauan berkala indeks harga perdesaan, pasar, konsumen, dan produsen.
              </p>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#F0F0F0]">
              {hargaSurveyCards.map((srv, idx) => (
                <a
                  key={`${srv.code}-${idx}`}
                  href={srv.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group p-5 hover:bg-[#0A6E61] flex flex-col justify-between gap-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F9D8A] ${
                    idx < 2 ? 'sm:border-b sm:border-[#F0F0F0]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-fira font-bold text-[10.5px] text-[#0A6E61] group-hover:text-[#86CDB9] transition-colors">
                      {srv.code}
                    </span>
                    <ArrowUpRight
                      className="size-4 text-[#3D3D3D] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#86CDB9] transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150"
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
              <h3 className="font-jakarta font-semibold text-[16px] text-[#1C1C1C] leading-snug">
                Statistik Keuangan, Teknologi Informasi dan Pariwisata
              </h3>
              <p className="font-jakarta text-[12.5px] text-[#3D3D3D] leading-relaxed">
                Pemantauan tingkat penghunian kamar hotel &amp; jasa akomodasi daerah.
              </p>
            </div>

            <a
              href={vhtsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-1 p-5 bg-[#DDF1EC]/70 hover:bg-[#1C1C1C] flex flex-col justify-between gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1C1C1C]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-fira font-bold text-[10.5px] text-[#1C1C1C] group-hover:text-[#86CDB9] transition-colors">
                    {vhtsLink?.badge || 'VHTS / WEBENTRY BPS'}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-[#1C1C1C] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#86CDB9] transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-jakarta font-semibold text-[15.5px] text-[#1C1C1C] group-hover:text-white leading-snug transition-colors">
                  {vhtsLink?.title || 'Survei Jasa Akomodasi Bulanan (VHTS)'}
                </p>
                <p className="font-jakarta text-[12.5px] text-[#3D3D3D] group-hover:text-[#DDF1EC] leading-relaxed transition-colors">
                  {vhtsLink?.description ||
                    'Pendataan Tingkat Penghunian Kamar (TPK) hotel, jumlah tamu menginap, dan rata-rata lama menginap.'}
                </p>
              </div>
              <span className="font-fira font-semibold text-[11px] text-[#1C1C1C] group-hover:text-[#86CDB9] transition-colors">
                TPK Hotel • Rutin Bulanan
              </span>
            </a>
            {pariwisataExtras.length > 0 && (
              <div className="p-4 border-t border-[#E6E6E6] flex flex-wrap gap-2 bg-white">
                {pariwisataExtras.map((link) => (
                  <ApiLinkButton key={link.id} link={link} variant="sunken" />
                ))}
              </div>
            )}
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
              <span className="font-fira font-bold text-[#0A6E61] text-[10.5px]">
                OPERASIONAL 01 / MANAJEMEN SAMPEL
              </span>
              <Layers className="size-4.5 text-[#0A6E61]" aria-hidden="true" />
            </div>
            <h2 className="font-jakarta font-semibold text-[#1C1C1C] text-[20px]">
              Alokasi Sampel
            </h2>
            <p className="font-jakarta font-normal text-[#3D3D3D] text-[13.5px] leading-relaxed">
              Distribusi beban tugas pencacahan, daftar direktori sampel responden pasar/perusahaan,
              dan cakupan wilayah tugas tim Statistik Distribusi.
            </p>
          </div>

          {(sampelLink || !pageLoaded) ? (
            <a
              href={sampelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#0A6E61] hover:bg-[#1C1C1C] text-white min-h-[44px] rounded-xl px-4 py-2.5 font-jakarta font-bold text-[13px] flex items-center justify-between transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F9D8A]"
            >
              <span>{sampelLink?.title || 'Buka Spreadsheet Alokasi Sampel'}</span>
              <ArrowUpRight
                className="size-4 text-[#86CDB9] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ) : (
            <p className="text-[13px] text-[#6B6B6B]">Belum ada tautan alokasi sampel.</p>
          )}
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
            <h2 className="font-jakarta font-semibold text-[#1C1C1C] text-[20px]">
              Anggaran Distribusi
            </h2>
            <p className="font-jakarta font-normal text-[#3D3D3D] text-[13.5px] leading-relaxed">
              Monitoring realisasi anggaran fungsi distribusi, Rencana Penarikan Dana (RPD), serta
              alokasi belanja perjalanan dinas dan honorarium kegiatan.
            </p>
          </div>

          {(anggaranLink || !pageLoaded) ? (
            <a
              href={anggaranUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#1C1C1C] hover:bg-[#0A6E61] text-white min-h-[44px] rounded-xl px-4 py-2.5 font-jakarta font-bold text-[13px] flex items-center justify-between transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1C1C1C]"
            >
              <span>{anggaranLink?.title || 'Buka Monitoring Anggaran Distribusi'}</span>
              <ArrowUpRight
                className="size-4 text-[#86CDB9] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ) : (
            <p className="text-[13px] text-[#6B6B6B]">Belum ada tautan monitoring anggaran.</p>
          )}
          {operasionalExtras.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E6E6E6]">
              {operasionalExtras.map((link) => (
                <ApiLinkButton key={link.id} link={link} variant="sunken" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* SECTION 03B: Card Kustom Tambahan dari Database (CRUD Ketua Tim Distribusi) */}
      {customCards.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {customCards.map((card) => (
            <article
              key={card.section}
              className={`card flex flex-col gap-4 h-full min-w-0 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] transition-shadow ${
                customCards.length === 1 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="label-kartu">{card.section.replace(/_/g, ' ')}</p>
                <span className="chip tabular-nums shrink-0">{card.links.length} tautan</span>
              </div>
              <div className="space-y-1">
                <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C] leading-snug">
                  {card.title}
                </h2>
                {card.description && (
                  <p className="text-[13px] text-[#6B6B6B]">{card.description}</p>
                )}
              </div>
              <div className="mt-auto pt-2 flex flex-wrap gap-2.5">
                {card.links.length > 0 ? (
                  card.links.map((link) => (
                    <ApiLinkButton key={link.id} link={link} variant="sunken" />
                  ))
                ) : (
                  <p className="text-[13px] text-[#6B6B6B]">Belum ada tautan pada kartu ini.</p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* SECTION 04: 2 Auto-Sliding Showcases (Dokumentasi Lapangan & Inflasi Bangka Barat) */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-[20px] w-full" data-node-id="1:770-carousels">
        {/* Carousel 1: Dokumentasi Kegiatan */}
        <div className="bg-white border border-[#E6E6E6] rounded-[28px] shadow-sm ring-1 ring-black/5 p-5 sm:p-[22px] flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-fira font-bold text-[#0A6E61] text-[10.5px]">
                DOKUMENTASI LAPANGAN
              </p>
              <h2 className="font-jakarta font-semibold text-[#1C1C1C] text-[20px]">
                Dokumentasi Kegiatan Distribusi
              </h2>
            </div>
            <a
              href={resolveLinkUrl(driveDocLink?.url, 'https://drive.google.com/')}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#F0F0F0] hover:bg-[#0A6E61] border border-[#E6E6E6] text-[#1C1C1C] hover:text-white min-h-[38px] rounded-xl px-3 py-1.5 font-jakarta font-bold text-[12px] flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A]"
            >
              <span>{driveDocLink?.title || 'Folder Drive'}</span>
              <ArrowUpRight
                className="size-3.5 text-[#0A6E61] group-hover:text-[#86CDB9]"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="border border-[#E6E6E6] h-[290px] sm:h-[310px] rounded-[20px] w-full overflow-hidden relative bg-[#F5F5F5]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`dist-doc-${docSlider.index}-${currentApiDoc?.id ?? currentDoc?.id ?? 'empty'}`}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full"
              >
                {currentApiDoc && currentApiDoc.image_url ? (
                  <div className="relative w-full h-full">
                    <img
                      src={currentApiDoc.image_url}
                      alt={currentApiDoc.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-4 text-white">
                      <p className="text-sm font-bold leading-snug">{currentApiDoc.title}</p>
                      {currentApiDoc.caption && (
                        <p className="mt-0.5 text-xs text-white/85 line-clamp-2">{currentApiDoc.caption}</p>
                      )}
                    </div>
                  </div>
                ) : currentDoc ? (
                  <DokumentasiSlideArtwork slide={currentDoc} />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#F5F5F5] p-6 text-center text-[13.5px] text-[#6B6B6B]">
                    Belum ada slide dokumentasi yang aktif.
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Pilih slide dokumentasi kegiatan"
            >
              {(apiDocSlides.length > 0
                ? apiDocSlides.map((s, idx) => ({ id: idx + 1, title: s.title }))
                : docSlidesLoaded
                  ? []
                  : DOKUMENTASI_SLIDES.map((s) => ({ id: s.id, title: s.title }))
              ).map((s, idx) => {
                const active = idx === safeDocIndex;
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
                className="group bg-[#0A6E61] hover:bg-[#1C1C1C] text-white min-h-[40px] px-3.5 rounded-xl font-jakarta font-bold text-[12px] flex items-center gap-1 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F9D8A]"
              >
                <span>Berikutnya</span>
                <ChevronRight
                  className="size-3.5 text-[#86CDB9] transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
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
              <h2 className="font-jakarta font-semibold text-[#1C1C1C] text-[20px]">
                Inflasi &amp; Perkembangan Harga
              </h2>
            </div>
            <a
              href={resolveLinkUrl(brsInflasiLink?.url, 'https://bangkabaratkab.bps.go.id')}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white hover:bg-[#1C1C1C] border border-[#4DB6AC] text-[#1C1C1C] hover:text-white min-h-[38px] rounded-xl px-3 py-1.5 font-jakarta font-bold text-[12px] flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1C1C]"
            >
              <span>{brsInflasiLink?.title || 'Data BRS Inflasi'}</span>
              <ArrowUpRight
                className="size-3.5 text-[#0A6E61] group-hover:text-[#86CDB9]"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="border border-[#4DB6AC] h-[290px] sm:h-[310px] rounded-[20px] w-full overflow-hidden relative bg-[#0C343D]/10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`dist-inf-${inflasiSlider.index}-${currentApiInflasi?.id ?? currentInflasi?.id ?? 'empty'}`}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full"
              >
                {currentApiInflasi && currentApiInflasi.image_url ? (
                  <div className="relative w-full h-full">
                    <img
                      src={currentApiInflasi.image_url}
                      alt={currentApiInflasi.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-4 text-white">
                      <p className="text-sm font-bold leading-snug">{currentApiInflasi.title}</p>
                      {currentApiInflasi.caption && (
                        <p className="mt-0.5 text-xs text-white/85 line-clamp-2">{currentApiInflasi.caption}</p>
                      )}
                    </div>
                  </div>
                ) : currentInflasi ? (
                  <InflasiSlideArtwork slide={currentInflasi} />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-white/70 p-6 text-center text-[13.5px] text-[#3D3D3D]">
                    Belum ada slide inflasi yang aktif.
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Pilih slide indikator inflasi"
            >
              {(apiInflasiSlides.length > 0
                ? apiInflasiSlides.map((s, idx) => ({ id: idx + 1, title: s.title }))
                : inflasiSlidesLoaded
                  ? []
                  : INFLASI_SLIDES.map((s) => ({ id: s.id, title: s.title }))
              ).map((s, idx) => {
                const active = idx === safeInflasiIndex;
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
                className="group bg-[#1C1C1C] hover:bg-[#0A6E61] text-white min-h-[40px] px-3.5 rounded-xl font-jakarta font-bold text-[12px] flex items-center gap-1 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1C1C1C]"
              >
                <span>Berikutnya</span>
                <ChevronRight
                  className="size-3.5 text-[#86CDB9] transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </SubpageLayout>
  );
}
