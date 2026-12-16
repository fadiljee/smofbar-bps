import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRightIcon,
  BuildingOffice2Icon,
  CalendarDaysIcon,
  ChevronDownIcon,
  DocumentTextIcon,
  MapPinIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';

interface HeroSectionProps {
  onScrollToSection: (id: string) => void;
}

let heroEntrancePlayed = false;

export function HeroSection({ onScrollToSection }: HeroSectionProps) {
  const [animateEntrance] = useState(() => !heroEntrancePlayed);

  useEffect(() => {
    heroEntrancePlayed = true;
  }, []);

  const staggerCls = '';
  const floatCls = '';

  return (
    <section
      className="relative w-full -mt-[76px] pt-[108px] sm:pt-[124px] pb-10 sm:pb-12 min-h-[680px] lg:min-h-[calc(100vh-12px)] flex flex-col justify-between overflow-hidden"
      data-node-id="1:28"
      data-name="Section 01 / Full-Bleed Office Background Hero"
    >
      {/* Full-bleed BPS Kabupaten Bangka Barat office photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <img
          src="/images/header-kantor.jpg"
          alt=""
          width={1920}
          height={928}
          fetchPriority="high"
          decoding="sync"
          className="size-full object-cover object-center"
        />
      </div>

      {/* Soft atmospheric scrims: crisp left readability, vibrant building center-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F5F5F5]/88 via-[#F5F5F5]/52 via-38% to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#F5F5F5]/50 via-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F5F5F5] via-[#F5F5F5]/30 to-transparent"
      />

      {/* Main Hero Content */}
      <motion.div
        initial={animateEntrance ? { opacity: 0, y: 12 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="container-smofbar relative z-10 flex-1 flex flex-col justify-between gap-12 lg:gap-16"
      >
        {/* Top Split: Left Editorial Headline + Top-Right Floating Glass Card */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pt-4 sm:pt-8">
          <div className="max-w-[560px] flex flex-col items-start text-left">
            <p
              className={`${staggerCls} text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0A6E61]`}
              style={{ '--hero-delay': '0ms' } as React.CSSProperties}
            >
              Portal Smart Office · BPS 1903
            </p>

            <h1
              className={`${staggerCls} font-display font-bold text-[#1C1C1C] mt-3 leading-[1.03] tracking-[-0.04em]`}
              style={{
                fontSize: 'clamp(2.5rem, 4.2vw + 0.8rem, 4.1rem)',
                '--hero-delay': '70ms',
              } as React.CSSProperties}
              data-node-id="1:34"
            >
              Satu kendali kerja
              <br />
              terpadu untuk
              <br />
              Bangka Barat.
            </h1>

            <p
              className={`${staggerCls} mt-5 max-w-[460px] text-[15px] sm:text-[16px] text-[#3D3D3D] leading-[1.6]`}
              style={{ '--hero-delay': '140ms' } as React.CSSProperties}
              data-node-id="1:35"
            >
              Portal Smart Office BPS Kabupaten Bangka Barat. Akses matriks kegiatan,
              distribusi beban kerja, persuratan, struktur tim, dan potret statistik daerah.
            </p>

            <div
              className={`${staggerCls} mt-7 flex flex-wrap items-center gap-3`}
              style={{ '--hero-delay': '210ms' } as React.CSSProperties}
              data-node-id="1:36"
            >
              <button
                type="button"
                onClick={() => onScrollToSection('section-matriks')}
                className="btn-brand h-12 px-6 text-[14px]"
                data-node-id="1:37"
              >
                <span>Buka Matriks Kegiatan</span>
                <ArrowRightIcon aria-hidden="true" className="size-4" />
              </button>

              <button
                type="button"
                onClick={() => onScrollToSection('section-direktori')}
                className="btn-white h-12 px-5 text-[14px]"
                data-node-id="1:39"
              >
                <span>Jelajahi Unit Kerja</span>
              </button>
            </div>
          </div>

          {/* Floating Liquid Glass Card (Top-Right, matching reference) */}
          <div className={`${floatCls} hidden lg:block shrink-0 mt-4`}>
            <aside className="flex flex-col gap-3 w-[216px] rounded-[24px] bg-white/48 backdrop-blur-xl p-5 ring-1 ring-white/75 shadow-[0_12px_32px_-8px_rgba(20,20,20,0.12),inset_0_1px_0_rgba(255,255,255,0.92)] text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-white/60 hover:ring-white hover:shadow-[0_18px_36px_-10px_rgba(20,20,20,0.16)]">
              <span className="size-10 rounded-2xl bg-[#DDF1EC]/90 text-[#0A6E61] flex items-center justify-center">
                <UsersIcon aria-hidden="true" className="size-5 stroke-[1.75]" />
              </span>
              <p className="text-[13.5px] leading-snug text-[#3D3D3D]">
                Lebih dari <strong className="font-bold text-[#1C1C1C]">13 unit kerja</strong>{' '}
                terhubung aktif dalam satu portal.
              </p>
            </aside>
          </div>
        </div>

        {/* Bottom Glass Stat Cards Row (3 Light Frosted + 1 Dark Frosted) */}
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch">
            <div
              className={`${staggerCls} lg:col-span-3 rounded-[22px] bg-white/48 backdrop-blur-xl p-4 sm:p-5 ring-1 ring-white/75 shadow-[0_12px_28px_-8px_rgba(20,20,20,0.12),inset_0_1px_0_rgba(255,255,255,0.92)] flex items-center gap-3.5 text-left transition-all duration-300 ease-out hover:-translate-y-0.5 hover:ring-white hover:shadow-[0_18px_36px_-10px_rgba(20,20,20,0.16)]`}
              style={{ '--hero-delay': '260ms' } as React.CSSProperties}
            >
              <span className="size-11 rounded-full bg-[#0A6E61] text-white flex items-center justify-center shrink-0 shadow-xs">
                <DocumentTextIcon aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="font-display font-bold text-[18px] text-[#1C1C1C] leading-tight tabular-nums">
                  14 Portal
                </p>
                <p className="text-[12.5px] text-[#3D3D3D] leading-snug mt-0.5">
                  Halaman &amp; kanal fungsi
                </p>
              </div>
            </div>

            <div
              className={`${staggerCls} lg:col-span-3 rounded-[22px] bg-white/48 backdrop-blur-xl p-4 sm:p-5 ring-1 ring-white/75 shadow-[0_12px_28px_-8px_rgba(20,20,20,0.12),inset_0_1px_0_rgba(255,255,255,0.92)] flex items-center gap-3.5 text-left transition-all duration-300 ease-out hover:-translate-y-0.5 hover:ring-white hover:shadow-[0_18px_36px_-10px_rgba(20,20,20,0.16)]`}
              style={{ '--hero-delay': '320ms' } as React.CSSProperties}
            >
              <span className="size-11 rounded-full bg-[#0A6E61] text-white flex items-center justify-center shrink-0 shadow-xs">
                <BuildingOffice2Icon aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="font-display font-bold text-[18px] text-[#1C1C1C] leading-tight tabular-nums">
                  6 Fungsi Utama
                </p>
                <p className="text-[12.5px] text-[#3D3D3D] leading-snug mt-0.5 truncate">
                  Umum, Sosial, Prod, Dist, Nerwilis, PTI
                </p>
              </div>
            </div>

            <div
              className={`${staggerCls} lg:col-span-3 rounded-[22px] bg-white/48 backdrop-blur-xl p-4 sm:p-5 ring-1 ring-white/75 shadow-[0_12px_28px_-8px_rgba(20,20,20,0.12),inset_0_1px_0_rgba(255,255,255,0.92)] flex items-center gap-3.5 text-left transition-all duration-300 ease-out hover:-translate-y-0.5 hover:ring-white hover:shadow-[0_18px_36px_-10px_rgba(20,20,20,0.16)]`}
              style={{ '--hero-delay': '380ms' } as React.CSSProperties}
            >
              <span className="size-11 rounded-full bg-[#0A6E61] text-white flex items-center justify-center shrink-0 shadow-xs">
                <CalendarDaysIcon aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="font-display font-bold text-[18px] text-[#1C1C1C] leading-tight tabular-nums">
                  TA 2024/2025
                </p>
                <p className="text-[12.5px] text-[#3D3D3D] leading-snug mt-0.5">
                  Matriks, RPD &amp; FRA aktif
                </p>
              </div>
            </div>

            {/* Dark-Tinted Frosted Glass Identity Card (bottom-right) */}
            <div
              className={`${staggerCls} lg:col-span-3 rounded-[22px] bg-[#1C1C1C]/48 backdrop-blur-xl p-4 sm:p-5 ring-1 ring-white/30 shadow-[0_12px_28px_-8px_rgba(20,20,20,0.22),inset_0_1px_0_rgba(255,255,255,0.25)] flex flex-col justify-center text-left text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:ring-white/50 hover:shadow-[0_18px_36px_-10px_rgba(20,20,20,0.28)]`}
              style={{ '--hero-delay': '440ms' } as React.CSSProperties}
            >
              <div className="flex items-center gap-2">
                <MapPinIcon aria-hidden="true" className="size-5 text-[#86CDB9] shrink-0" />
                <span className="font-display font-bold text-[24px] leading-none tabular-nums">
                  1903
                </span>
              </div>
              <p className="text-[13px] font-semibold text-white mt-1.5 leading-tight">
                BPS Kab. Bangka Barat
              </p>
              <p className="text-[11.5px] text-white/80 mt-0.5">
                Mentok, Kep. Bangka Belitung
              </p>
            </div>
          </div>

          {/* Subtle scroll-down indicator */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => onScrollToSection('section-direktori')}
              aria-label="Gulir ke Direktori Unit Kerja"
              className="h-9 w-6 rounded-full border border-[#1C1C1C]/35 bg-white/50 backdrop-blur-sm flex items-center justify-center text-[#1C1C1C] hover:bg-white/80 transition-colors"
            >
              <ChevronDownIcon aria-hidden="true" className="size-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
