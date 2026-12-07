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
      badgeText="BERANDA / MORE / REFORMASI BIROKRASI & MONITORING ZI  |  REST API"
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

      {/* Dokumen Inti, PresiZi, ZIAPP & Arsip dari /api/pages/reformasi-birokrasi */}
      {Object.keys(linksBySection).length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px]">
          {Object.entries(linksBySection).map(([sectionKey, items]) => (
            <div
              key={sectionKey}
              className="bg-white border border-[#aecdcb] rounded-[14px] p-[25px] flex flex-col gap-[12px]"
            >
              <p className="font-fira font-bold text-[#4b6b75] text-[11px] uppercase">
                {sectionKey.replace(/_/g, ' ')} ({items.length})
              </p>
              <h2 className="font-jakarta font-bold text-[#2f4550] text-[20px]">
                {formatSectionTitle(sectionKey)}
              </h2>
              <div className="flex flex-wrap gap-[10px]">
                {items.map((link) => (
                  <ApiLinkButton key={link.id} link={link} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 6 Pilar ZI (Pemenuhan & Reform) dari /api/zi/pillars */}
      <div className="bg-white border border-[#aecdcb] rounded-[14px] p-[25px] flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-fira font-bold text-[#4b6b75] text-[11px] flex items-center gap-1.5">
              <ShieldCheck aria-hidden="true" className="size-3.5" />
              <span>BUKTI DUKUNG 6 PILAR ZONA INTEGRITAS (TA {selectedYear})</span>
            </p>
            <h2 className="font-jakarta font-bold text-[#2f4550] text-[20px] mt-1">
              Komponen Pemenuhan &amp; Reform
            </h2>
          </div>

          <div className="flex gap-2">
            {[2027, 2026].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={`min-h-[38px] px-4 rounded-[8px] font-fira text-[12px] font-bold ${
                  selectedYear === yr
                    ? 'bg-[#2f4550] text-[#aecdcb]'
                    : 'bg-[#dceae2] hover:bg-[#aecdcb] text-[#2f4550]'
                }`}
              >
                TA {yr}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {[
            { label: 'PEMENUHAN', items: pemenuhan, bg: 'bg-[#f5f6ef]' },
            { label: 'REFORM', items: reform, bg: 'bg-[#dceae2]/70' },
          ].map((group) => (
            <div key={group.label} className="flex flex-col gap-3">
              <p className="font-fira font-bold text-[#2f4550] text-[11px]">
                KOMPONEN {group.label} ({group.items.length} PILAR)
              </p>
              {group.items.map((pilar) => (
                <div
                  key={pilar.id}
                  className={`${group.bg} border border-[#aecdcb] rounded-[10px] p-4 flex flex-col gap-2`}
                >
                  <h3 className="font-jakarta font-bold text-[14.5px] text-[#2f4550]">
                    {pilar.name}
                  </h3>
                  {pilar.evidences.length === 0 ? (
                    <p className="font-jakarta text-[12px] text-[#4b6b75]">
                      Belum ada bukti dukung TA {selectedYear}.
                    </p>
                  ) : (
                    <div className="flex flex-col gap-1.5">
                      {pilar.evidences.map((ev) => (
                        <a
                          key={ev.id}
                          href={ev.url || '#'}
                          target={ev.url ? '_blank' : undefined}
                          rel={ev.url ? 'noreferrer' : undefined}
                          className="bg-white hover:border-[#4b6b75] border border-[#aecdcb] rounded-[8px] px-3 py-2 flex items-center justify-between gap-2 text-[12.5px] font-jakarta font-semibold text-[#2f4550]"
                        >
                          <span className="truncate">{ev.title}</span>
                          <span className="flex items-center gap-1.5 shrink-0">
                            <span className="font-fira text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#dceae2] text-[#4b6b75]">
                              {ev.status}
                            </span>
                            <ArrowUpRight aria-hidden="true" className="size-3.5 text-[#4b6b75]" />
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
      </div>
    </SubpageLayout>
  );
}
