import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight as ArrowRightIcon,
  Building2 as BuildingOffice2Icon,
  CalendarDays as CalendarDaysIcon,
  ChevronDown as ChevronDownIcon,
  FileText as DocumentTextIcon,
  MapPin as MapPinIcon,
} from 'lucide-react';

interface HeroSectionProps {
  onScrollToSection: (id: string) => void;
}

let heroEntrancePlayed = false;

export function HeroSection({ onScrollToSection }: HeroSectionProps) {
  const [animateEntrance] = useState(() => !heroEntrancePlayed);

  useEffect(() => {
    heroEntrancePlayed = true;
  }, []);

  return (
    <section
      className="relative w-full -mt-20 pt-28 sm:pt-32 pb-10 sm:pb-12 min-h-[680px] lg:min-h-[calc(100vh-12px)] flex flex-col justify-between overflow-hidden"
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

      {/* Soft atmospheric scrims: crisp left readability, clear building center-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F5F5F5]/92 via-[#F5F5F5]/55 via-38% to-transparent"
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
        {/* Top Editorial Headline */}
        <div className="pt-4 sm:pt-8">
          <div className="max-w-[560px] flex flex-col items-start text-left">
            <p className="text-[13px] font-semibold text-[#0A6E61]">
              Portal Smart Office · BPS 1903
            </p>

            <h1
              className="font-display font-semibold text-[#1C1C1C] mt-3 leading-[1.05] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(2.5rem, 4.2vw + 0.8rem, 4rem)' }}
              data-node-id="1:34"
            >
              Satu kendali kerja
              <br />
              terpadu untuk
              <br />
              Bangka Barat
            </h1>

            <p
              className="mt-5 max-w-[460px] text-[15px] sm:text-[16px] text-[#3D3D3D] leading-[1.6]"
              data-node-id="1:35"
            >
              Portal Smart Office BPS Kabupaten Bangka Barat. Akses matriks kegiatan,
              distribusi beban kerja, persuratan, struktur tim, dan potret statistik daerah.
            </p>

            <div
              className="mt-7 flex flex-wrap items-center gap-3"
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
        </div>

        {/* Bottom Stat Cards Row (Calm Surfaces) */}
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-3 rounded-[20px] bg-white/92 backdrop-blur-sm p-4 sm:p-5 ring-1 ring-black/8 shadow-sm flex items-center gap-3.5 text-left transition-colors duration-150 hover:bg-white">
              <span className="size-10 rounded-xl bg-[#DDF1EC] text-[#0A6E61] flex items-center justify-center shrink-0">
                <DocumentTextIcon aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="font-display font-semibold text-[18px] text-[#1C1C1C] leading-tight tabular-nums">
                  14 Portal
                </p>
                <p className="text-[12px] text-[#595959] leading-snug mt-0.5">
                  Halaman &amp; kanal fungsi
                </p>
              </div>
            </div>

            <div className="lg:col-span-3 rounded-[20px] bg-white/92 backdrop-blur-sm p-4 sm:p-5 ring-1 ring-black/8 shadow-sm flex items-center gap-3.5 text-left transition-colors duration-150 hover:bg-white">
              <span className="size-10 rounded-xl bg-[#DDF1EC] text-[#0A6E61] flex items-center justify-center shrink-0">
                <BuildingOffice2Icon aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="font-display font-semibold text-[18px] text-[#1C1C1C] leading-tight tabular-nums">
                  6 Fungsi Utama
                </p>
                <p className="text-[12px] text-[#595959] leading-snug mt-0.5 truncate">
                  Umum, Sosial, Prod, Dist, Nerwilis, PTI
                </p>
              </div>
            </div>

            <div className="lg:col-span-3 rounded-[20px] bg-white/92 backdrop-blur-sm p-4 sm:p-5 ring-1 ring-black/8 shadow-sm flex items-center gap-3.5 text-left transition-colors duration-150 hover:bg-white">
              <span className="size-10 rounded-xl bg-[#DDF1EC] text-[#0A6E61] flex items-center justify-center shrink-0">
                <CalendarDaysIcon aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="font-display font-semibold text-[18px] text-[#1C1C1C] leading-tight tabular-nums">
                  TA 2024/2025
                </p>
                <p className="text-[12px] text-[#595959] leading-snug mt-0.5">
                  Matriks, RPD &amp; FRA aktif
                </p>
              </div>
            </div>

            {/* Dark Identity Card (bottom-right) */}
            <div className="lg:col-span-3 rounded-[20px] bg-[#1C1C1C]/92 backdrop-blur-sm p-4 sm:p-5 ring-1 ring-white/12 shadow-sm flex flex-col justify-center text-left text-white transition-colors duration-150 hover:bg-[#1C1C1C]">
              <div className="flex items-center gap-2">
                <MapPinIcon aria-hidden="true" className="size-5 text-[#86CDB9] shrink-0" />
                <span className="font-display font-semibold text-[22px] leading-none tabular-nums">
                  1903
                </span>
              </div>
              <p className="text-[13px] font-semibold text-white mt-1.5 leading-tight">
                BPS Kab. Bangka Barat
              </p>
              <p className="text-[12px] text-white/75 mt-0.5">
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
              className="h-9 w-6 rounded-full border border-[#1C1C1C]/30 bg-white/80 flex items-center justify-center text-[#1C1C1C] hover:bg-white transition-colors cursor-pointer"
            >
              <ChevronDownIcon aria-hidden="true" className="size-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
