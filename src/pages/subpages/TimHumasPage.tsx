import React, { useMemo, useState } from 'react';
import {
  ArrowUpRightIcon as ArrowUpRight,
  CheckIcon as Check,
  DocumentDuplicateIcon as Copy,
  MegaphoneIcon as Megaphone,
} from '@heroicons/react/24/outline';
import { ApiLinkButton, SocialIconBadge, SubpageLayout } from '../../components';
import { TEAM_CARD_CONFIGS, formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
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

  const linksBySection = pageRes.data?.links ?? {};
  const portalLinks = linksBySection.portal ?? [];
  const sosmedLinks = linksBySection.sosmed ?? [];
  const customEntries = useMemo(
    () =>
      Object.entries(linksBySection).filter(
        ([key, list]) => key !== 'portal' && key !== 'sosmed' && list.length > 0
      ),
    [linksBySection]
  );
  const cardMetaMap = useMemo(
    () => new Map((TEAM_CARD_CONFIGS.humas?.cards ?? []).map((c) => [c.section, c])),
    []
  );
  const primaryPortal = portalLinks[0];
  const primaryPortalUrl = primaryPortal?.url || SIPALINK_HUMAS_URL;
  const extraPortalLinks = portalLinks.slice(1);

  const socialChannels = useMemo(() => {
    if (sosmedLinks.length === 0) return HUMAS_SOCIAL_CHANNELS;
    return sosmedLinks.map((link) => {
      const detected = detectSocialType(link.title, link.url);
      const platform =
        detected === 'ig'
          ? 'Instagram'
          : detected === 'yt'
          ? 'YouTube'
          : detected === 'fb'
          ? 'Facebook'
          : link.title;
      return {
        id: String(link.id),
        type: detected,
        platform,
        handle: link.description || link.title,
        href: link.url,
      };
    });
  }, [sosmedLinks]);

  const handleCopyUrl = async () => {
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
            <div className="flex items-center gap-2 text-[#0F9D8A]">
              <Megaphone className="size-4 shrink-0" aria-hidden="true" />
              <span className="label-kartu text-[#0F9D8A]">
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
                  {primaryPortalUrl}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyUrl}
                aria-label="Salin tautan Portal Humas"
                className="btn-white min-h-9 px-3.5 text-[12px] shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-[#0F9D8A]" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5 text-[#6B6B6B]" aria-hidden="true" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={primaryPortalUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-brand h-12 px-6"
              >
                <span>Buka Portal Humas</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              {extraPortalLinks.map((link) => (
                <ApiLinkButton key={link.id} link={link} variant="sunken" />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Official Social Channels */}
        <div className="lg:col-span-5 bg-[#DDF1EC]/55 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-1.5">
            <span className="label-kartu text-[#0F9D8A]">Kanal Resmi Dikelola Humas</span>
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
                href={channel.href}
                target="_blank"
                rel="noreferrer"
                className="group min-h-[58px] px-4 py-3 hover:bg-[#F5F5F5] flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {channel.type ? (
                    <SocialIconBadge type={channel.type} />
                  ) : (
                    <span className="size-9 rounded-xl bg-[#DDF1EC] text-[#0F9D8A] flex items-center justify-center shrink-0">
                      <Megaphone className="size-4" aria-hidden="true" />
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="font-semibold text-[14px] text-[#1C1C1C] group-hover:text-[#0F9D8A] transition-colors">
                      {channel.platform}
                    </p>
                    <p className="text-[12px] text-[#6B6B6B] truncate">{channel.handle}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="size-4 text-[#6B6B6B] group-hover:text-[#0F9D8A] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Card Kustom Tambahan dari Database (CRUD Ketua Tim Humas) */}
      {customEntries.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {customEntries.map(([sectionKey, items]) => {
            const meta = cardMetaMap.get(sectionKey);
            return (
              <article
                key={sectionKey}
                className="card flex flex-col gap-4 h-full min-w-0 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] transition-shadow"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="label-kartu">{sectionKey.replace(/_/g, ' ')}</p>
                  <span className="chip tabular-nums shrink-0">{items.length} tautan</span>
                </div>
                <div className="space-y-1">
                  <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C] leading-snug">
                    {meta?.title || formatSectionTitle(sectionKey)}
                  </h2>
                  {meta?.description && (
                    <p className="text-[13px] text-[#6B6B6B]">{meta.description}</p>
                  )}
                </div>
                <div className="mt-auto pt-2 flex flex-wrap gap-2.5">
                  {items.map((link) => (
                    <ApiLinkButton key={link.id} link={link} variant="sunken" />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </SubpageLayout>
  );
}
