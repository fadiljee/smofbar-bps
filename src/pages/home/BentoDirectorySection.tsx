import React from 'react';
import { ArrowRight } from 'lucide-react';
import { LazyRevealSection } from '../../components';
import { PageId } from '../../types';

interface BentoDirectorySectionProps {
  onNavigate: (page: PageId) => void;
}

const COMPACT_TILES: { id: PageId; title: string; desc: string }[] = [
  {
    id: '09',
    title: 'Lapangan & Mitra',
    desc: 'Database Mitra KEPKA & penilaian kinerja lapangan.',
  },
  {
    id: '10',
    title: 'Pembinaan Sektoral',
    desc: 'EPSS, nomor surat sektoral & asistensi OPD daerah.',
  },
  {
    id: '11',
    title: 'Reformasi Birokrasi & ZI',
    desc: '6 Pilar Pembangunan Zona Integritas BPS Bangka Barat.',
  },
];

const STAT_CHIPS: { id: PageId; code: string; label: string; sage: boolean }[] = [
  { id: '04', code: '04 / SOSIAL', label: 'Statistik Sosial', sage: false },
  { id: '05', code: '05 / PRODUKSI', label: 'Statistik Produksi', sage: false },
  { id: '06', code: '06 / DISTRIBUSI', label: 'Statistik Distribusi', sage: false },
  { id: '07', code: '07 / NERWILIS', label: 'Nerwilis', sage: false },
  { id: '08', code: '08 / IPDS', label: 'PTI (Pengolahan & TI)', sage: false },
];

export function BentoDirectorySection({ onNavigate }: BentoDirectorySectionProps) {
  return (
    <LazyRevealSection
      className="bg-[#f7f9f8]"
      skeletonVariant="bento"
      skeletonHeight={550}
      loadDelayMs={360}
    >
      <section
        className="bg-[#f7f9f8] relative shrink-0 w-full"
        data-node-id="1:52"
        data-name="Section 02 / Bento Unit Directory"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[72px]">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-[32px]" data-node-id="1:53">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 w-full">
              <div className="flex flex-col gap-[8px]">
                <p className="font-fira font-medium text-[12px] text-[#134f5c] tracking-[1px]">
                  NAVIGASI LANGSUNG / 11 KANAL SUBPAGE BPS BANGKA BARAT
                </p>
                <h2 className="font-jakarta font-extrabold text-[28px] sm:text-[34px] text-[#0e1d21] tracking-[-0.8px]">
                  Direktori Fungsi &amp; Unit Kerja Terpadu
                </h2>
              </div>
              <p className="font-jakarta font-medium text-[14px] text-[#3d5258]">
                Klik kartu unit untuk berpindah halaman secara interaktif
              </p>
            </div>

            {/* Bento Top Row (Lead 560px + 2 Equal Flex Cards 340px each) */}
            <div
              className="flex flex-col lg:flex-row gap-[20px] items-stretch w-full lg:min-h-[214px]"
              data-node-id="1:59"
            >
              {/* Card / Subbagian Umum (Lead - 560px on Desktop) */}
              <button
                onClick={() => onNavigate('02')}
                style={{ animationDelay: '40ms' }}
                className="group stagger-card w-full lg:w-[560px] shrink-0 bg-[#0c343d] hover:bg-[#0f3f4a] hover:-translate-y-1 min-h-[214px] rounded-[16px] p-[28px] flex flex-col items-start justify-between text-left cursor-pointer transition-all duration-200 shadow-sm hover:shadow-lg"
                data-node-id="1:60"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-fira font-medium text-[#facc15] text-[11px]">
                    PUSAT ADMINISTRASI / 51 TAUTAN AKTIF
                  </span>
                  <span className="font-jakarta font-bold text-[#f8faf9] group-hover:text-[#facc15] text-[13px] flex items-center gap-1.5 transition-colors">
                    <span>Buka Halaman</span>
                    <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </div>
                <h3 className="font-jakarta font-extrabold text-[#f8faf9] text-[24px] tracking-[-0.4px] my-2">
                  Subbagian Umum &amp; Perbendaharaan
                </h3>
                <p className="font-jakarta font-normal leading-[22px] text-[#c2d8dc] text-[14px]">
                  Persuratan SRIKANDI, SIMORAT 2025, SK KPA, CKP, Realisasi Anggaran (LDS), RPD,
                  FRA 2022-2025, E-Monev, BOS, SAKTI, dan SPAN.
                </p>
              </button>

              {/* Card / Manajemen SDM (flex-1 = 340px) */}
              <button
                onClick={() => onNavigate('03')}
                style={{ animationDelay: '110ms' }}
                className="group stagger-card flex-1 min-w-0 bg-white hover:border-[#134f5c] hover:-translate-y-1 border border-[#d6e0de] min-h-[214px] rounded-[16px] p-[27px] flex flex-col items-start justify-between text-left cursor-pointer transition-all duration-200 shadow-xs hover:shadow-md"
                data-node-id="1:66"
              >
                <span className="font-fira font-medium text-[11px] text-[#134f5c]">
                  KEPEGAWAIAN &amp; KJK
                </span>
                <h3 className="font-jakarta font-bold text-[20px] text-[#0e1d21]">
                  Manajemen SDM
                </h3>
                <p className="font-jakarta font-normal leading-[21px] text-[14px] text-[#3d5258]">
                  Struktur Tim 2025, Disiplin KJK, Penilaian Pegawai Teladan Triwulanan, dan
                  Database SDM.
                </p>
                <span className="font-jakarta font-bold text-[13px] text-[#134f5c] flex items-center gap-1.5">
                  <span>Buka Manajemen SDM</span>
                  <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </button>

              {/* Card / Analisis Evaluasi SMOFBAR (flex-1 = 340px) */}
              <button
                onClick={() => onNavigate('12')}
                style={{ animationDelay: '180ms' }}
                className="group stagger-card flex-1 min-w-0 bg-white hover:border-[#134f5c] hover:-translate-y-1 border border-[#d6e0de] min-h-[214px] rounded-[16px] p-[27px] flex flex-col items-start justify-between text-left cursor-pointer transition-all duration-200 shadow-xs hover:shadow-md"
                data-node-id="1:71"
              >
                <span className="font-fira font-medium text-[11px] text-[#134f5c]">
                  12 / EVALUASI PORTAL
                </span>
                <h3 className="font-jakarta font-bold text-[20px] text-[#0e1d21]">
                  Analisis Evaluasi SMOFBAR
                </h3>
                <p className="font-jakarta font-normal leading-[21px] text-[14px] text-[#3d5258]">
                  Hasil angket 5 dimensi (Akses, Tampilan, Kemudahan, Editing, Fitur) &amp; grafik
                  evaluasi.
                </p>
                <span className="font-jakarta font-bold text-[13px] text-[#134f5c] flex items-center gap-1.5">
                  <span>Buka Analisis Evaluasi</span>
                  <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </button>
            </div>

            {/* Bento Bottom Row (3 Compact Tiles) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-[20px] w-full" data-node-id="1:76">
              {COMPACT_TILES.map((tile, idx) => (
                <button
                  key={tile.id}
                  onClick={() => onNavigate(tile.id)}
                  style={{ animationDelay: `${230 + idx * 55}ms` }}
                  className="stagger-card bg-white hover:border-[#134f5c] hover:-translate-y-0.5 border border-[#d6e0de] min-h-[108px] rounded-[12px] p-[21px] flex flex-col gap-[8px] items-start text-left cursor-pointer transition-all duration-200 hover:shadow-sm"
                >
                  <h4 className="font-jakarta font-bold text-[16px] text-[#0e1d21]">
                    {tile.title}
                  </h4>
                  <p className="font-jakarta font-normal leading-[19px] text-[13px] text-[#3d5258]">
                    {tile.desc}
                  </p>
                </button>
              ))}
            </div>

            {/* Bento Row 3 (5 Kanal Statistik & IPDS) */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[12px] w-full"
              data-node-id="1:89"
            >
              {STAT_CHIPS.map((chip, idx) => (
                <button
                  key={chip.id}
                  onClick={() => onNavigate(chip.id)}
                  style={{ animationDelay: `${420 + idx * 45}ms` }}
                  className={`group stagger-card ${
                    chip.sage
                      ? 'bg-[#e7f0e4] border-[#c5d9bf] hover:bg-[#dce9d8]'
                      : 'bg-white border-[#d6e0de] hover:border-[#134f5c]'
                  } hover:-translate-y-0.5 border rounded-[10px] px-[16px] py-[14px] flex flex-col gap-[5px] items-start text-left cursor-pointer transition-all duration-200`}
                >
                  <span className="font-fira font-bold text-[#134f5c] text-[10px]">
                    {chip.code}
                  </span>
                  <div className="flex items-center justify-between w-full gap-1.5">
                    <span className="font-jakarta font-bold text-[#0e1d21] text-[13.5px] leading-snug">
                      {chip.label}
                    </span>
                    <ArrowRight className="size-3.5 text-[#134f5c] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </LazyRevealSection>
  );
}
