import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ApiErrorCard, ApiLinkButton, ApiLoadingCard, SubpageLayout } from '../../components';
import { formatSectionTitle } from '../../data/teamCards';
import { useApiQuery, useAutoSlide } from '../../hooks';
import { ApiPageDetail, ApiSlide, PageNavigationProps } from '../../types';

export function StatistikDistribusiPage(props: PageNavigationProps) {
  const pageRes = useApiQuery<ApiPageDetail>('/api/pages/statistik-distribusi');
  const docRes = useApiQuery<{ data: ApiSlide[] }>('/api/slides?context=distribusi_dokumentasi');
  const inflasiRes = useApiQuery<{ data: ApiSlide[] }>('/api/slides?context=distribusi_inflasi');

  const docSlides = docRes.data?.data ?? [];
  const inflasiSlides = inflasiRes.data?.data ?? [];
  const linksBySection = pageRes.data?.links ?? {};

  const docSlider = useAutoSlide({ total: Math.max(1, docSlides.length), intervalMs: 5000 });
  const inflasiSlider = useAutoSlide({
    total: Math.max(1, inflasiSlides.length),
    intervalMs: 5500,
  });

  const currentDoc = docSlides[docSlider.index];
  const currentInflasi = inflasiSlides[inflasiSlider.index];

  return (
    <SubpageLayout
      pageId="06"
      badgeText="BERANDA / MORE / STATISTIK DISTRIBUSI  |  BRS, HARGA, VHTS & SLIDE API"
      title={pageRes.data?.page.title || 'Statistik Distribusi'}
      subtitle={
        pageRes.data?.page.subtitle ||
        'BRS Jadwal Piket, RAX-AL, 4 Survei Harga, VHTS, Sampel & Anggaran.'
      }
      {...props}
    >
      {pageRes.loading && <ApiLoadingCard label="Memuat tautan Statistik Distribusi..." />}
      {pageRes.error && <ApiErrorCard message={pageRes.error} onRetry={pageRes.refetch} />}

      {!pageRes.loading && !pageRes.error && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px]">
          {Object.entries(linksBySection).map(([sectionKey, items]) => (
            <div
              key={sectionKey}
              className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[12px]"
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

      {/* Carousel Dokumentasi & Inflasi dari /api/slides */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px]">
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[22px] flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <p className="font-fira font-bold text-[#134f5c] text-[10.5px]">
              DOKUMENTASI LAPANGAN DISTRIBUSI ({docSlides.length} SLIDE)
            </p>
            {currentDoc ? (
              <>
                <h3 className="font-jakarta font-extrabold text-[19px] text-[#0e1d21]">
                  {currentDoc.title}
                </h3>
                <p className="font-jakarta text-[13.5px] text-[#3d5258] leading-relaxed">
                  {currentDoc.caption}
                </p>
              </>
            ) : (
              <p className="font-jakarta text-[13px] text-[#546a70]">Belum ada slide dokumentasi.</p>
            )}
          </div>

          {docSlides.length > 1 && (
            <div className="flex items-center justify-between pt-3 border-t border-[#e2eae8]">
              <span className="font-fira text-[11px] text-[#546a70]">
                {docSlider.index + 1} / {docSlides.length}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={docSlider.prev}
                  aria-label="Slide Sebelumnya"
                  className="min-h-[38px] min-w-[38px] rounded-[8px] border border-[#d6e0de] bg-[#eef3f1] flex items-center justify-center"
                >
                  <ChevronLeft aria-hidden="true" className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={docSlider.next}
                  className="min-h-[38px] px-3 rounded-[8px] bg-[#134f5c] text-white font-jakarta text-[12px] font-bold flex items-center gap-1"
                >
                  <span>Berikutnya</span>
                  <ChevronRight aria-hidden="true" className="size-3.5 text-[#facc15]" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[14px] p-[22px] flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <p className="font-fira font-bold text-[#0c343d] text-[10.5px]">
              INFLASI &amp; PERKEMBANGAN HARGA ({inflasiSlides.length} SLIDE)
            </p>
            {currentInflasi ? (
              <>
                <h3 className="font-jakarta font-extrabold text-[19px] text-[#0e1d21]">
                  {currentInflasi.title}
                </h3>
                <p className="font-jakarta text-[13.5px] text-[#354b45] leading-relaxed">
                  {currentInflasi.caption}
                </p>
              </>
            ) : (
              <p className="font-jakarta text-[13px] text-[#546a70]">Belum ada slide inflasi.</p>
            )}
          </div>

          {inflasiSlides.length > 1 && (
            <div className="flex items-center justify-between pt-3 border-t border-[#c5d9bf]">
              <span className="font-fira text-[11px] text-[#354b45]">
                {inflasiSlider.index + 1} / {inflasiSlides.length}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={inflasiSlider.prev}
                  aria-label="Slide Inflasi Sebelumnya"
                  className="min-h-[38px] min-w-[38px] rounded-[8px] border border-[#c5d9bf] bg-white flex items-center justify-center"
                >
                  <ChevronLeft aria-hidden="true" className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={inflasiSlider.next}
                  className="min-h-[38px] px-3 rounded-[8px] bg-[#0c343d] text-white font-jakarta text-[12px] font-bold flex items-center gap-1"
                >
                  <span>Berikutnya</span>
                  <ChevronRight aria-hidden="true" className="size-3.5 text-[#facc15]" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </SubpageLayout>
  );
}
