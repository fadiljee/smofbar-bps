import React, { useState } from 'react';
import {
  ArrowUpIcon as ArrowUp,
  ArrowUpRightIcon as ArrowUpRight,
  MapPinIcon as MapPin,
  Square3Stack3DIcon as Layers,
} from '@heroicons/react/24/outline';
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

const QUICK_PORTAL_LINKS: { label: string; href: string }[] = [
  { label: 'Website Resmi BPS Bangka Barat', href: 'https://bangkabaratkab.bps.go.id/' },
  { label: 'Publikasi BPS Bangka Barat', href: 'https://bangkabaratkab.bps.go.id/publication' },
  { label: 'BPS Provinsi Bangka Belitung', href: 'https://babel.bps.go.id/' },
  { label: 'Single Sign-On (SSO) BPS', href: 'https://sso.bps.go.id/' },
  { label: 'Layanan VPN Internal BPS', href: 'https://vpn.bps.go.id/' },
  { label: 'FASIH Survey Management', href: 'https://fasih-sm.bps.go.id/' },
  { label: 'Web Monitoring BPS', href: 'https://webmonitoring.bps.go.id/' },
  { label: 'Web Entry BPS', href: 'https://webentry.bps.go.id' },
  { label: 'MANIA (Layanan IT & Aset)', href: 'https://mania.bps.go.id/' },
  { label: 'PPID & Keterbukaan Informasi', href: 'https://ppid.bps.go.id/' },
];

const OFFICE_COORDINATES = '-2.054635758422748,105.20441950031176';

export function HomeFooterSection({ onNavigate }: HomeFooterSectionProps) {
  const [mapLayer, setMapLayer] = useState<'h' | 'm'>('h');

  return (
    <footer
      id="section-footer"
      className="surface-dark bg-[#141414] relative shrink-0 w-full mt-auto border-t border-[#232323]"
      data-node-id="1:180"
      data-name="Section 06 / Editorial Ink Footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-9">
        <div className="flex flex-col gap-7" data-node-id="1:181">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 w-full items-start">
            <div className="lg:col-span-5 flex flex-col gap-3.5 items-start">
              <div className="flex items-center gap-3">
                <BpsLogoBadge className="h-[44px] w-auto bg-white rounded-[var(--radius-sm)] px-2 py-1 shrink-0" />
                <div className="flex flex-col min-w-0">
                  <p className="font-jakarta font-semibold text-white text-[15px] leading-snug">
                    Badan Pusat Statistik Kabupaten Bangka Barat
                  </p>
                  <p className="font-fira text-[11px] text-[#D4F53C]">
                    Portal Smart Office (SMOFBAR)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2 text-[#B9B7B0]">
                <MapPin className="size-3.5 text-[#D4F53C] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-jakarta font-normal leading-[18px] text-[12px]">
                  Kompleks Perkantoran Pemerintah Kabupaten Bangka Barat, Kp. Daya Baru, Belo Laut,
                  Muntok (Mentok), Kabupaten Bangka Barat, Kepulauan Bangka Belitung 33351
                </p>
              </div>

              <div className="rounded-[var(--radius-md)] overflow-hidden border border-white/10 bg-[#232323] w-full">
                <iframe
                  key={mapLayer}
                  src={`https://maps.google.com/maps?q=${OFFICE_COORDINATES}&t=${mapLayer}&z=17&ie=UTF8&iwloc=&output=embed`}
                  title="Peta Lokasi Kantor BPS Kabupaten Bangka Barat"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[145px] border-0 block"
                />
                <div className="px-3 py-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="inline-flex items-center gap-0.5 bg-[#141414] border border-white/10 rounded-full p-0.5"
                    role="group"
                    aria-label="Pilih tampilan lapisan peta"
                  >
                    <Layers className="size-3.5 text-[#B9B7B0] ml-2 mr-1" aria-hidden="true" />
                    <button
                      type="button"
                      onClick={() => setMapLayer('h')}
                      aria-pressed={mapLayer === 'h'}
                      className={`${
                        mapLayer === 'h'
                          ? 'bg-[#D4F53C] text-[#141414] font-semibold'
                          : 'text-[#B9B7B0] hover:text-white font-medium'
                      } min-h-[30px] px-3 rounded-full font-jakarta text-[11px] cursor-pointer transition-colors`}
                    >
                      Satelit
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapLayer('m')}
                      aria-pressed={mapLayer === 'm'}
                      className={`${
                        mapLayer === 'm'
                          ? 'bg-[#D4F53C] text-[#141414] font-semibold'
                          : 'text-[#B9B7B0] hover:text-white font-medium'
                      } min-h-[30px] px-3 rounded-full font-jakarta text-[11px] cursor-pointer transition-colors`}
                    >
                      Peta
                    </button>
                  </div>

                  <a
                    href={`https://www.google.com/maps?q=${OFFICE_COORDINATES}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 min-h-[32px] px-1 font-jakarta font-medium text-[11.5px] text-[#B9B7B0] hover:text-[#D4F53C]"
                  >
                    <span>Buka di Google Maps</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-3 items-start w-full">
              <p className="font-fira font-medium text-[#B9B7B0] text-[11px] tracking-[0.12em]">
                AKSES CEPAT PORTAL
              </p>

              <a
                href="https://skd.bps.go.id/SKD2022/web/hasil/dashboard/index"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full bg-[#232323] hover:bg-[#2B2B2B] border border-white/10 min-h-[46px] rounded-[var(--radius-pill)] px-5 py-2.5 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-jakarta font-medium text-white text-[13.5px] truncate">
                    Dashboard Survei Kebutuhan Data (SKD)
                  </span>
                  <span className="hidden sm:inline font-fira text-[11px] text-[#D4F53C] shrink-0">
                    skd.bps.go.id
                  </span>
                </div>
                <ArrowUpRight className="size-4 text-[#D4F53C] shrink-0" aria-hidden="true" />
              </a>

              <div className="bg-[#232323] border border-white/10 rounded-[var(--radius-md)] p-2 grid grid-cols-1 sm:grid-cols-2 gap-1 w-full">
                {QUICK_PORTAL_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group min-h-[40px] rounded-[var(--radius-sm)] hover:bg-[#141414] px-3 py-1.5 flex items-center justify-between gap-2 transition-colors"
                  >
                    <span className="font-jakarta font-medium text-[12.5px] text-[#B9B7B0] group-hover:text-white truncate">
                      {item.label}
                    </span>
                    <ArrowUpRight className="size-3.5 text-[#B9B7B0] group-hover:text-[#D4F53C] shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-5 flex flex-col gap-2.5 w-full">
            <p className="font-fira font-medium text-[#B9B7B0] text-[11px] tracking-[0.12em]">
              MEDIA SOSIAL RESMI BPS BANGKA BARAT
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.type}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-[#232323] hover:bg-[#2B2B2B] border border-white/10 min-h-[48px] rounded-[var(--radius-pill)] px-4 py-2 flex items-center justify-between gap-2.5 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <SocialIconBadge type={social.type} />
                    <span className="font-jakarta font-medium text-white text-[13px] shrink-0">
                      {social.label}
                    </span>
                    <span className="font-fira text-[11px] text-[#B9B7B0] truncate">
                      {social.handle}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="size-3.5 text-[#B9B7B0] group-hover:text-[#D4F53C] shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 w-full">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-center sm:text-left">
              <p className="font-jakarta font-normal text-[#B9B7B0] text-[12.5px]">
                Copyright @ BPS Kabupaten Bangka Barat. Seluruh hak cipta dilindungi.
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-3 text-[12px] font-jakarta text-[#B9B7B0]">
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-white cursor-pointer py-1"
                >
                  Kebijakan Privasi
                </button>
                <span aria-hidden="true">•</span>
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="hover:text-white cursor-pointer py-1"
                >
                  Syarat &amp; Ketentuan
                </button>
                <span aria-hidden="true">•</span>
                <button
                  type="button"
                  onClick={() => onNavigate('data-deletion')}
                  className="hover:text-white cursor-pointer py-1"
                >
                  Hapus Data
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group bg-[#232323] hover:bg-[#2B2B2B] border border-white/10 cursor-pointer min-h-[44px] rounded-[var(--radius-pill)] pl-4 pr-2 py-1.5 font-jakarta font-medium text-white text-[12.5px] flex items-center gap-2.5 transition-colors"
            >
              <span>Kembali ke Atas</span>
              <span className="size-7 rounded-full bg-[#D4F53C] text-[#141414] flex items-center justify-center">
                <ArrowUp className="size-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
