import React from 'react';
import { CameraIcon as Camera } from '@heroicons/react/24/outline';
import { DocSlide } from '../../data/distribusiData';

export function DokumentasiSlideArtwork({ slide }: { slide: DocSlide }) {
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

      {/* Bottom Photo Caption Box */}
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
