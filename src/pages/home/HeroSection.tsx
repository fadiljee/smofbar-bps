import React from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HeroVisualArtwork } from '../../components';
import { useAutoSlide } from '../../hooks';

interface HeroSectionProps {
  onScrollToSection: (id: string) => void;
}

export function HeroSection({ onScrollToSection }: HeroSectionProps) {
  const { index, setIndex, paused, togglePause } = useAutoSlide({
    total: 2,
    intervalMs: 6000,
  });
  const heroSlide: 1 | 2 = index === 0 ? 1 : 2;
  const setHeroSlide = (slide: 1 | 2) => setIndex(slide - 1);

  return (
    <section
      className="bg-[#1a454f] relative shrink-0 w-full animate-scroll-reveal"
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
              className="font-display font-extrabold text-[length:var(--fs-hero)] leading-[1.1] text-[#f3f7f6]"
              data-node-id="1:34"
            >
              Satu Kendali Kerja &amp; Data Statistik Bangka Barat.
            </h1>
            <p
              className="font-jakarta font-normal text-[length:var(--fs-lead)] leading-[1.65] text-[#cadce0]"
              data-node-id="1:35"
            >
              Akses terpusat matriks kegiatan tahunan, distribusi beban kerja organik dan mitra,
              administrasi persuratan SRIKANDI, struktur tim kerja, hingga potret statistik daerah.
            </p>

            {/* Hero CTA Row */}
            <div className="flex flex-wrap gap-[14px] items-center py-[6px]" data-node-id="1:36">
              <button
                type="button"
                onClick={() => onScrollToSection('section-matriks')}
                className="bg-[#e5c158] hover:bg-[#ecd075] hover:-translate-y-0.5 min-h-[48px] rounded-[10px] px-[22px] py-[13px] font-jakarta font-extrabold text-[#1a454f] text-[14px] transition-all"
                data-node-id="1:37"
              >
                Buka Matriks Kegiatan 2024
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('section-struktur')}
                className="bg-[#235c69] hover:bg-[#2b6d7c] hover:-translate-y-0.5 border border-[#427d8b] min-h-[48px] rounded-[10px] px-[21px] py-[14px] font-jakarta font-semibold text-[#f3f7f6] text-[14px] transition-all"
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
                <span className="font-jakarta font-extrabold text-[#e5c158] text-[20px]">
                  TA 2024/2025
                </span>
                <span className="font-jakarta font-medium text-[#9ec0c7] text-[12px]">
                  Matriks, RPD &amp; FRA Aktif
                </span>
              </div>
            </div>
          </div>

          <div
            className="bg-[#14363f] border border-[#316370] flex flex-col gap-[12px] items-start p-[15px] relative rounded-[16px] w-full xl:w-[520px] shrink-0"
            data-node-id="1:1685"
          >
            <div
              className="border border-[#2b5b67] h-[280px] relative rounded-[12px] shrink-0 w-full overflow-hidden"
              data-node-id="1:1686"
            >
              <HeroVisualArtwork slide={heroSlide} />

              <div className="flex flex-col items-start justify-between p-[13px] relative size-full z-10">
                <div className="flex items-center justify-between w-full">
                  <div className="bg-[rgba(20,54,63,0.88)] border border-[rgba(229,193,88,0.5)] rounded-[999px] px-[11px] py-[6px]">
                    <p className="font-fira font-bold text-[#e5c158] text-[10px]">
                      {heroSlide === 1
                        ? '01 / 02  HERO COVER SMOFBAR'
                        : '02 / 02  GEDUNG KANTOR BPS 1903'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={togglePause}
                    className="bg-[rgba(35,92,105,0.92)] hover:bg-[#235c69] border border-[rgba(255,255,255,0.3)] rounded-[999px] px-[11px] py-[6px] flex items-center gap-1.5 font-fira font-bold text-[10px] text-[#f3f7f6] transition-colors"
                  >
                    {paused ? (
                      <>
                        <Play aria-hidden="true" className="size-2.5 fill-current text-[#e5c158]" />
                        <span>Lanjut Animasi</span>
                      </>
                    ) : (
                      <>
                        <Pause aria-hidden="true" className="size-2.5 fill-current text-[#e5c158]" />
                        <span>Jeda Animasi</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="bg-[rgba(20,54,63,0.92)] border border-[rgba(255,255,255,0.15)] rounded-[8px] w-full px-[13px] py-[9px] flex items-center justify-between">
                  <p className="font-jakarta font-bold text-[#f3f7f6] text-[12px]">
                    {heroSlide === 1
                      ? 'Smart Office of BPS Kabupaten Bangka Barat'
                      : 'Gedung Kantor BPS Kabupaten Bangka Barat (Mentok)'}
                  </p>
                  <p className="font-fira font-medium text-[#cadce0] text-[10px]">
                    {heroSlide === 1 ? 'hero-bg.webp (66 KB)' : 'office-1.webp (84 KB)'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 w-full" data-node-id="1:1695">
              <div className="flex gap-[8px] items-start">
                <button
                  type="button"
                  onClick={() => setHeroSlide(1)}
                  className={`${
                    heroSlide === 1
                      ? 'bg-[#e5c158] text-[#1a454f] font-bold'
                      : 'bg-[#235c69] text-[#dcebee] font-semibold hover:bg-[#2b6d7c]'
                  } min-h-[38px] rounded-[8px] px-[12px] py-[6px] font-jakarta text-[12px] transition-colors`}
                >
                  01 Identitas SMOFBAR
                </button>
                <button
                  type="button"
                  onClick={() => setHeroSlide(2)}
                  className={`${
                    heroSlide === 2
                      ? 'bg-[#e5c158] text-[#1a454f] font-bold'
                      : 'bg-[#235c69] text-[#dcebee] font-semibold hover:bg-[#2b6d7c]'
                  } min-h-[38px] rounded-[8px] px-[12px] py-[6px] font-jakarta text-[12px] transition-colors`}
                >
                  02 Gedung Kantor BPS
                </button>
              </div>
              <button
                type="button"
                onClick={() => setHeroSlide(heroSlide === 1 ? 2 : 1)}
                className="group bg-[#235c69] hover:bg-[#2b6d7c] border border-[#3a7482] min-h-[38px] rounded-[8px] px-[14px] py-[7px] font-jakarta font-semibold text-[#f3f7f6] text-[12px] flex items-center gap-1.5 transition-all"
              >
                {heroSlide === 1 ? (
                  <>
                    <span>Foto Kantor</span>
                    <ChevronRight aria-hidden="true" className="size-3.5 text-[#e5c158] transition-transform duration-150 group-hover:translate-x-0.5" />
                  </>
                ) : (
                  <>
                    <ChevronLeft aria-hidden="true" className="size-3.5 text-[#e5c158] transition-transform duration-150 group-hover:-translate-x-0.5" />
                    <span>Identitas</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
