import React from 'react';
import { POTRET_SLIDES } from '../../data/portalData';

export function BpsLogoBadge({ className = 'h-[40px] w-auto' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center justify-center select-none ${className}`}>
      <img
        src="/images/logo-bps.png"
        alt="Logo Badan Pusat Statistik"
        width={600}
        height={530}
        className="h-full w-auto object-contain block"
      />
    </div>
  );
}

export function SocialIconBadge({ type }: { type: 'ig' | 'yt' | 'fb' }) {
  return (
    <span className="size-8 rounded-full bg-[#1d3c2b] border border-[#375534] text-[#e3eed4] flex items-center justify-center shrink-0">
      {type === 'ig' ? (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
          />
        </svg>
      ) : type === 'yt' ? (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
          />
        </svg>
      )}
    </span>
  );
}

export function HeroVisualArtwork({ slide }: { slide: 1 | 2 }) {
  if (slide === 1) {
    return (
      <div className="absolute inset-0 rounded-[12px] overflow-hidden bg-gradient-to-br from-[#071f26] via-[#0d3b46] to-[#134f5c]">
        <svg viewBox="0 0 520 280" className="w-full h-full object-cover opacity-90">
          <defs>
            <pattern id="heroGrid" width="26" height="26" patternUnits="userSpaceOnUse">
              <path d="M 26 0 L 0 0 0 26" fill="none" stroke="#245866" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="520" height="280" fill="url(#heroGrid)" />
          {/* Architectural Civic Grid & Telemetry Graphic */}
          <rect x="34" y="64" width="210" height="135" rx="10" fill="#092830" stroke="#2b6b79" strokeWidth="1.5" />
          <rect x="48" y="80" width="90" height="10" rx="4" fill="#facc15" />
          <rect x="48" y="98" width="160" height="7" rx="3.5" fill="#35798a" />
          <rect x="48" y="114" width="135" height="7" rx="3.5" fill="#245866" />
          {/* Bar chart inside card */}
          <rect x="52" y="155" width="20" height="28" rx="3" fill="#38bdf8" />
          <rect x="80" y="142" width="20" height="41" rx="3" fill="#4ade80" />
          <rect x="108" y="132" width="20" height="51" rx="3" fill="#facc15" />
          <rect x="136" y="148" width="20" height="35" rx="3" fill="#fb923c" />
          <rect x="164" y="125" width="20" height="58" rx="3" fill="#4ade80" />
          <rect x="192" y="118" width="20" height="65" rx="3" fill="#facc15" />

          {/* Right side Smart Office Hub Badge */}
          <rect x="262" y="64" width="224" height="135" rx="10" fill="#0c343d" stroke="#35798a" strokeWidth="1.5" />
          <circle cx="374" cy="112" r="28" fill="#134f5c" stroke="#facc15" strokeWidth="2" />
          <text
            x="374"
            y="116"
            textAnchor="middle"
            fill="#facc15"
            fontFamily="Fira Code, monospace"
            fontWeight="700"
            fontSize="12"
          >
            1903
          </text>
          <text
            x="374"
            y="162"
            textAnchor="middle"
            fill="#f8faf9"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="14"
          >
            SMOFBAR PORTAL
          </text>
          <text
            x="374"
            y="180"
            textAnchor="middle"
            fill="#9ec0c7"
            fontFamily="Fira Code, monospace"
            fontSize="10"
          >
            16 KANAL • 150+ LAYANAN
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 rounded-[12px] overflow-hidden bg-gradient-to-b from-[#0b2f38] via-[#134f5c] to-[#09252c]">
      <svg viewBox="0 0 520 280" className="w-full h-full object-cover">
        {/* Stylized BPS Kabupaten Bangka Barat Office Building Illustration */}
        <rect x="0" y="210" width="520" height="70" fill="#071e24" />
        {/* Building Main Facade */}
        <rect x="85" y="95" width="350" height="115" rx="4" fill="#e7f0e4" stroke="#0c343d" strokeWidth="2" />
        {/* Roof / Civic Pediment */}
        <polygon points="70,95 260,48 450,95" fill="#134f5c" stroke="#facc15" strokeWidth="2" />
        {/* Center Entrance Portico */}
        <rect x="200" y="82" width="120" height="128" fill="#0c343d" />
        <rect x="212" y="92" width="96" height="18" rx="3" fill="#134f5c" />
        <text
          x="260"
          y="104"
          textAnchor="middle"
          fill="#facc15"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize="8.5"
        >
          BPS KAB. BANGKA BARAT
        </text>
        {/* Windows Left */}
        <rect x="105" y="114" width="34" height="28" rx="2" fill="#134f5c" />
        <rect x="148" y="114" width="34" height="28" rx="2" fill="#134f5c" />
        <rect x="105" y="154" width="34" height="28" rx="2" fill="#134f5c" />
        <rect x="148" y="154" width="34" height="28" rx="2" fill="#134f5c" />
        {/* Windows Right */}
        <rect x="338" y="114" width="34" height="28" rx="2" fill="#134f5c" />
        <rect x="381" y="114" width="34" height="28" rx="2" fill="#134f5c" />
        <rect x="338" y="154" width="34" height="28" rx="2" fill="#134f5c" />
        <rect x="381" y="154" width="34" height="28" rx="2" fill="#134f5c" />
        {/* Glass Doors */}
        <rect x="234" y="152" width="24" height="58" fill="#245866" />
        <rect x="262" y="152" width="24" height="58" fill="#245866" />
      </svg>
    </div>
  );
}

export function MatrixCardArtwork({ variant }: { variant: 1 | 2 | 3 | 4 }) {
  if (variant === 1) {
    return (
      <div className="w-full h-full bg-[#0c343d] rounded-[12px] p-5 flex flex-col justify-between overflow-hidden relative">
        <div className="flex items-center justify-between">
          <span className="font-fira text-[10px] font-bold text-[#facc15] bg-[#134f5c] px-2.5 py-1 rounded">
            GOOGLE SHEETS • MATRIKS INDUK 2024
          </span>
          <span className="font-fira text-[10px] text-[#c2d8dc]">12 BULAN • 6 FUNGSI</span>
        </div>
        {/* Spreadsheet Grid Mockup */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 my-2">
          {['UMUM', 'SOSIAL', 'PRODUKSI', 'DISTRIBUSI', 'NERWILIS', 'PTI / IPDS'].map((fn, idx) => (
            <div key={fn} className="bg-[#103e4a] border border-[#245866] rounded p-2">
              <div className="font-fira text-[9px] font-bold text-[#facc15] mb-1.5">{fn}</div>
              <div className="space-y-1">
                <div
                  className="h-1.5 rounded bg-[#4ade80]"
                  style={{ width: `${75 + ((idx * 7) % 25)}%` }}
                />
                <div
                  className="h-1.5 rounded bg-[#38bdf8]"
                  style={{ width: `${60 + ((idx * 11) % 35)}%` }}
                />
                <div className="h-1.5 rounded bg-[#2b6b79] w-4/5" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[11px] font-jakarta text-[#c2d8dc] border-t border-[#1e4e5a] pt-2">
          <span>Jadwal Sensus, Survei, Pengolahan & Diseminasi</span>
          <span className="font-fira text-[#4ade80] font-bold">● LIVE SYNC</span>
        </div>
      </div>
    );
  }

  if (variant === 2) {
    return (
      <div className="w-full h-full bg-[#103e4a] rounded-[10px] p-3 flex flex-col justify-between">
        <span className="font-fira text-[9px] font-bold text-[#facc15]">BEBAN KERJA</span>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px] text-white font-jakarta">
            <span>Organik</span>
            <span className="font-fira text-[#4ade80]">100%</span>
          </div>
          <div className="w-full bg-[#092830] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#4ade80] h-full w-4/5" />
          </div>
          <div className="flex items-center justify-between text-[10px] text-white font-jakarta">
            <span>Mitra</span>
            <span className="font-fira text-[#facc15]">KEPKA</span>
          </div>
          <div className="w-full bg-[#092830] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#facc15] h-full w-3/4" />
          </div>
        </div>
        <span className="font-fira text-[8px] text-[#a8c5cb]">Alokasi & Honor</span>
      </div>
    );
  }

  if (variant === 3) {
    return (
      <div className="w-full h-full bg-[#0c343d] rounded-[10px] p-3 flex flex-col justify-between">
        <span className="font-fira text-[9px] font-bold text-[#38bdf8]">ROADMAP TO-DO</span>
        <div className="space-y-1 font-fira text-[9px] text-[#e2eff2]">
          <div className="flex items-center gap-1.5">
            <span className="text-[#4ade80]">✓</span>
            <span className="truncate">16 Kanal Aktif</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[#4ade80]">✓</span>
            <span className="truncate">Indeks CTRL+K</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[#facc15]">●</span>
            <span className="truncate">Update Konten</span>
          </div>
        </div>
        <span className="font-fira text-[8px] text-[#a8c5cb]">Backlog Fungsi</span>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#0c343d] rounded-[10px] p-2.5 flex flex-col justify-between items-center text-center">
      <span className="font-fira text-[8px] font-bold text-[#facc15]">5 DIMENSI</span>
      <div className="font-jakarta font-extrabold text-[18px] text-white leading-none">4.85</div>
      <span className="font-fira text-[8px] text-[#4ade80]">SKOR EVALUASI</span>
    </div>
  );
}

export function StrukturTimKerjaDiagram({ slide }: { slide: 1 | 2 }) {
  if (slide === 1) {
    return (
      <div className="w-full h-full bg-[#f8faf9] rounded-[10px] p-4 sm:p-6 flex flex-col justify-between gap-4 border border-[#e2eae8]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#d6e0de] pb-3">
          <div>
            <p className="font-fira text-[10px] font-bold text-[#134f5c]">
              BAGAN 01 / STRUKTUR UTAMA TIM KERJA BPS KABUPATEN BANGKA BARAT TA 2024
            </p>
            <p className="font-jakarta text-[14px] sm:text-[16px] font-extrabold text-[#0c343d] mt-0.5">
              Struktur Organisasi &amp; Tata Kelola Tim Kerja Lintas Fungsi
            </p>
          </div>
          <span className="self-start sm:self-auto bg-[#0c343d] text-[#facc15] font-fira text-[10px] sm:text-[11px] font-bold px-3 py-1 rounded-[6px] shrink-0">
            SATKER 1903 • BANGKA BARAT
          </span>
        </div>

        {/* Top Leadership */}
        <div className="flex flex-col items-center my-1">
          <div className="w-full sm:w-auto bg-[#0c343d] text-white border-2 border-[#facc15] rounded-[10px] px-4 sm:px-6 py-2.5 text-center shadow-sm">
            <p className="font-fira text-[10px] text-[#facc15] font-bold">
              KEPALA BPS KABUPATEN BANGKA BARAT
            </p>
            <p className="font-jakarta text-[13px] sm:text-[14px] font-extrabold mt-0.5">
              Pimpinan Satuan Kerja &amp; Pengarah Tim Kerja
            </p>
          </div>
          <div className="h-3 sm:h-4 w-0.5 bg-[#134f5c]" />
          <div className="w-full sm:w-auto bg-[#134f5c] text-white rounded-[8px] px-4 sm:px-5 py-2 text-center">
            <p className="font-fira text-[9.5px] sm:text-[10px] text-[#c2d8dc]">
              KOORDINATOR ADMINISTRASI &amp; TATA USAHA
            </p>
            <p className="font-jakarta text-[12.5px] sm:text-[13px] font-bold mt-0.5">
              Kepala Subbagian Umum (Ardian Arriyanto, SP)
            </p>
          </div>
          <div className="h-3 sm:h-4 w-0.5 bg-[#134f5c]" />
        </div>

        {/* 6 Core Functional Teams Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          {[
            {
              code: '01 / UMUM',
              name: 'Subbagian Umum & Akuntansi',
              lead: 'Ardian Arriyanto, SP',
              members: 'Naufal A., Amri R., Dinta L.',
              bg: 'bg-white border-[#134f5c]',
            },
            {
              code: '02 / SOSIAL',
              name: 'Tim Statistik Sosial',
              lead: 'Kristin Verahditiya, S.Si',
              members: 'Hussein Adi P, S.Tr.Stat',
              bg: 'bg-white border-[#d6e0de]',
            },
            {
              code: '03 / PRODUKSI',
              name: 'Tim Statistik Produksi',
              lead: 'Haris Zirtana, SST., M.Sc.',
              members: 'Aulia Rahman, M. Ibnu M.',
              bg: 'bg-white border-[#d6e0de]',
            },
            {
              code: '04 / DISTRIBUSI',
              name: 'Tim Statistik Distribusi',
              lead: 'Diah Novita Sari, S.Tr.Stat',
              members: 'M. Sefta A., Aldi Rochman',
              bg: 'bg-white border-[#d6e0de]',
            },
            {
              code: '05 / NERWILIS',
              name: 'Tim Neraca Wilayah',
              lead: 'Diah Novita Sari, S.Tr.Stat',
              members: "Ryan Giggs K. U., S.Tr.Stat",
              bg: 'bg-white border-[#d6e0de]',
            },
            {
              code: '06 / PTI (IPDS)',
              name: 'Tim Pengolahan & TI',
              lead: 'Ridho Juniar, S.ST',
              members: 'Muhammad Raqi Tama',
              bg: 'bg-white border-[#d6e0de]',
            },
          ].map((team) => (
            <div
              key={team.code}
              className={`border rounded-[10px] p-3.5 flex flex-col justify-between ${team.bg}`}
            >
              <div>
                <span className="font-fira text-[10px] font-bold text-[#134f5c]">{team.code}</span>
                <p className="font-jakarta text-[13px] font-extrabold text-[#0e1d21] mt-1 leading-snug">
                  {team.name}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-[#eef3f1]">
                <p className="font-jakarta text-[11.5px] font-bold text-[#0c343d]">{team.lead}</p>
                <p className="font-jakarta text-[11px] text-[#546a70] mt-0.5">{team.members}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Cross-functional Pillar Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 pt-1">
          {[
            'Tim Manajemen SDM & Disiplin KJK',
            'Tim Manajemen Lapangan & MITBAR',
            'Tim Pembinaan Statistik Sektoral (EPSS)',
            'Tim Reformasi Birokrasi & Zona Integritas (6 Pilar)',
          ].map((cross) => (
            <div
              key={cross}
              className="bg-[#e7f0e4] border border-[#c4d5c0] rounded-[8px] px-3 py-2.5 text-center font-jakarta text-[11.5px] font-bold text-[#0c343d]"
            >
              {cross}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#f8faf9] rounded-[10px] p-4 sm:p-6 flex flex-col justify-between gap-4 border border-[#e2eae8]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#d6e0de] pb-3">
        <div>
          <p className="font-fira text-[10px] font-bold text-[#134f5c]">
            BAGAN 02 / SUSUNAN LENGKAP ANGGOTA TIM KERJA &amp; LINTAS SEKTOR TA 2024/2025
          </p>
          <p className="font-jakarta text-[14px] sm:text-[16px] font-extrabold text-[#0c343d] mt-0.5">
            Matriks Penugasan Personel Organik &amp; Tim Pembangunan Zona Integritas
          </p>
        </div>
        <span className="self-start sm:self-auto bg-[#e7f0e4] border border-[#c4d5c0] text-[#0c343d] font-fira text-[10px] sm:text-[11px] font-bold px-3 py-1 rounded-[6px] shrink-0">
          struktur-2.webp • TIM LENGKAP
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 my-1">
        {[
          {
            group: 'SUBBAGIAN UMUM, AKUNTANSI & SDM',
            items: [
              'Ardian Arriyanto, SP — Kasubbag Umum / KPA Support',
              'Naufal Asykarulloh, SST. — Perencanaan, Anggaran & FRA',
              'Amri Rezaldi, A.Md.Stat — Perbendaharaan, SAKTI & SPAN',
              'Dinta Lutfiani, A.Md.Stat — Persuratan SRIKANDI & Arsip SEKAR',
            ],
          },
          {
            group: 'STATISTIK SOSIAL & STATISTIK PRODUKSI',
            items: [
              'Kristin Verahditiya, S.Si — Koordinator Statistik Sosial',
              'Hussein Adi P, S.Tr.Stat — Sakernas, Susenas & Podes',
              'Haris Zirtana, SST., M.Sc. — Koordinator Statistik Produksi',
              'Aulia Rahman Prayuza, S.ST. & M. Ibnu Ma’ruf, S.Tr.Stat — KSA & SITOPI',
            ],
          },
          {
            group: 'DISTRIBUSI, NERWILIS & PTI (IPDS)',
            items: [
              'Diah Novita Sari, S.Tr.Stat — Koordinator Distribusi & Nerwilis',
              'M. Sefta Aquinaldo M. & Aldi Rochman N. — SHK, SHP, SHPed & Inflasi',
              "Ryan Giggs Khikta'Awan Utomo, S.Tr.Stat — PDRB & Neraca Wilayah",
              'Ridho Juniar, S.ST & M. Raqi Tama, S.Tr.Stat — PTI, BBDA, DDA & SMOFBAR',
            ],
          },
        ].map((col) => (
          <div key={col.group} className="bg-white border border-[#d6e0de] rounded-[10px] p-4">
            <p className="font-fira text-[10px] font-bold text-[#134f5c] mb-2.5">{col.group}</p>
            <ul className="space-y-2">
              {col.items.map((person) => (
                <li
                  key={person}
                  className="font-jakarta text-[12px] text-[#0e1d21] flex items-start gap-2"
                >
                  <span className="text-[#134f5c] font-bold">•</span>
                  <span>{person}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-[#0c343d] text-white rounded-[10px] px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <p className="font-fira text-[10px] text-[#facc15] font-bold">
            6 PILAR PEMBANGUNAN ZONA INTEGRITAS (WBK / WBBM)
          </p>
          <p className="font-jakarta text-[11.5px] sm:text-[12px] text-[#c2d8dc] mt-0.5">
            1. Manajemen Perubahan • 2. Tata Laksana • 3. Manajemen SDM • 4. Akuntabilitas • 5.
            Pengawasan • 6. Pelayanan Publik
          </p>
        </div>
        <span className="font-fira text-[11px] text-[#facc15] font-bold shrink-0">BERAKHLAK</span>
      </div>
    </div>
  );
}

export function PotretSlideVisual({ slideNumber }: { slideNumber: number }) {
  const item = POTRET_SLIDES.find((s) => s.slide === slideNumber) || POTRET_SLIDES[0];

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0c343d] via-[#103e4a] to-[#09252c] rounded-[12px] p-4 sm:p-7 text-white flex flex-col justify-between gap-4 relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#245866] pb-3">
        <span className="font-fira text-[10px] sm:text-[11px] font-bold text-[#facc15] bg-[#092830] border border-[#2b6b79] px-3 py-1 rounded-full">
          {item.code}
        </span>
        <span className="font-fira text-[10px] sm:text-[11px] text-[#c2d8dc]">
          BPS KABUPATEN BANGKA BARAT
        </span>
      </div>

      <div className="my-auto py-1 sm:py-3 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
        <div className="md:col-span-7 space-y-2">
          <h4 className="font-jakarta font-extrabold text-[18px] sm:text-[24px] leading-tight text-[#f8faf9]">
            {item.title}
          </h4>
          <p className="font-jakarta text-[12px] sm:text-[13px] text-[#c2d8dc]">{item.subtitle}</p>
          <div className="pt-1.5 space-y-1.5">
            {item.highlights.map((hl) => (
              <div
                key={hl}
                className="flex items-start gap-2 text-[11.5px] sm:text-[12.5px] font-jakarta text-[#e2eff2]"
              >
                <span className="text-[#facc15] font-bold">▸</span>
                <span>{hl}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-5 bg-[#092830]/90 border border-[#2b6b79] rounded-[14px] p-4 sm:p-5 flex flex-col items-center justify-center text-center h-full">
          <span className="font-fira text-[9.5px] sm:text-[10px] uppercase tracking-wider text-[#9ec0c7] mb-1">
            SOROTAN INDIKATOR
          </span>
          <div
            className="font-jakarta font-extrabold text-[26px] sm:text-[34px] tracking-tight my-1"
            style={{ color: item.accentColor }}
          >
            {item.metricValue}
          </div>
          <p className="font-jakarta text-[11.5px] sm:text-[12px] text-[#c2d8dc] leading-snug">
            {item.metricLabel}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#245866] pt-2.5 text-[10px] sm:text-[11px] font-fira text-[#9ec0c7]">
        <span>Sumber: Publikasi Resmi BPS Kabupaten Bangka Barat</span>
        <span>SLIDE {String(item.slide).padStart(2, '0')} / 08</span>
      </div>
    </div>
  );
}
