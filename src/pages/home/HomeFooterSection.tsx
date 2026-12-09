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
      className="bg-[#F5F5F5] relative shrink-0 w-full mt-auto border-t border-[#E6E6E6]"
      data-node-id="1:180"
      data-name="Section 06 / Soft-Minimal Canvas Footer"
    >
      <div className="container-smofbar py-12 sm:py-14 flex flex-col gap-10" data-node-id="1:181">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Column 1: Cohesive Identity & Location Map Card */}
          <div className="lg:col-span-5 rounded-[28px] bg-white p-5 sm:p-6 shadow-sm ring-1 ring-black/5 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <BpsLogoBadge className="h-10 w-auto shrink-0" />
                <div className="flex flex-col min-w-0">
                  <p className="font-semibold text-[#1C1C1C] text-[15px] leading-snug">
                    Badan Pusat Statistik Kabupaten Bangka Barat
                  </p>
                  <p className="text-[12px] font-medium text-[#0F9D8A]">
                    Portal Smart Office (SMOFBAR)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-[#3D3D3D] rounded-2xl bg-[#F5F5F5] px-3.5 py-2.5">
                <MapPin className="size-4 text-[#0F9D8A] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-[12.5px] leading-relaxed">
                  Kompleks Perkantoran Pemerintah Kabupaten Bangka Barat, Kp. Daya Baru, Belo Laut,
                  Muntok (Mentok), Kep. Bangka Belitung 33351
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 mt-auto">
              <div className="relative rounded-[20px] overflow-hidden ring-1 ring-black/5 bg-[#F5F5F5] w-full">
                <div className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-[#1C1C1C] shadow-sm ring-1 ring-black/5">
                  <span className="size-2 rounded-full bg-[#0F9D8A]" aria-hidden="true" />
                  <span>Kantor BPS · Mentok</span>
                </div>
                <iframe
                  key={mapLayer}
                  src={`https://maps.google.com/maps?q=${OFFICE_COORDINATES}&t=${mapLayer}&z=17&ie=UTF8&iwloc=&output=embed`}
                  title="Peta Lokasi Kantor BPS Kabupaten Bangka Barat"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[220px] sm:h-[240px] border-0 block"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <div
                  className="inline-flex items-center gap-0.5 bg-[#F5F5F5] ring-1 ring-[#E6E6E6] rounded-full p-1"
                  role="group"
                  aria-label="Pilih tampilan lapisan peta"
                >
                  <Layers className="size-3.5 text-[#9B9B9B] ml-2 mr-1" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => setMapLayer('h')}
                    aria-pressed={mapLayer === 'h'}
                    className={`${
                      mapLayer === 'h'
                        ? 'bg-[#0F9D8A] text-white font-semibold shadow-xs'
                        : 'text-[#3D3D3D] hover:text-[#1C1C1C] font-medium'
                    } min-h-7 px-3 rounded-full text-[11.5px] cursor-pointer transition-colors`}
                  >
                    Satelit
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapLayer('m')}
                    aria-pressed={mapLayer === 'm'}
                    className={`${
                      mapLayer === 'm'
                        ? 'bg-[#0F9D8A] text-white font-semibold shadow-xs'
                        : 'text-[#3D3D3D] hover:text-[#1C1C1C] font-medium'
                    } min-h-7 px-3 rounded-full text-[11.5px] cursor-pointer transition-colors`}
                  >
                    Peta
                  </button>
                </div>

                <a
                  href={`https://www.google.com/maps?q=${OFFICE_COORDINATES}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#DDF1EC] hover:bg-[#0F9D8A] px-3.5 py-1.5 text-[12px] font-semibold text-[#0F9D8A] hover:text-white transition-colors"
                >
                  <span>Buka Google Maps</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 & 3: Quick Portal Links */}
          <div className="lg:col-span-7 flex flex-col gap-4 items-start w-full">
            <p className="label-kartu">Akses cepat portal</p>

            <a
              href="https://skd.bps.go.id/SKD2022/web/hasil/dashboard/index"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full rounded-[20px] bg-white px-5 py-3.5 shadow-sm ring-1 ring-black/5 hover:shadow-card flex items-center justify-between gap-3 transition-shadow"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-semibold text-[#1C1C1C] text-[14px] truncate">
                  Dashboard Survei Kebutuhan Data (SKD)
                </span>
                <span className="hidden sm:inline chip shrink-0">skd.bps.go.id</span>
              </div>
              <ArrowUpRight className="size-4 text-[#0F9D8A] shrink-0" aria-hidden="true" />
            </a>

            <div className="rounded-[24px] bg-white p-3 shadow-sm ring-1 ring-black/5 grid grid-cols-1 sm:grid-cols-2 gap-1 w-full">
              {QUICK_PORTAL_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-h-10 rounded-xl hover:bg-[#F5F5F5] px-3 py-2 flex items-center justify-between gap-2 transition-colors"
                >
                  <span className="text-[13px] font-medium text-[#3D3D3D] group-hover:text-[#1C1C1C] truncate">
                    {item.label}
                  </span>
                  <ArrowUpRight className="size-3.5 text-[#9B9B9B] group-hover:text-[#0F9D8A] shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>

            {/* Social Media Row in White Circles (§6.11) */}
            <div className="w-full pt-2 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.type}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white pl-1.5 pr-3.5 py-1.5 shadow-sm ring-1 ring-black/5 hover:shadow-card text-[13px] font-medium text-[#1C1C1C] transition-shadow"
                  >
                    <SocialIconBadge type={social.type} />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="btn-white rounded-full px-4"
              >
                <span>Kembali ke Atas</span>
                <ArrowUp className="size-4 text-[#0F9D8A]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="border-t border-[#E6E6E6] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 w-full text-[13px] text-[#9B9B9B]">
          <p>
            Copyright @ BPS Kabupaten Bangka Barat. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex items-center gap-3 font-medium">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="hover:text-[#1C1C1C] cursor-pointer py-1"
            >
              Kebijakan Privasi
            </button>
            <span aria-hidden="true">•</span>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="hover:text-[#1C1C1C] cursor-pointer py-1"
            >
              Syarat &amp; Ketentuan
            </button>
            <span aria-hidden="true">•</span>
            <button
              type="button"
              onClick={() => onNavigate('data-deletion')}
              className="hover:text-[#1C1C1C] cursor-pointer py-1"
            >
              Hapus Data
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
