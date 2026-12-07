import React from 'react';
import { ArrowRightIcon as ArrowRight } from '@heroicons/react/24/outline';
import { LazyRevealSection } from '../../components';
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
    meta: 'Pusat Administrasi & Perbendaharaan',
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
      className="bg-[#f5f6ef]"
      skeletonVariant="bento"
      skeletonHeight={540}
      loadDelayMs={300}
    >
      <section
        className="bg-[#f5f6ef] relative shrink-0 w-full"
        data-node-id="1:52"
        data-name="Section 02 / Editorial Unit Directory"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[72px] py-[64px] sm:py-[80px] flex flex-col gap-[56px]">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch" data-node-id="1:59">
            <div className="xl:col-span-3 flex flex-col justify-between gap-6 py-2">
              <div className="space-y-2.5">
                <p className="font-fira font-medium text-[11px] text-[#4b6b75] tracking-[0.08em]">
                  UNIT INTI PORTAL
                </p>
                <h2 className="font-display font-medium text-[length:var(--fs-section)] text-[#2f4550] leading-[1.1]">
                  Direktori Fungsi &amp; Unit Kerja
                </h2>
                <p className="font-jakarta text-[14px] leading-[1.6] text-[#4b6b75] pt-1">
                  Akses cepat subbagian umum, manajemen SDM, dan hasil evaluasi layanan SMOFBAR.
                </p>
              </div>
            </div>

            <div className="xl:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-4">
              {FEATURED_UNITS.map((unit) => (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => onNavigate(unit.id)}
                  className="group rounded-[22px] p-6 min-h-[248px] flex flex-col justify-between text-left cursor-pointer bg-white text-[#2f4550] border border-[#aecdcb] hover:border-[#7ba3a8] transition-all duration-150 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-fira text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#2f4550] text-[#dceae2]">
                      {unit.code}
                    </span>
                    <span className="size-9 rounded-full flex items-center justify-center bg-[#dceae2] border border-[#aecdcb] text-[#2f4550] group-hover:bg-[#2f4550] group-hover:border-[#2f4550] group-hover:text-[#dceae2] transition-colors">
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="space-y-2 pt-6">
                    <p className="font-jakarta text-[12px] font-medium text-[#4b6b75]">
                      {unit.meta}
                    </p>
                    <h3 className="font-display font-semibold text-[22px] leading-snug text-[#2f4550]">
                      {unit.title}
                    </h3>
                    <p className="font-jakarta text-[13.5px] leading-[1.55] text-[#4b6b75]">
                      {unit.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center" data-node-id="1:89">
            {/* Left Sage Feature Card (#AECDCB): 5 Fungsi Teknis Statistik */}
            <div className="lg:col-span-5 bg-[#aecdcb] border border-[#7ba3a8]/50 rounded-[26px] p-6 sm:p-7 flex flex-col gap-4 relative overflow-hidden">
              <div className="flex items-center justify-between gap-2">
                <span className="font-fira font-bold text-[11px] text-[#2f4550] tracking-[0.06em]">
                  04 s.d. 08 • FUNGSI TEKNIS &amp; IPDS
                </span>
                <span className="bg-[#2f4550] text-[#dceae2] font-fira font-semibold text-[10.5px] px-2.5 py-1 rounded-full">
                  5 Tim
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {STAT_FUNCTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="group bg-white/95 hover:bg-[#2f4550] text-[#2f4550] hover:text-[#dceae2] rounded-[16px] min-h-[52px] px-4 py-2.5 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-fira font-bold text-[11px] size-7 rounded-full bg-[#dceae2] group-hover:bg-[#aecdcb] text-[#2f4550] flex items-center justify-center shrink-0">
                        {item.code}
                      </span>
                      <div className="min-w-0">
                        <p className="font-jakarta font-semibold text-[14px] leading-tight truncate">
                          {item.label}
                        </p>
                        <p className="font-jakarta text-[11.5px] text-[#4b6b75] group-hover:text-[#aecdcb] truncate">
                          {item.sub}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Center Editorial Copy (3 cols) */}
            <div className="lg:col-span-3 flex flex-col gap-4 items-start px-1">
              <p className="font-fira font-medium text-[11px] text-[#4b6b75] tracking-[0.08em]">
                TATA KELOLA &amp; INOVASI
              </p>
              <h3 className="font-display font-medium text-[28px] sm:text-[32px] text-[#2f4550] leading-[1.1]">
                Lintas Sektor &amp; Kanal Layanan
              </h3>
              <p className="font-jakarta text-[14px] leading-[1.6] text-[#4b6b75]">
                Pengelolaan mitra lapangan, pembinaan statistik sektoral, pembangunan zona
                integritas, kehumasan, dan inovasi daerah.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('13')}
                className="group bg-white hover:bg-[#2f4550] border border-[#aecdcb] hover:border-[#2f4550] text-[#2f4550] hover:text-[#dceae2] min-h-[44px] rounded-full pl-5 pr-2 py-1.5 font-jakarta font-medium text-[13px] inline-flex items-center gap-3 cursor-pointer transition-colors"
              >
                <span>Buka Kanal Inovasi</span>
                <span className="size-7 rounded-full border border-[#aecdcb] group-hover:border-[#7ba3a8] flex items-center justify-center">
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
              </button>
            </div>

            {/* Right Governance Channels (4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-2.5" data-node-id="1:76">
              {GOVERNANCE_CHANNELS.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => onNavigate(tile.id)}
                  className="group bg-white hover:bg-[#dceae2] border border-[#aecdcb] rounded-[18px] min-h-[64px] pl-3.5 pr-3 py-2.5 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="size-10 rounded-full bg-[#2f4550] group-hover:bg-[#4b6b75] text-[#dceae2] font-fira font-bold text-[11.5px] flex items-center justify-center shrink-0 transition-colors">
                      {tile.code}
                    </span>
                    <div className="min-w-0">
                      <p className="font-jakarta font-semibold text-[14px] text-[#2f4550] truncate">
                        {tile.title}
                      </p>
                      <p className="font-jakarta text-[12px] text-[#4b6b75] truncate">
                        {tile.desc}
                      </p>
                    </div>
                  </div>
                  <span className="size-9 rounded-full border border-[#aecdcb] bg-[#f5f6ef] group-hover:bg-[#2f4550] group-hover:border-[#2f4550] group-hover:text-[#dceae2] text-[#2f4550] flex items-center justify-center shrink-0 transition-colors">
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </LazyRevealSection>
  );
}
