import React, { useState } from 'react';
import { ArrowRight, ArrowUp, ArrowUpRight, Layers, MapPin } from 'lucide-react';
import { BpsLogoBadge, SocialIconBadge } from '../../components';
import { PageId } from '../../types';

interface HomeFooterSectionProps {
  onNavigate: (page: PageId) => void;
}

const SOCIAL_LINKS: { type: 'ig' | 'yt' | 'fb'; label: string; handle: string; href: string }[] = [
  {
    type: 'ig',
    label: 'Instagram',
    handle: '@bpskabbangkabarat',
    href: 'https://www.instagram.com/bpskabbangkabarat/',
  },
  {
    type: 'yt',
    label: 'YouTube',
    handle: 'BPS Bangka Barat',
    href: 'https://www.youtube.com/channel/UCGAZVY1p74KlQbs1L1KhGtg',
  },
  {
    type: 'fb',
    label: 'Facebook',
    handle: 'bpsbabar',
    href: 'https://www.facebook.com/bpsbabar/',
  },
];

const QUICK_PORTAL_LINKS: { label: string; domain: string; href: string }[] = [
  {
    label: 'Website Resmi BPS Bangka Barat',
    domain: 'bangkabaratkab.bps.go.id',
    href: 'https://bangkabaratkab.bps.go.id/',
  },
  {
    label: 'Publikasi BPS Bangka Barat',
    domain: 'bangkabaratkab.bps.go.id/publication',
    href: 'https://bangkabaratkab.bps.go.id/publication',
  },
  {
    label: 'BPS Provinsi Bangka Belitung',
    domain: 'babel.bps.go.id',
    href: 'https://babel.bps.go.id/',
  },
  {
    label: 'Single Sign-On (SSO) BPS',
    domain: 'sso.bps.go.id',
    href: 'https://sso.bps.go.id/',
  },
  {
    label: 'Layanan VPN Internal BPS',
    domain: 'vpn.bps.go.id',
    href: 'https://vpn.bps.go.id/',
  },
  {
    label: 'FASIH Survey Management',
    domain: 'fasih-sm.bps.go.id',
    href: 'https://fasih-sm.bps.go.id/',
  },
  {
    label: 'Web Monitoring BPS',
    domain: 'webmonitoring.bps.go.id',
    href: 'https://webmonitoring.bps.go.id/',
  },
  {
    label: 'Web Entry BPS',
    domain: 'webentry.bps.go.id',
    href: 'https://webentry.bps.go.id',
  },
  {
    label: 'MANIA (Layanan IT & Aset)',
    domain: 'mania.bps.go.id',
    href: 'https://mania.bps.go.id/',
  },
  {
    label: 'PPID & Keterbukaan Informasi',
    domain: 'ppid.bps.go.id',
    href: 'https://ppid.bps.go.id/',
  },
];

const OFFICE_COORDINATES = '-2.054635758422748,105.20441950031176';

export function HomeFooterSection({ onNavigate }: HomeFooterSectionProps) {
  const [mapLayer, setMapLayer] = useState<'h' | 'm'>('h');

  return (
    <footer
      id="section-footer"
      className="bg-[#141c1e] relative shrink-0 w-full mt-auto"
      data-node-id="1:180"
      data-name="Section 06 / Civic Dark Footer"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] pt-[60px] pb-[44px]">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-[32px]" data-node-id="1:181">
          {/* Top 12-Col Grid: Identity + Address & Minimap (5 cols) | External Quick Portals (7 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 w-full items-start">
            {/* Left (5 cols): Identity, Office Address, and Satellite Minimap */}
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

              {/* Office Minimap (Default Hybrid Satellite + Labels) */}
              <div className="rounded-[10px] overflow-hidden border border-[#2c3d42] bg-[#1a2528] w-full">
                <iframe
                  key={mapLayer}
                  src={`https://maps.google.com/maps?q=${OFFICE_COORDINATES}&t=${mapLayer}&z=17&ie=UTF8&iwloc=&output=embed`}
                  title="Peta Lokasi Kantor BPS Kabupaten Bangka Barat"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[190px] border-0 block"
                />
                <div className="px-3 py-2 border-t border-[#2c3d42] flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="inline-flex items-center gap-1 bg-[#141c1e] border border-[#2c3d42] rounded-[6px] p-0.5"
                    role="group"
                    aria-label="Pilih tampilan lapisan peta"
                  >
                    <Layers className="size-3.5 text-[#9bb6bc] ml-1.5 mr-0.5" aria-hidden="true" />
                    <button
                      type="button"
                      onClick={() => setMapLayer('h')}
                      aria-pressed={mapLayer === 'h'}
                      className={`${
                        mapLayer === 'h'
                          ? 'bg-[#134f5c] text-[#facc15] font-bold'
                          : 'text-[#a8bcc0] hover:text-white font-medium'
                      } min-h-[36px] px-2.5 rounded-[4px] font-jakarta text-[11.5px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]`}
                    >
                      Satelit
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapLayer('m')}
                      aria-pressed={mapLayer === 'm'}
                      className={`${
                        mapLayer === 'm'
                          ? 'bg-[#134f5c] text-[#facc15] font-bold'
                          : 'text-[#a8bcc0] hover:text-white font-medium'
                      } min-h-[36px] px-2.5 rounded-[4px] font-jakarta text-[11.5px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]`}
                    >
                      Peta
                    </button>
                  </div>

                  <a
                    href={`https://www.google.com/maps?q=${OFFICE_COORDINATES}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 min-h-[36px] px-1 font-jakarta font-semibold text-[12px] text-[#facc15] hover:text-[#fde047] rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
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

            {/* Right (7 cols): Expanded Akses Cepat Portal (External BPS Portals) */}
            <div className="lg:col-span-7 flex flex-col gap-[14px] items-start w-full">
              <p className="font-fira font-medium text-[#facc15] text-[11px]">
                AKSES CEPAT PORTAL
              </p>

              {/* Featured External Dashboard */}
              <a
                href="https://skd.bps.go.id/SKD2022/web/hasil/dashboard/index"
                target="_blank"
                rel="noreferrer"
                className="group w-full bg-[#1d282b] hover:bg-[#263539] border border-[#2c3d42] min-h-[52px] rounded-[8px] px-[16px] py-[12px] flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
              >
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-jakarta font-semibold text-[#e2eff2] group-hover:text-[#facc15] text-[14px] transition-colors">
                    Dashboard Survei Kebutuhan Data (SKD)
                  </span>
                  <span className="font-fira text-[11px] text-[#8fa8ae] truncate">
                    skd.bps.go.id
                  </span>
                </div>
                <ArrowUpRight
                  className="size-4 text-[#facc15] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              {/* 2-Column Grid of Verified External BPS Portals */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
                {QUICK_PORTAL_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group bg-[#192326] hover:bg-[#223034] border border-[#263438] hover:border-[#354b52] min-h-[52px] rounded-[8px] px-[14px] py-[10px] flex items-center justify-between gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
                  >
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-jakarta font-semibold text-[13px] text-[#e2eff2] group-hover:text-white truncate">
                        {item.label}
                      </span>
                      <span className="font-fira text-[11px] text-[#8fa8ae] truncate">
                        {item.domain}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="size-3.5 text-[#facc15] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Middle Row: Full-Width Official Social Media */}
          <div className="border-t border-[#263438] pt-[24px] flex flex-col gap-3 w-full">
            <p className="font-fira font-medium text-[#facc15] text-[11px]">
              MEDIA SOSIAL RESMI BPS BANGKA BARAT
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.type}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-[#1d282b] hover:bg-[#263539] border border-[#2c3d42] min-h-[54px] rounded-[8px] px-[16px] py-[10px] flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#facc15]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <SocialIconBadge type={social.type} />
                    <div className="flex flex-col min-w-0">
                      <span className="font-jakarta font-semibold text-[#f7f9f8] text-[13.5px]">
                        {social.label}
                      </span>
                      <span className="font-fira text-[11px] text-[#8fa8ae] truncate">
                        {social.handle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="size-4 text-[#9bb6bc] group-hover:text-[#facc15] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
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
