import React, { useState } from 'react';
import {
  ArrowUpRightIcon as ArrowUpRight,
  ShieldCheckIcon as ShieldCheck,
} from '@heroicons/react/24/outline';
import { ApiErrorCard, ApiLinkButton, ApiLoadingCard, SubpageLayout } from '../../components';
import { formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
import { ApiPageDetail, ApiZiPillar, PageNavigationProps } from '../../types';

export function ReformasiBirokrasiPage(props: PageNavigationProps) {
  const [selectedYear, setSelectedYear] = useState<number>(2027);

  const pageRes = useApiQuery<ApiPageDetail>('/api/pages/reformasi-birokrasi');
  const pillarsRes = useApiQuery<{ data: ApiZiPillar[] }>(`/api/zi/pillars?year=${selectedYear}`);

  const linksBySection = pageRes.data?.links ?? {};
  const pillars = pillarsRes.data?.data ?? [];
  const pemenuhan = pillars.filter((p) => p.type === 'pemenuhan');
  const reform = pillars.filter((p) => p.type === 'reform');

  return (
    <SubpageLayout
      pageId="11"
      badgeText="Reformasi Birokrasi & Monitoring Zona Integritas"
      title={pageRes.data?.page.title || 'Reformasi Birokrasi & Monitoring ZI'}
      subtitle={
        pageRes.data?.page.subtitle ||
        'Monitoring ZI 2027, LKE, Bukti Dukung 6 Pilar (Pemenuhan & Reform), PresiZi & ZIAPP.'
      }
      {...props}
    >
      {(pageRes.loading || pillarsRes.loading) && (
        <ApiLoadingCard label="Memuat data Reformasi Birokrasi & ZI dari API..." />
      )}
      {pageRes.error && <ApiErrorCard message={pageRes.error} onRetry={pageRes.refetch} />}
      {pillarsRes.error && <ApiErrorCard message={pillarsRes.error} onRetry={pillarsRes.refetch} />}

      {Object.keys(linksBySection).length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {Object.entries(linksBySection).map(([sectionKey, items]) => (
            <article
              key={sectionKey}
              className="card flex flex-col gap-4 h-full min-w-0 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] transition-shadow"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="label-kartu">{sectionKey.replace(/_/g, ' ')}</p>
                <span className="chip tabular-nums shrink-0">{items.length} tautan</span>
              </div>
              <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C]">
                {formatSectionTitle(sectionKey)}
              </h2>
              <div className="mt-auto pt-2 flex flex-wrap gap-2.5">
                {items.map((link) => (
                  <ApiLinkButton key={link.id} link={link} variant="sunken" />
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      <article className="card flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E6E6] pb-4">
          <div>
            <p className="label-kartu flex items-center gap-1.5">
              <ShieldCheck aria-hidden="true" className="size-4 text-[#0F9D8A]" />
              <span>Bukti Dukung 6 Pilar Zona Integritas (TA {selectedYear})</span>
            </p>
            <h2 className="text-[20px] font-semibold text-[#1C1C1C] mt-1">
              Komponen Pemenuhan &amp; Reform
            </h2>
          </div>

          <div className="flex gap-2">
            {[2027, 2026].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={
                  selectedYear === yr
                    ? 'btn-brand min-h-9 px-4 tabular-nums'
                    : 'btn-white min-h-9 px-4 tabular-nums'
                }
              >
                TA {yr}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[
            { label: 'Pemenuhan', items: pemenuhan, bg: 'bg-[#F5F5F5]' },
            { label: 'Reform', items: reform, bg: 'bg-[#DDF1EC]/50' },
          ].map((group) => (
            <div key={group.label} className="flex flex-col gap-3">
              <p className="label-kartu text-[#1C1C1C]">
                Komponen {group.label} ({group.items.length} pilar)
              </p>
              {group.items.map((pilar) => (
                <div
                  key={pilar.id}
                  className={`${group.bg} rounded-[20px] p-4 sm:p-5 ring-1 ring-black/5 flex flex-col gap-3`}
                >
                  <h3 className="font-semibold text-[15px] text-[#1C1C1C]">{pilar.name}</h3>
                  {pilar.evidences.length === 0 ? (
                    <p className="text-[13px] text-[#3D3D3D]">
                      Belum ada bukti dukung TA {selectedYear}.
                    </p>
                  ) : (
                    <div className="flex flex-col gap-2">
                      {pilar.evidences.map((ev) => (
                        <a
                          key={ev.id}
                          href={ev.url || '#'}
                          target={ev.url ? '_blank' : undefined}
                          rel={ev.url ? 'noreferrer' : undefined}
                          className="rounded-xl bg-white hover:bg-[#F5F5F5] ring-1 ring-black/5 px-3.5 py-2.5 flex items-center justify-between gap-2 text-[13px] font-medium text-[#1C1C1C] transition-colors"
                        >
                          <span className="truncate">{ev.title}</span>
                          <span className="flex items-center gap-2 shrink-0">
                            <span className="chip text-[11px] py-0.5">{ev.status}</span>
                            <ArrowUpRight aria-hidden="true" className="size-3.5 text-[#0F9D8A]" />
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </article>
    </SubpageLayout>
  );
}
