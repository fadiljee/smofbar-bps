import React from 'react';
import { Pause, Play } from 'lucide-react';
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
      className="bg-[#0c343d] relative shrink-0 w-full animate-scroll-reveal"
      data-node-id="1:28"
      data-name="Section 01 / Asymmetric Split Hero"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] pt-[56px] pb-[68px]">
        <div
          className="flex flex-col xl:flex-row items-center justify-between gap-10 w-full max-w-[1280px] mx-auto"
          data-node-id="1:29"
        >
          {/* Hero Editorial Column */}
          <div
            className="w-full xl:w-[700px] flex flex-col gap-[20px] items-start"
            data-node-id="1:30"
          >
            <p className="font-fira font-bold text-[11px] text-[#facc15] tracking-wider uppercase">
              BPS KABUPATEN BANGKA BARAT (1903)
            </p>
            <h1
              className="font-jakarta font-extrabold text-[34px] sm:text-[46px] leading-[1.12] sm:leading-[52px] text-[#f8faf9] tracking-[-1.2px]"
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
            <div className="flex flex-wrap gap-[12px] items-center py-[4px]" data-node-id="1:36">
              <button
                type="button"
                onClick={() => onScrollToSection('section-matriks')}
                className="bg-[#facc15] hover:bg-[#fde047] min-h-[46px] rounded-[8px] px-[22px] py-[12px] font-jakarta font-extrabold text-[#0c343d] text-[14px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c343d] focus-visible:ring-[#facc15]"
                data-node-id="1:37"
              >
                Buka Matriks Kegiatan 2024
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('section-struktur')}
                className="bg-[#134f5c] hover:bg-[#195f6f] border border-[#35798a] min-h-[46px] rounded-[8px] px-[20px] py-[12px] font-jakarta font-semibold text-[#f8faf9] text-[14px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c343d] focus-visible:ring-[#facc15]"
                data-node-id="1:39"
              >
                Lihat Struktur Tim Kerja
              </button>
            </div>

            {/* Hero Metrics Strip */}
            <div
              className="border-t border-[#1e4e5a] w-full flex flex-wrap gap-x-10 gap-y-4 items-center pt-[20px]"
              data-node-id="1:41"
            >
              <div className="flex flex-col gap-[2px]">
                <span className="font-jakarta font-extrabold text-[#f8faf9] text-[20px] tabular-nums">
                  12 Portal
                </span>
                <span className="font-jakarta font-medium text-[#9ec0c7] text-[12px]">
                  Halaman &amp; Subpage Fungsi
                </span>
              </div>
              <div className="flex flex-col gap-[2px]">
                <span className="font-jakarta font-extrabold text-[#f8faf9] text-[20px] tabular-nums">
                  6 Fungsi Utama
                </span>
                <span className="font-jakarta font-medium text-[#9ec0c7] text-[12px]">
                  Umum, Sosial, Prod, Dist, Nerwilis, PTI
                </span>
              </div>
              <div className="flex flex-col gap-[2px]">
                <span className="font-jakarta font-extrabold text-[#facc15] text-[20px] tabular-nums">
                  TA 2024/2025
                </span>
                <span className="font-jakarta font-medium text-[#9ec0c7] text-[12px]">
                  Matriks, RPD &amp; FRA Aktif
                </span>
              </div>
            </div>
          </div>

          {/* Hero Office Showcase */}
          <div
            className="bg-[#092830] border border-[#245866] flex flex-col gap-[12px] items-start p-[14px] relative rounded-[14px] w-full xl:w-[520px] shrink-0"
            data-node-id="1:1685"
          >
            <div
              className="border border-[#1d4e59] h-[280px] relative rounded-[10px] shrink-0 w-full overflow-hidden"
              data-node-id="1:1686"
            >
              <HeroVisualArtwork slide={heroSlide} />

              <div className="flex flex-col items-start justify-end p-[12px] relative size-full z-10">
                <div className="bg-[rgba(9,37,44,0.92)] border border-[#245866] rounded-[8px] w-full px-[14px] py-[10px] flex items-center justify-between gap-2">
                  <p className="font-jakarta font-bold text-[#f8faf9] text-[12.5px]">
                    {heroSlide === 1
                      ? 'Smart Office of BPS Kabupaten Bangka Barat'
                      : 'Gedung Kantor BPS Kabupaten Bangka Barat (Mentok)'}
                  </p>
                  <span className="font-fira font-bold text-[#facc15] text-[10.5px] tabular-nums shrink-0">
                    0{heroSlide} / 02
                  </span>
                </div>
              </div>
            </div>

            {/* Clean Architectural Switcher Bar */}
            <div
              className="flex flex-wrap items-center justify-between gap-2 w-full"
              data-node-id="1:1695"
            >
              <div className="flex flex-wrap gap-[8px] items-center" role="tablist" aria-label="Tampilan sampul beranda">
                <button
                  type="button"
                  role="tab"
                  aria-selected={heroSlide === 1}
                  onClick={() => setHeroSlide(1)}
                  className={`${
                    heroSlide === 1
                      ? 'bg-[#facc15] text-[#0c343d] font-bold'
                      : 'bg-[#134f5c] text-[#d6e8ec] font-semibold hover:bg-[#185d6c]'
                  } min-h-[44px] rounded-[8px] px-[14px] py-[8px] font-jakarta text-[12.5px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]`}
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
                      ? 'bg-[#facc15] text-[#0c343d] font-bold'
                      : 'bg-[#134f5c] text-[#d6e8ec] font-semibold hover:bg-[#185d6c]'
                  } min-h-[44px] rounded-[8px] px-[14px] py-[8px] font-jakarta text-[12.5px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]`}
                >
                  02 Gedung Kantor BPS
                </button>
              </div>

              <button
                type="button"
                onClick={togglePause}
                aria-label={paused ? 'Lanjutkan rotasi otomatis sampul' : 'Jeda rotasi otomatis sampul'}
                className="bg-[#134f5c] hover:bg-[#195f6f] border border-[#2b6a7a] min-h-[44px] rounded-[8px] px-[14px] py-[8px] cursor-pointer flex items-center gap-2 font-fira font-bold text-[11px] text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
              >
                {paused ? (
                  <>
                    <Play className="size-3 fill-current text-[#facc15]" aria-hidden="true" />
                    <span>Putar</span>
                  </>
                ) : (
                  <>
                    <Pause className="size-3 fill-current text-[#facc15]" aria-hidden="true" />
                    <span>Jeda</span>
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
