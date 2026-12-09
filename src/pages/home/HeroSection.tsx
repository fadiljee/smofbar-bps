import React, { useState } from 'react';
import {
  ArrowRightIcon,
  ChevronRightIcon,
  DocumentTextIcon,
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
      className="relative w-full py-12 sm:py-16 lg:py-20 border-b border-[#E6E6E6]"
      data-node-id="1:28"
      data-name="Section 01 / Soft-Minimal SaaS Hero"
    >
      <div className="container-smofbar flex flex-col items-center text-center">
        <button
          type="button"
          onClick={() => onScrollToSection('section-matriks')}
          className="inline-flex items-center gap-2 rounded-full bg-white/80 py-1 pl-1 pr-3 text-[13px] text-[#3D3D3D] ring-1 ring-black/5 shadow-xs backdrop-blur hover:bg-white transition-colors"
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
          className="font-display font-bold text-[#1C1C1C] mt-7 max-w-4xl leading-[1.04] tracking-[-0.04em]"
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
          className="mt-6 max-w-xl text-[#3D3D3D] leading-[1.55]"
          style={{ fontSize: 'var(--fs-lead)' }}
          data-node-id="1:35"
        >
          Portal Smart Office BPS Kabupaten Bangka Barat (1903). Akses matriks kegiatan,
          distribusi beban kerja, persuratan, struktur tim, dan potret statistik daerah dalam satu ruang kerja.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3" data-node-id="1:36">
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

        {/* Signature Trio of Tilted Feature Cards (§6.5) with BPS Office Centerpiece */}
        <div className="animate-hero-trio mt-14 sm:mt-16 grid w-full grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Card 1: Mini UI Panel + Mint Button */}
          <article className="card-feature relative min-h-[280px] overflow-hidden flex flex-col justify-between md:-rotate-[4deg] md:translate-y-3">
            <div className="h-[144px] flex items-center justify-center">
              <div className="w-full max-w-[230px] rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#9B9B9B] mb-3">
                  <span>DOKUMEN AKTIF</span>
                  <span className="tabular-nums text-[#0F9D8A]">TA 2025</span>
                </div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="size-8 rounded-xl bg-[#DDF1EC] text-[#0F9D8A] flex items-center justify-center shrink-0">
                    <DocumentTextIcon aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-[#1C1C1C] truncate">Matriks &amp; RPD</p>
                    <p className="text-[11px] text-[#9B9B9B] truncate">13 Unit Kerja</p>
                  </div>
                </div>
                <span className="btn-mint w-full min-h-8 py-1.5 text-[12px] pointer-events-none">
                  Buka Dokumen
                </span>
              </div>
            </div>

            <div className="pt-4">
              <p className="label-kartu">Kami permudah</p>
              <p className="mt-1 text-[16px] font-medium leading-snug text-[#9B9B9B]">
                Satu portal, <strong className="font-semibold text-[#1C1C1C]">semua tim kerja</strong> terhubung.
              </p>
            </div>
          </article>

          {/* Card 2 (Center Focal): Gedung Kantor BPS Kabupaten Bangka Barat */}
          <article className="card-feature relative min-h-[280px] overflow-hidden flex flex-col justify-between">
            <div className="relative h-[152px] w-full rounded-[22px] overflow-hidden bg-[#1C1C1C] ring-1 ring-black/10 shadow-sm">
              {!photoError ? (
                <img
                  src={KANTOR_IMAGE_SRC}
                  alt="Gedung Kantor BPS Kabupaten Bangka Barat di Mentok"
                  onError={() => setPhotoError(true)}
                  className="size-full object-cover"
                />
              ) : (
                <HeroVisualArtwork slide={2} />
              )}
              <div className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold text-[#1C1C1C] shadow-xs">
                <MapPinIcon aria-hidden="true" className="size-3 text-[#0F9D8A]" />
                <span>Mentok · 1903</span>
              </div>
            </div>

            <div className="pt-4">
              <p className="label-kartu">Kantor BPS Bangka Barat</p>
              <p className="mt-1 text-[16px] font-medium leading-snug text-[#9B9B9B]">
                Pusat layanan <strong className="font-semibold text-[#1C1C1C]">statistik resmi</strong> daerah.
              </p>
            </div>
          </article>

          {/* Card 3: 4-Bar Progress Graphic with Teal Highlight */}
          <article className="card-feature relative min-h-[280px] overflow-hidden flex flex-col justify-between md:rotate-[3deg] md:translate-y-3">
            <div className="h-[144px] relative flex items-end justify-center gap-3 px-4 pt-6 pb-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-[42%] border-t-2 border-dashed border-[#7FD1C3]"
              />
              <div className="w-10 h-14 rounded-t-xl bg-[#E3E3E3]" />
              <div className="w-10 h-20 rounded-t-xl bg-[#E3E3E3]" />
              <div className="w-10 h-24 rounded-t-xl bg-gradient-to-b from-[#86CDB9] to-[#BFE6DB] shadow-xs relative z-10" />
              <div className="w-10 h-16 rounded-t-xl bg-[#E3E3E3]" />
            </div>

            <div className="pt-4">
              <p className="label-kartu">Kendali kinerja</p>
              <p className="mt-1 text-[16px] font-medium leading-snug text-[#9B9B9B]">
                Pantau <strong className="font-semibold text-[#1C1C1C]">progres &amp; beban kerja</strong> jelas.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
