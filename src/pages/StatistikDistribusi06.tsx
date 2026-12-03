import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  CalendarClock,
  Camera,
  ChevronLeft,
  ChevronRight,
  Database,
  FileSpreadsheet,
  Layers,
  Pause,
  Play,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { PageId } from '../types/smofbar';
import { SubpageLayout } from '../components/SubpageLayout';

interface PageProps {
  isMoreOpen?: boolean;
  onNavigate: (page: PageId) => void;
  onOpenMore: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

interface DocSlide {
  id: number;
  tag: string;
  title: string;
  date: string;
  location: string;
  caption: string;
  theme: 'market' | 'hotel' | 'rural' | 'tpid';
}

interface InflasiSlide {
  id: number;
  tag: string;
  title: string;
  period: string;
  headlineValue: string;
  headlineLabel: string;
  commodities: { name: string; change: string; trend: 'up' | 'down' }[];
  summary: string;
}

const DOKUMENTASI_SLIDES: DocSlide[] = [
  {
    id: 1,
    tag: '01 / 04 • SURVEI HARGA KONSUMEN (SHK)',
    title: 'Pencacahan Harga Komoditas Pangan di Pasar Tradisional Mentok',
    date: 'Senin, 17 Februari 2025',
    location: 'Pasar Mentok, Kab. Bangka Barat',
    caption:
      'Petugas Fungsi Statistik Distribusi melakukan pemantauan langsung harga beras, cabai merah, bawang merah, dan ikan segar mingguan.',
    theme: 'market',
  },
  {
    id: 2,
    tag: '02 / 04 • SURVEI JASA AKOMODASI (VHTS)',
    title: 'Kunjungan & Supervisi Tingkat Penghunian Kamar Hotel (VHTS)',
    date: 'Rabu, 19 Februari 2025',
    location: 'Kecamatan Mentok & Kelapa',
    caption:
      'Verifikasi data tingkat hunian kamar dan rata-rata lama menginap tamu domestik maupun mancanegara bersama pengelola akomodasi.',
    theme: 'hotel',
  },
  {
    id: 3,
    tag: '03 / 04 • SURVEI HARGA PEDESAAN (SHPed)',
    title: 'Pengawasan Lapangan Harga Produsen Pertanian & Perdesaan',
    date: 'Rabu, 12 Maret 2025',
    location: 'Kecamatan Simpang Teritip & Parittiga',
    caption:
      'Pendataan harga jual hasil panen lada, kelapa sawit, dan hortikultura di tingkat petani untuk penghitungan Nilai Tukar Petani (NTP).',
    theme: 'rural',
  },
  {
    id: 4,
    tag: '04 / 04 • KOORDINASI PENGENDALIAN INFLASI',
    title: 'Rapat Koordinasi Mingguan Tim Pengendalian Inflasi Daerah (TPID)',
    date: 'Senin, 24 Februari 2025',
    location: 'Ruang Rapat & PST BPS Kab. Bangka Barat',
    caption:
      'Paparan perkembangan Indeks Perkembangan Harga (IPH) dan evaluasi pasokan bahan pokok strategis bersama Pemkab Bangka Barat.',
    theme: 'tpid',
  },
];

const INFLASI_SLIDES: InflasiSlide[] = [
  {
    id: 1,
    tag: '01 / 04 • INFLASI TAHUNAN (Y-ON-Y)',
    title: 'Perkembangan Indeks Harga Konsumen (IHK) & Inflasi Tahunan',
    period: 'Triwulan I — TA 2025',
    headlineValue: '2,14%',
    headlineLabel: 'Inflasi Year-on-Year (y-on-y) Terkendali di Bawah Sasaran Nasional',
    commodities: [
      { name: 'Beras & Pangan Pokok', change: '+0,18%', trend: 'up' },
      { name: 'Ikan Segar Hasil Tangkap', change: '-0,09%', trend: 'down' },
      { name: 'Perawatan Pribadi & Emas', change: '+0,24%', trend: 'up' },
    ],
    summary:
      'Stabilitas harga di Kabupaten Bangka Barat terjaga berkat kelancaran distribusi pasokan pangan antar-kecamatan.',
  },
  {
    id: 2,
    tag: '02 / 04 • INFLASI BULANAN (M-TO-M)',
    title: 'Dinamika Harga Bulanan & Andil Kelompok Pengeluaran',
    period: 'Laporan Bulanan BRS Distribusi',
    headlineValue: '0,18%',
    headlineLabel: 'Inflasi Month-to-Month (m-to-m) Kelompok Makanan, Minuman & Tembakau',
    commodities: [
      { name: 'Cabai Merah & Rawit', change: '-0,12%', trend: 'down' },
      { name: 'Telur Ayam Ras', change: '+0,06%', trend: 'up' },
      { name: 'Tarif Angkutan Laut/Darat', change: '+0,04%', trend: 'up' },
    ],
    summary:
      'Penurunan harga komoditas hortikultura menahan laju inflasi bulanan pasca puncak permintaan musiman.',
  },
  {
    id: 3,
    tag: '03 / 04 • INDEKS PERKEMBANGAN HARGA (IPH)',
    title: 'Pemantauan Mingguan IPH & Komoditas Pangan Strategis TPID',
    period: 'Monitoring Mingguan Pasar Mentok',
    headlineValue: '-0,42%',
    headlineLabel: 'Perubahan IPH Mingguan — Tren Harga Pangan Pokok Melandai',
    commodities: [
      { name: 'Bawang Merah', change: '-0,19%', trend: 'down' },
      { name: 'Daging Ayam Ras', change: '-0,15%', trend: 'down' },
      { name: 'Minyak Goreng', change: '+0,03%', trend: 'up' },
    ],
    summary:
      'Data IPH disajikan setiap pekan oleh Fungsi Statistik Distribusi sebagai rujukan intervensi pasar Pemda.',
  },
  {
    id: 4,
    tag: '04 / 04 • HARGA PERDESAAN & PRODUSEN',
    title: 'Indeks Harga yang Diterima & Dibayar Petani (SHPed)',
    period: 'Potret Harga Perdesaan Bangka Barat',
    headlineValue: '112,45',
    headlineLabel: 'Indeks Harga Produsen Komoditas Perkebunan (Lada & Sawit)',
    commodities: [
      { name: 'Lada Putih Muntok', change: '+1,85%', trend: 'up' },
      { name: 'TBS Kelapa Sawit', change: '+1,12%', trend: 'up' },
      { name: 'Pupuk & Sarana Produksi', change: '+0,20%', trend: 'up' },
    ],
    summary:
      'Kenaikan harga komoditas unggulan lada putih dan kelapa sawit mendorong daya beli masyarakat perdesaan.',
  },
];

function DokumentasiPhotoVisual({ slide }: { slide: DocSlide }) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#09252c] via-[#0c343d] to-[#134f5c] flex flex-col justify-between p-4 sm:p-5 text-white overflow-hidden select-none gap-2.5">
      {/* Subtle Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #245866 1px, transparent 1px), linear-gradient(to bottom, #245866 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Top Overlay Badges */}
      <div className="relative z-10 flex items-center justify-between gap-2 shrink-0">
        <span className="bg-[#09252c]/90 border border-[#facc15]/50 text-[#facc15] font-fira font-bold text-[10px] px-3 py-1 rounded-full">
          {slide.tag}
        </span>
        <span className="bg-[#09252c]/85 border border-white/20 text-[#e2eff2] font-fira text-[10px] px-2.5 py-1 rounded-full flex items-center gap-1.5">
          <Camera className="size-3 text-[#facc15]" />
          <span>{slide.date}</span>
        </span>
      </div>

      {/* Dedicated Center Visual Canvas (Never Covered by Caption) */}
      <div className="relative z-10 flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden rounded-[10px] bg-[#071e24]/55 border border-[#245866]/80 px-3 py-2">
        <svg viewBox="0 0 560 155" className="w-full h-full max-h-[145px] object-contain">
          {slide.theme === 'market' && (
            <g>
              {/* Market Canopy & Commodity Stalls Illustration */}
              <rect x="12" y="14" width="248" height="126" rx="10" fill="#092830" stroke="#2b6b79" strokeWidth="1.5" />
              <path d="M12 32 H260" stroke="#facc15" strokeWidth="3.5" strokeDasharray="16 8" />
              <rect x="28" y="48" width="64" height="38" rx="6" fill="#134f5c" stroke="#4ade80" strokeWidth="1.5" />
              <text x="60" y="71" textAnchor="middle" fill="#4ade80" fontFamily="Fira Code" fontWeight="700" fontSize="11">
                BERAS
              </text>
              <rect x="104" y="48" width="64" height="38" rx="6" fill="#134f5c" stroke="#facc15" strokeWidth="1.5" />
              <text x="136" y="71" textAnchor="middle" fill="#facc15" fontFamily="Fira Code" fontWeight="700" fontSize="11">
                CABAI
              </text>
              <rect x="180" y="48" width="64" height="38" rx="6" fill="#134f5c" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="212" y="71" textAnchor="middle" fill="#38bdf8" fontFamily="Fira Code" fontWeight="700" fontSize="11">
                IKAN
              </text>
              <rect x="28" y="98" width="216" height="26" rx="5" fill="#103e4a" />
              <text x="136" y="115" textAnchor="middle" fill="#e2eff2" fontFamily="Fira Code" fontSize="10.5">
                PASAR MENTOK • SHK MINGGUAN
              </text>

              {/* Enumerator Tablet Frame Right */}
              <rect x="278" y="14" width="270" height="126" rx="10" fill="#092830" stroke="#35798a" strokeWidth="1.5" />
              <circle cx="314" cy="46" r="16" fill="#134f5c" stroke="#facc15" strokeWidth="1.5" />
              <text x="314" y="50" textAnchor="middle" fill="#facc15" fontFamily="Fira Code" fontWeight="700" fontSize="10">
                BPS
              </text>
              <text x="342" y="43" fill="#f8faf9" fontFamily="Plus Jakarta Sans" fontWeight="700" fontSize="12">
                Entri Harga Pasar
              </text>
              <text x="342" y="58" fill="#38bdf8" fontFamily="Fira Code" fontSize="10">
                90+ Komoditas Pokok
              </text>
              <rect x="296" y="74" width="234" height="50" rx="7" fill="#0c343d" stroke="#245866" />
              <polyline
                points="310,112 348,98 388,104 428,86 468,93 514,82"
                fill="none"
                stroke="#4ade80"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </g>
          )}

          {slide.theme === 'hotel' && (
            <g>
              {/* Hotel Building & VHTS Occupancy Visualization */}
              <rect x="14" y="14" width="215" height="126" rx="10" fill="#092830" stroke="#facc15" strokeWidth="1.5" />
              <rect x="34" y="30" width="44" height="24" rx="3" fill="#facc15" fillOpacity="0.85" />
              <rect x="92" y="30" width="44" height="24" rx="3" fill="#134f5c" />
              <rect x="150" y="30" width="44" height="24" rx="3" fill="#38bdf8" fillOpacity="0.85" />
              <rect x="34" y="64" width="44" height="24" rx="3" fill="#4ade80" fillOpacity="0.85" />
              <rect x="92" y="64" width="44" height="24" rx="3" fill="#facc15" fillOpacity="0.85" />
              <rect x="150" y="64" width="44" height="24" rx="3" fill="#134f5c" />
              <rect x="34" y="98" width="160" height="28" rx="5" fill="#103e4a" />
              <text x="114" y="116" textAnchor="middle" fill="#facc15" fontFamily="Fira Code" fontWeight="700" fontSize="10.5">
                VHTS • HOTEL &amp; AKOMODASI
              </text>

              <rect x="246" y="14" width="300" height="126" rx="10" fill="#092830" stroke="#2b6b79" strokeWidth="1.5" />
              <text x="268" y="38" fill="#facc15" fontFamily="Fira Code" fontWeight="700" fontSize="11">
                TINGKAT PENGHUNIAN KAMAR (TPK)
              </text>
              <rect x="272" y="68" width="36" height="54" rx="4" fill="#38bdf8" />
              <rect x="326" y="56" width="36" height="66" rx="4" fill="#4ade80" />
              <rect x="380" y="48" width="36" height="74" rx="4" fill="#facc15" />
              <rect x="434" y="62" width="36" height="60" rx="4" fill="#38bdf8" />
              <rect x="488" y="52" width="36" height="70" rx="4" fill="#4ade80" />
            </g>
          )}

          {slide.theme === 'rural' && (
            <g>
              {/* Rural Agriculture & Pepper/Palm Commodity Graphic */}
              <rect x="14" y="14" width="532" height="126" rx="12" fill="#092830" stroke="#2b6b79" strokeWidth="1.5" />
              <circle cx="88" cy="77" r="44" fill="#134f5c" stroke="#4ade80" strokeWidth="2.5" />
              <text x="88" y="74" textAnchor="middle" fill="#4ade80" fontFamily="Plus Jakarta Sans" fontWeight="800" fontSize="16">
                SHPed
              </text>
              <text x="88" y="91" textAnchor="middle" fill="#c2d8dc" fontFamily="Fira Code" fontSize="9.5">
                PERDESAAN
              </text>
              <rect x="156" y="30" width="366" height="40" rx="8" fill="#0c343d" stroke="#245866" />
              <text x="176" y="55" fill="#facc15" fontFamily="Plus Jakarta Sans" fontWeight="700" fontSize="13">
                Komoditas Lada Putih, Sawit &amp; Hortikultura Desa
              </text>
              <rect x="156" y="82" width="176" height="40" rx="8" fill="#103e4a" />
              <text x="244" y="106" textAnchor="middle" fill="#e2eff2" fontFamily="Fira Code" fontSize="11">
                HARGA PRODUSEN (HD)
              </text>
              <rect x="346" y="82" width="176" height="40" rx="8" fill="#103e4a" />
              <text x="434" y="106" textAnchor="middle" fill="#4ade80" fontFamily="Fira Code" fontSize="11">
                KONSUMEN DESA (HKD)
              </text>
            </g>
          )}

          {slide.theme === 'tpid' && (
            <g>
              {/* TPID Coordination & BRS Release Room */}
              <rect x="14" y="14" width="532" height="126" rx="12" fill="#092830" stroke="#facc15" strokeOpacity="0.45" strokeWidth="1.5" />
              <rect x="32" y="28" width="205" height="98" rx="9" fill="#0c343d" stroke="#2b6b79" />
              <text x="134" y="62" textAnchor="middle" fill="#facc15" fontFamily="Plus Jakarta Sans" fontWeight="800" fontSize="19">
                RAKOR TPID
              </text>
              <text x="134" y="82" textAnchor="middle" fill="#c2d8dc" fontFamily="Fira Code" fontSize="10.5">
                PENGENDALIAN INFLASI
              </text>
              <text x="134" y="104" textAnchor="middle" fill="#4ade80" fontFamily="Fira Code" fontWeight="700" fontSize="10.5">
                ● BPS KAB. BANGKA BARAT
              </text>

              <rect x="254" y="28" width="274" height="98" rx="9" fill="#103e4a" />
              <text x="274" y="54" fill="#f8faf9" fontFamily="Plus Jakarta Sans" fontWeight="700" fontSize="13.5">
                Sinergi Data Harga Mingguan
              </text>
              <text x="274" y="76" fill="#c2d8dc" fontFamily="Plus Jakarta Sans" fontSize="12">
                • Indeks Perkembangan Harga (IPH)
              </text>
              <text x="274" y="96" fill="#c2d8dc" fontFamily="Plus Jakarta Sans" fontSize="12">
                • Pemantauan Stok &amp; Pasokan Pasar
              </text>
              <text x="274" y="114" fill="#facc15" fontFamily="Fira Code" fontWeight="700" fontSize="10">
                SATKER 1903 • MENTOK
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Bottom Photo Caption Box (Stacked cleanly below canvas, zero overlap) */}
      <div className="relative z-10 bg-[#09252c]/95 border border-white/15 rounded-[10px] px-3.5 py-2.5 space-y-1 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-jakarta font-extrabold text-[13.5px] sm:text-[14px] text-white leading-snug truncate">
            {slide.title}
          </h4>
          <span className="font-fira text-[10px] text-[#facc15] shrink-0 hidden sm:inline">
            {slide.location}
          </span>
        </div>
        <p className="font-jakarta text-[11.5px] text-[#c2d8dc] leading-snug line-clamp-2">
          {slide.caption}
        </p>
      </div>
    </div>
  );
}

function InflasiSlideVisual({ slide }: { slide: InflasiSlide }) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#0c343d] via-[#103e4a] to-[#09252c] flex flex-col justify-between p-5 text-white overflow-hidden select-none">
      {/* Top Badge Row */}
      <div className="flex items-center justify-between gap-2 border-b border-[#245866] pb-3">
        <span className="bg-[#09252c] border border-[#facc15]/50 text-[#facc15] font-fira font-bold text-[10px] px-3 py-1 rounded-full">
          {slide.tag}
        </span>
        <span className="font-fira text-[10px] text-[#c2d8dc] bg-[#134f5c] px-2.5 py-1 rounded-full">
          {slide.period}
        </span>
      </div>

      {/* Center Content: Big Metric + Commodity Contributors */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center my-auto py-2">
        <div className="sm:col-span-5 bg-[#09252c]/90 border border-[#2b6b79] rounded-[12px] p-4 flex flex-col items-center justify-center text-center">
          <span className="font-fira text-[9.5px] text-[#9ec0c7] uppercase tracking-wider">
            INDIKATOR UTAMA
          </span>
          <div className="font-jakarta font-extrabold text-[32px] text-[#facc15] tracking-tight my-0.5 tabular-nums">
            {slide.headlineValue}
          </div>
          <p className="font-jakarta text-[11px] text-[#c2d8dc] leading-snug">
            {slide.headlineLabel}
          </p>
        </div>

        <div className="sm:col-span-7 space-y-2">
          <h4 className="font-jakarta font-extrabold text-[15px] text-[#f8faf9] leading-snug">
            {slide.title}
          </h4>
          <div className="space-y-1.5">
            {slide.commodities.map((c) => (
              <div
                key={c.name}
                className="bg-[#092830]/80 border border-[#245866] rounded-[8px] px-3 py-1.5 flex items-center justify-between text-[12px]"
              >
                <span className="font-jakarta font-semibold text-[#e2eff2]">{c.name}</span>
                <span
                  className={`font-fira font-bold text-[11px] px-2 py-0.5 rounded ${
                    c.trend === 'down'
                      ? 'bg-[#4ade80]/15 text-[#4ade80]'
                      : 'bg-[#facc15]/15 text-[#facc15]'
                  }`}
                >
                  {c.change}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Summary Scrim */}
      <div className="bg-[#09252c]/90 border border-white/15 rounded-[9px] px-3.5 py-2.5 flex items-center justify-between gap-3">
        <p className="font-jakarta text-[11.5px] text-[#c2d8dc] line-clamp-1">{slide.summary}</p>
        <span className="font-fira text-[10px] text-[#4ade80] font-bold shrink-0">● LIVE BRS</span>
      </div>
    </div>
  );
}

export function StatistikDistribusi06(props: PageProps) {
  // Auto-sliding state for Dokumentasi Carousel
  const [docSlide, setDocSlide] = useState(1);
  const [docPaused, setDocPaused] = useState(false);

  // Auto-sliding state for Inflasi Carousel
  const [inflasiSlide, setInflasiSlide] = useState(1);
  const [inflasiPaused, setInflasiPaused] = useState(false);

  useEffect(() => {
    if (docPaused) return;
    const timer = setInterval(() => {
      setDocSlide((prev) => (prev >= DOKUMENTASI_SLIDES.length ? 1 : prev + 1));
    }, 4500);
    return () => clearInterval(timer);
  }, [docPaused]);

  useEffect(() => {
    if (inflasiPaused) return;
    const timer = setInterval(() => {
      setInflasiSlide((prev) => (prev >= INFLASI_SLIDES.length ? 1 : prev + 1));
    }, 5200);
    return () => clearInterval(timer);
  }, [inflasiPaused]);

  const currentDoc =
    DOKUMENTASI_SLIDES.find((s) => s.id === docSlide) || DOKUMENTASI_SLIDES[0];
  const currentInflasi =
    INFLASI_SLIDES.find((s) => s.id === inflasiSlide) || INFLASI_SLIDES[0];

  const hargaSurveys = [
    {
      code: 'SHPed',
      title: 'Survei Harga Pedesaan',
      desc: 'Pemantauan harga produsen pertanian & konsumsi rumah tangga perdesaan.',
      href: 'https://webentry.bps.go.id',
    },
    {
      code: 'SHPB',
      title: 'Perdagangan Pasar',
      desc: 'Survei harga perdagangan besar & dinamika pasokan komoditas pasar daerah.',
      href: 'https://webentry.bps.go.id',
    },
    {
      code: 'SHK',
      title: 'Konsumen',
      desc: 'Survei harga konsumen bulanan penyusun indikator inflasi daerah.',
      href: 'https://shk.bps.go.id/site/index',
    },
    {
      code: 'SHP',
      title: 'Harga Produsen',
      desc: 'Survei harga tingkat produsen lintas sektor komoditas utama.',
      href: 'https://webentry.bps.go.id',
    },
  ];

  return (
    <SubpageLayout
      pageId="06"
      badgeText="BERANDA / MORE / STATISTIK DISTRIBUSI  |  BRS, 3 SUBFUNGSI, SAMPEL, ANGGARAN, DOKUMENTASI & INFLASI"
      title="Statistik Distribusi"
      subtitle="Tim Statistik Distribusi: Diah Novita Sari, S.Tr.Stat  |  Muhammad Sefta Aquinaldo Muslimin, A.Md.  |  Aldi Rochman Nulkarim, S.Tr.Stat."
      {...props}
    >
      {/* SECTION 01 (DI ATAS): Berita Rilis Statistik (BRS) — Jadwal Piket Petugas */}
      <div
        className="bg-[#0c343d] border border-[#245866] rounded-[16px] w-full p-6 sm:px-[30px] sm:py-[26px] flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden shadow-sm"
        data-node-id="1:739-brs"
      >
        <div className="flex items-start gap-4">
          <div className="size-12 rounded-[12px] bg-[#134f5c] border border-[#facc15]/40 flex items-center justify-center shrink-0 mt-0.5">
            <CalendarClock className="size-6 text-[#facc15]" />
          </div>
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-fira font-bold text-[10.5px] text-[#facc15] tracking-wider uppercase">
                SEKSI 01 / BERITA RILIS STATISTIK (BRS)
              </span>
              <span className="bg-[#103e4a] border border-[#2b6b79] text-[#c2d8dc] font-fira text-[10px] px-2 py-0.5 rounded">
                SPREADSHEET TERPADU
              </span>
            </div>
            <h2 className="font-jakarta font-extrabold text-[22px] sm:text-[24px] text-[#f8faf9] tracking-tight">
              Berita Rilis Statistik
            </h2>
            <p className="font-jakarta text-[14px] text-[#c2d8dc] max-w-2xl leading-relaxed">
              Koordinasi jadwal piket petugas layanan rilis, pemantauan publikasi indikator
              strategis, dan kesiapan diseminasi Berita Resmi Statistik BPS Kabupaten Bangka Barat.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <a
            href="https://docs.google.com/spreadsheets/"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#facc15] hover:bg-[#fde047] text-[#0c343d] min-h-[48px] px-5 py-3 rounded-[10px] font-jakarta font-extrabold text-[13.5px] flex items-center justify-center gap-2.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
          >
            <FileSpreadsheet className="size-4 text-[#0c343d] shrink-0" />
            <span>Jadwal Piket Petugas</span>
            <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* SECTION 02: 3 Subfungsi Utama Statistik Distribusi */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[16px] w-full p-6 sm:px-[29px] sm:py-[26px] flex flex-col gap-[20px] shadow-2xs"
        data-node-id="1:739"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#eef3f1] pb-4">
          <div className="space-y-1">
            <p className="font-fira font-bold text-[#134f5c] text-[11px] tracking-wide">
              STATISTIK DISTRIBUSI &nbsp;|&nbsp; STATISTIK HARGA &nbsp;|&nbsp; STATISTIK KEUANGAN,
              TEKNOLOGI INFORMASI &amp; PARIWISATA
            </p>
            <h3 className="font-jakarta font-extrabold text-[#0e1d21] text-[20px]">
              Portal Aplikasi Entri &amp; Survei Terpadu (3 Subfungsi)
            </h3>
          </div>
          <span className="self-start sm:self-auto bg-[#eef3f1] border border-[#d6e0de] text-[#134f5c] font-fira font-bold text-[10.5px] px-3 py-1 rounded-full">
            6 KANAL SURVEI AKTIF
          </span>
        </div>

        {/* Bento 3-Column Subfunction Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Subfungsi 1: Statistik Distribusi (3 Col) */}
          <div className="lg:col-span-3 bg-[#f7f9f8] border border-[#d6e0de] rounded-[14px] p-5 flex flex-col gap-3.5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-fira font-bold text-[10px] text-[#134f5c] bg-white border border-[#d6e0de] px-2.5 py-1 rounded-[6px]">
                  01 / DISTRIBUSI (1 SURVEI)
                </span>
                <Database className="size-4 text-[#134f5c]" />
              </div>
              <div>
                <h4 className="font-jakarta font-extrabold text-[17px] text-[#0e1d21]">
                  Statistik Distribusi
                </h4>
                <p className="font-jakarta text-[12.5px] text-[#3d5258] mt-1 leading-relaxed">
                  Pengolahan data angkutan, logistik, dan arus distribusi perdagangan wilayah.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#e2eae8] flex-1 flex flex-col">
              <a
                href="https://webentry.bps.go.id"
                target="_blank"
                rel="noreferrer"
                className="group flex-1 bg-white hover:bg-[#134f5c] border border-[#d6e0de] hover:border-[#134f5c] rounded-[12px] p-4 flex flex-col justify-between gap-3.5 transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-fira font-bold text-[10px] text-[#134f5c] group-hover:text-[#facc15] bg-[#eef3f1] group-hover:bg-[#0c343d] px-2.5 py-0.5 rounded transition-colors">
                      FAX-AL
                    </span>
                    <span className="font-fira text-[10px] text-[#546a70] group-hover:text-[#c2d8dc] transition-colors">
                      WEBENTRY BPS
                    </span>
                  </div>
                  <div>
                    <p className="font-jakarta font-extrabold text-[15px] text-[#0e1d21] group-hover:text-white transition-colors">
                      Entri FAX-AL
                    </p>
                    <p className="font-jakarta text-[12px] text-[#546a70] group-hover:text-[#c2d8dc] mt-1 leading-relaxed transition-colors">
                      Kompilasi data angkutan laut, aktivitas bongkar muat pelabuhan, dan arus
                      distribusi barang antarwilayah.
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="font-fira text-[10px] bg-[#f7f9f8] group-hover:bg-[#0c343d]/80 text-[#3d5258] group-hover:text-[#c2d8dc] border border-[#e2eae8] group-hover:border-[#245866] px-2 py-0.5 rounded transition-colors">
                      Angkutan &amp; Logistik
                    </span>
                    <span className="font-fira text-[10px] bg-[#f7f9f8] group-hover:bg-[#0c343d]/80 text-[#3d5258] group-hover:text-[#c2d8dc] border border-[#e2eae8] group-hover:border-[#245866] px-2 py-0.5 rounded transition-colors">
                      Rutin Bulanan
                    </span>
                  </div>

                  <div className="bg-[#134f5c] group-hover:bg-[#0c343d] text-white w-full min-h-[42px] px-3.5 py-2.5 rounded-[9px] font-jakarta font-bold text-[12.5px] flex items-center justify-between transition-colors">
                    <span className="flex items-center gap-2">
                      <BarChart3 className="size-4 text-[#facc15] shrink-0" />
                      <span>Buka Entri RAX-AL</span>
                    </span>
                    <ArrowRight className="size-4 text-[#facc15] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Subfungsi 2: Statistik Harga (6 Col - 4 Isian) */}
          <div className="lg:col-span-6 bg-[#f7f9f8] border border-[#d6e0de] rounded-[14px] p-5 flex flex-col gap-3.5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-fira font-bold text-[10px] text-[#134f5c] bg-white border border-[#d6e0de] px-2.5 py-1 rounded-[6px]">
                  02 / HARGA (4 SURVEI)
                </span>
                <TrendingUp className="size-4 text-[#134f5c] shrink-0" />
              </div>
              <div>
                <h4 className="font-jakarta font-extrabold text-[17px] text-[#0e1d21]">
                  Statistik Harga
                </h4>
                <p className="font-jakarta text-[12.5px] text-[#3d5258] mt-1 leading-relaxed">
                  Pemantauan berkala indeks harga perdesaan, pasar, konsumen, dan produsen.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#e2eae8] flex-1">
              {hargaSurveys.map((srv) => (
                <a
                  key={srv.title}
                  href={srv.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-white hover:bg-[#134f5c] border border-[#d6e0de] hover:border-[#134f5c] rounded-[11px] p-4 flex flex-col justify-between gap-2.5 transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-fira font-bold text-[10px] text-[#134f5c] group-hover:text-[#facc15] bg-[#eef3f1] group-hover:bg-[#0c343d] px-2.5 py-0.5 rounded transition-colors">
                      {srv.code}
                    </span>
                    <ArrowUpRight className="size-3.5 text-[#546a70] group-hover:text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div>
                    <p className="font-jakarta font-bold text-[14px] text-[#0e1d21] group-hover:text-white transition-colors">
                      {srv.title}
                    </p>
                    <p className="font-jakarta text-[11.5px] text-[#546a70] group-hover:text-[#c2d8dc] line-clamp-2 mt-1 leading-relaxed transition-colors">
                      {srv.desc}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Subfungsi 3: Statistik Keuangan, Teknologi Informasi dan Pariwisata (3 Col) */}
          <div className="lg:col-span-3 bg-[#e7f0e4] border border-[#c5d9bf] rounded-[14px] p-5 flex flex-col gap-3.5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-fira font-bold text-[10px] text-[#0c343d] bg-white/90 border border-[#c5d9bf] px-2.5 py-1 rounded-[6px]">
                  03 / KTIP (1 SURVEI)
                </span>
                <Building2 className="size-4 text-[#0c343d]" />
              </div>
              <div>
                <h4 className="font-jakarta font-extrabold text-[16px] text-[#0e1d21] leading-snug">
                  Statistik Keuangan, Teknologi Informasi dan Pariwisata
                </h4>
                <p className="font-jakarta text-[12.5px] text-[#354b45] mt-1 leading-relaxed">
                  Pemantauan tingkat penghunian kamar hotel &amp; jasa akomodasi daerah.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#c5d9bf] flex-1 flex flex-col">
              <a
                href="https://webentry.bps.go.id"
                target="_blank"
                rel="noreferrer"
                className="group flex-1 bg-white/95 hover:bg-[#0c343d] border border-[#c5d9bf] hover:border-[#0c343d] rounded-[12px] p-4 flex flex-col justify-between gap-3.5 transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-fira font-bold text-[10px] text-[#0c343d] group-hover:text-[#facc15] bg-[#e7f0e4] group-hover:bg-[#134f5c] px-2.5 py-0.5 rounded transition-colors">
                      VHTS
                    </span>
                    <span className="font-fira text-[10px] text-[#546a70] group-hover:text-[#c2d8dc] transition-colors">
                      WEBENTRY BPS
                    </span>
                  </div>
                  <div>
                    <p className="font-jakarta font-extrabold text-[14.5px] text-[#0e1d21] group-hover:text-white leading-snug transition-colors">
                      Survei Jasa Akomodasi Bulanan (VHTS)
                    </p>
                    <p className="font-jakarta text-[12px] text-[#546a70] group-hover:text-[#c2d8dc] mt-1 leading-relaxed transition-colors">
                      Pendataan Tingkat Penghunian Kamar (TPK) hotel, jumlah tamu menginap, dan
                      rata-rata lama menginap.
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="font-fira text-[10px] bg-[#f4f8f2] group-hover:bg-[#134f5c]/80 text-[#354b45] group-hover:text-[#c2d8dc] border border-[#d5e4d0] group-hover:border-[#245866] px-2 py-0.5 rounded transition-colors">
                      TPK Hotel
                    </span>
                    <span className="font-fira text-[10px] bg-[#f4f8f2] group-hover:bg-[#134f5c]/80 text-[#354b45] group-hover:text-[#c2d8dc] border border-[#d5e4d0] group-hover:border-[#245866] px-2 py-0.5 rounded transition-colors">
                      Rutin Bulanan
                    </span>
                  </div>

                  <div className="bg-[#0c343d] group-hover:bg-[#134f5c] text-white w-full min-h-[42px] px-3.5 py-2.5 rounded-[9px] font-jakarta font-bold text-[12.5px] flex items-center justify-between gap-2 transition-colors">
                    <span className="truncate">Buka Survei VHTS</span>
                    <ArrowRight className="size-4 text-[#facc15] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 03: Kendali Operasional (Alokasi Sampel & Anggaran Distribusi) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full" data-node-id="1:770-ops">
        {/* Card 1: Alokasi Sampel */}
        <div className="bg-white border border-[#d6e0de] rounded-[16px] p-[25px] flex flex-col justify-between gap-5 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-fira font-bold text-[#134f5c] text-[10.5px]">
                OPERASIONAL 01 / MANAJEMEN SAMPEL
              </span>
              <div className="size-9 rounded-[9px] bg-[#eef3f1] border border-[#d6e0de] text-[#134f5c] flex items-center justify-center">
                <Layers className="size-4.5" />
              </div>
            </div>
            <h3 className="font-jakarta font-extrabold text-[#0e1d21] text-[21px]">
              Alokasi Sampel
            </h3>
            <p className="font-jakarta font-normal text-[#3d5258] text-[13.5px] leading-relaxed">
              Distribusi beban tugas pencacahan, daftar direktori sampel responden pasar/perusahaan,
              dan cakupan wilayah tugas tim Statistik Distribusi.
            </p>
          </div>

          <a
            href="https://docs.google.com/spreadsheets/"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#134f5c] hover:bg-[#0c343d] text-white min-h-[46px] rounded-[10px] px-5 py-3 font-jakarta font-bold text-[13.5px] flex items-center justify-between transition-colors"
          >
            <span>Buka Spreadsheet Alokasi Sampel</span>
            <ArrowUpRight className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Card 2: Anggaran Distribusi */}
        <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[16px] p-[25px] flex flex-col justify-between gap-5 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-fira font-bold text-[#134f5c] text-[10.5px]">
                OPERASIONAL 02 / ANGGARAN &amp; RPD
              </span>
              <div className="size-9 rounded-[9px] bg-white border border-[#c5d9bf] text-[#0c343d] flex items-center justify-center">
                <Wallet className="size-4.5" />
              </div>
            </div>
            <h3 className="font-jakarta font-extrabold text-[#0e1d21] text-[21px]">
              Anggaran Distribusi
            </h3>
            <p className="font-jakarta font-normal text-[#354b45] text-[13.5px] leading-relaxed">
              Monitoring realisasi anggaran fungsi distribusi, Rencana Penarikan Dana (RPD), serta
              alokasi belanja perjalanan dinas dan honorarium kegiatan.
            </p>
          </div>

          <a
            href="https://docs.google.com/spreadsheets/"
            target="_blank"
            rel="noreferrer"
            className="group bg-[#0c343d] hover:bg-[#134f5c] text-white min-h-[46px] rounded-[10px] px-5 py-3 font-jakarta font-bold text-[13.5px] flex items-center justify-between transition-colors"
          >
            <span>Buka Monitoring Anggaran Distribusi</span>
            <ArrowUpRight className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* SECTION 04: 2 Auto-Sliding Showcases (Dokumentasi Foto & Inflasi Bangka Barat) */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-[20px] w-full" data-node-id="1:770-carousels">
        {/* Carousel 1: Dokumentasi Kegiatan (Auto-Slide) */}
        <div className="bg-white border border-[#d6e0de] rounded-[16px] p-5 sm:p-[24px] flex flex-col gap-4 shadow-2xs">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-fira font-bold text-[#134f5c] text-[10.5px]">
                GALERI VISUAL / AUTO-SLIDER
              </p>
              <h3 className="font-jakarta font-extrabold text-[#0e1d21] text-[20px]">
                Dokumentasi Kegiatan Distribusi
              </h3>
            </div>
            <a
              href="https://drive.google.com/"
              target="_blank"
              rel="noreferrer"
              className="group bg-[#eef3f1] hover:bg-[#134f5c] border border-[#d6e0de] text-[#0e1d21] hover:text-white rounded-[8px] px-3 py-1.5 font-jakarta font-bold text-[12px] flex items-center gap-1.5 transition-colors"
            >
              <span>Folder Drive</span>
              <ArrowUpRight className="size-3.5 text-[#134f5c] group-hover:text-[#facc15]" />
            </a>
          </div>

          {/* Photo Viewport */}
          <div className="border border-[#d6e0de] h-[290px] sm:h-[310px] rounded-[12px] w-full overflow-hidden relative">
            <DokumentasiPhotoVisual slide={currentDoc} />
          </div>

          {/* Carousel Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5">
              {DOKUMENTASI_SLIDES.map((s) => {
                const active = s.id === docSlide;
                return (
                  <button
                    key={s.id}
                    onClick={() => setDocSlide(s.id)}
                    className={`${
                      active
                        ? 'bg-[#0c343d] text-[#facc15] font-bold w-8'
                        : 'bg-[#eef3f1] hover:bg-[#dce6e3] text-[#3d5258] font-medium w-7'
                    } h-7 rounded-[6px] font-fira text-[11px] flex items-center justify-center cursor-pointer transition-all`}
                  >
                    {s.id}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() =>
                  setDocSlide((s) => (s <= 1 ? DOKUMENTASI_SLIDES.length : s - 1))
                }
                aria-label="Foto Sebelumnya"
                className="bg-[#eef3f1] hover:bg-[#dce6e3] border border-[#d6e0de] size-8 rounded-[8px] flex items-center justify-center text-[#0e1d21] cursor-pointer transition-colors"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                onClick={() =>
                  setDocSlide((s) => (s >= DOKUMENTASI_SLIDES.length ? 1 : s + 1))
                }
                className="group bg-[#134f5c] hover:bg-[#0c343d] text-white h-8 px-3 rounded-[8px] font-jakarta font-bold text-[12px] flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>Foto Berikutnya</span>
                <ChevronRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
              <button
                onClick={() => setDocPaused((p) => !p)}
                className="bg-white hover:bg-[#eef3f1] border border-[#134f5c]/35 h-8 px-2.5 rounded-full font-fira font-bold text-[#134f5c] text-[10px] flex items-center gap-1 cursor-pointer transition-colors"
              >
                {docPaused ? (
                  <>
                    <Play className="size-2.5 fill-current" />
                    <span>Putar</span>
                  </>
                ) : (
                  <>
                    <Pause className="size-2.5 fill-current" />
                    <span>Jeda</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Carousel 2: Inflasi Bangka Barat (Auto-Slide) */}
        <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[16px] p-5 sm:p-[24px] flex flex-col gap-4 shadow-2xs">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-fira font-bold text-[#134f5c] text-[10.5px]">
                INDIKATOR HARGA DAERAH / AUTO-SLIDER
              </p>
              <h3 className="font-jakarta font-extrabold text-[#0e1d21] text-[20px]">
                Inflasi &amp; Perkembangan Harga
              </h3>
            </div>
            <a
              href="https://bangkabaratkab.bps.go.id"
              target="_blank"
              rel="noreferrer"
              className="group bg-white hover:bg-[#0c343d] border border-[#c5d9bf] text-[#0c343d] hover:text-white rounded-[8px] px-3 py-1.5 font-jakarta font-bold text-[12px] flex items-center gap-1.5 transition-colors"
            >
              <span>Data BRS Inflasi</span>
              <ArrowUpRight className="size-3.5 text-[#134f5c] group-hover:text-[#facc15]" />
            </a>
          </div>

          {/* Inflasi Slide Viewport */}
          <div className="border border-[#c5d9bf] h-[290px] sm:h-[310px] rounded-[12px] w-full overflow-hidden relative">
            <InflasiSlideVisual slide={currentInflasi} />
          </div>

          {/* Carousel Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5">
              {INFLASI_SLIDES.map((s) => {
                const active = s.id === inflasiSlide;
                return (
                  <button
                    key={s.id}
                    onClick={() => setInflasiSlide(s.id)}
                    className={`${
                      active
                        ? 'bg-[#0c343d] text-[#facc15] font-bold w-8'
                        : 'bg-white/80 hover:bg-white text-[#3d5258] font-medium w-7'
                    } h-7 rounded-[6px] font-fira text-[11px] flex items-center justify-center cursor-pointer transition-all`}
                  >
                    {s.id}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() =>
                  setInflasiSlide((s) => (s <= 1 ? INFLASI_SLIDES.length : s - 1))
                }
                aria-label="Slide Inflasi Sebelumnya"
                className="bg-white hover:bg-[#f7f9f8] border border-[#c5d9bf] size-8 rounded-[8px] flex items-center justify-center text-[#0e1d21] cursor-pointer transition-colors"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                onClick={() =>
                  setInflasiSlide((s) => (s >= INFLASI_SLIDES.length ? 1 : s + 1))
                }
                className="group bg-[#0c343d] hover:bg-[#134f5c] text-white h-8 px-3 rounded-[8px] font-jakarta font-bold text-[12px] flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>Slide Berikutnya</span>
                <ChevronRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
              <button
                onClick={() => setInflasiPaused((p) => !p)}
                className="bg-white hover:bg-[#f7f9f8] border border-[#0c343d]/35 h-8 px-2.5 rounded-full font-fira font-bold text-[#0c343d] text-[10px] flex items-center gap-1 cursor-pointer transition-colors"
              >
                {inflasiPaused ? (
                  <>
                    <Play className="size-2.5 fill-current" />
                    <span>Putar</span>
                  </>
                ) : (
                  <>
                    <Pause className="size-2.5 fill-current" />
                    <span>Jeda</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </SubpageLayout>
  );
}
