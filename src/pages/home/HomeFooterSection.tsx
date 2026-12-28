import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Layers, MapPin } from 'lucide-react';
import { BpsLogoBadge, SocialIconBadge } from '../../components';
import { PageId } from '../../types';

interface HomeFooterSectionProps {
  onNavigate: (page: PageId) => void;
  onScrollToTop?: () => void;
}

const SOCIAL_LINKS: { type: 'ig' | 'yt' | 'fb'; label: string; href: string }[] = [
  {
    type: 'ig',
    label: 'Instagram',
    href: 'https://www.instagram.com/bpskabbangkabarat/',
  },
  {
    type: 'yt',
    label: 'YouTube',
    href: 'https://www.youtube.com/channel/UCGAZVY1p74KlQbs1L1KhGtg',
  },
  {
    type: 'fb',
    label: 'Facebook',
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

export function HomeFooterSection({ onNavigate, onScrollToTop }: HomeFooterSectionProps) {
  const [mapLayer, setMapLayer] = useState<'h' | 'm'>('h');

  return (
    <footer
      id="section-footer"
      className="bg-[#F4F7FB] relative shrink-0 w-full mt-auto border-t border-[#DCE5F0] pb-[env(safe-area-inset-bottom,0px)]"
    >
      <div className="container-smofbar py-10 sm:py-12 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 flex flex-col gap-4 min-w-0">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <BpsLogoBadge className="h-10 w-auto shrink-0" />
                <div className="flex flex-col min-w-0">
                  <p className="font-semibold text-[#0F172A] text-[15px] leading-snug">
                    Badan Pusat Statistik Kabupaten Bangka Barat
                  </p>
                  <p className="text-[12px] font-medium text-[#0A58CA]">
                    Portal Smart Office (SMOFBAR)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2 text-[#334155]">
                <MapPin className="size-4 text-[#0A58CA] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-[13px] leading-relaxed">
                  Kompleks Perkantoran Pemerintah Kabupaten Bangka Barat, Kp. Daya Baru, Belo Laut,
                  Mentok, Kep. Bangka Belitung 33351
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="relative rounded-[16px] overflow-hidden border border-[#DCE5F0] w-full bg-white">
                <iframe
                  key={mapLayer}
                  src={`https://maps.google.com/maps?q=${OFFICE_COORDINATES}&t=${mapLayer}&z=17&ie=UTF8&iwloc=&output=embed`}
                  title="Peta Lokasi Kantor BPS Kabupaten Bangka Barat"
                  width={600}
                  height={240}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[220px] sm:h-[240px] border-0 block"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div
                  className="inline-flex items-center gap-1 bg-white border border-[#DCE5F0] rounded-xl p-1"
                  role="group"
                  aria-label="Pilih tampilan lapisan peta"
                >
                  <Layers className="size-3.5 text-[#526075] ml-2 mr-1" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => setMapLayer('h')}
                    aria-pressed={mapLayer === 'h'}
                    className={`${
                      mapLayer === 'h'
                        ? 'bg-[#0B63CE] text-white font-semibold'
                        : 'text-[#334155] hover:text-[#0F172A] font-medium'
                    } min-h-11 sm:min-h-8 px-3 rounded-lg text-[12px] transition-colors`}
                  >
                    Satelit
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapLayer('m')}
                    aria-pressed={mapLayer === 'm'}
                    className={`${
                      mapLayer === 'm'
                        ? 'bg-[#0B63CE] text-white font-semibold'
                        : 'text-[#334155] hover:text-[#0F172A] font-medium'
                    } min-h-11 sm:min-h-8 px-3 rounded-lg text-[12px] transition-colors`}
                  >
                    Peta
                  </button>
                </div>

                <a
                  href={`https://www.google.com/maps?q=${OFFICE_COORDINATES}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-white min-h-11 sm:min-h-9 px-3.5 text-[12px] text-[#0A58CA] gap-1.5"
                >
                  <span>Buka Google Maps</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col gap-4 items-start w-full min-w-0">
            <p className="label-kartu">Akses cepat portal</p>

            <a
              href="https://skd.bps.go.id/SKD2022/web/hasil/dashboard/index"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-12 rounded-[16px] bg-white px-4 py-3 border border-[#DCE5F0] hover:border-[#0B63CE] flex items-center justify-between gap-3 transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-semibold text-[#0F172A] text-[14px] truncate">
                  Dashboard Survei Kebutuhan Data (SKD)
                </span>
                <span className="hidden sm:inline chip shrink-0">skd.bps.go.id</span>
              </div>
              <ArrowUpRight className="size-4 text-[#0A58CA] shrink-0" aria-hidden="true" />
            </a>

            <div className="rounded-[16px] bg-white p-3 border border-[#DCE5F0] grid grid-cols-1 sm:grid-cols-2 gap-1 w-full">
              {QUICK_PORTAL_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 sm:min-h-10 rounded-xl hover:bg-[#E8F3FF] px-3 py-2 flex items-center text-[13px] font-medium text-[#334155] hover:text-[#0A58CA] transition-colors truncate"
                >
                  <span className="truncate">{item.label}</span>
                </a>
              ))}
            </div>

            <div className="w-full pt-1 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.type}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 sm:min-h-10 items-center gap-2 rounded-xl bg-white pl-1.5 pr-3.5 py-1.5 border border-[#DCE5F0] hover:border-[#0B63CE] text-[13px] font-medium text-[#0F172A] transition-colors"
                  >
                    <SocialIconBadge type={social.type} />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  onScrollToTop
                    ? onScrollToTop()
                    : window.scrollTo({ top: 0, behavior: 'smooth' })
                }
                className="btn-white px-4 min-h-11 sm:min-h-10"
              >
                <ArrowUp className="size-4 text-[#0A58CA]" aria-hidden="true" />
                <span>Ke Atas</span>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#DCE5F0] pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 w-full text-[13px] text-[#526075]">
          <p className="text-center sm:text-left">
            BPS Kabupaten Bangka Barat · Portal Smart Office (SMOFBAR)
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-medium">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="hover:text-[#0F172A] min-h-11 sm:min-h-9 inline-flex items-center"
            >
              Kebijakan Privasi
            </button>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="hover:text-[#0F172A] min-h-11 sm:min-h-9 inline-flex items-center"
            >
              Syarat &amp; Ketentuan
            </button>
            <button
              type="button"
              onClick={() => onNavigate('data-deletion')}
              className="hover:text-[#0F172A] min-h-11 sm:min-h-9 inline-flex items-center"
            >
              Hapus Data
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
