import React from 'react';
import { LazyRevealSection } from '../../components';
import { ArrowButton } from '../../components/ui/ArrowButton';
import { CircleArrow } from '../../components/ui/CircleArrow';
import { Eyebrow, SectionHeading } from '../../components/ui/Eyebrow';
import { ListRowPill } from '../../components/ui/ListRowPill';
import { OrbitOrnament } from '../../components/ui/OrbitOrnament';
import { PageId } from '../../types';

interface BentoDirectorySectionProps {
  onNavigate: (page: PageId) => void;
}

const FEATURED_UNITS: {
  id: PageId;
  code: string;
  title: string;
  meta: string;
  desc: string;
}[] = [
  {
    id: '02',
    code: '02',
    title: 'Subbagian Umum',
    meta: 'Administrasi & Perbendaharaan',
    desc: 'SRIKANDI, SIMORAT, SK KPA, CKP, LDS, RPD, FRA, SAKTI, dan SPAN.',
  },
  {
    id: '03',
    code: '03',
    title: 'Manajemen SDM',
    meta: 'Kepegawaian & Disiplin KJK',
    desc: 'Struktur Tim 2025, Disiplin KJK, Pegawai Teladan, dan Database SDM.',
  },
  {
    id: '14',
    code: '14',
    title: 'Analisis Evaluasi',
    meta: 'Angket 5 Dimensi Layanan',
    desc: 'Hasil angket kepuasan (Akses, Tampilan, Kemudahan, Editing, Fitur).',
  },
];

const STAT_FUNCTIONS: { id: PageId; code: string; label: string; sub: string }[] = [
  { id: '04', code: '04', label: 'Statistik Sosial', sub: 'Sakernas, Susenas, Podes' },
  { id: '05', code: '05', label: 'Statistik Produksi', sub: 'Hayati, Mineral, Industri' },
  { id: '06', code: '06', label: 'Statistik Distribusi', sub: 'Harga, Inflasi, Pariwisata' },
  { id: '07', code: '07', label: 'Nerwilis', sub: 'PDRB, Target Realisasi & Berita' },
  { id: '08', code: '08', label: 'PTI (Pengolahan & TI)', sub: 'IPDS, FASIH, PST & Peta' },
];

const GOVERNANCE_CHANNELS: { id: PageId; code: string; title: string; desc: string }[] = [
  {
    id: '09',
    code: '09',
    title: 'Lapangan & Mitra',
    desc: 'Database Mitra KEPKA & penilaian kinerja lapangan',
  },
  {
    id: '10',
    code: '10',
    title: 'Pembinaan Sektoral',
    desc: 'EPSS, modul PSS, agenda & asistensi OPD daerah',
  },
  {
    id: '11',
    code: '11',
    title: 'Reformasi Birokrasi & ZI',
    desc: '6 Pilar Pembangunan Zona Integritas & LKE',
  },
  {
    id: '12',
    code: '12',
    title: 'Humas',
    desc: 'Portal kehumasan & kanal media sosial resmi',
  },
  {
    id: '13',
    code: '13',
    title: 'Inovasi',
    desc: 'ISTIMEWA, All in 1 PST, SOPACAK, SIMORAT & SIGAP-NR',
  },
];

export function BentoDirectorySection({ onNavigate }: BentoDirectorySectionProps) {
  return (
    <LazyRevealSection
      className="bg-[#F6F3EE]"
      skeletonVariant="bento"
      skeletonHeight={540}
      loadDelayMs={300}
    >
      <section
        className="bg-[#F6F3EE] relative shrink-0 w-full"
        data-node-id="1:52"
        data-name="Section 02 / Editorial Unit Directory"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col gap-16">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch" data-node-id="1:59">
            <div className="xl:col-span-3 flex flex-col justify-between gap-6 py-1">
              <SectionHeading
                eyebrow="DIREKTORI UNIT"
                title="Unit Inti Portal"
                description="Akses cepat subbagian umum, manajemen SDM, dan hasil evaluasi layanan SMOFBAR."
              />
              <ArrowButton
                variant="ghost-link"
                onClick={() => onNavigate('02')}
                className="self-start"
              >
                Buka Subbagian Umum
              </ArrowButton>
            </div>

            <div className="xl:col-span-9 flex xl:grid xl:grid-cols-3 gap-4 md:gap-5 overflow-x-auto pb-2 xl:pb-0 snap-x snap-mandatory">
              {FEATURED_UNITS.map((unit) => (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => onNavigate(unit.id)}
                  className="group min-w-[270px] sm:min-w-[290px] xl:min-w-0 snap-start rounded-[var(--radius-lg)] p-6 min-h-[252px] flex flex-col justify-between text-left cursor-pointer bg-white text-[#141414] border border-[#E4E1DA] hover:border-[#141414] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-fira text-[11px] font-semibold px-3 py-1 rounded-[var(--radius-pill)] bg-[#141414] text-white">
                      UNIT {unit.code}
                    </span>
                    <CircleArrow variant="outline" size="sm" />
                  </div>

                  <div className="space-y-2 pt-8">
                    <p className="font-jakarta text-[12px] font-medium text-[#6A6A64]">
                      {unit.meta}
                    </p>
                    <h3 className="font-display font-medium text-[22px] leading-snug text-[#141414]">
                      {unit.title}
                    </h3>
                    <p className="font-jakarta text-[13.5px] leading-[1.55] text-[#6A6A64]">
                      {unit.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center" data-node-id="1:89">
            <div className="lg:col-span-5 bg-[#D4F53C] rounded-[var(--radius-xl)] p-6 sm:p-7 flex flex-col gap-4 relative overflow-hidden">
              <OrbitOrnament className="absolute -right-24 -top-24 w-[280px] h-[280px] text-[#141414]/15" />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="font-fira font-semibold text-[11px] text-[#141414] tracking-[0.08em] uppercase">
                  04 s.d. 08 · Fungsi Teknis
                </span>
                <span className="bg-[#141414] text-white font-fira font-semibold text-[10.5px] px-2.5 py-1 rounded-[var(--radius-pill)]">
                  5 Tim
                </span>
              </div>

              <div className="relative z-10 flex flex-col gap-2">
                {STAT_FUNCTIONS.map((item) => (
                  <ListRowPill
                    key={item.id}
                    title={item.label}
                    subtitle={item.sub}
                    leading={
                      <span className="font-fira font-semibold text-[11px] text-[#141414]">
                        {item.code}
                      </span>
                    }
                    onClick={() => onNavigate(item.id)}
                  />
                ))}
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-4 items-start px-1">
              <Eyebrow>TATA KELOLA &amp; INOVASI</Eyebrow>
              <h3
                className="font-display font-medium text-[#141414]"
                style={{ fontSize: 'var(--fs-section)' }}
              >
                Lintas Sektor &amp; Kanal Layanan
              </h3>
              <p className="font-jakarta text-[14px] leading-[1.6] text-[#6A6A64]">
                Pengelolaan mitra lapangan, pembinaan statistik sektoral, pembangunan zona
                integritas, kehumasan, dan inovasi daerah.
              </p>
              <ArrowButton variant="outline" onClick={() => onNavigate('13')}>
                Buka Kanal Inovasi
              </ArrowButton>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-2.5" data-node-id="1:76">
              {GOVERNANCE_CHANNELS.map((tile) => (
                <ListRowPill
                  key={tile.id}
                  title={tile.title}
                  subtitle={tile.desc}
                  leading={
                    <span className="font-fira font-semibold text-[11px] text-[#141414]">
                      {tile.code}
                    </span>
                  }
                  onClick={() => onNavigate(tile.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </LazyRevealSection>
  );
}
