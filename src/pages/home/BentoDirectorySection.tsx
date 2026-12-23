import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  GraduationCap as AcademicCapIcon,
  Building2 as BuildingOffice2Icon,
  BarChart3 as ChartBarIcon,
  PieChart as ChartPieIcon,
  ChevronRight,
  ClipboardCheck as ClipboardDocumentCheckIcon,
  Cpu as CpuChipIcon,
  Factory as CubeIcon,
  Lightbulb as LightBulbIcon,
  Megaphone as MegaphoneIcon,
  ShieldCheck as ShieldCheckIcon,
  Truck as TruckIcon,
  Users as UserGroupIcon,
  UserCog as UsersIcon,
} from 'lucide-react';
import { usePortalPages } from '../../context/PortalContext';
import { LiquidGlassIcon } from '../../components/ui/liquid-glass-icon';
import { prefetchPageData } from '../../hooks';
import { PageId } from '../../types';

interface BentoDirectorySectionProps {
  onNavigate: (page: PageId) => void;
}

interface UnitCardItem {
  id: PageId;
  code: string;
  slug?: string;
  title: string;
  desc: string;
  phaseLabel: string;
  core: boolean;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

const ALL_UNITS: UnitCardItem[] = [
  {
    id: '02',
    code: '02',
    slug: 'subbagian-umum',
    title: 'Subbagian Umum',
    desc: 'Administrasi, SRIKANDI, SIMORAT, SK KPA, CKP, LDS, RPD, FRA, SAKTI, dan SPAN',
    phaseLabel: 'Fungsi utama',
    core: true,
    icon: BuildingOffice2Icon,
  },
  {
    id: '04',
    code: '04',
    slug: 'statistik-sosial',
    title: 'Statistik Sosial',
    desc: 'Survei kependudukan, Sakernas, Susenas, Podes, dan indikator kesejahteraan sosial',
    phaseLabel: 'Fungsi utama',
    core: true,
    icon: UserGroupIcon,
  },
  {
    id: '05',
    code: '05',
    slug: 'statistik-produksi',
    title: 'Statistik Produksi',
    desc: 'Statistik pertanian, hayati, mineral, industri, dan konstruksi wilayah',
    phaseLabel: 'Fungsi utama',
    core: true,
    icon: CubeIcon,
  },
  {
    id: '06',
    code: '06',
    slug: 'statistik-distribusi',
    title: 'Statistik Distribusi',
    desc: 'Pemantauan harga konsumen, inflasi, perdagangan, transportasi, dan pariwisata',
    phaseLabel: 'Fungsi utama',
    core: true,
    icon: TruckIcon,
  },
  {
    id: '07',
    code: '07',
    slug: 'nerwilis',
    title: 'Nerwilis',
    desc: 'Neraca wilayah, PDRB, target realisasi, analisis statistik, serta berita ekonomi',
    phaseLabel: 'Fungsi utama',
    core: true,
    icon: ChartPieIcon,
  },
  {
    id: '08',
    code: '08',
    slug: 'pti',
    title: 'PTI (Pengolahan & TI)',
    desc: 'Pengolahan dan diseminasi statistik, IPDS, FASIH, PST, dan peta digital',
    phaseLabel: 'Fungsi utama',
    core: true,
    icon: CpuChipIcon,
  },
  {
    id: '03',
    code: '03',
    slug: 'manajemen-sdm',
    title: 'Manajemen SDM',
    desc: 'Struktur tim, disiplin KJK, pegawai teladan, dan database kepegawaian',
    phaseLabel: 'Layanan pendukung',
    core: false,
    icon: UsersIcon,
  },
  {
    id: '09',
    code: '09',
    slug: 'manajemen-lapangan-dan-mitra',
    title: 'Lapangan & Mitra',
    desc: 'Database Mitra KEPKA, rekrutmen, jadwal lapangan, dan penilaian kinerja mitra',
    phaseLabel: 'Layanan pendukung',
    core: false,
    icon: ClipboardDocumentCheckIcon,
  },
  {
    id: '10',
    code: '10',
    slug: 'pembinaan-sektoral',
    title: 'Pembinaan Sektoral',
    desc: 'EPSS, modul pembinaan statistik sektoral, dan asistensi kegiatan OPD',
    phaseLabel: 'Tata kelola',
    core: false,
    icon: AcademicCapIcon,
  },
  {
    id: '11',
    code: '11',
    slug: 'reformasi-birokrasi',
    title: 'Reformasi Birokrasi & ZI',
    desc: 'Enam pilar Zona Integritas, lembar kerja evaluasi, dan tata kelola',
    phaseLabel: 'Tata kelola',
    core: false,
    icon: ShieldCheckIcon,
  },
  {
    id: '12',
    code: '12',
    slug: 'humas',
    title: 'Tim Humas',
    desc: 'Portal kehumasan, dokumentasi publikasi, dan kanal media sosial resmi',
    phaseLabel: 'Tata kelola',
    core: false,
    icon: MegaphoneIcon,
  },
  {
    id: '13',
    code: '13',
    slug: 'inovasi',
    title: 'Inovasi',
    desc: 'Katalog inovasi daerah: ISTIMEWA, All in 1 PST, SOPACAK, SIMORAT, dan SIGAP-NR',
    phaseLabel: 'Pengembangan',
    core: false,
    icon: LightBulbIcon,
  },
  {
    id: '14',
    code: '14',
    slug: 'analisis-evaluasi',
    title: 'Analisis Evaluasi',
    desc: 'Hasil angket kepuasan 5 dimensi layanan SMOFBAR',
    phaseLabel: 'Pengembangan',
    core: false,
    icon: ChartBarIcon,
  },
];

export function BentoDirectorySection({ onNavigate }: BentoDirectorySectionProps) {
  const { pages, loading, error } = usePortalPages();
  const prefersReduced = useReducedMotion();

  const units = useMemo(() => {
    if (pages.length === 0) {
      return loading || error ? ALL_UNITS : [];
    }
    const bySlug = new Map(pages.map((p) => [p.slug, p]));
    return ALL_UNITS.filter(
      (unit) => !unit.slug || unit.id === '13' || bySlug.has(unit.slug)
    )
      .map((unit, idx) => {
        const live = unit.slug ? bySlug.get(unit.slug) : undefined;
        return {
          ...unit,
          title: live?.title || unit.title,
          desc: live?.subtitle || unit.desc,
          sortOrder: live?.sort_order ?? idx + 2,
        };
      })
      .toSorted((a, b) => a.sortOrder - b.sortOrder);
  }, [pages, loading, error]);

  const coreUnits = units.filter((u) => u.core);
  const supportUnits = units.filter((u) => !u.core);

  return (
    <section
      id="section-direktori"
      className="py-12 sm:py-16 lg:py-20 border-b border-[#DCE5F0] w-full"
    >
      <div className="container-smofbar flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <p className="label-kartu">Direktori unit kerja</p>
            <h2
              className="font-display font-semibold text-[#0F172A] leading-[1.15]"
              style={{ fontSize: 'clamp(1.5rem, 1.8vw + 0.85rem, 2rem)' }}
            >
              {units.length} Fungsi &amp; Tim Kerja
            </h2>
          </div>
          <p className="text-[14px] text-[#526075] max-w-md leading-relaxed">
            Pilih unit kerja untuk membuka dokumen operasional, tautan aplikasi, dan pemantauan kegiatan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {coreUnits.map((unit, idx) => {
            const Icon = unit.icon;
            return (
              <motion.div
                key={unit.id}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.24,
                  delay: prefersReduced ? 0 : Math.min((idx % 3) * 0.04, 0.12),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <button
                  type="button"
                  onClick={() => onNavigate(unit.id)}
                  onMouseEnter={() => prefetchPageData(unit.id)}
                  onFocus={() => prefetchPageData(unit.id)}
                  className="card group flex h-full w-full min-w-0 flex-col text-left border border-[#DCE5F0] hover:border-[#7A8CA3] transition-[border-color,box-shadow] duration-150"
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <LiquidGlassIcon tone="brand" size="md">
                      <Icon aria-hidden="true" className="size-5" />
                    </LiquidGlassIcon>
                    <span className="rounded-full bg-[#EDF3FA] px-2.5 py-0.5 text-[12px] font-medium text-[#334155] tabular-nums shrink-0">
                      Tim {unit.code}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[18px] font-semibold text-[#0F172A] leading-[1.3] group-hover:text-[#0A58CA] transition-colors">
                    {unit.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-[#526075]">
                    {unit.desc}
                  </p>
                </button>
              </motion.div>
            );
          })}
        </div>

        {supportUnits.length > 0 && (
          <div className="space-y-3 pt-2">
            <h3 className="text-[14px] font-semibold text-[#334155]">
              Layanan pendukung &amp; tata kelola
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {supportUnits.map((unit) => {
                const Icon = unit.icon;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => onNavigate(unit.id)}
                    onMouseEnter={() => prefetchPageData(unit.id)}
                    onFocus={() => prefetchPageData(unit.id)}
                    className="group min-h-14 rounded-2xl bg-white border border-[#DCE5F0] hover:border-[#0B63CE] hover:bg-[#F4F9FF] px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="size-9 rounded-xl bg-[#EDF3FA] text-[#0A58CA] inline-flex items-center justify-center shrink-0">
                        <Icon aria-hidden="true" className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold text-[#0F172A] truncate group-hover:text-[#0A58CA]">
                          {unit.title}
                        </p>
                        <p className="text-[12px] text-[#526075] truncate">
                          {unit.desc}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[12px] text-[#526075] tabular-nums">{unit.code}</span>
                      <ChevronRight className="size-4 text-[#526075] group-hover:text-[#0A58CA]" aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
