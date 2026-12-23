import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Building2 as BuildingOffice2Icon,
  CalendarDays as CalendarDaysIcon,
  FileText as DocumentTextIcon,
  MapPin as MapPinIcon,
} from 'lucide-react';
import { LiquidGlassIcon } from '../../components/ui/liquid-glass-icon';
import { ORDERED_PAGE_IDS } from '../../data/portalData';
import { useCountUp } from '../../hooks';
import { withBasePath } from '../../lib/routes';

interface HeroSectionProps {
  onScrollToSection: (id: string) => void;
}

let heroEntrancePlayed = false;

export function HeroSection({ onScrollToSection }: HeroSectionProps) {
  const [animateEntrance] = useState(() => !heroEntrancePlayed);
  const portalCount = useCountUp(ORDERED_PAGE_IDS.length, { durationMs: 550, enabled: animateEntrance });
  const fungsiCount = useCountUp(6, { durationMs: 500, enabled: animateEntrance });
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    heroEntrancePlayed = true;
  }, []);

  return (
    <section
      id="section-hero"
      className="relative w-full -mt-20 pt-24 sm:pt-32 pb-8 sm:pb-12 min-h-[560px] lg:min-h-[calc(100dvh-12px)] flex flex-col justify-between overflow-hidden"
    >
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
          className="size-full object-cover object-center"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4F7FB]/95 via-[#F4F7FB]/70 via-45% to-[#F4F7FB]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#E8F3FF]/70 via-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F4F7FB] via-[#F4F7FB]/65 to-transparent"
      />

      <motion.div
        initial={animateEntrance ? { opacity: 0, y: 10 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="container-smofbar relative z-10 flex-1 flex flex-col justify-between gap-10 lg:gap-14"
      >
        <div className="pt-4 sm:pt-8">
          <div className="max-w-[560px] flex flex-col items-start text-left">
            <h1
              className="font-display font-semibold text-[#0F172A] leading-[1.06] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(2.25rem, 4.2vw + 0.75rem, 3.75rem)' }}
            >
              Satu kendali kerja
              <br />
              untuk BPS
              <br />
              Bangka Barat
            </h1>

            <p className="mt-4 max-w-[460px] text-[15px] sm:text-[16px] text-[#334155] leading-[1.6]">
              Portal Smart Office (SMOFBAR) BPS Kabupaten Bangka Barat untuk matriks kegiatan,
              beban kerja, persuratan, struktur tim, dan potret statistik daerah.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onScrollToSection('section-matriks')}
                className="btn-brand rounded-xl min-h-12 px-5 text-[14px]"
              >
                Buka Matriks Kegiatan
              </button>

              <button
                type="button"
                onClick={() => onScrollToSection('section-direktori')}
                className="btn-white rounded-xl min-h-12 px-5 text-[14px]"
              >
                Lihat Direktori Tim
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 items-stretch">
          <div className="lg:col-span-3 rounded-[16px] bg-white/95 p-4 border border-[#DCE5F0] shadow-xs flex items-center gap-3.5 text-left">
            <LiquidGlassIcon tone="brand" size="md">
              <DocumentTextIcon aria-hidden="true" className="size-5" />
            </LiquidGlassIcon>
            <div className="min-w-0">
              <p className="font-display font-semibold text-[18px] text-[#0F172A] leading-tight tabular-nums">
                {portalCount} Portal
              </p>
              <p className="text-[12px] text-[#526075] leading-snug mt-0.5">
                Halaman &amp; kanal fungsi
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 rounded-[16px] bg-white/95 p-4 border border-[#DCE5F0] shadow-xs flex items-center gap-3.5 text-left">
            <LiquidGlassIcon tone="mint" size="md">
              <BuildingOffice2Icon aria-hidden="true" className="size-5" />
            </LiquidGlassIcon>
            <div className="min-w-0">
              <p className="font-display font-semibold text-[18px] text-[#0F172A] leading-tight tabular-nums">
                {fungsiCount} Fungsi Utama
              </p>
              <p className="text-[12px] text-[#526075] leading-snug mt-0.5 truncate">
                Umum, Sosial, Prod, Dist, Nerwilis, PTI
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 rounded-[16px] bg-white/95 p-4 border border-[#DCE5F0] shadow-xs flex items-center gap-3.5 text-left">
            <LiquidGlassIcon tone="teal" size="md">
              <CalendarDaysIcon aria-hidden="true" className="size-5" />
            </LiquidGlassIcon>
            <div className="min-w-0">
              <p className="font-display font-semibold text-[18px] text-[#0F172A] leading-tight tabular-nums">
                TA {currentYear}
              </p>
              <p className="text-[12px] text-[#526075] leading-snug mt-0.5">
                Matriks &amp; monitoring aktif
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 rounded-[16px] bg-[#0B1933]/94 p-4 border border-white/20 shadow-xs flex flex-col justify-center text-left text-white">
            <div className="flex items-center gap-2">
              <MapPinIcon aria-hidden="true" className="size-4 text-[#7DD3FC] shrink-0" />
              <span className="font-display font-semibold text-[20px] leading-none tabular-nums">
                1903
              </span>
            </div>
            <p className="text-[13px] font-semibold text-white mt-1.5 leading-tight">
              BPS Kab. Bangka Barat
            </p>
            <p className="text-[12px] text-white/85 mt-0.5">
              Mentok, Kep. Bangka Belitung
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
