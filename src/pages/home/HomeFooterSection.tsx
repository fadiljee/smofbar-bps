import React from 'react';
import { ArrowRight, ArrowUp, ArrowUpRight, MapPin } from 'lucide-react';
import { BpsLogoBadge, SocialIconBadge } from '../../components';
import { PageId } from '../../types';

interface HomeFooterSectionProps {
  onNavigate: (page: PageId) => void;
}

const SOCIAL_LINKS: { type: 'ig' | 'yt' | 'fb'; label: string; href: string }[] = [
  { type: 'ig', label: 'Instagram', href: 'https://www.instagram.com/bpskabbangkabarat/' },
  { type: 'yt', label: 'YouTube', href: 'https://www.youtube.com/channel/UCGAZVY1p74KlQbs1L1KhGtg' },
  { type: 'fb', label: 'Facebook', href: 'https://www.facebook.com/bpsbabar/' },
];

const QUICK_PORTAL_LINKS: { id: PageId; code: string; label: string }[] = [
  { id: '02', code: '02', label: 'Subbagian Umum' },
  { id: '03', code: '03', label: 'Manajemen SDM' },
  { id: '04', code: '04', label: 'Statistik Sosial' },
  { id: '05', code: '05', label: 'Statistik Produksi' },
  { id: '06', code: '06', label: 'Statistik Distribusi' },
  { id: '07', code: '07', label: 'Nerwilis (Neraca Wilayah)' },
  { id: '08', code: '08', label: 'PTI (Pengolahan & TI)' },
  { id: '09', code: '09', label: 'Manajemen Lapangan & Mitra' },
  { id: '10', code: '10', label: 'Pembinaan Sektoral & EPSS' },
  { id: '11', code: '11', label: 'Reformasi Birokrasi (ZI)' },
  { id: '12', code: '12', label: 'Humas' },
  { id: '13', code: '13', label: 'Analisis Evaluasi' },
];

const OFFICE_COORDINATES = '-2.054635758422748,105.20441950031176';

export function HomeFooterSection({ onNavigate }: HomeFooterSectionProps) {
  return (
    <footer
      id="section-footer"
      className="bg-[#141c1e] relative shrink-0 w-full mt-auto"
      data-node-id="1:180"
      data-name="Section 06 / Civic Dark Footer"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] pt-[60px] pb-[44px]">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-[32px]" data-node-id="1:181">
          {/* Top 12-Col Grid: Identity + Address & Minimap (5 cols) | Expanded Quick Portal (7 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 w-full items-start">
            {/* Left (5 cols): Identity, Office Address, and Minimap */}
            <div className="lg:col-span-5 flex flex-col gap-[14px] items-start">
              <BpsLogoBadge className="h-[42px] w-[84px]" />
              <p className="font-jakarta font-bold text-[#f7f9f8] text-[16px]">
                Badan Pusat Statistik Kabupaten Bangka Barat
              </p>
              <p className="font-jakarta font-normal leading-[21px] text-[#a8bcc0] text-[13px]">
                Portal Smart Office (SMOFBAR) penyedia layanan kerja internal, dokumentasi
                administrasi, dan diseminasi indikator statistik resmi daerah.
              </p>

              {/* Office Address */}
              <div className="flex items-start gap-2.5 text-[#c7d6d9] pt-1">
                <MapPin className="size-4 text-[#facc15] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-jakarta font-normal leading-[20px] text-[12.5px]">
                  Kompleks Perkantoran Pemerintah Kabupaten Bangka Barat, Kp. Daya Baru, Belo Laut,
                  Muntok (Mentok), Kabupaten Bangka Barat, Kepulauan Bangka Belitung 33351
                </p>
              </div>

              {/* Office Minimap */}
              <div className="rounded-[10px] overflow-hidden border border-[#2c3d42] bg-[#1a2528] w-full">
                <iframe
                  src={`https://maps.google.com/maps?q=${OFFICE_COORDINATES}&z=16&output=embed`}
                  title="Peta Lokasi Kantor BPS Kabupaten Bangka Barat"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[175px] border-0 block"
                />
                <div className="px-3 py-2.5 border-t border-[#2c3d42] flex items-center justify-between gap-3">
                  <span className="font-fira text-[11px] text-[#9bb6bc] tabular-nums">
                    -2.054636, 105.204420
                  </span>
                  <a
                    href={`https://www.google.com/maps?q=${OFFICE_COORDINATES}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 font-jakarta font-semibold text-[12px] text-[#facc15] hover:text-[#fde047] rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
                  >
                    <span>Buka di Google Maps</span>
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Right (7 cols): Expanded Akses Cepat Portal */}
            <div className="lg:col-span-7 flex flex-col gap-[14px] items-start w-full">
              <p className="font-fira font-medium text-[#facc15] text-[11px]">
                AKSES CEPAT PORTAL
              </p>

              {/* Featured External Dashboard */}
              <a
                href="https://skd.bps.go.id/SKD2022/web/hasil/dashboard/index"
                target="_blank"
                rel="noreferrer"
                className="group w-full bg-[#1d282b] hover:bg-[#263539] border border-[#2c3d42] min-h-[48px] rounded-[8px] px-[16px] py-[12px] font-jakarta font-semibold text-[#e2eff2] hover:text-[#facc15] text-[14px] flex items-center justify-between gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
              >
                <span>Dashboard Survei Kebutuhan Data (SKD)</span>
                <ArrowUpRight
                  className="size-4 text-[#facc15] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {/* 2-Column Grid of All 12 Internal Channels (02-13) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 w-full">
                {QUICK_PORTAL_LINKS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="group bg-[#192326] hover:bg-[#223034] border border-[#263438] hover:border-[#354b52] min-h-[44px] rounded-[8px] px-[12px] py-[8px] flex items-center gap-2.5 text-left cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
                  >
                    <span className="font-fira font-bold text-[11px] text-[#facc15] tabular-nums shrink-0">
                      {item.code}
                    </span>
                    <span className="font-jakarta font-medium text-[13px] text-[#d6e4e7] group-hover:text-white truncate">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Middle Row: Official Social Media (Moved Below) */}
          <div className="border-t border-[#263438] pt-[24px] flex flex-col md:flex-row md:items-center justify-between gap-4 w-full">
            <p className="font-fira font-medium text-[#facc15] text-[11px] shrink-0">
              MEDIA SOSIAL RESMI BPS BANGKA BARAT
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px] w-full md:max-w-[560px]">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.type}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#1d282b] hover:bg-[#263539] border border-[#2c3d42] min-h-[48px] rounded-[8px] px-[14px] py-[10px] flex gap-[10px] items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
                >
                  <SocialIconBadge type={social.type} />
                  <span className="font-jakarta font-semibold text-[#f7f9f8] text-[13px]">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Copyright & Legal Trio Row */}
          <div className="border-t border-[#263438] pt-[24px] flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-center sm:text-left">
              <p className="font-jakarta font-normal text-[#a8bcc0] text-[13px]">
                Copyright @ BPS Kabupaten Bangka Barat. Seluruh hak cipta dilindungi.
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-3 text-[12px] font-jakarta text-[#9bb6bc]">
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-[#facc15] cursor-pointer rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
                >
                  Kebijakan Privasi
                </button>
                <span aria-hidden="true">•</span>
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="hover:text-[#facc15] cursor-pointer rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
                >
                  Syarat &amp; Ketentuan
                </button>
                <span aria-hidden="true">•</span>
                <button
                  type="button"
                  onClick={() => onNavigate('data-deletion')}
                  className="hover:text-[#facc15] cursor-pointer rounded-[4px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
                >
                  Hapus Data
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group bg-[#1d282b] hover:bg-[#134f5c] border border-[#354b52] hover:border-[#facc15]/60 cursor-pointer min-h-[44px] rounded-[8px] pl-[16px] pr-[12px] py-[8px] font-jakarta font-semibold text-[#f7f9f8] text-[13px] flex items-center gap-[10px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
            >
              <span>Kembali ke Atas</span>
              <span className="size-[26px] rounded-[6px] bg-[#0c343d] group-hover:bg-[#facc15] border border-[#2b6b79] group-hover:border-[#facc15] flex items-center justify-center transition-colors">
                <ArrowUp
                  className="size-3.5 text-[#facc15] group-hover:text-[#0c343d] transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          </div>

          {/* Footer Presentation Stepper (01/13) */}
          <div
            className="bg-[#1c2b2f] border border-[#2b4349] rounded-[10px] w-full px-[20px] py-[14px] flex flex-col sm:flex-row items-center justify-between gap-3"
            data-node-id="1:210"
          >
            <p className="font-fira font-medium text-[#a3bec4] text-[12px] tabular-nums">
              ALUR PRESENTASI: 01 / 13 &nbsp;|&nbsp; BERANDA PORTAL SMOFBAR
            </p>
            <div className="flex flex-wrap gap-[10px] items-center">
              <button
                type="button"
                onClick={() => onNavigate('00')}
                className="bg-[#0c343d] hover:bg-[#103e4a] border border-[#2b5b66] min-h-[44px] rounded-[8px] px-[16px] py-[9px] font-jakarta font-semibold text-[#e7f0e4] text-[13px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
              >
                Peta Situs &amp; Alur (00)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('02')}
                className="group bg-[#facc15] hover:bg-[#fde047] min-h-[44px] rounded-[8px] px-[16px] py-[9px] font-jakarta font-bold text-[#0c343d] text-[13px] cursor-pointer flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c2b2f] focus-visible:ring-[#facc15]"
              >
                <span>Lanjut 02: Subbagian Umum</span>
                <ArrowRight
                  className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
