import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  GraduationCap as AcademicCapIcon,
  ArrowRight as ArrowRightIcon,
  Building2 as BuildingOffice2Icon,
  BarChart3 as ChartBarIcon,
  PieChart as ChartPieIcon,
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
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

const ALL_UNITS: UnitCardItem[] = [
  {
    id: '02',
    code: '02',
    slug: 'subbagian-umum',
    title: 'Subbagian Umum',
    desc: 'Pusat administrasi, SRIKANDI, SIMORAT, SK KPA, CKP, LDS, RPD, FRA, SAKTI, dan SPAN.',
    phaseLabel: 'Lapangan & Umum',
    icon: BuildingOffice2Icon,
  },
  {
    id: '03',
    code: '03',
    slug: 'manajemen-sdm',
    title: 'Manajemen SDM',
    desc: 'Struktur Tim 2025, Disiplin KJK, Pegawai Teladan, dan pengelolaan database kepegawaian.',
    phaseLabel: 'Lapangan & Umum',
    icon: UsersIcon,
  },
  {
    id: '04',
    code: '04',
    slug: 'statistik-sosial',
    title: 'Statistik Sosial',
    desc: 'Survei kependudukan, Sakernas, Susenas, Podes, dan indikator kesejahteraan sosial.',
    phaseLabel: 'Analisis Sektoral',
    icon: UserGroupIcon,
  },
  {
    id: '05',
    code: '05',
    slug: 'statistik-produksi',
    title: 'Statistik Produksi',
    desc: 'Kegiatan statistik pertanian, hayati, mineral, industri, dan konstruksi wilayah.',
    phaseLabel: 'Analisis Sektoral',
    icon: CubeIcon,
  },
  {
    id: '06',
    code: '06',
    slug: 'statistik-distribusi',
    title: 'Statistik Distribusi',
    desc: 'Pemantauan harga konsumen, inflasi, perdagangan, transportasi, dan pariwisata.',
    phaseLabel: 'Analisis Sektoral',
    icon: TruckIcon,
  },
  {
    id: '07',
    code: '07',
    slug: 'nerwilis',
    title: 'Nerwilis',
    desc: 'Neraca wilayah, PDRB, target realisasi, analisis statistik, serta berita ekonomi harian.',
    phaseLabel: 'Analisis Sektoral',
    icon: ChartPieIcon,
  },
  {
    id: '08',
    code: '08',
    slug: 'pti',
    title: 'PTI (Pengolahan & TI)',
    desc: 'Integrasi pengolahan dan diseminasi statistik, IPDS, FASIH, PST, dan peta digital.',
    phaseLabel: 'Pengolahan & TI',
    icon: CpuChipIcon,
  },
  {
    id: '09',
    code: '09',
    slug: 'manajemen-lapangan-dan-mitra',
    title: 'Lapangan & Mitra',
    desc: 'Database Mitra KEPKA, rekrutmen, jadwal lapangan, dan penilaian kinerja mitra.',
    phaseLabel: 'Lapangan & Umum',
    icon: ClipboardDocumentCheckIcon,
  },
  {
    id: '10',
    code: '10',
    slug: 'pembinaan-sektoral',
    title: 'Pembinaan Sektoral',
    desc: 'EPSS, modul pembinaan statistik sektoral, agenda pembinaan, dan asistensi OPD.',
    phaseLabel: 'Tata Kelola & Evaluasi',
    icon: AcademicCapIcon,
  },
  {
    id: '11',
    code: '11',
    slug: 'reformasi-birokrasi',
    title: 'Reformasi Birokrasi & ZI',
    desc: 'Enam pilar pembangunan Zona Integritas, lembar kerja evaluasi, dan tata kelola.',
    phaseLabel: 'Tata Kelola & Evaluasi',
    icon: ShieldCheckIcon,
  },
  {
    id: '12',
    code: '12',
    slug: 'humas',
    title: 'Tim Humas',
    desc: 'Portal kehumasan, dokumentasi publikasi, dan pengelolaan kanal media sosial resmi.',
    phaseLabel: 'Tata Kelola & Evaluasi',
    icon: MegaphoneIcon,
  },
  {
    id: '13',
    code: '13',
    slug: 'inovasi',
    title: 'Inovasi',
    desc: 'Katalog inovasi daerah: ISTIMEWA, All in 1 PST, SOPACAK, SIMORAT, dan SIGAP-NR.',
    phaseLabel: 'Tata Kelola & Evaluasi',
    icon: LightBulbIcon,
  },
  {
    id: '14',
    code: '14',
    slug: 'analisis-evaluasi',
    title: 'Analisis Evaluasi',
    desc: 'Hasil angket kepuasan 5 dimensi layanan SMOFBAR: akses, tampilan, kemudahan, dan fitur.',
    phaseLabel: 'Tata Kelola & Evaluasi',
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
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }, [pages, loading, error]);

  return (
    <section
      id="section-direktori"
      className="py-16 sm:py-24 border-b border-[#E6E6E6] w-full"
      data-node-id="1:52"
      data-name="Section 02 / Direktori Unit Kerja"
    >
      <div className="container-smofbar flex flex-col gap-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="label-kartu">Direktori unit kerja</p>
            <h2
              className="font-display font-bold text-[#1C1C1C] leading-[1.15]"
              style={{ fontSize: 'var(--fs-section)' }}
            >
              Seluruh {units.length} Fungsi &amp; Tim Kerja
            </h2>
          </div>
          <p className="text-[14px] sm:text-[15px] text-[#3D3D3D] max-w-md leading-relaxed">
            Pilih unit kerja untuk membuka dokumen operasional, tautan aplikasi, dan pemantauan kegiatan.
          </p>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          data-node-id="1:59"
        >
          {units.map((unit, idx) => {
            const Icon = unit.icon;
            return (
              <motion.div
                key={unit.id}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.3,
                  delay: prefersReduced ? 0 : Math.min((idx % 3) * 0.055, 0.16),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <button
                  type="button"
                  onClick={() => onNavigate(unit.id)}
                  onMouseEnter={() => prefetchPageData(unit.id)}
                  onFocus={() => prefetchPageData(unit.id)}
                  className="card group flex h-full w-full min-w-0 flex-col text-left transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(20,20,20,0.12),0_2px_6px_rgba(20,20,20,0.05)] active:scale-[0.99]"
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <LiquidGlassIcon tone="mint" size="lg">
                      <Icon aria-hidden="true" className="size-5 stroke-[1.75]" />
                    </LiquidGlassIcon>
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="hidden sm:inline-block truncate text-[11px] font-medium text-[#6B6B6B]">
                        {unit.phaseLabel}
                      </span>
                      <span className="rounded-full bg-[#F0F0F0] px-2.5 py-1 text-[12px] font-medium text-[#3D3D3D] tabular-nums shrink-0">
                        Tim {unit.code}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 text-[20px] font-semibold tracking-tight text-[#1C1C1C] leading-[1.3]">
                    {unit.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-[#3D3D3D] break-words">
                    {unit.desc}
                  </p>

                  <div className="mt-auto pt-6 flex items-center gap-1.5 text-[13px] font-semibold text-[#0A6E61]">
                    <span>Buka halaman</span>
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
