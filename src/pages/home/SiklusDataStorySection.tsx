import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import { prefetchPageData } from '../../hooks';
import { PageId } from '../../types';

interface StoryStageLink {
  id: PageId;
  label: string;
}

interface StoryStage {
  key: string;
  num: string;
  shortLabel: string;
  subtitle: string;
  title: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  highlights: string[];
  links: StoryStageLink[];
}

const STORY_STAGES: StoryStage[] = [
  {
    key: 'lapangan',
    num: '01',
    shortLabel: 'Lapangan',
    subtitle: '6 Kecamatan · 64 Desa/Kelurahan · Mitra KEPKA',
    title: 'Pendataan langsung di seluruh wilayah Bangka Barat',
    description:
      'Rekrutmen dan pemantauan mitra lapangan, penjadwalan survei rumah tangga maupun usaha, serta dukungan administrasi persuratan dan kepegawaian.',
    metricValue: '6 Kec · 64 Desa',
    metricLabel: 'Cakupan Wilayah Kerja',
    highlights: [
      'Database Mitra KEPKA & penilaian kinerja lapangan',
      'Matriks beban kerja & honor pegawai maupun mitra',
      'Dukungan operasional Subbagian Umum & Manajemen SDM',
    ],
    links: [
      { id: '09', label: 'Lapangan & Mitra' },
      { id: '02', label: 'Subbagian Umum' },
      { id: '03', label: 'Manajemen SDM' },
    ],
  },
  {
    key: 'pengolahan',
    num: '02',
    shortLabel: 'Pengolahan',
    subtitle: 'IPDS · FASIH · Wilkerstat & PST',
    title: 'Validasi data, peta digital, dan infrastruktur TI',
    description:
      'Seluruh hasil pencacahan diolah, diverifikasi, dan dipetakan melalui sistem pengolahan terintegrasi untuk menjaga akurasi sebelum tahap analisis.',
    metricValue: 'IPDS · FASIH',
    metricLabel: 'Pengolahan & Peta Digital',
    highlights: [
      'Integrasi pengolahan survei rutin dan sensus',
      'Pemutakhiran peta digital wilayah kerja statistik',
      'Layanan TI internal dan Pelayanan Statistik Terpadu',
    ],
    links: [{ id: '08', label: 'PTI (Pengolahan & TI)' }],
  },
  {
    key: 'analisis',
    num: '03',
    shortLabel: 'Analisis',
    subtitle: 'Sosial · Produksi · Distribusi · Nerwilis',
    title: 'Mengubah data lapangan menjadi potret daerah',
    description:
      'Empat tim teknis menyusun indikator kesejahteraan, pertanian, harga dan inflasi, hingga neraca wilayah (PDRB) serta pemantauan isu ekonomi daerah.',
    metricValue: '4 Tim Teknis',
    metricLabel: 'Sosial, Prod, Dist, Nerwilis',
    highlights: [
      'Statistik Sosial: Sakernas, Susenas, Podes & progres mitra',
      'Statistik Produksi & Distribusi: ST2023, harga, VHTS & inflasi',
      'Nerwilis: PDRB, target realisasi & ringkasan berita daerah',
    ],
    links: [
      { id: '04', label: 'Statistik Sosial' },
      { id: '05', label: 'Produksi' },
      { id: '06', label: 'Distribusi' },
      { id: '07', label: 'Nerwilis' },
    ],
  },
  {
    key: 'diseminasi',
    num: '04',
    shortLabel: 'Evaluasi',
    subtitle: 'EPSS · ZI/RB · Humas · Inovasi · Angket',
    title: 'Publikasi terbuka, pembinaan OPD, dan perbaikan berkelanjutan',
    description:
      'Data disebarluaskan kepada pemerintah daerah dan publik disertai pembinaan statistik sektoral, katalog inovasi layanan, tata kelola ZI, dan evaluasi SMOFBAR.',
    metricValue: '5 Dimensi',
    metricLabel: 'Evaluasi Layanan SMOFBAR',
    highlights: [
      'Pembinaan statistik sektoral (EPSS) dan asistensi OPD',
      'Katalog inovasi daerah & kanal diseminasi Tim Humas',
      'Enam pilar Zona Integritas & angket kepuasan 5 dimensi',
    ],
    links: [
      { id: '13', label: 'Inovasi' },
      { id: '11', label: 'Reformasi Birokrasi' },
      { id: '14', label: 'Analisis Evaluasi' },
    ],
  },
];

function StageDiagram({ stageKey }: { stageKey: string }) {
  if (stageKey === 'lapangan') {
    const kecamatan = [
      { x: 64, y: 42, label: 'Mentok' },
      { x: 180, y: 30, label: 'Simpang Teritip' },
      { x: 296, y: 42, label: 'Jebus' },
      { x: 96, y: 98, label: 'Parittiga' },
      { x: 180, y: 108, label: 'Kelapa' },
      { x: 266, y: 98, label: 'Tempilang' },
    ];
    return (
      <svg viewBox="0 0 360 132" className="w-full h-[132px]" aria-hidden="true">
        <line x1="64" y1="42" x2="180" y2="30" stroke="#4DB6AC" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="180" y1="30" x2="296" y2="42" stroke="#4DB6AC" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="64" y1="42" x2="96" y2="98" stroke="#4DB6AC" strokeOpacity="0.35" strokeWidth="1.5" />
        <line x1="180" y1="30" x2="180" y2="108" stroke="#4DB6AC" strokeOpacity="0.35" strokeWidth="1.5" />
        <line x1="296" y1="42" x2="266" y2="98" stroke="#4DB6AC" strokeOpacity="0.35" strokeWidth="1.5" />
        <line x1="96" y1="98" x2="180" y2="108" stroke="#86CDB9" strokeOpacity="0.55" strokeWidth="1.5" />
        <line x1="180" y1="108" x2="266" y2="98" stroke="#86CDB9" strokeOpacity="0.55" strokeWidth="1.5" />
        {kecamatan.map((node) => (
          <g key={node.label}>
            <circle cx={node.x} cy={node.y} r="13" fill="#0A6E61" fillOpacity="0.35" />
            <circle cx={node.x} cy={node.y} r="5.5" fill="#5EEAD4" />
            <text
              x={node.x}
              y={node.y + 24}
              textAnchor="middle"
              fill="#DDF1EC"
              fontSize="10"
              fontWeight="600"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (stageKey === 'pengolahan') {
    const blocks = [
      { x: 16, label: 'FASIH', sub: 'Entri Digital' },
      { x: 132, label: 'Validasi', sub: 'Cek Anomali' },
      { x: 248, label: 'Wilkerstat', sub: 'Peta & PST' },
    ];
    return (
      <svg viewBox="0 0 360 132" className="w-full h-[132px]" aria-hidden="true">
        <path d="M112 66 H132" stroke="#5EEAD4" strokeWidth="2" />
        <path d="M228 66 H248" stroke="#5EEAD4" strokeWidth="2" />
        {blocks.map((b, i) => (
          <g key={b.label}>
            <rect
              x={b.x}
              y="26"
              width="96"
              height="80"
              rx="14"
              fill={i === 1 ? '#0A6E61' : '#1E2D2A'}
              stroke={i === 1 ? '#5EEAD4' : '#35504B'}
              strokeWidth="1.5"
            />
            <rect x={b.x + 14} y="42" width="38" height="6" rx="3" fill="#5EEAD4" fillOpacity={i === 1 ? '0.95' : '0.6'} />
            <text x={b.x + 48} y="74" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
              {b.label}
            </text>
            <text x={b.x + 48} y="92" textAnchor="middle" fill="#C2D8D3" fontSize="10">
              {b.sub}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (stageKey === 'analisis') {
    const bars = [
      { x: 30, h: 66, label: 'Sosial', fill: '#5EEAD4' },
      { x: 112, h: 80, label: 'Produksi', fill: '#4DB6AC' },
      { x: 194, h: 56, label: 'Distribusi', fill: '#86CDB9' },
      { x: 276, h: 74, label: 'Nerwilis', fill: '#2DD4BF' },
    ];
    return (
      <svg viewBox="0 0 360 132" className="w-full h-[132px]" aria-hidden="true">
        <line x1="16" y1="104" x2="344" y2="104" stroke="#35504B" strokeWidth="1.5" />
        <line x1="16" y1="68" x2="344" y2="68" stroke="#35504B" strokeOpacity="0.45" strokeDasharray="3 4" />
        <line x1="16" y1="32" x2="344" y2="32" stroke="#35504B" strokeOpacity="0.45" strokeDasharray="3 4" />
        {bars.map((bar) => (
          <g key={bar.label}>
            <rect
              x={bar.x}
              y={104 - bar.h}
              width="54"
              height={bar.h}
              rx="10"
              fill={bar.fill}
              fillOpacity="0.88"
            />
            <text x={bar.x + 27} y="122" textAnchor="middle" fill="#DDF1EC" fontSize="10.5" fontWeight="600">
              {bar.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 132" className="w-full h-[132px]" aria-hidden="true">
      <circle cx="96" cy="66" r="46" fill="none" stroke="#2D433F" strokeWidth="10" />
      <circle
        cx="96"
        cy="66"
        r="46"
        fill="none"
        stroke="#5EEAD4"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray="216 289"
        transform="rotate(-90 96 66)"
      />
      <text x="96" y="64" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700">
        5
      </text>
      <text x="96" y="80" textAnchor="middle" fill="#C2D8D3" fontSize="10">
        Dimensi
      </text>
      {['Akses', 'Tampilan', 'Kemudahan', 'Editing', 'Fitur'].map((dim, idx) => (
        <g key={dim}>
          <rect x="172" y={20 + idx * 20} width="160" height="12" rx="6" fill="#21322F" />
          <rect x="172" y={20 + idx * 20} width={144 - idx * 14} height="12" rx="6" fill={idx % 2 === 0 ? '#4DB6AC' : '#86CDB9'} fillOpacity="0.85" />
          <text x="180" y={29.5 + idx * 20} fill="#0B100F" fontSize="8.5" fontWeight="700">
            {dim}
          </text>
        </g>
      ))}
    </svg>
  );
}

interface SiklusDataStorySectionProps {
  onNavigate: (page: PageId) => void;
}

export function SiklusDataStorySection({ onNavigate }: SiklusDataStorySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const nodes = stepRefs.current.filter((el): el is HTMLButtonElement => el !== null);
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth < 1024) return;
        const intersecting = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (intersecting.length === 0) return;

        const targetIdx = nodes.indexOf(intersecting[0].target as HTMLButtonElement);
        if (targetIdx !== -1) {
          setActiveIndex(targetIdx);
        }
      },
      { rootMargin: '-38% 0px -45% 0px', threshold: 0 }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const current = STORY_STAGES[activeIndex] ?? STORY_STAGES[0];
  const progressRatio = (activeIndex + 1) / STORY_STAGES.length;

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + STORY_STAGES.length) % STORY_STAGES.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % STORY_STAGES.length);

  return (
    <section
      id="section-siklus"
      className="py-16 sm:py-24 border-b border-[#E6E6E6] w-full overflow-x-clip"
      data-name="Section 02 / Siklus Data Bangka Barat"
    >
      <div className="container-smofbar flex flex-col gap-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="label-kartu">Alur kerja terpadu · BPS 1903</p>
            <h2
              className="font-display font-bold text-[#1C1C1C] leading-[1.15]"
              style={{ fontSize: 'var(--fs-section)' }}
            >
              Siklus Data Bangka Barat
            </h2>
          </div>
          <p className="text-[14px] sm:text-[15px] text-[#3D3D3D] max-w-md leading-relaxed">
            Ikuti empat tahap perjalanan data mulai dari pencacahan di 6 kecamatan hingga diseminasi dan evaluasi layanan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Kolom Kiri: Daftar Babak Mengalir + Rail Progres */}
          <div className="order-2 lg:order-1 lg:col-span-5 relative pl-6">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[9px] top-4 bottom-4 w-[3px] rounded-full bg-[#E6E6E6] dark:bg-[#273532]"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[9px] top-4 bottom-4 w-[3px] rounded-full bg-[#0A6E61] dark:bg-[#2DD4BF] origin-top transition-transform duration-300"
              style={{ transform: `scaleY(${progressRatio})` }}
            />

            <div className="flex flex-col gap-4 lg:gap-6">
              {STORY_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.key}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`group relative w-full text-left rounded-[24px] p-5 sm:p-6 border transition-[background-color,border-color,box-shadow,opacity,transform] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61] dark:focus-visible:ring-[#2DD4BF] ${
                      isActive
                        ? 'bg-white border-[#0A6E61]/45 dark:bg-[#161F1D] dark:border-[#2DD4BF]/50 shadow-[0_12px_28px_-12px_rgba(10,110,97,0.22)] opacity-100'
                        : 'bg-[#FAFAFA] border-[#E6E6E6] dark:bg-[#121A18] dark:border-[#273532] opacity-80 hover:opacity-100 hover:border-[#0A6E61]/30 dark:hover:border-[#2DD4BF]/35'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`hidden sm:flex items-center justify-center absolute -left-[24px] top-7 size-5 rounded-full text-[10px] font-bold ring-4 ring-[#F5F5F5] dark:ring-[#0F1514] transition-colors ${
                        isActive
                          ? 'bg-[#0A6E61] text-white dark:bg-[#2DD4BF] dark:text-[#0B100F]'
                          : 'bg-[#E6E6E6] text-[#3D3D3D] dark:bg-[#273532] dark:text-[#C2D1CD]'
                      }`}
                    >
                      {idx + 1}
                    </span>

                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11.5px] font-semibold tabular-nums ${
                          isActive
                            ? 'text-[#0A6E61] dark:text-[#5EEAD4]'
                            : 'text-[#6B6B6B] dark:text-[#8FA59F]'
                        }`}
                      >
                        Tahap {stage.num} · {stage.shortLabel}
                      </span>
                      <span className="rounded-full bg-[#F0F0F0] dark:bg-[#1D2825] px-2.5 py-0.5 text-[11px] font-medium text-[#3D3D3D] dark:text-[#C2D1CD] shrink-0">
                        {stage.metricValue}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-[18px] font-semibold text-[#1C1C1C] dark:text-[#EEF4F2] leading-snug">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#3D3D3D] dark:text-[#C2D1CD]">
                      {stage.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kolom Kanan: Panel Visual Sticky */}
          <div className="order-1 lg:order-2 lg:col-span-7 lg:sticky lg:top-24 self-start">
            <div className="rounded-[32px] bg-[#16201E] dark:bg-[#131C1A] text-white p-6 sm:p-8 ring-1 ring-black/10 dark:ring-white/10 shadow-[0_20px_48px_-16px_rgba(12,24,22,0.32)] flex flex-col gap-6">
              {/* Header Kontrol Babak */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Pilih tahap siklus data"
                  className="inline-flex flex-wrap items-center gap-1 rounded-full bg-white/8 p-1 ring-1 ring-white/10"
                >
                  {STORY_STAGES.map((stage, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={stage.key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveIndex(idx)}
                        className={`min-h-9 px-3 rounded-full text-[12px] font-semibold tabular-nums transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] ${
                          isActive
                            ? 'bg-[#2DD4BF] text-[#0B100F]'
                            : 'text-[#DDF1EC]/85 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {stage.num} <span className="hidden sm:inline">{stage.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Tahap sebelumnya"
                    className="min-h-9 min-w-9 rounded-full bg-white/10 hover:bg-white/18 text-white inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
                  >
                    <ChevronLeft className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Tahap berikutnya"
                    className="min-h-9 min-w-9 rounded-full bg-white/10 hover:bg-white/18 text-white inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
                  >
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.key}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col gap-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <p className="text-[12px] font-semibold text-[#5EEAD4]">
                        TAHAP {current.num} / 04 · {current.subtitle}
                      </p>
                      <h3 className="font-display font-bold text-[22px] sm:text-[26px] leading-tight text-white">
                        {current.title}
                      </h3>
                    </div>
                    <div className="rounded-2xl bg-white/8 px-3.5 py-2 ring-1 ring-white/12 text-right shrink-0">
                      <p className="text-[15px] font-bold text-[#5EEAD4] tabular-nums leading-tight">
                        {current.metricValue}
                      </p>
                      <p className="text-[11px] text-[#C2D8D3]">{current.metricLabel}</p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#0F1816] ring-1 ring-white/10 p-4">
                    <StageDiagram stageKey={current.key} />
                  </div>

                  <ul className="space-y-2.5">
                    {current.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-[#E3EFEA] leading-snug">
                        <CheckCircle2
                          className="size-4 text-[#5EEAD4] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 border-t border-white/10 flex flex-wrap gap-2">
                    {current.links.map((link) => (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => onNavigate(link.id)}
                        onMouseEnter={() => prefetchPageData(link.id)}
                        onFocus={() => prefetchPageData(link.id)}
                        className="min-h-10 px-4 rounded-full bg-white/10 hover:bg-[#2DD4BF] text-white hover:text-[#0B100F] ring-1 ring-white/15 hover:ring-[#2DD4BF] inline-flex items-center gap-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
