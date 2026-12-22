import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { LiquidGlassIcon } from '../../components/ui/liquid-glass-icon';
import { useCountUp } from '../../hooks';
import { withBasePath } from '../../lib/routes';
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
  const prefersReduced = useReducedMotion();
  const portalCount = useCountUp(14, { durationMs: 650, enabled: animateEntrance });
  const fungsiCount = useCountUp(6, { durationMs: 550, enabled: animateEntrance });
  const satkerCount = useCountUp(1903, { durationMs: 700, enabled: animateEntrance });

  useEffect(() => {
    heroEntrancePlayed = true;
  }, []);

  return (
    <section
      id="section-hero"
      className="hero-parallax-scope relative w-full -mt-20 pt-28 sm:pt-32 pb-10 sm:pb-12 min-h-[680px] lg:min-h-[calc(100vh-12px)] flex flex-col justify-between overflow-hidden"
      data-node-id="1:28"
      data-name="Section 01 / Full-Bleed Office Background Hero"
    >
      {/* Full-bleed BPS Kabupaten Bangka Barat office photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <img
          src={withBasePath('/images/header-kantor.jpg')}
          alt=""
          width={1920}
          height={928}
          fetchPriority="high"
          decoding="sync"
          className="hero-parallax-bg size-full object-cover object-center"
        />
      </div>

      {/* Soft atmospheric scrims: crisp left readability, clear building center-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4F7FB]/94 via-[#F4F7FB]/58 via-38% to-transparent dark:from-[#0B1220]/94 dark:via-[#0B1220]/66 dark:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#E8F3FF]/62 via-transparent to-transparent dark:from-[#0B1220]/72"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F4F7FB] via-[#F4F7FB]/34 to-transparent dark:from-[#0B1220] dark:via-[#0B1220]/58"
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
            <p className="inline-flex items-center rounded-full bg-white/68 dark:bg-[#111B2E]/80 backdrop-blur-md px-3.5 py-1 text-[13px] font-semibold text-[#0A58CA] dark:text-[#7DD3FC] ring-1 ring-white/85 dark:ring-white/15 shadow-[0_4px_12px_-4px_rgba(11,99,206,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_4px_12px_-4px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.14)]">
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

        {/* Bottom Stat Cards Row (Liquid Glass Surfaces) */}
        <div className="flex flex-col gap-6">
          <div className="hero-parallax-cards grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-3 rounded-[22px] bg-white/60 dark:bg-[#111B2E]/78 backdrop-blur-2xl backdrop-saturate-150 p-4 sm:p-5 ring-1 ring-white/85 dark:ring-white/12 shadow-[0_12px_28px_-8px_rgba(11,99,206,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] flex items-center gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-white/75 dark:hover:bg-[#17233B]/88">
              <LiquidGlassIcon tone="mint" size="md">
                <DocumentTextIcon aria-hidden="true" className="size-5" />
              </LiquidGlassIcon>
              <div className="min-w-0">
                <p className="font-display font-semibold text-[18px] text-[#0F172A] leading-tight tabular-nums">
                  {portalCount} Portal
                </p>
                <p className="text-[12px] text-[#334155] leading-snug mt-0.5">
                  Halaman &amp; kanal fungsi
                </p>
              </div>
            </div>

            <div className="lg:col-span-3 rounded-[22px] bg-white/60 dark:bg-[#111B2E]/78 backdrop-blur-2xl backdrop-saturate-150 p-4 sm:p-5 ring-1 ring-white/85 dark:ring-white/12 shadow-[0_12px_28px_-8px_rgba(11,99,206,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] flex items-center gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-white/75 dark:hover:bg-[#17233B]/88">
              <LiquidGlassIcon tone="mint" size="md">
                <BuildingOffice2Icon aria-hidden="true" className="size-5" />
              </LiquidGlassIcon>
              <div className="min-w-0">
                <p className="font-display font-semibold text-[18px] text-[#0F172A] leading-tight tabular-nums">
                  {fungsiCount} Fungsi Utama
                </p>
                <p className="text-[12px] text-[#334155] leading-snug mt-0.5 truncate">
                  Umum, Sosial, Prod, Dist, Nerwilis, PTI
                </p>
              </div>
            </div>

            <div className="lg:col-span-3 rounded-[22px] bg-white/60 dark:bg-[#111B2E]/78 backdrop-blur-2xl backdrop-saturate-150 p-4 sm:p-5 ring-1 ring-white/85 dark:ring-white/12 shadow-[0_12px_28px_-8px_rgba(11,99,206,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] flex items-center gap-3.5 text-left transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-white/75 dark:hover:bg-[#17233B]/88">
              <LiquidGlassIcon tone="mint" size="md">
                <CalendarDaysIcon aria-hidden="true" className="size-5" />
              </LiquidGlassIcon>
              <div className="min-w-0">
                <p className="font-display font-semibold text-[18px] text-[#0F172A] leading-tight tabular-nums">
                  TA 2024/2025
                </p>
                <p className="text-[12px] text-[#334155] leading-snug mt-0.5">
                  Matriks, RPD &amp; FRA aktif
                </p>
              </div>
            </div>

            {/* Deep Navy Liquid Glass Identity Card (bottom-right) */}
            <div className="lg:col-span-3 rounded-[22px] bg-[#0B1933]/68 backdrop-blur-2xl backdrop-saturate-150 p-4 sm:p-5 ring-1 ring-white/30 shadow-[0_12px_28px_-8px_rgba(8,13,24,0.34),inset_0_1px_0_rgba(255,255,255,0.28)] flex flex-col justify-center text-left text-white transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#0B1933]/80">
              <div className="flex items-center gap-2">
                <MapPinIcon aria-hidden="true" className="size-5 text-[#7DD3FC] shrink-0" />
                <span className="font-display font-semibold text-[22px] leading-none tabular-nums">
                  {satkerCount}
                </span>
              </div>
              <p className="text-[13px] font-semibold text-white mt-1.5 leading-tight">
                BPS Kab. Bangka Barat
              </p>
              <p className="text-[12px] text-white/80 mt-0.5">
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
              className="h-9 w-6 rounded-full border border-white/80 dark:border-white/15 bg-white/60 dark:bg-[#111B2E]/80 backdrop-blur-md shadow-[0_4px_12px_-4px_rgba(11,99,206,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[0_4px_12px_-4px_rgba(0,0,0,0.5)] flex items-center justify-center text-[#0F172A] dark:text-[#F0F6FC] hover:bg-white/85 dark:hover:bg-[#17233B] transition-colors cursor-pointer"
            >
              <motion.span
                aria-hidden="true"
                animate={prefersReduced ? undefined : { y: [0, 3, 0] }}
                transition={
                  prefersReduced
                    ? undefined
                    : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                }
                className="inline-flex"
              >
                <ChevronDownIcon className="size-3.5" />
              </motion.span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
