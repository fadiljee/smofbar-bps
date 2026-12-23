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
  Pause,
  Play,
  Wallet,
} from 'lucide-react';
import { ApiLinkButton, DynamicTeamCardGrid, SubpageLayout } from '../../components';
import { LiquidGlassIcon } from '../../components/ui/liquid-glass-icon';
import { DokumentasiSlideArtwork } from '../../components/distribusi/DokumentasiSlideArtwork';
import { InflasiSlideArtwork } from '../../components/distribusi/InflasiSlideArtwork';
import { DOKUMENTASI_SLIDES, INFLASI_SLIDES } from '../../data/distribusiData';
import { useApiQuery, useAutoSlide } from '../../hooks';
import { getCardMeta, resolvePageCards } from '../../lib/pageCards';
import { safeHref } from '../../lib/utils';
import { ApiPageDetail, ApiSlide, PageNavigationProps } from '../../types';

const HARGA_SURVEYS = [
  {
    code: 'SHPed',
    title: 'Survei Harga Pedesaan',
    desc: 'Pemantauan harga produsen pertanian dan konsumsi rumah tangga perdesaan.',
    href: 'https://webentry.bps.go.id',
  },
  {
    code: 'SHPB',
    title: 'Perdagangan Pasar',
    desc: 'Survei harga perdagangan besar dan dinamika pasokan komoditas pasar daerah.',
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
    safeHref(url && /^https?:\/\//i.test(url) ? url : fallback);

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
        code: l.badge || codeMatch?.[1] || fallback?.code || `Survei ${idx + 1}`,
        title: l.title,
        desc: l.description || fallback?.desc || 'Portal monitoring dan entri survei harga BPS.',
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
      badgeText="Statistik Distribusi · BRS, Harga, Sampel & Inflasi"
      title={pageRes.data?.page.title || 'Statistik Distribusi'}
      subtitle={
        pageRes.data?.page.subtitle ||
        'Tim Statistik Distribusi: Diah Novita Sari, S.Tr.Stat | Muhammad Sefta Aquinaldo Muslimin, A.Md. | Aldi Rochman Nulkarim, S.Tr.Stat.'
      }
      {...props}
    >
      <div className="bg-[#E8F3FF] border border-[#2294F2]/45 rounded-[28px] shadow-sm ring-1 ring-black/5 w-full p-5 sm:px-[28px] sm:py-[22px] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <LiquidGlassIcon tone="brand" size="lg" className="mt-0.5">
            <CalendarClock className="size-5" aria-hidden="true" />
          </LiquidGlassIcon>
          <div className="space-y-1">
            <p className="font-fira font-semibold text-[12px] text-[#0F172A]">
              Berita Rilis Statistik (BRS)
            </p>
            <h2 className="font-jakarta font-semibold text-[21px] sm:text-[23px] text-[#0F172A] tracking-tight">
              {brsMeta.title}
            </h2>
            <p className="font-jakarta text-[13.5px] text-[#334155] max-w-2xl leading-relaxed">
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
              className="group btn-dark min-h-[46px] px-5 py-2.5 font-jakarta font-bold text-[13.5px] gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F172A]"
            >
              <FileSpreadsheet className="size-4 text-[#7DD3FC] shrink-0" aria-hidden="true" />
              <span>{brsPrimary?.title || 'Jadwal Piket Petugas'}</span>
              <ArrowUpRight
                className="size-4 text-[#7DD3FC] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          )}
          {brsExtras.map((link) => (
            <ApiLinkButton key={link.id} link={link} variant="sunken" />
          ))}
        </div>
      </div>

      <div className="bg-white border border-[#DCE5F0] rounded-[28px] shadow-sm ring-1 ring-black/5 w-full overflow-hidden">
        <div className="px-5 sm:px-7 py-4 border-b border-[#DCE5F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <p className="font-fira font-semibold text-[#0A58CA] text-[12px]">
              3 subfungsi statistik distribusi
            </p>
            <h2 className="font-jakarta font-semibold text-[#0F172A] text-[20px]">
              Portal Aplikasi Entri &amp; Survei
            </h2>
          </div>
          <span className="font-fira font-semibold text-[12px] text-[#334155] tabular-nums">
            6 kanal aktif
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#DCE5F0]">
          <div className="lg:col-span-3 flex flex-col">
            <div className="p-5 border-b border-[#E2E8F0] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-fira font-semibold text-[12px] text-[#0A58CA]">
                  01 / Distribusi
                </span>
                <LiquidGlassIcon tone="mint" size="sm">
                  <Database className="size-4" aria-hidden="true" />
                </LiquidGlassIcon>
              </div>
              <h3 className="font-jakarta font-semibold text-[17px] text-[#0F172A]">
                Statistik Distribusi
              </h3>
              <p className="font-jakarta text-[12.5px] text-[#334155] leading-relaxed">
                Pengolahan data angkutan, logistik, dan arus distribusi perdagangan wilayah.
              </p>
            </div>

            <a
              href={faxAlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-1 p-5 bg-[#F4F7FB] hover:bg-[#0B63CE] flex flex-col justify-between gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B63CE]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-fira font-semibold text-[12px] text-[#0A58CA] group-hover:text-[#BAE6FD] transition-colors">
                    {faxAlLink?.badge || 'FAX-AL / WebEntry BPS'}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-[#526075] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#BAE6FD] transition-opacity duration-150"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-jakarta font-semibold text-[16px] text-[#0F172A] group-hover:text-white transition-colors">
                  {faxAlLink?.title || 'Entri FAX-AL'}
                </p>
                <p className="font-jakarta text-[12.5px] text-[#334155] group-hover:text-[#E8F3FF] leading-relaxed transition-colors">
                  {faxAlLink?.description ||
                    'Kompilasi data angkutan laut, aktivitas bongkar muat pelabuhan, dan arus distribusi barang antarwilayah.'}
                </p>
              </div>
              <span className="font-fira font-semibold text-[12px] text-[#0A58CA] group-hover:text-[#BAE6FD] transition-colors">
                Angkutan &amp; Logistik • Rutin Bulanan
              </span>
            </a>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="p-5 border-b border-[#E2E8F0] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-fira font-semibold text-[12px] text-[#0A58CA]">
                  02 / Harga (4 Survei)
                </span>
                <LiquidGlassIcon tone="mint" size="sm">
                  <TrendingUp className="size-4" aria-hidden="true" />
                </LiquidGlassIcon>
              </div>
              <h3 className="font-jakarta font-semibold text-[17px] text-[#0F172A]">
                Statistik Harga
              </h3>
              <p className="font-jakarta text-[12.5px] text-[#334155] leading-relaxed">
                Pemantauan berkala indeks harga perdesaan, pasar, konsumen, dan produsen.
              </p>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
              {hargaSurveyCards.map((srv, idx) => (
                <a
                  key={`${srv.code}-${idx}`}
                  href={srv.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group p-5 hover:bg-[#0B63CE] flex flex-col justify-between gap-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B63CE] ${
                    idx < 2 ? 'sm:border-b sm:border-[#E2E8F0]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-fira font-semibold text-[12px] text-[#0A58CA] group-hover:text-[#BAE6FD] transition-colors">
                      {srv.code}
                    </span>
                    <ArrowUpRight
                      className="size-4 text-[#526075] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#BAE6FD] transition-opacity duration-150"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="font-jakarta font-bold text-[14.5px] text-[#0F172A] group-hover:text-white transition-colors">
                      {srv.title}
                    </p>
                    <p className="font-jakarta text-[12px] text-[#334155] group-hover:text-[#E8F3FF] leading-relaxed transition-colors">
                      {srv.desc}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col">
            <div className="p-5 border-b border-[#E2E8F0] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-fira font-semibold text-[12px] text-[#0F172A]">
                  03 / KTIP
                </span>
                <LiquidGlassIcon tone="dark" size="sm">
                  <Building2 className="size-4" aria-hidden="true" />
                </LiquidGlassIcon>
              </div>
              <h3 className="font-jakarta font-semibold text-[16px] text-[#0F172A] leading-snug">
                Statistik Keuangan, Teknologi Informasi dan Pariwisata
              </h3>
              <p className="font-jakarta text-[12.5px] text-[#334155] leading-relaxed">
                Pemantauan tingkat penghunian kamar hotel dan jasa akomodasi daerah.
              </p>
            </div>

            <a
              href={vhtsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-1 p-5 bg-[#E8F3FF]/70 hover:bg-[#0F1E36] flex flex-col justify-between gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F1E36]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-fira font-semibold text-[12px] text-[#0F172A] group-hover:text-[#BAE6FD] transition-colors">
                    {vhtsLink?.badge || 'VHTS / WebEntry BPS'}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-[#0F172A] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#BAE6FD] transition-opacity duration-150"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-jakarta font-semibold text-[15.5px] text-[#0F172A] group-hover:text-white leading-snug transition-colors">
                  {vhtsLink?.title || 'Survei Jasa Akomodasi Bulanan (VHTS)'}
                </p>
                <p className="font-jakarta text-[12.5px] text-[#334155] group-hover:text-[#E8F3FF] leading-relaxed transition-colors">
                  {vhtsLink?.description ||
                    'Pendataan Tingkat Penghunian Kamar (TPK) hotel, jumlah tamu menginap, dan rata-rata lama menginap.'}
                </p>
              </div>
              <span className="font-fira font-semibold text-[12px] text-[#0F172A] group-hover:text-[#BAE6FD] transition-colors">
                TPK Hotel • Rutin Bulanan
              </span>
            </a>
            {pariwisataExtras.length > 0 && (
              <div className="p-4 border-t border-[#DCE5F0] flex flex-wrap gap-2 bg-white">
                {pariwisataExtras.map((link) => (
                  <ApiLinkButton key={link.id} link={link} variant="sunken" />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#DCE5F0] rounded-[28px] shadow-sm ring-1 ring-black/5 w-full overflow-hidden grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#DCE5F0]">
        <div className="p-6 flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-fira font-semibold text-[#0A58CA] text-[12px]">
                Operasional 01 / Manajemen Sampel
              </span>
              <LiquidGlassIcon tone="mint" size="sm">
                <Layers className="size-4" aria-hidden="true" />
              </LiquidGlassIcon>
            </div>
            <h2 className="font-jakarta font-semibold text-[#0F172A] text-[20px]">
              Alokasi Sampel
            </h2>
            <p className="font-jakarta font-normal text-[#334155] text-[13.5px] leading-relaxed">
              Distribusi beban tugas pencacahan, daftar direktori sampel responden pasar/perusahaan,
              dan cakupan wilayah tugas tim Statistik Distribusi.
            </p>
          </div>

          {sampelLink || !pageLoaded ? (
            <a
              href={sampelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group btn-brand min-h-[44px] px-4 py-2.5 font-jakarta font-bold text-[13px] justify-between w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B63CE]"
            >
              <span>{sampelLink?.title || 'Buka Spreadsheet Alokasi Sampel'}</span>
              <ArrowUpRight
                className="size-4 text-[#BAE6FD] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ) : (
            <p className="text-[13px] text-[#526075]">Belum ada tautan alokasi sampel.</p>
          )}
        </div>

        <div className="p-6 bg-[#F4F7FB] flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-fira font-semibold text-[#0F172A] text-[12px]">
                Operasional 02 / Anggaran &amp; RPD
              </span>
              <LiquidGlassIcon tone="dark" size="sm">
                <Wallet className="size-4" aria-hidden="true" />
              </LiquidGlassIcon>
            </div>
            <h2 className="font-jakarta font-semibold text-[#0F172A] text-[20px]">
              Anggaran Distribusi
            </h2>
            <p className="font-jakarta font-normal text-[#334155] text-[13.5px] leading-relaxed">
              Monitoring realisasi anggaran fungsi distribusi, Rencana Penarikan Dana (RPD), serta
              alokasi belanja perjalanan dinas dan honorarium kegiatan.
            </p>
          </div>

          {anggaranLink || !pageLoaded ? (
            <a
              href={anggaranUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group btn-dark min-h-[44px] px-4 py-2.5 font-jakarta font-bold text-[13px] justify-between w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F172A]"
            >
              <span>{anggaranLink?.title || 'Buka Monitoring Anggaran Distribusi'}</span>
              <ArrowUpRight
                className="size-4 text-[#BAE6FD] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ) : (
            <p className="text-[13px] text-[#526075]">Belum ada tautan monitoring anggaran.</p>
          )}
          {operasionalExtras.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2 border-t border-[#DCE5F0]">
              {operasionalExtras.map((link) => (
                <ApiLinkButton key={link.id} link={link} variant="sunken" />
              ))}
            </div>
          )}
        </div>
      </div>

      {customCards.length > 0 && <DynamicTeamCardGrid cards={customCards} />}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-[20px] w-full">
        <div className="bg-white border border-[#DCE5F0] rounded-[28px] shadow-sm ring-1 ring-black/5 p-5 sm:p-[22px] flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-fira font-semibold text-[#0A58CA] text-[12px]">
                Dokumentasi lapangan
              </p>
              <h2 className="font-jakarta font-semibold text-[#0F172A] text-[20px]">
                Dokumentasi Kegiatan Distribusi
              </h2>
            </div>
            <a
              href={resolveLinkUrl(driveDocLink?.url, 'https://drive.google.com/')}
              target="_blank"
              rel="noopener noreferrer"
              className="group btn-white min-h-[40px] px-3 py-1.5 font-jakarta font-bold text-[12px] gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
            >
              <span>{driveDocLink?.title || 'Folder Drive'}</span>
              <ArrowUpRight className="size-3.5 text-[#0A58CA]" aria-hidden="true" />
            </a>
          </div>

          <div className="border border-[#DCE5F0] h-[290px] sm:h-[310px] rounded-[20px] w-full overflow-hidden relative bg-[#F4F7FB]">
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
                      width={640}
                      height={360}
                      loading="lazy"
                      alt={currentApiDoc.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
                      <p className="text-sm font-bold leading-snug">{currentApiDoc.title}</p>
                      {currentApiDoc.caption && (
                        <p className="mt-0.5 text-xs text-white/90 line-clamp-2">{currentApiDoc.caption}</p>
                      )}
                    </div>
                  </div>
                ) : currentDoc ? (
                  <DokumentasiSlideArtwork slide={currentDoc} />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#F4F7FB] p-6 text-center text-[13.5px] text-[#526075]">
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
                        ? 'bg-[#0F1E36] text-[#7DD3FC] font-bold'
                        : 'bg-[#EDF3FA] hover:bg-[#E8F3FF] text-[#1E293B] font-medium'
                    } min-h-[40px] min-w-[40px] rounded-xl font-fira text-[12px] tabular-nums flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]`}
                  >
                    {s.id}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              {docCount > 1 && (
                <button
                  type="button"
                  onClick={docSlider.togglePause}
                  aria-pressed={docSlider.paused}
                  aria-label={docSlider.paused ? 'Putar otomatis dokumentasi' : 'Jeda putar otomatis dokumentasi'}
                  className="btn-white min-h-[40px] min-w-[40px] p-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
                >
                  {docSlider.paused ? (
                    <Play className="size-4" aria-hidden="true" />
                  ) : (
                    <Pause className="size-4" aria-hidden="true" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={docSlider.prev}
                aria-label="Foto sebelumnya"
                className="btn-white min-h-[40px] min-w-[40px] p-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63CE]"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={docSlider.next}
                className="group btn-brand min-h-[40px] px-3.5 font-jakarta font-bold text-[12px] gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B63CE]"
              >
                <span>Berikutnya</span>
                <ChevronRight
                  className="size-3.5 text-[#BAE6FD] transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-[#E8F3FF] border border-[#2294F2]/45 rounded-[28px] shadow-sm ring-1 ring-black/5 p-5 sm:p-[22px] flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-fira font-semibold text-[#0F172A] text-[12px]">
                Indikator harga daerah
              </p>
              <h2 className="font-jakarta font-semibold text-[#0F172A] text-[20px]">
                Inflasi &amp; Perkembangan Harga
              </h2>
            </div>
            <a
              href={resolveLinkUrl(brsInflasiLink?.url, 'https://bangkabaratkab.bps.go.id')}
              target="_blank"
              rel="noopener noreferrer"
              className="group btn-white min-h-[40px] px-3 py-1.5 font-jakarta font-bold text-[12px] gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F172A]"
            >
              <span>{brsInflasiLink?.title || 'Data BRS Inflasi'}</span>
              <ArrowUpRight className="size-3.5 text-[#0A58CA]" aria-hidden="true" />
            </a>
          </div>

          <div className="border border-[#2294F2]/45 h-[290px] sm:h-[310px] rounded-[20px] w-full overflow-hidden relative bg-[#0B1D3A]/10">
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
                      width={640}
                      height={360}
                      loading="lazy"
                      alt={currentApiInflasi.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
                      <p className="text-sm font-bold leading-snug">{currentApiInflasi.title}</p>
                      {currentApiInflasi.caption && (
                        <p className="mt-0.5 text-xs text-white/90 line-clamp-2">{currentApiInflasi.caption}</p>
                      )}
                    </div>
                  </div>
                ) : currentInflasi ? (
                  <InflasiSlideArtwork slide={currentInflasi} />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-white/80 p-6 text-center text-[13.5px] text-[#334155]">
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
                        ? 'bg-[#0F1E36] text-[#7DD3FC] font-bold'
                        : 'bg-white hover:bg-[#F4F7FB] text-[#1E293B] font-medium'
                    } min-h-[40px] min-w-[40px] rounded-xl font-fira text-[12px] tabular-nums flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F172A]`}
                  >
                    {s.id}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              {inflasiCount > 1 && (
                <button
                  type="button"
                  onClick={inflasiSlider.togglePause}
                  aria-pressed={inflasiSlider.paused}
                  aria-label={inflasiSlider.paused ? 'Putar otomatis inflasi' : 'Jeda putar otomatis inflasi'}
                  className="btn-white min-h-[40px] min-w-[40px] p-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F172A]"
                >
                  {inflasiSlider.paused ? (
                    <Play className="size-4" aria-hidden="true" />
                  ) : (
                    <Pause className="size-4" aria-hidden="true" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={inflasiSlider.prev}
                aria-label="Slide inflasi sebelumnya"
                className="btn-white min-h-[40px] min-w-[40px] p-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F172A]"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={inflasiSlider.next}
                className="group btn-dark min-h-[40px] px-3.5 font-jakarta font-bold text-[12px] gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F172A]"
              >
                <span>Berikutnya</span>
                <ChevronRight
                  className="size-3.5 text-[#BAE6FD] transition-transform duration-150 group-hover:translate-x-0.5"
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
