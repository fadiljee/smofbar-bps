import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { POTRET_SLIDES } from '../data/portalData';
import { PageId } from '../types/smofbar';
import { Navbar } from '../components/Navbar';
import { LazyRevealSection } from '../components/LazyRevealSection';
import {
  BpsLogoBadge,
  HeroVisualArtwork,
  MatrixCardArtwork,
  PotretSlideVisual,
  SocialIconBadge,
  StrukturTimKerjaDiagram,
} from '../components/VisualAssets';

interface Beranda01Props {
  isMoreOpen?: boolean;
  onNavigate: (page: PageId) => void;
  onOpenMore: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export function Beranda01({
  isMoreOpen = false,
  onNavigate,
  onOpenMore,
  onOpenSearch,
  onOpenMobileMenu,
}: Beranda01Props) {
  // Hero Office Showcase State (Slide 1: Identitas SMOFBAR, Slide 2: Gedung Kantor BPS)
  const [heroSlide, setHeroSlide] = useState<1 | 2>(1);
  const [heroPaused, setHeroPaused] = useState(false);

  // Struktur Tim Kerja Viewer State (Slide 1: Struktur Utama TA 2024, Slide 2: Susunan Anggota Tim Kerja)
  const [strukturSlide, setStrukturSlide] = useState<1 | 2>(1);

  // Potret Statistik Carousel State (Slides 1..8)
  const [potretSlide, setPotretSlide] = useState<number>(1);
  const [potretPaused, setPotretPaused] = useState(false);

  useEffect(() => {
    if (heroPaused) return;
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev === 1 ? 2 : 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [heroPaused]);

  useEffect(() => {
    if (potretPaused) return;
    const timer = setInterval(() => {
      setPotretSlide((prev) => (prev >= 8 ? 1 : prev + 1));
    }, 5500);
    return () => clearInterval(timer);
  }, [potretPaused]);

  const currentPotret = POTRET_SLIDES.find((s) => s.slide === potretSlide) || POTRET_SLIDES[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="bg-[#f7f9f8] flex flex-col items-start relative w-full min-h-screen"
      data-node-id="1:2"
      data-name="01 / Beranda - SMOFBAR"
    >
      <Navbar
        currentPage="01"
        isMoreOpen={isMoreOpen}
        onNavigate={onNavigate}
        onOpenMore={onOpenMore}
        onOpenSearch={onOpenSearch}
        onOpenMobileMenu={onOpenMobileMenu}
      />

      {/* Section 01 / Asymmetric Split Hero */}
      <section
        className="bg-[#0c343d] relative shrink-0 w-full animate-scroll-reveal"
        data-node-id="1:28"
        data-name="Section 01 / Asymmetric Split Hero"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] pt-[64px] pb-[72px]">
          <div
            className="flex flex-col xl:flex-row items-center justify-between gap-10 w-full max-w-[1280px] mx-auto"
            data-node-id="1:29"
          >
            {/* Hero Editorial Column (7 Col) */}
            <div className="w-full xl:w-[712px] flex flex-col gap-[20px] items-start" data-node-id="1:30">
              <h1
                className="font-jakarta font-extrabold text-[36px] sm:text-[48px] leading-[1.12] sm:leading-[54px] text-[#f8faf9] tracking-[-1.4px]"
                data-node-id="1:34"
              >
                Satu Kendali Kerja &amp; Data Statistik Bangka Barat.
              </h1>
              <p
                className="font-jakarta font-normal text-[16px] sm:text-[17px] leading-[27px] text-[#c2d8dc]"
                data-node-id="1:35"
              >
                Akses terpusat matriks kegiatan tahunan, distribusi beban kerja organik dan mitra,
                administrasi persuratan SRIKANDI, struktur tim kerja, hingga potret statistik daerah.
              </p>

              {/* Hero CTA Row */}
              <div className="flex flex-wrap gap-[14px] items-center py-[6px]" data-node-id="1:36">
                <button
                  onClick={() => scrollToSection('section-matriks')}
                  className="bg-[#facc15] hover:bg-[#fde047] hover:-translate-y-0.5 min-h-[48px] rounded-[10px] px-[22px] py-[13px] font-jakarta font-extrabold text-[#0c343d] text-[14px] cursor-pointer transition-all"
                  data-node-id="1:37"
                >
                  Buka Matriks Kegiatan 2024
                </button>
                <button
                  onClick={() => scrollToSection('section-struktur')}
                  className="bg-[#134f5c] hover:bg-[#195f6f] hover:-translate-y-0.5 border border-[#35798a] min-h-[48px] rounded-[10px] px-[21px] py-[14px] font-jakarta font-semibold text-[#f8faf9] text-[14px] cursor-pointer transition-all"
                  data-node-id="1:39"
                >
                  Lihat Struktur Tim Kerja
                </button>
              </div>

              {/* Hero Metrics Strip */}
              <div
                className="border-t border-[#1e4e5a] w-full flex flex-wrap gap-[32px] items-center pt-[21px] pb-[4px]"
                data-node-id="1:41"
              >
                <div className="flex flex-col gap-[4px]">
                  <span className="font-jakarta font-extrabold text-[#f8faf9] text-[20px]">
                    12 Portal
                  </span>
                  <span className="font-jakarta font-medium text-[#9ec0c7] text-[12px]">
                    Halaman &amp; Subpage Fungsi
                  </span>
                </div>
                <div className="flex flex-col gap-[4px]">
                  <span className="font-jakarta font-extrabold text-[#f8faf9] text-[20px]">
                    6 Fungsi Utama
                  </span>
                  <span className="font-jakarta font-medium text-[#9ec0c7] text-[12px]">
                    Umum, Sosial, Prod, Dist, Nerwilis, PTI
                  </span>
                </div>
                <div className="flex flex-col gap-[4px]">
                  <span className="font-jakarta font-extrabold text-[#facc15] text-[20px]">
                    TA 2024/2025
                  </span>
                  <span className="font-jakarta font-medium text-[#9ec0c7] text-[12px]">
                    Matriks, RPD &amp; FRA Aktif
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Office Showcase (5 Col) */}
            <div
              className="bg-[#092830] border border-[#245866] flex flex-col gap-[12px] items-start p-[15px] relative rounded-[16px] w-full xl:w-[520px] shrink-0"
              data-node-id="1:1685"
            >
              <div
                className="border border-[#1d4e59] h-[280px] relative rounded-[12px] shrink-0 w-full overflow-hidden"
                data-node-id="1:1686"
              >
                <HeroVisualArtwork slide={heroSlide} />

                <div className="flex flex-col items-start justify-between p-[13px] relative size-full z-10">
                  <div className="flex items-center justify-between w-full">
                    <div className="bg-[rgba(9,37,44,0.85)] border border-[rgba(250,204,21,0.5)] rounded-[999px] px-[11px] py-[6px]">
                      <p className="font-fira font-bold text-[#facc15] text-[10px]">
                        {heroSlide === 1
                          ? '01 / 02  HERO COVER SMOFBAR'
                          : '02 / 02  GEDUNG KANTOR BPS 1903'}
                      </p>
                    </div>
                    <button
                      onClick={() => setHeroPaused((p) => !p)}
                      className="bg-[rgba(19,79,92,0.9)] hover:bg-[#134f5c] border border-[rgba(255,255,255,0.35)] rounded-[999px] px-[11px] py-[6px] cursor-pointer flex items-center gap-1.5 font-fira font-bold text-[10px] text-white transition-colors"
                    >
                      {heroPaused ? (
                        <>
                          <Play className="size-2.5 fill-current text-[#facc15]" />
                          <span>Lanjut Animasi</span>
                        </>
                      ) : (
                        <>
                          <Pause className="size-2.5 fill-current text-[#facc15]" />
                          <span>Jeda Animasi</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="bg-[rgba(9,37,44,0.9)] border border-[rgba(255,255,255,0.15)] rounded-[8px] w-full px-[13px] py-[9px] flex items-center justify-between">
                    <p className="font-jakarta font-bold text-[#f8faf9] text-[12px]">
                      {heroSlide === 1
                        ? 'Smart Office of BPS Kabupaten Bangka Barat'
                        : 'Gedung Kantor BPS Kabupaten Bangka Barat (Mentok)'}
                    </p>
                    <p className="font-fira font-medium text-[#c2d8dc] text-[10px]">
                      {heroSlide === 1 ? 'hero-bg.webp (66 KB)' : 'office-1.webp (84 KB)'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Switcher Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 w-full" data-node-id="1:1695">
                <div className="flex gap-[8px] items-start">
                  <button
                    onClick={() => setHeroSlide(1)}
                    className={`${
                      heroSlide === 1
                        ? 'bg-[#facc15] text-[#0c343d] font-bold'
                        : 'bg-[#134f5c] text-[#d6e8ec] font-semibold hover:bg-[#185d6c]'
                    } min-h-[36px] rounded-[8px] px-[12px] py-[6px] font-jakarta text-[12px] cursor-pointer transition-colors`}
                  >
                    01 Identitas SMOFBAR
                  </button>
                  <button
                    onClick={() => setHeroSlide(2)}
                    className={`${
                      heroSlide === 2
                        ? 'bg-[#facc15] text-[#0c343d] font-bold'
                        : 'bg-[#134f5c] text-[#d6e8ec] font-semibold hover:bg-[#185d6c]'
                    } min-h-[36px] rounded-[8px] px-[12px] py-[6px] font-jakarta text-[12px] cursor-pointer transition-colors`}
                  >
                    02 Gedung Kantor BPS
                  </button>
                </div>
                <button
                  onClick={() => setHeroSlide((s) => (s === 1 ? 2 : 1))}
                  className="group bg-[#134f5c] hover:bg-[#195f6f] border border-[#2b6a7a] min-h-[36px] rounded-[8px] px-[14px] py-[7px] font-jakarta font-semibold text-[#f8faf9] text-[12px] cursor-pointer flex items-center gap-1.5 transition-all"
                >
                  {heroSlide === 1 ? (
                    <>
                      <span>Foto Kantor</span>
                      <ChevronRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
                    </>
                  ) : (
                    <>
                      <ChevronLeft className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:-translate-x-0.5" />
                      <span>Identitas</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02 / Bento Unit Directory (Lazy Reveal) */}
      <LazyRevealSection
        className="bg-[#f7f9f8]"
        skeletonVariant="bento"
        skeletonHeight={550}
        loadDelayMs={360}
      >
        <section
          className="bg-[#f7f9f8] relative shrink-0 w-full"
          data-node-id="1:52"
          data-name="Section 02 / Bento Unit Directory"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[72px]">
            <div className="max-w-[1280px] mx-auto flex flex-col gap-[32px]" data-node-id="1:53">
              {/* Section Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 w-full">
                <div className="flex flex-col gap-[8px]">
                  <p className="font-fira font-medium text-[12px] text-[#134f5c] tracking-[1px]">
                    NAVIGASI LANGSUNG / 11 KANAL SUBPAGE BPS BANGKA BARAT
                  </p>
                  <h2 className="font-jakarta font-extrabold text-[28px] sm:text-[34px] text-[#0e1d21] tracking-[-0.8px]">
                    Direktori Fungsi &amp; Unit Kerja Terpadu
                  </h2>
                </div>
                <p className="font-jakarta font-medium text-[14px] text-[#3d5258]">
                  Klik kartu unit untuk berpindah halaman secara interaktif
                </p>
              </div>

              {/* Bento Top Row (Lead 560px + 2 Equal Flex Cards 340px each) */}
              <div
                className="flex flex-col lg:flex-row gap-[20px] items-stretch w-full lg:min-h-[214px]"
                data-node-id="1:59"
              >
                {/* Card / Subbagian Umum (Lead - 560px on Desktop) */}
                <button
                  onClick={() => onNavigate('02')}
                  style={{ animationDelay: '40ms' }}
                  className="group stagger-card w-full lg:w-[560px] shrink-0 bg-[#0c343d] hover:bg-[#0f3f4a] hover:-translate-y-1 min-h-[214px] rounded-[16px] p-[28px] flex flex-col items-start justify-between text-left cursor-pointer transition-all duration-200 shadow-sm hover:shadow-lg"
                  data-node-id="1:60"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-fira font-medium text-[#facc15] text-[11px]">
                      PUSAT ADMINISTRASI / 51 TAUTAN AKTIF
                    </span>
                    <span className="font-jakarta font-bold text-[#f8faf9] group-hover:text-[#facc15] text-[13px] flex items-center gap-1.5 transition-colors">
                      <span>Buka Halaman</span>
                      <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                  <h3 className="font-jakarta font-extrabold text-[#f8faf9] text-[24px] tracking-[-0.4px] my-2">
                    Subbagian Umum &amp; Perbendaharaan
                  </h3>
                  <p className="font-jakarta font-normal leading-[22px] text-[#c2d8dc] text-[14px]">
                    Persuratan SRIKANDI, SIMORAT 2025, SK KPA, CKP, Realisasi Anggaran (LDS), RPD,
                    FRA 2022-2025, E-Monev, BOS, SAKTI, dan SPAN.
                  </p>
                </button>

                {/* Card / Manajemen SDM (flex-1 = 340px) */}
                <button
                  onClick={() => onNavigate('03')}
                  style={{ animationDelay: '110ms' }}
                  className="group stagger-card flex-1 min-w-0 bg-white hover:border-[#134f5c] hover:-translate-y-1 border border-[#d6e0de] min-h-[214px] rounded-[16px] p-[27px] flex flex-col items-start justify-between text-left cursor-pointer transition-all duration-200 shadow-xs hover:shadow-md"
                  data-node-id="1:66"
                >
                  <span className="font-fira font-medium text-[11px] text-[#134f5c]">
                    KEPEGAWAIAN &amp; KJK
                  </span>
                  <h3 className="font-jakarta font-bold text-[20px] text-[#0e1d21]">
                    Manajemen SDM
                  </h3>
                  <p className="font-jakarta font-normal leading-[21px] text-[14px] text-[#3d5258]">
                    Struktur Tim 2025, Disiplin KJK, Penilaian Pegawai Teladan Triwulanan, dan
                    Database SDM.
                  </p>
                  <span className="font-jakarta font-bold text-[13px] text-[#134f5c] flex items-center gap-1.5">
                    <span>Buka Manajemen SDM</span>
                    <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </button>

                {/* Card / Analisis Evaluasi SMOFBAR (flex-1 = 340px) */}
                <button
                  onClick={() => onNavigate('12')}
                  style={{ animationDelay: '180ms' }}
                  className="group stagger-card flex-1 min-w-0 bg-white hover:border-[#134f5c] hover:-translate-y-1 border border-[#d6e0de] min-h-[214px] rounded-[16px] p-[27px] flex flex-col items-start justify-between text-left cursor-pointer transition-all duration-200 shadow-xs hover:shadow-md"
                  data-node-id="1:71"
                >
                  <span className="font-fira font-medium text-[11px] text-[#134f5c]">
                    12 / EVALUASI PORTAL
                  </span>
                  <h3 className="font-jakarta font-bold text-[20px] text-[#0e1d21]">
                    Analisis Evaluasi SMOFBAR
                  </h3>
                  <p className="font-jakarta font-normal leading-[21px] text-[14px] text-[#3d5258]">
                    Hasil angket 5 dimensi (Akses, Tampilan, Kemudahan, Editing, Fitur) &amp; grafik
                    evaluasi.
                  </p>
                  <span className="font-jakarta font-bold text-[13px] text-[#134f5c] flex items-center gap-1.5">
                    <span>Buka Analisis Evaluasi</span>
                    <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </button>
              </div>

              {/* Bento Bottom Row (3 Compact Tiles) */}
              <div
                className="grid grid-cols-1 sm:grid-cols-3 gap-[20px] w-full"
                data-node-id="1:76"
              >
                {[
                  {
                    id: '09' as PageId,
                    title: 'Lapangan & Mitra',
                    desc: 'Database Mitra KEPKA & penilaian kinerja lapangan.',
                  },
                  {
                    id: '10' as PageId,
                    title: 'Pembinaan Sektoral',
                    desc: 'EPSS, nomor surat sektoral & asistensi OPD daerah.',
                  },
                  {
                    id: '11' as PageId,
                    title: 'Reformasi Birokrasi & ZI',
                    desc: '6 Pilar Pembangunan Zona Integritas BPS Bangka Barat.',
                  },
                ].map((tile, idx) => (
                  <button
                    key={tile.id}
                    onClick={() => onNavigate(tile.id)}
                    style={{ animationDelay: `${230 + idx * 55}ms` }}
                    className="stagger-card bg-white hover:border-[#134f5c] hover:-translate-y-0.5 border border-[#d6e0de] min-h-[108px] rounded-[12px] p-[21px] flex flex-col gap-[8px] items-start text-left cursor-pointer transition-all duration-200 hover:shadow-sm"
                  >
                    <h4 className="font-jakarta font-bold text-[16px] text-[#0e1d21]">
                      {tile.title}
                    </h4>
                    <p className="font-jakarta font-normal leading-[19px] text-[13px] text-[#3d5258]">
                      {tile.desc}
                    </p>
                  </button>
                ))}
              </div>

              {/* Bento Row 3 (5 Kanal Statistik & IPDS) */}
              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[12px] w-full"
                data-node-id="1:89"
              >
                {[
                  { id: '04' as PageId, code: '04 / SOSIAL', label: 'Statistik Sosial', sage: false },
                  { id: '05' as PageId, code: '05 / PRODUKSI', label: 'Statistik Produksi', sage: false },
                  { id: '06' as PageId, code: '06 / DISTRIBUSI', label: 'Statistik Distribusi', sage: false },
                  { id: '07' as PageId, code: '07 / NERWILIS', label: 'Nerwilis', sage: false },
                  { id: '08' as PageId, code: '08 / IPDS', label: 'PTI (Pengolahan & TI)', sage: false },
                ].map((chip, idx) => (
                  <button
                    key={chip.id}
                    onClick={() => onNavigate(chip.id)}
                    style={{ animationDelay: `${420 + idx * 45}ms` }}
                    className={`group stagger-card ${
                      chip.sage
                        ? 'bg-[#e7f0e4] border-[#c5d9bf] hover:bg-[#dce9d8]'
                        : 'bg-white border-[#d6e0de] hover:border-[#134f5c]'
                    } hover:-translate-y-0.5 border rounded-[10px] px-[16px] py-[14px] flex flex-col gap-[5px] items-start text-left cursor-pointer transition-all duration-200`}
                  >
                    <span className="font-fira font-bold text-[#134f5c] text-[10px]">
                      {chip.code}
                    </span>
                    <div className="flex items-center justify-between w-full gap-1.5">
                      <span className="font-jakarta font-bold text-[#0e1d21] text-[13.5px] leading-snug">
                        {chip.label}
                      </span>
                      <ArrowRight className="size-3.5 text-[#134f5c] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </LazyRevealSection>

      {/* Section 03 / Featured Matrix & Evaluasi (Lazy Reveal) */}
      <LazyRevealSection
        id="section-matriks"
        className="bg-white border-y border-[#d6e0de]"
        skeletonVariant="matrix"
        skeletonHeight={680}
        loadDelayMs={380}
      >
        <section
          className="bg-white relative shrink-0 w-full"
          data-node-id="1:108"
          data-name="Section 03 / Featured Matrix & Evaluasi"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] pt-[81px] pb-[73px]">
            <div className="max-w-[1280px] mx-auto flex flex-col gap-[28px]" data-node-id="1:109">
              <div className="flex flex-col gap-[8px]">
                <p className="font-fira font-medium text-[12px] text-[#134f5c] tracking-[1px]">
                  DOKUMEN KENDALI OPERASIONAL / SATU SUMBER KEBENARAN
                </p>
                <h2 className="font-jakarta font-extrabold text-[28px] sm:text-[34px] text-[#0e1d21] tracking-[-0.8px]">
                  Matriks Kegiatan, Beban Kerja &amp; Evaluasi SMOFBAR
                </h2>
              </div>

              {/* Featured (740px) + Stack Split (flex-1) */}
              <div
                className="flex flex-col lg:flex-row gap-[24px] items-stretch w-full lg:min-h-[508px]"
                data-node-id="1:113"
              >
                {/* Lead Card / Matriks Kegiatan 2024 */}
                <div
                  className="w-full lg:w-[740px] shrink-0 bg-[#f7f9f8] border border-[#d6e0de] rounded-[16px] p-[25px] flex flex-col gap-[18px] items-start justify-between"
                  data-node-id="1:114"
                >
                  <div className="border border-[#d6e0de] h-[240px] rounded-[12px] w-full overflow-hidden">
                    <MatrixCardArtwork variant={1} />
                  </div>
                  <p className="font-fira font-medium text-[11px] text-[#134f5c]">
                    SPREADSHEET UTAMA / SELURUH TIM KERJA BPS BANGKA BARAT
                  </p>
                  <h3 className="font-jakarta font-extrabold text-[24px] text-[#0e1d21] tracking-[-0.5px]">
                    2024 - Matriks Seluruh Kegiatan BPS Kabupaten Bangka Barat
                  </h3>
                  <p className="font-jakarta font-normal leading-[23px] text-[15px] text-[#3d5258]">
                    Jadwal induk kegiatan sensus, survei, pengolahan, dan diseminasi lintas fungsi
                    sepanjang tahun anggaran berjalan.
                  </p>
                  <a
                    href="https://docs.google.com/spreadsheets/d/10-wd-haQVD0eNC7fGLeZn9FlkASmUpQS/edit?usp=sharing"
                    target="_blank"
                    rel="noreferrer"
                    className="group bg-[#134f5c] hover:bg-[#195f6f] min-h-[46px] rounded-[10px] px-[22px] py-[12px] flex items-center gap-2 font-jakarta font-bold text-[#f8faf9] text-[14px] transition-all"
                    data-node-id="1:119"
                  >
                    <span>Buka Spreadsheet Matriks Kegiatan</span>
                    <ArrowUpRight className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>

                {/* Secondary Stack (5 Col / flex-1) */}
                <div className="flex-1 min-w-0 flex flex-col gap-[20px]" data-node-id="1:121">
                  {/* Card / Beban Kerja dan Honor */}
                  <div
                    className="bg-[#f7f9f8] border border-[#d6e0de] flex-1 rounded-[16px] p-[23px] flex flex-col items-start justify-between gap-4"
                    data-node-id="1:122"
                  >
                    <div className="flex gap-[16px] items-center w-full">
                      <div className="border border-[#d6e0de] h-[110px] w-[148px] rounded-[10px] shrink-0 overflow-hidden">
                        <MatrixCardArtwork variant={2} />
                      </div>
                      <div className="flex flex-col gap-[6px]">
                        <h4 className="font-jakarta font-bold text-[18px] text-[#0e1d21]">
                          Matriks Beban Kerja dan Honor
                        </h4>
                        <p className="font-jakarta font-normal leading-[20px] text-[13px] text-[#3d5258]">
                          Alokasi pekerjaan dan honor seluruh pegawai organik maupun mitra
                          non-organik.
                        </p>
                      </div>
                    </div>
                    <a
                      href="https://docs.google.com/spreadsheets/d/1vGGNUW0auQOJxX_YzSFYIaGaZtG9VOC1/edit?usp=sharing"
                      target="_blank"
                      rel="noreferrer"
                      className="group bg-white hover:bg-[#eef3f1] border border-[#8fa4a8] min-h-[42px] rounded-[8px] w-full px-[17px] py-[11px] flex items-center justify-between font-jakarta font-bold text-[13px] text-[#134f5c] transition-colors"
                    >
                      <span>Buka Matriks Beban Kerja &amp; Honor</span>
                      <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </a>
                  </div>

                  {/* Card / List to Do SMOFBAR */}
                  <div
                    className="bg-[#f7f9f8] border border-[#d6e0de] flex-1 rounded-[16px] p-[23px] flex flex-col items-start justify-between gap-4"
                    data-node-id="1:130"
                  >
                    <div className="flex gap-[16px] items-center w-full">
                      <div className="border border-[#d6e0de] h-[110px] w-[148px] rounded-[10px] shrink-0 overflow-hidden">
                        <MatrixCardArtwork variant={3} />
                      </div>
                      <div className="flex flex-col gap-[6px]">
                        <h4 className="font-jakarta font-bold text-[18px] text-[#0e1d21]">
                          List to Do Pengembangan SMOFBAR
                        </h4>
                        <p className="font-jakarta font-normal leading-[20px] text-[13px] text-[#3d5258]">
                          Daftar rencana pengembangan fitur dan pemutakhiran konten menurut fungsi.
                        </p>
                      </div>
                    </div>
                    <a
                      href="https://docs.google.com/spreadsheets/d/1hALuyYQs06pWE80R7jXIAeBVkASHglxm7zgQgbNJH-M/edit?usp=sharing"
                      target="_blank"
                      rel="noreferrer"
                      className="group bg-white hover:bg-[#eef3f1] border border-[#8fa4a8] min-h-[42px] rounded-[8px] w-full px-[17px] py-[11px] flex items-center justify-between font-jakarta font-bold text-[13px] text-[#134f5c] transition-colors"
                    >
                      <span>Buka List to Do SMOFBAR</span>
                      <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Evaluasi & Analisis Banner */}
              <div
                className="bg-[#eef3f1] border border-[#d6e0de] rounded-[16px] w-full px-[29px] py-[23px] flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                data-node-id="1:138"
              >
                <div className="flex gap-[18px] items-center">
                  <div className="border border-[#d6e0de] h-[86px] w-[118px] rounded-[10px] shrink-0 overflow-hidden">
                    <MatrixCardArtwork variant={4} />
                  </div>
                  <div className="flex flex-col gap-[4px]">
                    <h4 className="font-jakarta font-bold text-[18px] text-[#0e1d21]">
                      Evaluasi &amp; Analisis Kepuasan Penggunaan SMOFBAR
                    </h4>
                    <p className="font-jakarta font-normal text-[14px] text-[#3d5258]">
                      Kirim masukan pengembangan portal atau tinjau hasil angket evaluasi 5 dimensi
                      layanan.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-[12px] items-center shrink-0">
                  <button
                    onClick={() => onNavigate('12')}
                    className="bg-white hover:bg-[#f7f9f8] border border-[#8fa4a8] min-h-[44px] rounded-[10px] px-[19px] py-[12px] font-jakarta font-bold text-[13px] text-[#0e1d21] cursor-pointer transition-colors"
                  >
                    Lihat Analisis Evaluasi (12)
                  </button>
                  <a
                    href="http://s.bps.go.id/evalsmofbar"
                    target="_blank"
                    rel="noreferrer"
                    className="group bg-[#134f5c] hover:bg-[#195f6f] min-h-[44px] rounded-[10px] px-[18px] py-[11px] flex items-center gap-2 font-jakarta font-bold text-[#f8faf9] text-[13px] transition-all"
                  >
                    <span>Isi Form Evaluasi</span>
                    <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>

              {/* Editorial Quote Callout */}
              <div
                className="bg-[#f7f9f8] border border-[#d6e0de] rounded-[14px] w-full px-[29px] py-[23px] flex flex-col md:flex-row md:items-center justify-between gap-2"
                data-node-id="1:149"
              >
                <p className="font-jakarta font-semibold italic text-[18px] text-[#134f5c]">
                  "percuma absen tepat waktu, kalo di jam kerja kosong mulu"
                </p>
                <p className="font-fira font-medium text-[11px] text-[#546a70]">
                  PENGINGAT BUDAYA KERJA / BPS KABUPATEN BANGKA BARAT
                </p>
              </div>
            </div>
          </div>
        </section>
      </LazyRevealSection>

      {/* Section 04 / Struktur Tim Kerja (Sage - Lazy Reveal) */}
      <LazyRevealSection
        id="section-struktur"
        className="bg-[#e7f0e4]"
        skeletonVariant="sage"
        skeletonHeight={680}
        loadDelayMs={380}
      >
        <section
          className="bg-[#e7f0e4] relative shrink-0 w-full"
          data-node-id="1:152"
          data-name="Section 04 / Struktur Tim Kerja (Sage)"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[80px]">
            <div className="max-w-[1280px] mx-auto flex flex-col gap-[28px]" data-node-id="1:153">
              <div className="flex flex-col gap-[8px]">
                <p className="font-fira font-medium text-[#0c343d] text-[12px] tracking-[1px]">
                  TATA KELOLA ORGANISASI / BERAKHLAK
                </p>
                <h2 className="font-jakarta font-extrabold text-[#0c343d] text-[28px] sm:text-[36px] tracking-[-0.9px]">
                  Struktur Tim Kerja BPS Kabupaten Bangka Barat
                </h2>
                <p className="font-jakarta font-normal text-[#354b45] text-[15px]">
                  Gunakan tab di bawah ini untuk berpindah antara Bagan Utama dan Susunan Anggota
                  Tim Kerja TA 2024.
                </p>
              </div>

              {/* StrukturTimKerjaViewer */}
              <div
                className="bg-white border border-[#c4d5c0] flex flex-col gap-[16px] items-start p-[25px] rounded-[16px] w-full"
                data-node-id="1:1722"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 w-full">
                  <div className="flex flex-wrap gap-[10px] items-start">
                    <button
                      onClick={() => setStrukturSlide(1)}
                      className={`${
                        strukturSlide === 1
                          ? 'bg-[#0c343d] text-[#f8faf9] font-bold'
                          : 'bg-[#eef3f1] border border-[#c4d5c0] text-[#0c343d] font-semibold hover:bg-[#e1ebe6]'
                      } min-h-[40px] rounded-[8px] px-[16px] py-[8px] font-jakarta text-[13px] cursor-pointer transition-colors`}
                    >
                      Bagan 01: Struktur Utama TA 2024
                    </button>
                    <button
                      onClick={() => setStrukturSlide(2)}
                      className={`${
                        strukturSlide === 2
                          ? 'bg-[#0c343d] text-[#f8faf9] font-bold'
                          : 'bg-[#eef3f1] border border-[#c4d5c0] text-[#0c343d] font-semibold hover:bg-[#e1ebe6]'
                      } min-h-[40px] rounded-[8px] px-[17px] py-[9px] font-jakarta text-[13px] cursor-pointer transition-colors`}
                    >
                      Bagan 02: Susunan Anggota Tim Kerja
                    </button>
                  </div>

                  <button
                    onClick={() => setStrukturSlide((prev) => (prev === 1 ? 2 : 1))}
                    className="group bg-[#134f5c] hover:bg-[#186070] min-h-[40px] rounded-[8px] px-[16px] py-[8px] font-jakarta font-semibold text-[#f8faf9] text-[13px] cursor-pointer flex items-center gap-1.5 transition-all"
                  >
                    {strukturSlide === 1 ? (
                      <>
                        <span>Lihat Bagan 02</span>
                        <ChevronRight className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
                      </>
                    ) : (
                      <>
                        <ChevronLeft className="size-4 text-[#facc15] transition-transform duration-150 group-hover:-translate-x-0.5" />
                        <span>Lihat Bagan 01</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  className="bg-white border border-[#d6e0de] min-h-[514px] rounded-[12px] w-full p-[13px] flex items-center justify-center"
                  data-node-id="1:1731"
                >
                  <StrukturTimKerjaDiagram slide={strukturSlide} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </LazyRevealSection>

      {/* Section 05 / Potret Statistik Bangka Barat (Lazy Reveal) */}
      <LazyRevealSection
        id="section-potret"
        className="bg-[#f7f9f8]"
        skeletonVariant="potret"
        skeletonHeight={620}
        loadDelayMs={380}
      >
        <section
          className="bg-[#f7f9f8] relative shrink-0 w-full"
          data-node-id="1:159"
          data-name="Section 05 / Potret Statistik Bangka Barat"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[80px]">
            <div
              className="max-w-[1280px] mx-auto flex flex-col xl:flex-row items-center justify-between gap-8"
              data-node-id="1:160"
            >
              {/* Macro Data Rail (Left) */}
              <div
                className="w-full xl:w-[464px] flex flex-col gap-[22px] items-start"
                data-node-id="1:161"
              >
                <p className="font-fira font-medium text-[12px] text-[#134f5c] tracking-[1px]">
                  RINGKASAN INDIKATOR MAKRO DAERAH
                </p>
                <h2 className="font-jakarta font-extrabold leading-[40px] text-[34px] text-[#0e1d21] tracking-[-0.8px]">
                  Potret Statistik Bangka Barat
                </h2>
                <p className="font-jakarta font-normal leading-[24px] text-[15px] text-[#3d5258]">
                  Sorotan indikator strategis pembangunan manusia, demografi, kemiskinan, dan
                  struktur lapangan usaha Kabupaten Bangka Barat.
                </p>

                <div className="grid grid-cols-2 gap-[14px] w-full">
                  <div className="bg-white border border-[#d6e0de] rounded-[12px] p-[19px] flex flex-col gap-[4px]">
                    <span className="font-jakarta font-extrabold text-[28px] text-[#134f5c] tabular-nums">
                      69,60
                    </span>
                    <span className="font-jakarta font-semibold text-[12px] text-[#3d5258]">
                      Indeks Pembangunan Manusia
                    </span>
                  </div>
                  <div className="bg-white border border-[#d6e0de] rounded-[12px] p-[19px] flex flex-col gap-[4px]">
                    <span className="font-jakarta font-extrabold text-[28px] text-[#134f5c] tabular-nums">
                      206.786
                    </span>
                    <span className="font-jakarta font-semibold text-[12px] text-[#3d5258]">
                      Jumlah Penduduk (Jiwa)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-[14px] w-full">
                  <div className="bg-white border border-[#d6e0de] rounded-[12px] p-[19px] flex flex-col gap-[4px]">
                    <span className="font-jakarta font-extrabold text-[28px] text-[#134f5c] tabular-nums">
                      2,75%
                    </span>
                    <span className="font-jakarta font-semibold text-[12px] text-[#3d5258]">
                      Kemiskinan Terendah se-Babel
                    </span>
                  </div>
                  <div className="bg-white border border-[#d6e0de] rounded-[12px] p-[19px] flex flex-col gap-[4px]">
                    <span className="font-jakarta font-extrabold text-[28px] text-[#134f5c] tabular-nums">
                      41,59%
                    </span>
                    <span className="font-jakarta font-semibold text-[12px] text-[#3d5258]">
                      Pekerja Sektor Pertanian
                    </span>
                  </div>
                </div>
              </div>

              {/* PotretStatistikCarousel (Right) */}
              <div
                className="bg-white border border-[#d6e0de] flex flex-col gap-[12px] min-h-[420px] sm:min-h-[508px] items-start p-3.5 sm:p-[19px] rounded-[16px] w-full xl:w-[778px] shrink-0"
                data-node-id="1:1775"
              >
                <div
                  className="border border-[#e2eae8] min-h-[360px] sm:h-[418px] relative rounded-[12px] shrink-0 w-full overflow-hidden"
                  data-node-id="1:1776"
                >
                  <PotretSlideVisual slideNumber={potretSlide} />
                </div>

                {/* Toolbar */}
                <div
                  className="flex flex-wrap items-center justify-between gap-2 w-full"
                  data-node-id="1:1777"
                >
                  <p className="font-fira font-bold text-[#0e1d21] text-[11px]">
                    {currentPotret.code}
                  </p>

                  {/* Slide Dots 1..8 */}
                  <div className="flex gap-[4px] items-center" data-node-id="1:1779">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => {
                      const active = potretSlide === num;
                      return (
                        <button
                          key={num}
                          onClick={() => setPotretSlide(num)}
                          className={`${
                            active
                              ? 'bg-[#0c343d] text-[#facc15] font-bold'
                              : 'bg-[#eef3f1] hover:bg-[#dce6e3] text-[#3d5258] font-medium'
                          } cursor-pointer rounded-[6px] size-[28px] flex items-center justify-center font-fira text-[11px] transition-colors`}
                        >
                          {num}
                        </button>
                      );
                    })}
                  </div>

                  {/* Controls */}
                  <div className="flex gap-[6px] items-center" data-node-id="1:1796">
                    <button
                      onClick={() => setPotretSlide((s) => (s <= 1 ? 8 : s - 1))}
                      aria-label="Slide Sebelumnya"
                      className="bg-[#eef3f1] hover:bg-[#dce6e3] border border-[#d6e0de] cursor-pointer h-[32px] w-[32px] rounded-[8px] flex items-center justify-center text-[#0e1d21] transition-colors"
                    >
                      <ChevronLeft className="size-4" />
                    </button>
                    <button
                      onClick={() => setPotretSlide((s) => (s >= 8 ? 1 : s + 1))}
                      className="group bg-[#134f5c] hover:bg-[#196373] cursor-pointer h-[32px] rounded-[8px] px-[12px] py-[6px] font-jakarta font-bold text-white text-[12px] flex items-center gap-1 transition-colors"
                    >
                      <span>Berikutnya</span>
                      <ChevronRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </button>
                    <button
                      onClick={() => setPotretPaused((p) => !p)}
                      className="bg-white hover:bg-[#eef3f1] border border-[rgba(19,79,92,0.35)] h-[32px] rounded-[999px] px-[11px] py-[7px] font-fira font-bold text-[#134f5c] text-[10px] cursor-pointer flex items-center gap-1 transition-colors"
                    >
                      {potretPaused ? (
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
          </div>
        </section>
      </LazyRevealSection>

      {/* Section 06 / Civic Dark Footer */}
      <footer
        id="section-footer"
        className="bg-[#141c1e] relative shrink-0 w-full mt-auto"
        data-node-id="1:180"
        data-name="Section 06 / Civic Dark Footer"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] pt-[64px] pb-[44px]">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-[40px]" data-node-id="1:181">
            <div className="flex flex-col lg:flex-row items-start justify-between gap-10 w-full">
              {/* Col 1: Identity */}
              <div className="w-full lg:w-[420px] flex flex-col gap-[14px] items-start">
                <BpsLogoBadge className="h-[42px] w-[84px]" />
                <p className="font-jakarta font-bold text-[#f7f9f8] text-[16px]">
                  Badan Pusat Statistik Kabupaten Bangka Barat
                </p>
                <p className="font-jakarta font-normal leading-[21px] text-[#a8bcc0] text-[13px]">
                  Portal Smart Office (SMOFBAR) penyedia layanan kerja internal, dokumentasi
                  administrasi, dan diseminasi indikator statistik resmi daerah.
                </p>
              </div>

              {/* Col 2: Quick Links */}
              <div className="w-full lg:w-[300px] flex flex-col gap-[10px] items-start">
                <p className="font-fira font-medium text-[#facc15] text-[11px]">
                  AKSES CEPAT PORTAL
                </p>
                <a
                  href="https://skd.bps.go.id/SKD2022/web/hasil/dashboard/index"
                  target="_blank"
                  rel="noreferrer"
                  className="group py-[6px] font-jakarta font-semibold text-[#e2eff2] hover:text-[#facc15] text-[14px] flex items-center gap-1.5 transition-colors"
                >
                  <span>Dashboard Survei Kebutuhan Data (SKD)</span>
                  <ArrowUpRight className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <button
                  onClick={() => onNavigate('02')}
                  className="font-jakarta font-normal text-[#a8bcc0] hover:text-white text-[13px] cursor-pointer text-left"
                >
                  Subbagian Umum &amp; Kepegawaian
                </button>
                <button
                  onClick={() => onNavigate('04')}
                  className="font-jakarta font-normal text-[#a8bcc0] hover:text-white text-[13px] cursor-pointer text-left"
                >
                  Fungsi Statistik Sosial, Produksi &amp; Distribusi
                </button>
                <button
                  onClick={() => onNavigate('07')}
                  className="font-jakarta font-normal text-[#a8bcc0] hover:text-white text-[13px] cursor-pointer text-left"
                >
                  Nerwilis, PTI, Pembinaan Sektoral &amp; RB
                </button>
              </div>

              {/* Col 3: Official Social Media */}
              <div className="w-full lg:w-[420px] flex flex-col gap-[12px] items-start">
                <p className="font-fira font-medium text-[#facc15] text-[11px]">
                  MEDIA SOSIAL RESMI BPS BANGKA BARAT
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px] w-full">
                  <a
                    href="https://www.instagram.com/bpskabbangkabarat/"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#1d282b] hover:bg-[#263539] border border-[#2c3d42] min-h-[48px] rounded-[10px] px-[15px] py-[11px] flex gap-[10px] items-center transition-colors"
                  >
                    <SocialIconBadge type="ig" />
                    <span className="font-jakarta font-semibold text-[#f7f9f8] text-[13px]">
                      Instagram
                    </span>
                  </a>
                  <a
                    href="https://www.youtube.com/channel/UCGAZVY1p74KlQbs1L1KhGtg"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#1d282b] hover:bg-[#263539] border border-[#2c3d42] min-h-[48px] rounded-[10px] px-[15px] py-[11px] flex gap-[10px] items-center transition-colors"
                  >
                    <SocialIconBadge type="yt" />
                    <span className="font-jakarta font-semibold text-[#f7f9f8] text-[13px]">
                      YouTube
                    </span>
                  </a>
                  <a
                    href="https://www.facebook.com/bpsbabar/"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#1d282b] hover:bg-[#263539] border border-[#2c3d42] min-h-[48px] rounded-[10px] px-[15px] py-[11px] flex gap-[10px] items-center transition-colors"
                  >
                    <SocialIconBadge type="fb" />
                    <span className="font-jakarta font-semibold text-[#f7f9f8] text-[13px]">
                      Facebook
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Copyright & Legal Trio Row */}
            <div className="border-t border-[#263438] pt-[25px] flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <p className="font-jakarta font-normal text-[#a8bcc0] text-[13px]">
                  Copyright @ BPS Kabupaten Bangka Barat. Seluruh hak cipta dilindungi.
                </p>
                <div className="flex items-center gap-3 text-[12px] font-jakarta text-[#9bb6bc]">
                  <button
                    onClick={() => onNavigate('privacy')}
                    className="hover:text-[#facc15] cursor-pointer"
                  >
                    Kebijakan Privasi
                  </button>
                  <span>•</span>
                  <button
                    onClick={() => onNavigate('terms')}
                    className="hover:text-[#facc15] cursor-pointer"
                  >
                    Syarat &amp; Ketentuan
                  </button>
                  <span>•</span>
                  <button
                    onClick={() => onNavigate('data-deletion')}
                    className="hover:text-[#facc15] cursor-pointer"
                  >
                    Hapus Data
                  </button>
                </div>
              </div>

              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="group bg-[#1d282b] hover:bg-[#134f5c] border border-[#354b52] hover:border-[#facc15]/60 cursor-pointer min-h-[42px] rounded-[10px] pl-[16px] pr-[12px] py-[8px] font-jakarta font-semibold text-[#f7f9f8] text-[13px] flex items-center gap-[10px] transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
              >
                <span>Kembali ke Atas</span>
                <span className="size-[26px] rounded-[7px] bg-[#0c343d] group-hover:bg-[#facc15] border border-[#2b6b79] group-hover:border-[#facc15] flex items-center justify-center transition-colors duration-200">
                  <ArrowUp className="size-3.5 text-[#facc15] group-hover:text-[#0c343d] transition-transform duration-200 group-hover:-translate-y-0.5" />
                </span>
              </button>
            </div>

            {/* Footer Presentation Stepper (01/12) */}
            <div
              className="bg-[#1c2b2f] border border-[#2b4349] rounded-[10px] w-full px-[21px] py-[15px] flex flex-col sm:flex-row items-center justify-between gap-3"
              data-node-id="1:210"
            >
              <p className="font-fira font-medium text-[#a3bec4] text-[12px]">
                ALUR PRESENTASI: 01 / 12 &nbsp;|&nbsp; BERANDA PORTAL SMOFBAR (index.html)
              </p>
              <div className="flex flex-wrap gap-[10px] items-center">
                <button
                  onClick={() => onNavigate('00')}
                  className="bg-[#0c343d] hover:bg-[#103e4a] border border-[#2b5b66] rounded-[8px] px-[15px] py-[9px] font-jakarta font-semibold text-[#e7f0e4] text-[13px] cursor-pointer transition-colors"
                >
                  Peta Situs &amp; Alur (00)
                </button>
                <button
                  onClick={() => onNavigate('02')}
                  className="group bg-[#facc15] hover:bg-[#fde047] rounded-[8px] px-[16px] py-[8px] font-jakarta font-bold text-[#0c343d] text-[13px] cursor-pointer flex items-center gap-1.5 transition-all"
                >
                  <span>Lanjut 02: Subbagian Umum</span>
                  <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
