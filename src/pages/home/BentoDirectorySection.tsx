import React from 'react';
import { ArrowRight } from 'lucide-react';
import { LazyRevealSection } from '../../components';
import { PageId } from '../../types';

interface BentoDirectorySectionProps {
  onNavigate: (page: PageId) => void;
}

const STAT_FUNCTIONS: { id: PageId; code: string; label: string }[] = [
  { id: '04', code: '04 / SOSIAL', label: 'Statistik Sosial' },
  { id: '05', code: '05 / PRODUKSI', label: 'Statistik Produksi' },
  { id: '06', code: '06 / DISTRIBUSI', label: 'Statistik Distribusi' },
  { id: '07', code: '07 / NERWILIS', label: 'Nerwilis' },
  { id: '08', code: '08 / IPDS', label: 'PTI (Pengolahan & TI)' },
];

const GOVERNANCE_CHANNELS: { id: PageId; code: string; title: string; desc: string }[] = [
  {
    id: '09',
    code: '09 / MITRA',
    title: 'Lapangan & Mitra',
    desc: 'Database Mitra KEPKA & penilaian kinerja lapangan.',
  },
  {
    id: '10',
    code: '10 / SEKTORAL',
    title: 'Pembinaan Sektoral',
    desc: 'EPSS, nomor surat sektoral & asistensi OPD daerah.',
  },
  {
    id: '11',
    code: '11 / ZONA INTEGRITAS',
    title: 'Reformasi Birokrasi & ZI',
    desc: '6 Pilar Pembangunan Zona Integritas BPS Bangka Barat.',
  },
  {
    id: '12',
    code: '12 / HUMAS',
    title: 'Humas',
    desc: 'Portal kehumasan & kanal media sosial resmi.',
  },
];

export function BentoDirectorySection({ onNavigate }: BentoDirectorySectionProps) {
  return (
    <LazyRevealSection
      className="bg-[#f7f9f8]"
      skeletonVariant="bento"
      skeletonHeight={540}
      loadDelayMs={360}
    >
      <section
        className="bg-[#f7f9f8] relative shrink-0 w-full"
        data-node-id="1:52"
        data-name="Section 02 / Bento Unit Directory"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[68px]">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-[24px]" data-node-id="1:53">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 w-full">
              <div className="flex flex-col gap-[8px]">
                <p className="font-fira font-medium text-[12px] text-[#1a454f] tracking-[1px]">
                  NAVIGASI LANGSUNG / 12 KANAL SUBPAGE BPS BANGKA BARAT
                </p>
                <h2 className="font-display font-extrabold text-[length:var(--fs-section)] text-[#1e2f34] leading-tight">
                  Direktori Fungsi &amp; Unit Kerja Terpadu
                </h2>
              </div>
              <p className="font-jakarta font-medium text-[14px] text-[#465c62]">
                Klik kartu unit untuk berpindah halaman secara interaktif
              </p>
            </div>

            {/* Tier 1: Administrasi Utama + SDM & Evaluasi */}
            <div className="flex flex-col lg:flex-row gap-[20px] items-stretch w-full" data-node-id="1:59">
              <button
                type="button"
                onClick={() => onNavigate('02')}
                className="group w-full lg:w-[560px] shrink-0 bg-[#1a454f] hover:bg-[#1e4f5b] min-h-[214px] rounded-[14px] p-[28px] flex flex-col items-start justify-between text-left cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1a454f]"
                data-node-id="1:60"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-fira font-medium text-[#e5c158] text-[11px]">
                    02 / PUSAT ADMINISTRASI (30 TAUTAN)
                  </span>
                  <span className="font-jakarta font-bold text-[#f3f7f6] group-hover:text-[#e5c158] text-[13px] flex items-center gap-1.5 transition-colors">
                    <span>Buka Halaman</span>
                    <ArrowRight
                      className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <div className="space-y-2 my-2">
                  <h3 className="font-jakarta font-extrabold text-[#f3f7f6] text-[24px] tracking-[-0.4px]">
                    Subbagian Umum &amp; Perbendaharaan
                  </h3>
                  <p className="font-jakarta font-normal leading-[22px] text-[#cadce0] text-[14px]">
                    Persuratan SRIKANDI, SIMORAT 2025, SK KPA, CKP, Materi Umum Administrasi,
                    DIPA &amp; POK, E-Monev, BOS, SAKTI, E-Calk LK, dan SIMPONI.
                  </p>
                </div>
              </button>

              {/* Unified Split Panel: Manajemen SDM + Evaluasi */}
              <div className="flex-1 min-w-0 bg-white border border-[#d6e0de] rounded-[14px] overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#e2eae8]">
                <button
                  type="button"
                  onClick={() => onNavigate('03')}
                  className="group p-[24px] flex flex-col items-start justify-between gap-4 text-left cursor-pointer hover:bg-[#f7f9f8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#134f5c]"
                  data-node-id="1:66"
                >
                  <div className="space-y-2">
                    <span className="font-fira font-bold text-[10.5px] text-[#134f5c]">
                      03 / KEPEGAWAIAN &amp; KJK
                    </span>
                    <h3 className="font-jakarta font-bold text-[19px] text-[#0e1d21]">
                      Manajemen SDM
                    </h3>
                    <p className="font-jakarta font-normal leading-[21px] text-[13.5px] text-[#3d5258]">
                      Struktur Tim 2025, Disiplin KJK, Penilaian Pegawai Teladan Triwulanan, dan
                      Database SDM.
                    </p>
                  </div>
                  <span className="font-jakarta font-bold text-[13px] text-[#134f5c] flex items-center gap-1.5">
                    <span>Buka Manajemen SDM</span>
                    <ArrowRight
                      className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('13')}
                  className="group p-[24px] flex flex-col items-start justify-between gap-4 text-left cursor-pointer hover:bg-[#f7f9f8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#134f5c]"
                  data-node-id="1:71"
                >
                  <div className="space-y-2">
                    <span className="font-fira font-bold text-[10.5px] text-[#134f5c]">
                      13 / EVALUASI PORTAL
                    </span>
                    <h3 className="font-jakarta font-bold text-[19px] text-[#0e1d21]">
                      Analisis Evaluasi SMOFBAR
                    </h3>
                    <p className="font-jakarta font-normal leading-[21px] text-[13.5px] text-[#3d5258]">
                      Hasil angket 5 dimensi (Akses, Tampilan, Kemudahan, Editing, Fitur) &amp;
                      grafik evaluasi.
                    </p>
                  </div>
                  <span className="font-jakarta font-bold text-[13px] text-[#134f5c] flex items-center gap-1.5">
                    <span>Buka Analisis Evaluasi</span>
                    <ArrowRight
                      className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </div>
            </div>

            {/* Tier 2: 5 Fungsi Teknis Statistik & IPDS (Unified Strip) */}
            <div
              className="bg-white border border-[#d6e0de] rounded-[14px] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#e2eae8]"
              data-node-id="1:89"
            >
              {STAT_FUNCTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="group min-h-[76px] px-[18px] py-[16px] flex flex-col justify-between gap-[6px] items-start text-left cursor-pointer hover:bg-[#f4f7f6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#134f5c]"
                >
                  <span className="font-fira font-bold text-[#134f5c] text-[10.5px]">
                    {item.code}
                  </span>
                  <div className="flex items-center justify-between w-full gap-2">
                    <span className="font-jakarta font-bold text-[#0e1d21] group-hover:text-[#134f5c] text-[14px] leading-snug transition-colors">
                      {item.label}
                    </span>
                    <ArrowRight
                      className="size-3.5 text-[#134f5c] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 shrink-0 transition-all duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>

            {/* Tier 3: Lintas Sektor & Tata Kelola (Unified Sage Strip) */}
            <div
              className="bg-[#e7f0e4]/80 border border-[#c5d9bf] rounded-[14px] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#c5d9bf]"
              data-node-id="1:76"
            >
              {GOVERNANCE_CHANNELS.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => onNavigate(tile.id)}
                  className="group px-[22px] py-[18px] min-h-[96px] flex flex-col gap-[6px] items-start justify-between text-left cursor-pointer hover:bg-[#dce9d8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0c343d]"
                >
                  <div className="flex items-center justify-between w-full gap-2">
                    <span className="font-fira font-bold text-[10px] text-[#0c343d]">
                      {tile.code}
                    </span>
                    <ArrowRight
                      className="size-3.5 text-[#0c343d] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 shrink-0 transition-all duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="font-jakarta font-bold text-[16px] text-[#0e1d21]">
                    {tile.title}
                  </h4>
                  <p className="font-jakarta font-normal leading-[19px] text-[13px] text-[#354b45]">
                    {tile.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </LazyRevealSection>
  );
}
