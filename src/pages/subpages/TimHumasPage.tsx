import React, { useMemo, useState } from 'react';
import { LiquidGlassIcon } from '../../components/ui/liquid-glass-icon';
import { safeHref } from '../../lib/utils';
import {
  ArrowUpRight,
  Check,
  Copy,
  Megaphone,
} from 'lucide-react';
import { ApiLinkButton, DynamicTeamCardGrid, SocialIconBadge, SubpageLayout } from '../../components';
import { useApiQuery } from '../../hooks';
import { resolvePageCards } from '../../lib/pageCards';
import { ApiPageDetail, PageNavigationProps } from '../../types';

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

function detectSocialType(title: string, url: string): 'ig' | 'yt' | 'fb' | null {
  const hay = `${title} ${url}`.toLowerCase();
  if (hay.includes('instagram') || hay.includes('ig')) return 'ig';
  if (hay.includes('youtube') || hay.includes('youtu.be')) return 'yt';
  if (hay.includes('facebook') || hay.includes('fb.com')) return 'fb';
  return null;
}

export function TimHumasPage(props: PageNavigationProps) {
  const pageRes = useApiQuery<ApiPageDetail>('/api/pages/humas');
  const [copied, setCopied] = useState(false);

  const pageLoaded = pageRes.data !== null && !pageRes.error;
  const linksBySection = pageRes.data?.links ?? {};
  const portalLinks = linksBySection.portal ?? [];
  const sosmedLinks = linksBySection.sosmed ?? [];
  const customCards = useMemo(
    () =>
      resolvePageCards(pageRes.data, {
        excludeSections: ['portal', 'sosmed'],
      }),
    [pageRes.data]
  );
  const primaryPortal = portalLinks[0];
  const primaryPortalUrl = primaryPortal?.url || (pageLoaded ? '' : SIPALINK_HUMAS_URL);
  const primaryPortalHref = safeHref(primaryPortalUrl);
  const hasPrimaryPortalLink = Boolean(primaryPortalUrl) && primaryPortalHref !== '#';
  const extraPortalLinks = portalLinks.slice(1);

  const socialChannels = useMemo(() => {
    if (sosmedLinks.length === 0) return pageLoaded ? [] : HUMAS_SOCIAL_CHANNELS;
    return sosmedLinks.map((link) => {
      const detected = detectSocialType(link.title, link.url);
      return {
        id: String(link.id),
        type: detected,
        platform: link.title,
        handle: link.description || link.url.replace(/^https?:\/\//, ''),
        href: link.url,
      };
    });
  }, [sosmedLinks, pageLoaded]);

  const handleCopyUrl = async () => {
    if (!hasPrimaryPortalLink || !navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(primaryPortalUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <SubpageLayout
      pageId="12"
      badgeText="Humas · Portal Kehumasan & Kanal Resmi"
      title={pageRes.data?.page.title || 'Humas'}
      subtitle={
        pageRes.data?.page.subtitle ||
        'Pusat tautan kehumasan, dokumentasi publikasi, dan kanal informasi resmi BPS Kabupaten Bangka Barat.'
      }
      {...props}
    >
      <div className="rounded-[28px] bg-white shadow-sm ring-1 ring-black/5 w-full overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E6E6E6]">
        {/* Left: Primary Humas Portal */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#0A58CA]">
              <Megaphone className="size-4 shrink-0" aria-hidden="true" />
              <span className="label-kartu text-[#0A58CA]">
                Portal Kehumasan BPS Kab. Bangka Barat
              </span>
            </div>
            <h2 className="font-display font-bold text-[24px] sm:text-[28px] text-[#1C1C1C] tracking-tight">
              {primaryPortal?.title || 'Portal Humas BPS Kab. Bangka Barat'}
            </h2>
            <p className="text-[14.5px] text-[#3D3D3D] leading-relaxed max-w-xl">
              {primaryPortal?.description ||
                'Akses terpusat seluruh tautan kerja kehumasan BPS Kabupaten Bangka Barat untuk kebutuhan publikasi, dokumentasi kegiatan, rilis media, dan materi komunikasi publik.'}
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-[#F5F5F5] ring-1 ring-black/5 rounded-[20px] px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="block label-kartu">Alamat Tautan Resmi</span>
                <span className="font-semibold text-[13.5px] text-[#1C1C1C] break-all">
                  {hasPrimaryPortalLink ? primaryPortalUrl : 'Tautan belum dikonfigurasi'}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyUrl}
                disabled={!hasPrimaryPortalLink}
                aria-label="Salin tautan Portal Humas"
                className="btn-white min-h-11 sm:min-h-9 px-3.5 text-[12px] shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-[#0A58CA]" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5 text-[#526075]" aria-hidden="true" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {hasPrimaryPortalLink && (
                <a
                  href={primaryPortalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand h-12 px-6"
                >
                  <span>Buka Portal Humas</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
              {extraPortalLinks.map((link) => (
                <ApiLinkButton key={link.id} link={link} variant="sunken" />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Official Social Channels */}
        <div className="lg:col-span-5 bg-[#E8F3FF]/55 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-1.5">
            <span className="label-kartu text-[#0A58CA]">Kanal Resmi Dikelola Humas</span>
            <h3 className="font-display font-bold text-[20px] text-[#1C1C1C]">
              Media Sosial BPS Bangka Barat
            </h3>
            <p className="text-[13.5px] text-[#3D3D3D] leading-relaxed">
              Kanal diseminasi publik resmi yang terhubung dengan aktivitas kehumasan satuan kerja.
            </p>
          </div>

          <div className="bg-white rounded-[20px] shadow-sm ring-1 ring-black/5 overflow-hidden divide-y divide-[#E6E6E6]">
            {socialChannels.map((channel, idx) => (
              <a
                key={'id' in channel ? channel.id : `${channel.type}-${idx}`}
                href={safeHref(channel.href)}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[58px] px-4 py-3 hover:bg-[#F5F5F5] flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {channel.type ? (
                    <SocialIconBadge type={channel.type} />
                  ) : (
                    <LiquidGlassIcon tone="mint" size="sm">
                      <Megaphone className="size-4" aria-hidden="true" />
                    </LiquidGlassIcon>
                  )}
                  <div className="min-w-0">
                    <p className="font-semibold text-[14px] text-[#1C1C1C] group-hover:text-[#0A58CA] transition-colors">
                      {channel.platform}
                    </p>
                    <p className="text-[12px] text-[#526075] truncate">{channel.handle}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="size-4 text-[#526075] group-hover:text-[#0A58CA] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Card Kustom Tambahan dari Database (CRUD Ketua Tim Humas) */}
      {customCards.length > 0 && <DynamicTeamCardGrid cards={customCards} />}
    </SubpageLayout>
  );
}
