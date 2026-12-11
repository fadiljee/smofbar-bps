import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  MagnifyingGlassPlusIcon as ZoomIn,
  PhotoIcon as ImageIcon,
  XMarkIcon as X,
} from '@heroicons/react/24/outline';
import { useApiQuery } from '../../hooks';
import { ApiSlide } from '../../types';

const FALLBACK_STRUKTUR_IMAGE_SRC = '/images/struktur-tim-kerja.png';

export function StrukturTimSection() {
  const slidesRes = useApiQuery<{ data: ApiSlide[] }>('/api/slides?context=struktur_tim');
  const activeSlide = useMemo(() => {
    const list = (slidesRes.data?.data ?? []).filter((s) => s.is_active !== false);
    return list[0] ?? null;
  }, [slidesRes.data]);

  const imageSrc = activeSlide?.image_url || FALLBACK_STRUKTUR_IMAGE_SRC;
  const imageTitle = activeSlide?.title || 'Struktur Tim Kerja BPS Kabupaten Bangka Barat';
  const imageCaption = activeSlide?.caption || '';

  const [imageError, setImageError] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    setImageError(false);
  }, [imageSrc]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isZoomOpen && !imageError) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isZoomOpen, imageError]);

  const isPointerOutside = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <section
      id="section-struktur"
      className="py-16 sm:py-24 border-b border-[#E6E6E6] w-full"
      data-node-id="1:152"
      data-name="Section 04 / Struktur Tim Kerja"
    >
      <div className="container-smofbar flex flex-col gap-8" data-node-id="1:153">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="label-kartu">Tata kelola organisasi · BerAKHLAK</p>
            <h2
              className="font-display font-bold text-[#1C1C1C] leading-[1.15]"
              style={{ fontSize: 'var(--fs-section)' }}
            >
              Struktur Tim Kerja BPS Kabupaten Bangka Barat
            </h2>
          </div>

          {!imageError && (
            <button
              type="button"
              onClick={() => setIsZoomOpen(true)}
              className="btn-white self-start sm:self-auto"
            >
              <ZoomIn className="size-4 text-[#0F9D8A]" aria-hidden="true" />
              <span>Perbesar Bagan</span>
            </button>
          )}
        </div>

        <div
          className="card overflow-hidden w-full p-4 sm:p-6"
          data-node-id="1:1722"
        >
          {!imageError ? (
            <button
              type="button"
              onClick={() => setIsZoomOpen(true)}
              aria-label="Perbesar Bagan Struktur Tim Kerja BPS Kabupaten Bangka Barat"
              className="w-full flex items-center justify-center cursor-zoom-in rounded-[20px] overflow-hidden"
            >
              <img
                src={imageSrc}
                alt={imageTitle}
                width={1600}
                height={900}
                loading="lazy"
                onError={() => setImageError(true)}
                className="w-full max-h-[640px] object-contain"
              />
            </button>
          ) : (
            <div className="w-full min-h-[260px] rounded-[20px] border border-dashed border-[#E6E6E6] bg-[#F5F5F5] p-6 sm:p-10 flex flex-col items-center justify-center text-center gap-3">
              <div className="size-12 rounded-2xl bg-[#DDF1EC] flex items-center justify-center text-[#0F9D8A]">
                <ImageIcon className="size-5" aria-hidden="true" />
              </div>
              <div className="space-y-1 max-w-[440px]">
                <h3 className="text-[18px] font-semibold text-[#1C1C1C]">
                  Bagan Struktur Tim Kerja Sedang Disiapkan
                </h3>
                <p className="text-[14px] text-[#3D3D3D] leading-relaxed">
                  Bagan struktur tim kerja BPS Kabupaten Bangka Barat akan ditampilkan di area ini.
                </p>
              </div>
            </div>
          )}
          {!imageError && imageCaption && (
            <p className="mt-3 text-center text-xs sm:text-[13px] text-[#6B6B6B]">
              {imageCaption}
            </p>
          )}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Pratinjau Penuh Struktur Tim Kerja"
        {...({ closedby: 'any' } as Record<string, string>)}
        onClose={() => setIsZoomOpen(false)}
        onPointerDown={(e) => {
          if (!('closedBy' in HTMLDialogElement.prototype)) {
            pressedOutsideRef.current = isPointerOutside(e);
          }
        }}
        onPointerUp={(e) => {
          if (
            !('closedBy' in HTMLDialogElement.prototype) &&
            pressedOutsideRef.current &&
            isPointerOutside(e)
          ) {
            dialogRef.current?.close();
          }
          pressedOutsideRef.current = false;
        }}
        className="fixed inset-0 m-auto max-w-[1200px] w-[calc(100%-2rem)] max-h-[90vh] bg-white rounded-[28px] p-0 shadow-[0_24px_48px_-12px_rgba(20,20,20,0.16)] overflow-hidden ring-1 ring-black/5 backdrop:bg-[#1C1C1C]/75"
      >
        <div className="flex flex-col max-h-[90vh] w-full">
          <div className="px-6 py-4 border-b border-[#E6E6E6] flex items-center justify-between bg-[#F5F5F5]">
            <p className="label-kartu text-[#1C1C1C]">
              {imageTitle}
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Tutup pratinjau struktur"
              className="bg-white hover:bg-[#F0F0F0] ring-1 ring-black/5 size-11 sm:size-9 rounded-full flex items-center justify-center text-[#1C1C1C] cursor-pointer transition-colors"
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
              className="max-w-full max-h-[78vh] object-contain"
            />
          </div>
        </div>
      </dialog>
    </section>
  );
}
