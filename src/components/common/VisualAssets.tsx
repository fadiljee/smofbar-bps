import React from 'react';
import { withBasePath } from '../../lib/routes';
import { POTRET_SLIDES } from '../../data/portalData';

export function BpsLogoBadge({ className = 'h-[40px] w-auto' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center justify-center select-none ${className}`}>
      <img
        src={withBasePath('/images/logo-bps.png')}
        alt="Logo Badan Pusat Statistik"
        width={600}
        height={530}
        className="h-full w-auto object-contain block dark:hidden"
      />
      <img
        src={withBasePath('/images/logo-bps-dark.png')}
        alt="Logo Badan Pusat Statistik"
        width={600}
        height={530}
        className="h-full w-auto object-contain hidden dark:block"
      />
    </div>
  );
}

export function SocialIconBadge({ type }: { type: 'ig' | 'yt' | 'fb' }) {
  return (
    <span className="size-8 rounded-full bg-[#262626] border border-[#3D3D3D] text-[#E6E6E6] flex items-center justify-center shrink-0">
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
      <div className="absolute inset-0 rounded-[12px] overflow-hidden bg-gradient-to-br from-[#1C1C1C] via-[#262626] to-[#3D3D3D]">
        <svg viewBox="0 0 520 280" className="w-full h-full object-cover opacity-95">
          <defs>
            <pattern id="heroGrid" width="26" height="26" patternUnits="userSpaceOnUse">
              <path d="M 26 0 L 0 0 0 26" fill="none" stroke="#3D3D3D" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="520" height="280" fill="url(#heroGrid)" />
          {/* Architectural Civic Grid & Telemetry Graphic */}
          <rect x="34" y="64" width="210" height="135" rx="10" fill="#262626" stroke="#86CDB9" strokeWidth="1.5" />
          <rect x="48" y="80" width="90" height="10" rx="4" fill="#E6E6E6" />
          <rect x="48" y="98" width="160" height="7" rx="3.5" fill="#86CDB9" />
          <rect x="48" y="114" width="135" height="7" rx="3.5" fill="#3D3D3D" />
          {/* Bar chart inside card */}
          <rect x="52" y="155" width="20" height="28" rx="3" fill="#86CDB9" />
          <rect x="80" y="142" width="20" height="41" rx="3" fill="#4DB6AC" />
          <rect x="108" y="132" width="20" height="51" rx="3" fill="#E6E6E6" />
          <rect x="136" y="148" width="20" height="35" rx="3" fill="#86CDB9" />
          <rect x="164" y="125" width="20" height="58" rx="3" fill="#4DB6AC" />
          <rect x="192" y="118" width="20" height="65" rx="3" fill="#E6E6E6" />

          {/* Right side Smart Office Hub Badge */}
          <rect x="262" y="64" width="224" height="135" rx="10" fill="#1C1C1C" stroke="#86CDB9" strokeWidth="1.5" />
          <circle cx="374" cy="112" r="28" fill="#262626" stroke="#4DB6AC" strokeWidth="2" />
          <text
            x="374"
            y="116"
            textAnchor="middle"
            fill="#E6E6E6"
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
            fill="#E6E6E6"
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
            fill="#4DB6AC"
            fontFamily="Fira Code, monospace"
            fontSize="10"
          >
            14 KANAL • 150+ LAYANAN
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 rounded-[12px] overflow-hidden bg-gradient-to-b from-[#1C1C1C] via-[#3D3D3D] to-[#262626]">
      <svg viewBox="0 0 520 280" className="w-full h-full object-cover">
        {/* Stylized BPS Kabupaten Bangka Barat Office Building Illustration */}
        <rect x="0" y="210" width="520" height="70" fill="#262626" />
        {/* Building Main Facade */}
        <rect x="85" y="95" width="350" height="115" rx="4" fill="#E6E6E6" stroke="#1C1C1C" strokeWidth="2" />
        {/* Roof / Civic Pediment */}
        <polygon points="70,95 260,48 450,95" fill="#3D3D3D" stroke="#4DB6AC" strokeWidth="2" />
        {/* Center Entrance Portico */}
        <rect x="200" y="82" width="120" height="128" fill="#1C1C1C" />
        <rect x="212" y="92" width="96" height="18" rx="3" fill="#3D3D3D" />
        <text
          x="260"
          y="104"
          textAnchor="middle"
          fill="#E6E6E6"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize="8.5"
        >
          BPS KAB. BANGKA BARAT
        </text>
        {/* Windows Left */}
        <rect x="105" y="114" width="34" height="28" rx="2" fill="#3D3D3D" />
        <rect x="148" y="114" width="34" height="28" rx="2" fill="#3D3D3D" />
        <rect x="105" y="154" width="34" height="28" rx="2" fill="#3D3D3D" />
        <rect x="148" y="154" width="34" height="28" rx="2" fill="#3D3D3D" />
        {/* Windows Right */}
        <rect x="338" y="114" width="34" height="28" rx="2" fill="#3D3D3D" />
        <rect x="381" y="114" width="34" height="28" rx="2" fill="#3D3D3D" />
        <rect x="338" y="154" width="34" height="28" rx="2" fill="#3D3D3D" />
        <rect x="381" y="154" width="34" height="28" rx="2" fill="#3D3D3D" />
        {/* Glass Doors */}
        <rect x="234" y="152" width="24" height="58" fill="#86CDB9" />
        <rect x="262" y="152" width="24" height="58" fill="#86CDB9" />
      </svg>
    </div>
  );
}

export function MatrixCardArtwork({ variant }: { variant: 1 | 2 | 3 | 4 }) {
  if (variant === 1) {
    return (
      <div className="w-full h-full bg-[#1C1C1C] rounded-[12px] p-5 flex flex-col justify-between overflow-hidden relative">
        <div className="flex items-center justify-between">
          <span className="font-fira text-[10px] font-bold text-[#E6E6E6] bg-[#3D3D3D] px-2.5 py-1 rounded">
            GOOGLE SHEETS • MATRIKS INDUK 2024
          </span>
          <span className="font-fira text-[10px] text-[#4DB6AC]">12 BULAN • 6 FUNGSI</span>
        </div>
        {/* Spreadsheet Grid Mockup */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 my-2">
          {['UMUM', 'SOSIAL', 'PRODUKSI', 'DISTRIBUSI', 'NERWILIS', 'PTI / IPDS'].map((fn, idx) => (
            <div key={fn} className="bg-[#262626] border border-[#3D3D3D] rounded p-2">
              <div className="font-fira text-[9px] font-bold text-[#E6E6E6] mb-1.5">{fn}</div>
              <div className="space-y-1">
                <div
                  className="h-1.5 rounded bg-[#4DB6AC]"
                  style={{ width: `${75 + ((idx * 7) % 25)}%` }}
                />
                <div
                  className="h-1.5 rounded bg-[#86CDB9]"
                  style={{ width: `${60 + ((idx * 11) % 35)}%` }}
                />
                <div className="h-1.5 rounded bg-[#3D3D3D] w-4/5" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[11px] font-jakarta text-[#4DB6AC] border-t border-[#262626] pt-2">
          <span>Jadwal Sensus, Survei, Pengolahan & Diseminasi</span>
          <span className="font-fira text-[#E6E6E6] font-bold">● LIVE SYNC</span>
        </div>
      </div>
    );
  }

  if (variant === 2) {
    return (
      <div className="w-full h-full bg-[#262626] rounded-[10px] p-4 flex flex-col justify-between">
        <span className="font-fira text-[9.5px] font-bold text-[#E6E6E6]">BEBAN KERJA</span>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[10.5px] text-[#E6E6E6] font-jakarta">
            <span>Organik</span>
            <span className="font-fira text-[#4DB6AC]">100%</span>
          </div>
          <div className="w-full bg-[#1C1C1C] h-2 rounded-full overflow-hidden">
            <div className="bg-[#4DB6AC] h-full w-4/5" />
          </div>
          <div className="flex items-center justify-between text-[10.5px] text-[#E6E6E6] font-jakarta">
            <span>Mitra</span>
            <span className="font-fira text-[#E6E6E6]">KEPKA</span>
          </div>
          <div className="w-full bg-[#1C1C1C] h-2 rounded-full overflow-hidden">
            <div className="bg-[#86CDB9] h-full w-3/4" />
          </div>
        </div>
        <span className="font-fira text-[9px] text-[#4DB6AC]">Alokasi &amp; Honor</span>
      </div>
    );
  }

  if (variant === 3) {
    return (
      <div className="w-full h-full bg-[#1C1C1C] rounded-[10px] p-3 flex flex-col justify-between">
        <span className="font-fira text-[9px] font-bold text-[#4DB6AC]">ROADMAP TO-DO</span>
        <div className="space-y-1 font-fira text-[9px] text-[#E6E6E6]">
          <div className="flex items-center gap-1.5">
            <span className="text-[#4DB6AC]">✓</span>
            <span className="truncate">14 Kanal Aktif</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[#4DB6AC]">✓</span>
            <span className="truncate">Indeks CTRL+K</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[#86CDB9]">●</span>
            <span className="truncate">Update Konten</span>
          </div>
        </div>
        <span className="font-fira text-[8px] text-[#4DB6AC]">Backlog Fungsi</span>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#1C1C1C] rounded-[10px] p-2.5 flex flex-col justify-between items-center text-center">
      <span className="font-fira text-[8px] font-bold text-[#4DB6AC]">5 DIMENSI</span>
      <div className="font-jakarta font-semibold text-[18px] text-[#E6E6E6] leading-none">4.85</div>
      <span className="font-fira text-[8px] text-[#4DB6AC]">SKOR EVALUASI</span>
    </div>
  );
}

export function StrukturTimKerjaDiagram({ slide }: { slide: 1 | 2 }) {
  if (slide === 1) {
    return (
      <div className="w-full h-full bg-[#F5F5F5] rounded-[10px] p-4 sm:p-6 flex flex-col justify-between gap-4 border border-[#E6E6E6]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#4DB6AC] pb-3">
          <div>
            <p className="font-fira text-[10px] font-bold text-[#3D3D3D]">
              BAGAN 01 / STRUKTUR UTAMA TIM KERJA BPS KABUPATEN BANGKA BARAT TA 2024
            </p>
            <p className="font-jakarta text-[14px] sm:text-[16px] font-semibold text-[#1C1C1C] mt-0.5">
              Struktur Organisasi &amp; Tata Kelola Tim Kerja Lintas Fungsi
            </p>
          </div>
          <span className="self-start sm:self-auto bg-[#1C1C1C] text-[#facc15] font-fira text-[10px] sm:text-[11px] font-bold px-3 py-1 rounded-[6px] shrink-0">
            SATKER 1903 • BANGKA BARAT
          </span>
        </div>

        {/* Top Leadership */}
        <div className="flex flex-col items-center my-1">
          <div className="w-full sm:w-auto bg-[#1C1C1C] text-white border-2 border-[#facc15] rounded-[10px] px-4 sm:px-6 py-2.5 text-center shadow-sm">
            <p className="font-fira text-[10px] text-[#facc15] font-bold">
              KEPALA BPS KABUPATEN BANGKA BARAT
            </p>
            <p className="font-jakarta text-[13px] sm:text-[14px] font-semibold mt-0.5">
              Pimpinan Satuan Kerja &amp; Pengarah Tim Kerja
            </p>
          </div>
          <div className="h-3 sm:h-4 w-0.5 bg-[#3D3D3D]" />
          <div className="w-full sm:w-auto bg-[#3D3D3D] text-white rounded-[8px] px-4 sm:px-5 py-2 text-center">
            <p className="font-fira text-[9.5px] sm:text-[10px] text-[#4DB6AC]">
              KOORDINATOR ADMINISTRASI &amp; TATA USAHA
            </p>
            <p className="font-jakarta text-[12.5px] sm:text-[13px] font-bold mt-0.5">
              Kepala Subbagian Umum (Ardian Arriyanto, SP)
            </p>
          </div>
          <div className="h-3 sm:h-4 w-0.5 bg-[#3D3D3D]" />
        </div>

        {/* 6 Core Functional Teams Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          {[
            {
              code: '01 / UMUM',
              name: 'Subbagian Umum & Akuntansi',
              lead: 'Ardian Arriyanto, SP',
              members: 'Naufal A., Amri R., Dinta L.',
              bg: 'bg-white border-[#3D3D3D]',
            },
            {
              code: '02 / SOSIAL',
              name: 'Tim Statistik Sosial',
              lead: 'Kristin Verahditiya, S.Si',
              members: 'Hussein Adi P, S.Tr.Stat',
              bg: 'bg-white border-[#4DB6AC]',
            },
            {
              code: '03 / PRODUKSI',
              name: 'Tim Statistik Produksi',
              lead: 'Haris Zirtana, SST., M.Sc.',
              members: 'Aulia Rahman, M. Ibnu M.',
              bg: 'bg-white border-[#4DB6AC]',
            },
            {
              code: '04 / DISTRIBUSI',
              name: 'Tim Statistik Distribusi',
              lead: 'Diah Novita Sari, S.Tr.Stat',
              members: 'M. Sefta A., Aldi Rochman',
              bg: 'bg-white border-[#4DB6AC]',
            },
            {
              code: '05 / NERWILIS',
              name: 'Tim Neraca Wilayah',
              lead: 'Diah Novita Sari, S.Tr.Stat',
              members: "Ryan Giggs K. U., S.Tr.Stat",
              bg: 'bg-white border-[#4DB6AC]',
            },
            {
              code: '06 / PTI (IPDS)',
              name: 'Tim Pengolahan & TI',
              lead: 'Ridho Juniar, S.ST',
              members: 'Muhammad Raqi Tama',
              bg: 'bg-white border-[#4DB6AC]',
            },
          ].map((team) => (
            <div
              key={team.code}
              className={`border rounded-[10px] p-3.5 flex flex-col justify-between ${team.bg}`}
            >
              <div>
                <span className="font-fira text-[10px] font-bold text-[#3D3D3D]">{team.code}</span>
                <p className="font-jakarta text-[13px] font-semibold text-[#1C1C1C] mt-1 leading-snug">
                  {team.name}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-[#E6E6E6]">
                <p className="font-jakarta text-[11.5px] font-bold text-[#1C1C1C]">{team.lead}</p>
                <p className="font-jakarta text-[11px] text-[#3D3D3D] mt-0.5">{team.members}</p>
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
              className="bg-[#E6E6E6] border border-[#4DB6AC] rounded-[8px] px-3 py-2.5 text-center font-jakarta text-[11.5px] font-bold text-[#1C1C1C]"
            >
              {cross}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#F5F5F5] rounded-[10px] p-4 sm:p-6 flex flex-col justify-between gap-4 border border-[#E6E6E6]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#4DB6AC] pb-3">
        <div>
          <p className="font-fira text-[10px] font-bold text-[#3D3D3D]">
            BAGAN 02 / SUSUNAN LENGKAP ANGGOTA TIM KERJA &amp; LINTAS SEKTOR TA 2024/2025
          </p>
          <p className="font-jakarta text-[14px] sm:text-[16px] font-semibold text-[#1C1C1C] mt-0.5">
            Matriks Penugasan Personel Organik &amp; Tim Pembangunan Zona Integritas
          </p>
        </div>
        <span className="self-start sm:self-auto bg-[#E6E6E6] border border-[#4DB6AC] text-[#1C1C1C] font-fira text-[10px] sm:text-[11px] font-bold px-3 py-1 rounded-[6px] shrink-0">
          struktur-2.webp • TIM LENGKAP
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 my-1">
        {[
          {
            group: 'SUBBAGIAN UMUM, AKUNTANSI & SDM',
            items: [
              'Ardian Arriyanto, SP: Kasubbag Umum / KPA Support',
              'Naufal Asykarulloh, SST.: Perencanaan, Anggaran & FRA',
              'Amri Rezaldi, A.Md.Stat: Perbendaharaan, SAKTI & SPAN',
              'Dinta Lutfiani, A.Md.Stat: Persuratan SRIKANDI & Arsip SEKAR',
            ],
          },
          {
            group: 'STATISTIK SOSIAL & STATISTIK PRODUKSI',
            items: [
              'Kristin Verahditiya, S.Si: Koordinator Statistik Sosial',
              'Hussein Adi P, S.Tr.Stat: Sakernas, Susenas & Podes',
              'Haris Zirtana, SST., M.Sc.: Koordinator Statistik Produksi',
              'Aulia Rahman Prayuza, S.ST. & M. Ibnu Ma’ruf, S.Tr.Stat: KSA & SITOPI',
            ],
          },
          {
            group: 'DISTRIBUSI, NERWILIS & PTI (IPDS)',
            items: [
              'Diah Novita Sari, S.Tr.Stat: Koordinator Distribusi & Nerwilis',
              'M. Sefta Aquinaldo M. & Aldi Rochman N.: SHK, SHP, SHPed & Inflasi',
              "Ryan Giggs Khikta'Awan Utomo, S.Tr.Stat: PDRB & Neraca Wilayah",
              'Ridho Juniar, S.ST & M. Raqi Tama, S.Tr.Stat: PTI, BBDA, DDA & SMOFBAR',
            ],
          },
        ].map((col) => (
          <div key={col.group} className="bg-white border border-[#4DB6AC] rounded-[10px] p-4">
            <p className="font-fira text-[10px] font-bold text-[#3D3D3D] mb-2.5">{col.group}</p>
            <ul className="space-y-2">
              {col.items.map((person) => (
                <li
                  key={person}
                  className="font-jakarta text-[12px] text-[#1C1C1C] flex items-start gap-2"
                >
                  <span className="text-[#3D3D3D] font-bold">•</span>
                  <span>{person}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-[#1C1C1C] text-white rounded-[10px] px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <p className="font-fira text-[10px] text-[#facc15] font-bold">
            6 PILAR PEMBANGUNAN ZONA INTEGRITAS (WBK / WBBM)
          </p>
          <p className="font-jakarta text-[11.5px] sm:text-[12px] text-[#4DB6AC] mt-0.5">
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
    <div className="w-full h-full bg-gradient-to-br from-[#1C1C1C] via-[#262626] to-[#3D3D3D] rounded-[12px] p-4 sm:p-7 text-[#E6E6E6] flex flex-col justify-between gap-4 relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3D3D3D] pb-3">
        <span className="font-fira text-[10px] sm:text-[11px] font-bold text-[#1C1C1C] bg-[#4DB6AC] px-3 py-1 rounded-full">
          {item.code}
        </span>
        <span className="font-fira text-[10px] sm:text-[11px] text-[#4DB6AC]">
          BPS KABUPATEN BANGKA BARAT
        </span>
      </div>

      <div className="my-auto py-1 sm:py-3 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
        <div className="md:col-span-7 space-y-2">
          <h4 className="font-display font-semibold text-[18px] sm:text-[24px] leading-tight text-[#E6E6E6]">
            {item.title}
          </h4>
          <p className="font-jakarta text-[12px] sm:text-[13px] text-[#4DB6AC]">{item.subtitle}</p>
          <div className="pt-1.5 space-y-1.5">
            {item.highlights.map((hl) => (
              <div
                key={hl}
                className="flex items-start gap-2 text-[11.5px] sm:text-[12.5px] font-jakarta text-[#E6E6E6]/90"
              >
                <span className="text-[#4DB6AC] font-bold">▸</span>
                <span>{hl}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-5 bg-[#262626]/90 border border-[#3D3D3D] rounded-[18px] p-4 sm:p-5 flex flex-col items-center justify-center text-center h-full">
          <span className="font-fira text-[9.5px] sm:text-[10px] r text-[#4DB6AC] mb-1">
            SOROTAN INDIKATOR
          </span>
          <div className="font-display font-semibold text-[26px] sm:text-[34px] tracking-tight my-1 text-[#E6E6E6] tabular-nums">
            {item.metricValue}
          </div>
          <p className="font-jakarta text-[11.5px] sm:text-[12px] text-[#4DB6AC] leading-snug">
            {item.metricLabel}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#3D3D3D] pt-2.5 text-[10px] sm:text-[11px] font-fira text-[#4DB6AC]">
        <span>Sumber: Publikasi Resmi BPS Kabupaten Bangka Barat</span>
        <span>SLIDE {String(item.slide).padStart(2, '0')} / 08</span>
      </div>
    </div>
  );
}
