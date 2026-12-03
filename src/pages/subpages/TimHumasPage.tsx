import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Megaphone } from 'lucide-react';
import { SocialIconBadge, SubpageLayout } from '../../components';
import { PageNavigationProps } from '../../types';

const SIPALINK_HUMAS_URL = 'https://s.bps.go.id/Sipalink-Humas1903';

const HUMAS_SOCIAL_CHANNELS: {
  type: 'ig' | 'yt' | 'fb';
  platform: string;
  handle: string;
  href: string;
}[] = [
  {
    type: 'ig',
    platform: 'Instagram',
    handle: '@bpskabbangkabarat',
    href: 'https://www.instagram.com/bpskabbangkabarat/',
  },
  {
    type: 'yt',
    platform: 'YouTube',
    handle: 'BPS Kabupaten Bangka Barat',
    href: 'https://www.youtube.com/channel/UCGAZVY1p74KlQbs1L1KhGtg',
  },
  {
    type: 'fb',
    platform: 'Facebook',
    handle: 'bpsbabar',
    href: 'https://www.facebook.com/bpsbabar/',
  },
];

export function TimHumasPage(props: PageNavigationProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(SIPALINK_HUMAS_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <SubpageLayout
      pageId="12"
      badgeText="BERANDA / MORE / TIM HUMAS  |  SIPALINK HUMAS 1903 & KANAL RESMI"
      title="Tim Humas"
      subtitle="Pusat tautan kehumasan, dokumentasi publikasi, dan kanal informasi resmi BPS Kabupaten Bangka Barat."
      {...props}
    >
      {/* Single-Focus Asymmetric Split Spotlight */}
      <div className="bg-white border border-[#d6e0de] rounded-[14px] w-full overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#e2eae8]">
        {/* Left: Primary Sipalink Humas Portal */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#134f5c]">
              <Megaphone className="size-4 shrink-0" aria-hidden="true" />
              <span className="font-fira font-bold text-[10.5px] tracking-wider uppercase">
                PORTAL KEHUMASAN BPS KAB. BANGKA BARAT
              </span>
            </div>
            <h2 className="font-jakarta font-extrabold text-[24px] sm:text-[28px] text-[#0e1d21] tracking-tight">
              Sipalink Humas 1903
            </h2>
            <p className="font-jakarta text-[14px] text-[#3d5258] leading-relaxed max-w-xl">
              Akses terpusat seluruh tautan kerja Tim Humas BPS Kabupaten Bangka Barat untuk
              kebutuhan publikasi, dokumentasi kegiatan, rilis media, dan materi komunikasi publik.
            </p>
          </div>

          <div className="space-y-4">
            {/* URL Readout & Copy Control */}
            <div className="bg-[#f7f9f8] border border-[#e2eae8] rounded-[10px] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="block font-fira text-[10px] font-bold text-[#546a70] uppercase">
                  ALAMAT TAUTAN RESMI
                </span>
                <span className="font-fira font-semibold text-[13px] text-[#0e1d21] break-all">
                  {SIPALINK_HUMAS_URL}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyUrl}
                aria-label="Salin tautan Sipalink Humas 1903"
                className="min-h-[38px] bg-white hover:bg-[#eef3f1] border border-[#d6e0de] text-[#0e1d21] rounded-[8px] px-3 py-1.5 font-jakarta font-bold text-[12px] flex items-center gap-1.5 cursor-pointer transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134f5c]"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-[#134f5c]" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5 text-[#546a70]" aria-hidden="true" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={SIPALINK_HUMAS_URL}
              target="_blank"
              rel="noreferrer"
              className="group bg-[#134f5c] hover:bg-[#0c343d] text-white min-h-[48px] rounded-[8px] px-6 py-3 font-jakarta font-bold text-[14px] inline-flex items-center justify-center gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#134f5c]"
            >
              <span>Buka Sipalink Humas 1903</span>
              <ArrowUpRight
                className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Right: Official Social Channels Managed by Humas */}
        <div className="lg:col-span-5 bg-[#e7f0e4]/75 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-1.5">
            <span className="font-fira font-bold text-[10.5px] text-[#0c343d] tracking-wider uppercase">
              KANAL RESMI DIKELOLA HUMAS
            </span>
            <h3 className="font-jakarta font-extrabold text-[19px] text-[#0e1d21]">
              Media Sosial BPS Bangka Barat
            </h3>
            <p className="font-jakarta text-[13px] text-[#354b45] leading-relaxed">
              Kanal diseminasi publik resmi yang terhubung dengan aktivitas kehumasan satuan kerja.
            </p>
          </div>

          <div className="bg-white border border-[#c5d9bf] rounded-[10px] overflow-hidden divide-y divide-[#e2eae8]">
            {HUMAS_SOCIAL_CHANNELS.map((channel) => (
              <a
                key={channel.type}
                href={channel.href}
                target="_blank"
                rel="noreferrer"
                className="group min-h-[56px] px-4 py-3 hover:bg-[#f4f7f6] flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#134f5c]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <SocialIconBadge type={channel.type} />
                  <div className="min-w-0">
                    <p className="font-jakarta font-bold text-[13.5px] text-[#0e1d21] group-hover:text-[#134f5c] transition-colors">
                      {channel.platform}
                    </p>
                    <p className="font-fira text-[11px] text-[#546a70] truncate">
                      {channel.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="size-4 text-[#8fa4a8] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:text-[#134f5c] shrink-0 transition-all duration-150"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </SubpageLayout>
  );
}
