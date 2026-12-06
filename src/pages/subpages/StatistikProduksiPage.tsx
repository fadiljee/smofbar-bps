import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { ApiErrorCard, ApiLinkButton, ApiLoadingCard, SubpageLayout } from '../../components';
import { formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
import { ApiPageDetail, ApiProductionPillar, PageNavigationProps } from '../../types';

export function StatistikProduksiPage(props: PageNavigationProps) {
  const pageRes = useApiQuery<ApiPageDetail>('/api/pages/statistik-produksi');
  const { data, loading, error, refetch } = useApiQuery<{ data: ApiProductionPillar[] }>(
    '/api/production/pillars'
  );
  const [selectedPillarId, setSelectedPillarId] = useState<number | 'all'>('all');
  const [query, setQuery] = useState('');

  const linksBySection = pageRes.data?.links ?? {};
  const customSections = Object.entries(linksBySection).filter(([, items]) => items.length > 0);
  const pillars = data?.data ?? [];
  const totalSurveys = useMemo(
    () => pillars.reduce((sum, p) => sum + p.surveys.length, 0),
    [pillars]
  );

  const visiblePillars = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pillars
      .filter((p) => selectedPillarId === 'all' || p.id === selectedPillarId)
      .map((p) => ({
        ...p,
        surveys: q
          ? p.surveys.filter(
              (s) =>
                s.name.toLowerCase().includes(q) || (s.code || '').toLowerCase().includes(q)
            )
          : p.surveys,
      }))
      .filter((p) => p.surveys.length > 0 || !q);
  }, [pillars, selectedPillarId, query]);

  return (
    <SubpageLayout
      pageId="05"
      badgeText={`BERANDA / STATISTIK PRODUKSI  |  ${pillars.length} PILAR & ${totalSurveys} SURVEI AKTIF (REST API)`}
      title="Statistik Produksi"
      subtitle="Direktori survei Sumber Daya Hayati, Sumber Daya Mineral & Konstruksi, serta Industri."
      {...props}
    >
      {loading && <ApiLoadingCard label="Memuat pilar & daftar survei Statistik Produksi..." />}
      {error && <ApiErrorCard message={error} onRetry={refetch} />}
      {pageRes.error && <ApiErrorCard message={pageRes.error} onRetry={pageRes.refetch} />}

      {!pageRes.loading && !pageRes.error && customSections.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full">
          {customSections.map(([sectionKey, items]) => (
            <div
              key={sectionKey}
              className={`bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[12px] ${
                customSections.length === 1 ? 'lg:col-span-2' : ''
              }`}
            >
              <p className="font-fira font-bold text-[#134f5c] text-[11px] uppercase">
                {sectionKey.replace(/_/g, ' ')} ({items.length})
              </p>
              <h2 className="font-jakarta font-bold text-[#0e1d21] text-[20px]">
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

      {!loading && !error && (
        <>
          <div className="bg-white border border-[#d6e0de] rounded-[14px] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedPillarId('all')}
                className={`min-h-[38px] px-3.5 rounded-[8px] font-jakarta text-[12.5px] font-bold ${
                  selectedPillarId === 'all'
                    ? 'bg-[#0c343d] text-[#facc15]'
                    : 'bg-[#eef3f1] hover:bg-[#dce6e3] text-[#0e1d21]'
                }`}
              >
                Semua Pilar ({totalSurveys})
              </button>
              {pillars.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPillarId(p.id)}
                  className={`min-h-[38px] px-3.5 rounded-[8px] font-jakarta text-[12.5px] font-semibold ${
                    selectedPillarId === p.id
                      ? 'bg-[#0c343d] text-[#facc15]'
                      : 'bg-[#eef3f1] hover:bg-[#dce6e3] text-[#0e1d21]'
                  }`}
                >
                  {p.name} ({p.surveys.length})
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-[280px]">
              <Search
                aria-hidden="true"
                className="size-4 text-[#546a70] absolute left-3 top-1/2 -translate-y-1/2"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari kode atau nama survei..."
                className="w-full min-h-[42px] bg-[#f7f9f8] border border-[#d6e0de] rounded-[8px] pl-9 pr-3 text-[13px] font-jakarta text-[#0e1d21]"
              />
            </div>
          </div>

          {visiblePillars.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-jakarta font-bold text-[#0e1d21] text-[20px]">{pillar.name}</h2>
                <span className="font-fira text-[11px] font-bold text-[#134f5c] bg-[#e7f0e4] px-2.5 py-1 rounded">
                  {pillar.surveys.length} SURVEI
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {pillar.surveys.map((survey) => (
                  <a
                    key={survey.id}
                    href={survey.url || '#'}
                    target={survey.url ? '_blank' : undefined}
                    rel={survey.url ? 'noreferrer' : undefined}
                    className="group bg-[#f7f9f8] hover:border-[#134f5c] border border-[#d6e0de] rounded-[10px] p-4 flex flex-col justify-between gap-2 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-fira font-bold text-[10.5px] text-[#134f5c]">
                        {survey.code || 'SURVEI'}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 text-[#546a70] group-hover:text-[#134f5c]"
                      />
                    </div>
                    <p className="font-jakarta font-semibold text-[13.5px] text-[#0e1d21]">
                      {survey.name}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </>
      )}
    </SubpageLayout>
  );
}
