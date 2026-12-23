import React, { useEffect, useMemo, useState } from 'react';
import { Image as ImageIcon, X, ZoomIn } from 'lucide-react';
import { ApiErrorCard } from '../../components';
import { DialogContent, DialogRoot, DialogTitle } from '../../components/ui/dialog';
import { Skeleton } from '../../components/ui/skeleton';
import { useApiQuery } from '../../hooks';
import { withBasePath } from '../../lib/routes';
import { ApiSlide } from '../../types';

const FALLBACK_STRUKTUR_IMAGE_SRC = withBasePath('/images/struktur-tim-kerja.png');

export function StrukturTimSection() {
  const slidesRes = useApiQuery<{ data: ApiSlide[] }>('/api/slides?context=struktur_tim');
  const activeSlide = useMemo(() => {
    const list = (slidesRes.data?.data ?? []).filter((s) => s.is_active !== false);
    return list[0] ?? null;
  }, [slidesRes.data]);

  const apiLoaded = slidesRes.data !== null && !slidesRes.error;
  const imageSrc = activeSlide?.image_url || (apiLoaded ? '' : FALLBACK_STRUKTUR_IMAGE_SRC);
  const imageTitle = activeSlide?.title || 'Struktur Tim Kerja BPS Kabupaten Bangka Barat';
  const imageCaption = activeSlide?.caption || '';

  const [imageError, setImageError] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [imageSrc]);

  return (
    <section
      id="section-struktur"
      className="py-12 sm:py-16 border-b border-[#DCE5F0] w-full"
    >
      <div className="container-smofbar flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="label-kartu">Tata kelola organisasi · BerAKHLAK</p>
            <h2
              className="font-display font-semibold text-[#0F172A] leading-[1.15]"
              style={{ fontSize: 'clamp(1.5rem, 1.8vw + 0.85rem, 2rem)' }}
            >
              {imageTitle}
            </h2>
          </div>

          {imageSrc && !imageError && (
            <button
              type="button"
              onClick={() => setIsZoomOpen(true)}
              className="btn-white self-start sm:self-auto min-h-11 sm:min-h-10"
            >
              <ZoomIn className="size-4 text-[#0A58CA]" aria-hidden="true" />
              <span>Perbesar Bagan</span>
            </button>
          )}
        </div>

        {slidesRes.error ? (
          <ApiErrorCard
            message="Gagal memuat bagan struktur tim kerja dari server."
            onRetry={slidesRes.refetch}
          />
        ) : slidesRes.loading && !slidesRes.data ? (
          <div className="card border border-[#DCE5F0]" role="status" aria-label="Memuat bagan struktur">
            <Skeleton className="w-full aspect-[16/9] max-h-[520px] rounded-xl" />
          </div>
        ) : (
          <div className="card overflow-hidden w-full border border-[#DCE5F0]">
            {imageSrc && !imageError ? (
              <button
                type="button"
                onClick={() => setIsZoomOpen(true)}
                aria-label="Perbesar bagan struktur tim kerja BPS Kabupaten Bangka Barat"
                className="w-full aspect-[16/9] max-h-[640px] flex items-center justify-center cursor-zoom-in rounded-[12px] overflow-hidden bg-[#F4F7FB]"
              >
                <img
                  src={imageSrc}
                  alt={imageTitle}
                  width={1600}
                  height={900}
                  loading="lazy"
                  onError={() => setImageError(true)}
                  className="size-full object-contain"
                />
              </button>
            ) : (
              <div className="w-full min-h-[240px] rounded-[12px] border border-dashed border-[#C5D1E0] bg-[#F4F7FB] p-6 sm:p-10 flex flex-col items-center justify-center text-center gap-3">
                <span className="size-11 rounded-xl bg-[#E8F3FF] text-[#0A58CA] inline-flex items-center justify-center">
                  <ImageIcon className="size-5" aria-hidden="true" />
                </span>
                <div className="space-y-1 max-w-[440px]">
                  <h3 className="text-[18px] font-semibold text-[#0F172A]">
                    Bagan struktur tim kerja belum tersedia
                  </h3>
                  <p className="text-[14px] text-[#526075] leading-relaxed">
                    Unggah bagan struktur terbaru melalui panel Admin agar tampil di sini.
                  </p>
                </div>
              </div>
            )}
            {!imageError && imageCaption && (
              <p className="mt-3 text-center text-[13px] text-[#526075]">
                {imageCaption}
              </p>
            )}
          </div>
        )}
      </div>

      <DialogRoot
        open={isZoomOpen && !imageError}
        onOpenChange={(open) => !open && setIsZoomOpen(false)}
      >
        <DialogContent className="max-w-[1200px] max-h-[90dvh] rounded-[20px] p-0 border border-[#DCE5F0]">
          <div className="flex flex-col max-h-[90dvh] w-full">
            <div className="px-4 sm:px-6 py-3 border-b border-[#DCE5F0] flex items-center justify-between gap-2 bg-[#F4F7FB]">
              <DialogTitle className="text-[14px] font-semibold text-[#0F172A]">
                {imageTitle}
              </DialogTitle>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                aria-label="Tutup pratinjau struktur"
                className="bg-white hover:bg-[#E8F3FF] border border-[#DCE5F0] size-11 sm:size-9 rounded-xl flex items-center justify-center text-[#0F172A] transition-colors shrink-0"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 overflow-auto flex items-center justify-center bg-white">
              <img
                src={imageSrc}
                alt={imageTitle}
                width={1600}
                height={900}
                className="max-w-full max-h-[76dvh] object-contain"
              />
            </div>
          </div>
        </DialogContent>
      </DialogRoot>
    </section>
  );
}
