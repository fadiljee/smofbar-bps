import React, { useState } from 'react';
import {
  ArrowRightIcon,
  ChevronRightIcon,
  MapPinIcon,
} from '@heroicons/react/24/outline';
import { HeroVisualArtwork } from '../../components';

interface HeroSectionProps {
  onScrollToSection: (id: string) => void;
}

const KANTOR_IMAGE_SRC = '/images/kantor-bps.jpg';

export function HeroSection({ onScrollToSection }: HeroSectionProps) {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      className="relative w-full py-10 sm:py-14 lg:py-16 border-b border-[#E6E6E6]"
      data-node-id="1:28"
      data-name="Section 01 / Soft-Minimal SaaS Hero"
    >
      <div className="container-smofbar flex flex-col items-center text-center">
        <button
          type="button"
          onClick={() => onScrollToSection('section-matriks')}
          className="inline-flex items-center gap-2 rounded-full bg-white/85 py-1 pl-1 pr-3 text-[13px] text-[#3D3D3D] ring-1 ring-black/5 shadow-xs backdrop-blur hover:bg-white transition-colors"
        >
          <span className="rounded-full bg-[#1C1C1C] px-2.5 py-0.5 text-[12px] font-semibold text-white">
            Baru
          </span>
          <span>
            Pantau kegiatan statistik lewat{' '}
            <u className="decoration-[#4DB6AC] underline-offset-2">Matriks Evaluasi</u>
          </span>
          <ChevronRightIcon aria-hidden="true" className="size-3.5 text-[#9B9B9B]" />
        </button>

        <h1
          className="font-display font-bold text-[#1C1C1C] mt-6 max-w-4xl leading-[1.04] tracking-[-0.04em]"
          style={{ fontSize: 'var(--fs-hero)' }}
          data-node-id="1:34"
        >
          Satu kendali kerja
          <span className="mx-2 inline-block rounded-[22px] bg-[#DDF1EC] px-4 sm:px-5 py-0.5 text-[#0F9D8A] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),0_8px_24px_-8px_rgba(77,182,172,0.35)]">
            Terpadu
          </span>
          <br />
          <span className="text-fade">untuk statistik Bangka Barat.</span>
        </h1>

        <p
          className="mt-5 max-w-xl text-[#3D3D3D] leading-[1.55]"
          style={{ fontSize: 'var(--fs-lead)' }}
          data-node-id="1:35"
        >
          Portal Smart Office BPS Kabupaten Bangka Barat (1903). Akses matriks kegiatan,
          distribusi beban kerja, persuratan, struktur tim, dan potret statistik daerah dalam satu ruang kerja.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3" data-node-id="1:36">
          <button
            type="button"
            onClick={() => onScrollToSection('section-matriks')}
            className="btn-brand h-11 px-6"
            data-node-id="1:37"
          >
            <span>Buka Matriks Kegiatan</span>
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </button>

          <button
            type="button"
            onClick={() => onScrollToSection('section-direktori')}
            className="btn-white h-11 px-5"
            data-node-id="1:39"
          >
            <span className="size-6 rounded-full bg-[#DDF1EC] text-[#0F9D8A] text-[11px] font-bold inline-flex items-center justify-center tabular-nums">
              13
            </span>
            <span>Jelajahi Unit Kerja</span>
          </button>
        </div>

        {/* Full-Width BPS Office Photo Showcase */}
        <div className="animate-hero-trio mt-10 sm:mt-12 w-full max-w-[1120px]">
          <div className="relative w-full h-[260px] sm:h-[380px] lg:h-[460px] rounded-[28px] sm:rounded-[36px] overflow-hidden bg-[#1C1C1C] ring-4 ring-white shadow-[0_20px_50px_-12px_rgba(20,20,20,0.14),0_2px_8px_rgba(20,20,20,0.05)]">
            {!photoError ? (
              <img
                src={KANTOR_IMAGE_SRC}
                alt="Gedung Kantor Badan Pusat Statistik Kabupaten Bangka Barat di Mentok"
                onError={() => setPhotoError(true)}
                className="size-full object-cover object-center"
              />
            ) : (
              <HeroVisualArtwork slide={2} />
            )}

            {/* Subtle bottom vignette for readable caption */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1C1C1C]/75 via-[#1C1C1C]/25 to-transparent"
            />

            {/* Floating Top Chips */}
            <div className="pointer-events-none absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1.5 text-[12px] font-semibold text-[#1C1C1C] shadow-sm ring-1 ring-black/5">
                <MapPinIcon aria-hidden="true" className="size-3.5 text-[#0F9D8A]" />
                <span>Mentok · BPS 1903</span>
              </div>

              <div className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1.5 text-[12px] font-semibold text-[#1C1C1C] shadow-sm ring-1 ring-black/5">
                <span className="size-2 rounded-full bg-[#0F9D8A]" aria-hidden="true" />
                <span>13 Unit Kerja Aktif</span>
              </div>
            </div>

            {/* Bottom Caption Strip */}
            <div className="absolute inset-x-4 sm:inset-x-6 bottom-4 sm:bottom-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-left">
              <div>
                <p className="font-display font-bold text-white text-[17px] sm:text-[20px] leading-snug drop-shadow-xs">
                  Gedung Kantor BPS Kabupaten Bangka Barat
                </p>
                <p className="text-[12.5px] sm:text-[13px] text-white/85">
                  Kompleks Perkantoran Pemerintah Kabupaten Bangka Barat, Belo Laut, Mentok
                </p>
              </div>
              <span className="self-start sm:self-auto rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[11.5px] font-semibold text-[#0F9D8A] tabular-nums shrink-0">
                TA 2024/2025
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
