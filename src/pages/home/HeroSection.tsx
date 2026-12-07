import React from 'react';
import {
  ArrowRightIcon as ArrowRight,
  PauseIcon as Pause,
  PlayIcon as Play,
} from '@heroicons/react/24/outline';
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
      className="bg-[#f5f6ef] relative shrink-0 w-full overflow-hidden border-b border-[#aecdcb]"
      data-node-id="1:28"
      data-name="Section 01 / Editorial Split Hero"
    >
      {/* Forest-sage orbital arc behind hero right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="pointer-events-none hidden lg:block absolute -top-24 right-8 w-[540px] h-[540px] text-[#aecdcb]"
      >
        <circle cx="300" cy="300" r="245" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="340" cy="270" r="165" fill="#aecdcb" fillOpacity="0.72" />
      </svg>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[72px] pt-[40px] sm:pt-[56px] pb-[52px] sm:pb-[68px] relative z-10">
        <div
          className="grid grid-cols-1 xl:grid-cols-12 items-center gap-10 lg:gap-12 w-full"
          data-node-id="1:29"
        >
          {/* Left Editorial Column (7 cols) */}
          <div className="xl:col-span-6 flex flex-col gap-6 items-start" data-node-id="1:30">
            <h1
              className="font-display font-medium text-[length:var(--fs-hero)] leading-[1.04] text-[#2f4550] tracking-[-0.035em]"
              data-node-id="1:34"
            >
              Satu Kendali Kerja &amp; Data Statistik Bangka Barat.
            </h1>

            <p
              className="font-jakarta font-normal text-[16px] sm:text-[17px] leading-[1.6] text-[#4b6b75] max-w-[540px]"
              data-node-id="1:35"
            >
              Portal Smart Office BPS Kabupaten Bangka Barat (1903). Akses matriks kegiatan,
              distribusi beban kerja, persuratan, struktur tim, hingga potret statistik daerah.
            </p>

            {/* Pill CTA Row */}
            <div className="flex flex-wrap gap-3 items-center pt-1" data-node-id="1:36">
              <button
                type="button"
                onClick={() => onScrollToSection('section-matriks')}
                className="group bg-[#2f4550] hover:bg-[#4b6b75] min-h-[48px] rounded-full pl-6 pr-2 py-2 font-jakarta font-medium text-[#dceae2] text-[14px] cursor-pointer inline-flex items-center gap-3.5 transition-colors"
                data-node-id="1:37"
              >
                <span>Buka Matriks Kegiatan</span>
                <span className="size-8 rounded-full bg-[#aecdcb] text-[#2f4550] flex items-center justify-center transition-transform duration-150 group-hover:translate-x-0.5">
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => onScrollToSection('section-struktur')}
                className="bg-white hover:bg-[#dceae2] border border-[#aecdcb] min-h-[48px] rounded-full px-6 py-2.5 font-jakarta font-medium text-[#2f4550] text-[14px] cursor-pointer transition-colors"
                data-node-id="1:39"
              >
                Lihat Struktur Tim
              </button>
            </div>

            {/* Clean Real Metrics Strip */}
            <div
              className="border-t border-[#aecdcb] w-full flex flex-wrap gap-x-10 gap-y-4 items-center pt-6 mt-2"
              data-node-id="1:41"
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-display font-semibold text-[#2f4550] text-[22px] tabular-nums">
                  14 Portal
                </span>
                <span className="font-jakarta text-[#4b6b75] text-[12.5px]">
                  Halaman &amp; Kanal Fungsi
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-display font-semibold text-[#2f4550] text-[22px] tabular-nums">
                  6 Fungsi Utama
                </span>
                <span className="font-jakarta text-[#4b6b75] text-[12.5px]">
                  Umum, Sosial, Prod, Dist, Nerwilis, PTI
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-display font-semibold text-[#2f4550] text-[22px] tabular-nums">
                  TA 2024/2025
                </span>
                <span className="font-jakarta text-[#4b6b75] text-[12.5px]">
                  Matriks, RPD &amp; FRA Aktif
                </span>
              </div>
            </div>
          </div>

          {/* Right Sculptural Visual Showcase (6 cols) */}
          <div className="xl:col-span-6 relative flex flex-col gap-3" data-node-id="1:1685">
            {/* Floating info pill */}
            <div className="hidden sm:flex items-center gap-3 bg-white/95 border border-[#aecdcb] shadow-[0_12px_32px_rgba(47,69,80,0.1)] rounded-full px-4 py-2 absolute -top-4 right-5 z-20">
              <span className="size-8 rounded-full bg-[#aecdcb] text-[#2f4550] font-fira font-bold text-[11px] flex items-center justify-center shrink-0">
                1903
              </span>
              <div className="leading-tight pr-1">
                <p className="font-jakarta font-semibold text-[#2f4550] text-[13px] tabular-nums">
                  14 Kanal Aktif
                </p>
                <p className="font-jakarta text-[#4b6b75] text-[11px]">
                  BPS Kab. Bangka Barat
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#aecdcb] rounded-[26px] p-3 shadow-[0_16px_44px_rgba(47,69,80,0.08)]">
              <div
                className="h-[270px] sm:h-[320px] relative rounded-[20px] w-full overflow-hidden border border-[#aecdcb]"
                data-node-id="1:1686"
              >
                <HeroVisualArtwork slide={heroSlide} />

                <div className="flex flex-col items-start justify-end p-3.5 relative size-full z-10">
                  <div className="bg-[#2f4550]/90 border border-[#7ba3a8]/40 rounded-[14px] w-full px-4 py-3 flex items-center justify-between gap-2">
                    <p className="font-jakarta font-medium text-[#dceae2] text-[13px]">
                      {heroSlide === 1
                        ? 'Smart Office of BPS Kabupaten Bangka Barat'
                        : 'Gedung Kantor BPS Kabupaten Bangka Barat (Mentok)'}
                    </p>
                    <span className="font-fira font-bold text-[#aecdcb] text-[11px] tabular-nums shrink-0">
                      0{heroSlide} / 02
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean Switcher Bar */}
              <div
                className="flex flex-wrap items-center justify-between gap-2 w-full pt-3"
                data-node-id="1:1695"
              >
                <div
                  className="flex flex-wrap gap-2 items-center"
                  role="tablist"
                  aria-label="Tampilan sampul beranda"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={heroSlide === 1}
                    onClick={() => setHeroSlide(1)}
                    className={`${
                      heroSlide === 1
                        ? 'bg-[#2f4550] text-[#dceae2] font-semibold'
                        : 'bg-[#f5f6ef] hover:bg-[#dceae2] text-[#4b6b75] font-medium'
                    } min-h-[44px] rounded-full px-4 py-2 font-jakarta text-[12.5px] cursor-pointer transition-colors`}
                  >
                    01 Identitas SMOFBAR
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={heroSlide === 2}
                    onClick={() => setHeroSlide(2)}
                    className={`${
                      heroSlide === 2
                        ? 'bg-[#2f4550] text-[#dceae2] font-semibold'
                        : 'bg-[#f5f6ef] hover:bg-[#dceae2] text-[#4b6b75] font-medium'
                    } min-h-[44px] rounded-full px-4 py-2 font-jakarta text-[12.5px] cursor-pointer transition-colors`}
                  >
                    02 Gedung Kantor BPS
                  </button>
                </div>

                <button
                  type="button"
                  onClick={togglePause}
                  aria-label={
                    paused ? 'Lanjutkan rotasi otomatis sampul' : 'Jeda rotasi otomatis sampul'
                  }
                  className="bg-[#f5f6ef] hover:bg-[#dceae2] border border-[#aecdcb] min-h-[44px] rounded-full px-4 py-2 cursor-pointer flex items-center gap-2 font-fira font-semibold text-[11px] text-[#2f4550] transition-colors"
                >
                  {paused ? (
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
      </div>
    </section>
  );
}
