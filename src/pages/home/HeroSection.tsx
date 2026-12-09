import React from 'react';
import {
  ArrowRightIcon,
  ChevronRightIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline';

interface HeroSectionProps {
  onScrollToSection: (id: string) => void;
}

export function HeroSection({ onScrollToSection }: HeroSectionProps) {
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

        {/* Signature Trio of Tilted Feature Cards (§6.5) */}
        <div className="animate-hero-trio mt-12 sm:mt-14 grid w-full grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Card 1: Mini UI Panel + Mint Button */}
          <article className="card-feature relative min-h-[268px] overflow-hidden flex flex-col justify-between md:-rotate-[4deg] md:translate-y-3">
            <div className="h-[132px] flex items-center justify-center">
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

          {/* Card 2: Stacked Activity Bubbles (§6.9) */}
          <article className="card-feature relative min-h-[268px] overflow-hidden flex flex-col justify-between">
            <div className="h-[132px] flex flex-col justify-center gap-2 relative">
              <div className="flex items-start gap-2.5 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5 relative z-10">
                <span className="size-8 rounded-full bg-[#F2826B]/20 text-[#1C1C1C] text-[11px] font-bold flex items-center justify-center shrink-0">
                  UM
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-medium text-[#9B9B9B]">Subbagian Umum</p>
                    <span className="rounded-full bg-[#D6F5DC] px-2 py-0.5 text-[10px] font-semibold text-[#2E9E4F]">
                      Selesai
                    </span>
                  </div>
                  <p className="text-[12.5px] font-medium leading-snug text-[#1C1C1C] mt-0.5">
                    RPD &amp; FRA triwulan terbaru sudah diperbarui.
                  </p>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="flex items-start gap-2.5 rounded-2xl bg-white p-2.5 shadow-xs ring-1 ring-black/5 -translate-x-2 -mt-1 opacity-60 blur-[1px]"
              >
                <span className="size-7 rounded-full bg-[#DDF1EC] text-[#0F9D8A] text-[10px] font-bold flex items-center justify-center shrink-0">
                  NW
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] text-[#9B9B9B]">Tim Nerwilis</p>
                  <p className="text-[12px] font-medium text-[#1C1C1C] truncate">
                    Sinkronisasi berita ekonomi harian aktif.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <p className="label-kartu">Kolaborasi cepat</p>
              <p className="mt-1 text-[16px] font-medium leading-snug text-[#9B9B9B]">
                Alur <strong className="font-semibold text-[#1C1C1C]">persuratan &amp; koordinasi</strong> rapi.
              </p>
            </div>
          </article>

          {/* Card 3: 4-Bar Progress Graphic with Teal Highlight */}
          <article className="card-feature relative min-h-[268px] overflow-hidden flex flex-col justify-between md:rotate-[3deg] md:translate-y-3">
            <div className="h-[132px] relative flex items-end justify-center gap-3 px-4 pt-6 pb-2">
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
