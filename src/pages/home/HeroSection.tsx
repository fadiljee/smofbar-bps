import React from 'react';
import {
  PauseIcon as Pause,
  PlayIcon as Play,
} from '@heroicons/react/24/outline';
import { HeroVisualArtwork } from '../../components';
import { ArrowButton } from '../../components/ui/ArrowButton';
import { OrbitOrnament } from '../../components/ui/OrbitOrnament';
import { StatChip } from '../../components/ui/StatChip';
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
      className="bg-[#F6F3EE] relative shrink-0 w-full overflow-hidden border-b border-[#E4E1DA]"
      data-node-id="1:28"
      data-name="Section 01 / Editorial Split Hero"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-8 right-[14%] size-[340px] rounded-full bg-[#D4F53C]"
      />
      <OrbitOrnament
        animated
        className="hidden lg:block absolute -top-12 right-[6%] w-[480px] h-[480px] text-[#141414]/20"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16 sm:pb-20 relative z-10">
        <div
          className="grid grid-cols-1 xl:grid-cols-12 items-center gap-10 lg:gap-12 w-full"
          data-node-id="1:29"
        >
          <div className="xl:col-span-6 flex flex-col gap-6 items-start" data-node-id="1:30">
            <h1
              className="font-display font-medium text-[#141414]"
              style={{ fontSize: 'var(--fs-hero)', lineHeight: 0.98 }}
              data-node-id="1:34"
            >
              Satu Portal.
              <br />
              Seluruh Kerja Statistik.
            </h1>

            <p
              className="font-jakarta font-normal text-[#6A6A64] leading-relaxed max-w-[520px]"
              style={{ fontSize: 'var(--fs-lead)' }}
              data-node-id="1:35"
            >
              Pantau. Kolaborasi. Selesaikan. Portal Smart Office BPS Kabupaten Bangka Barat (1903)
              untuk matriks kegiatan, beban kerja, persuratan, dan potret statistik daerah.
            </p>

            <div className="flex flex-wrap gap-3 items-center pt-1" data-node-id="1:36">
              <ArrowButton
                variant="solid"
                onClick={() => onScrollToSection('section-matriks')}
                data-node-id="1:37"
              >
                Buka Matriks Kegiatan
              </ArrowButton>

              <ArrowButton
                variant="outline"
                onClick={() => onScrollToSection('section-struktur')}
                data-node-id="1:39"
              >
                Lihat Struktur Tim
              </ArrowButton>
            </div>

            <div
              className="border-t border-[#E4E1DA] w-full flex flex-wrap gap-x-10 gap-y-4 items-center pt-6 mt-2"
              data-node-id="1:41"
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-fira font-semibold text-[#141414] text-[20px] tabular-nums">
                  14 Portal
                </span>
                <span className="font-jakarta text-[#6A6A64] text-[12.5px]">
                  Halaman &amp; Kanal Fungsi
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-fira font-semibold text-[#141414] text-[20px] tabular-nums">
                  6 Fungsi
                </span>
                <span className="font-jakarta text-[#6A6A64] text-[12.5px]">
                  Umum, Sosial, Prod, Dist, Nerwilis, PTI
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-fira font-semibold text-[#141414] text-[20px] tabular-nums">
                  TA 2024/2025
                </span>
                <span className="font-jakarta text-[#6A6A64] text-[12.5px]">
                  Matriks, RPD &amp; FRA Aktif
                </span>
              </div>
            </div>
          </div>

          <div className="xl:col-span-6 relative flex flex-col gap-3" data-node-id="1:1685">
            <div className="sm:absolute sm:-top-5 sm:right-5 z-20 self-start">
              <StatChip
                value="13 Unit"
                label="unit kerja aktif"
                badges={['02', '07', '14']}
              />
            </div>

            <div className="bg-white border border-[#E4E1DA] rounded-[var(--radius-lg)] p-3 shadow-[0_1px_2px_rgb(0_0_0/0.04)]">
              <div
                className="h-[270px] sm:h-[330px] relative rounded-[var(--radius-md)] w-full overflow-hidden border border-[#E4E1DA]"
                data-node-id="1:1686"
              >
                <HeroVisualArtwork slide={heroSlide} />

                <div className="flex flex-col items-start justify-end p-3.5 relative size-full z-10">
                  <div className="bg-[#141414]/90 backdrop-blur-sm border border-white/10 rounded-[var(--radius-sm)] w-full px-4 py-3 flex items-center justify-between gap-2">
                    <p className="font-jakarta font-medium text-white text-[13px]">
                      {heroSlide === 1
                        ? 'Smart Office of BPS Kabupaten Bangka Barat'
                        : 'Gedung Kantor BPS Kabupaten Bangka Barat (Mentok)'}
                    </p>
                    <span className="font-fira font-semibold text-[#D4F53C] text-[11px] tabular-nums shrink-0">
                      0{heroSlide} / 02
                    </span>
                  </div>
                </div>
              </div>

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
                        ? 'bg-[#141414] text-white font-medium'
                        : 'bg-[#F6F3EE] hover:bg-[#E4E1DA] text-[#6A6A64] hover:text-[#141414] font-medium'
                    } min-h-[44px] rounded-[var(--radius-pill)] px-4 py-2 font-jakarta text-[12.5px] cursor-pointer transition-colors`}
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
                        ? 'bg-[#141414] text-white font-medium'
                        : 'bg-[#F6F3EE] hover:bg-[#E4E1DA] text-[#6A6A64] hover:text-[#141414] font-medium'
                    } min-h-[44px] rounded-[var(--radius-pill)] px-4 py-2 font-jakarta text-[12.5px] cursor-pointer transition-colors`}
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
                  className="bg-[#F6F3EE] hover:bg-[#E4E1DA] border border-[#E4E1DA] min-h-[44px] rounded-[var(--radius-pill)] px-4 py-2 cursor-pointer flex items-center gap-2 font-fira font-semibold text-[11px] text-[#141414] transition-colors"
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
