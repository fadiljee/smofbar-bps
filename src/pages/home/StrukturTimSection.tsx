import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { LiquidGlassIcon } from '../../components/ui/liquid-glass-icon';
import { withBasePath } from '../../lib/routes';
import {
  ZoomIn,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import { DialogContent, DialogRoot, DialogTitle } from '../../components/ui/dialog';
import { useApiQuery } from '../../hooks';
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
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setImageError(false);
  }, [imageSrc]);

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
              {imageTitle}
            </h2>
          </div>

          {imageSrc && !imageError && (
            <button
              type="button"
              onClick={() => setIsZoomOpen(true)}
              className="btn-white self-start sm:self-auto"
            >
              <ZoomIn className="size-4 text-[#0A6E61]" aria-hidden="true" />
              <span>Perbesar Bagan</span>
            </button>
          )}
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: prefersReduced ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="card overflow-hidden w-full p-4 sm:p-6"
          data-node-id="1:1722"
        >
          {imageSrc && !imageError ? (
            <button
              type="button"
              onClick={() => setIsZoomOpen(true)}
              aria-label="Perbesar Bagan Struktur Tim Kerja BPS Kabupaten Bangka Barat"
              className="group w-full aspect-[16/9] max-h-[640px] flex items-center justify-center cursor-zoom-in rounded-[20px] overflow-hidden bg-[#FAFAFA]"
            >
              <img
                src={imageSrc}
                alt={imageTitle}
                width={1600}
                height={900}
                loading="lazy"
                onError={() => setImageError(true)}
                className="size-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </button>
          ) : (
            <div className="w-full min-h-[260px] rounded-[20px] border border-dashed border-[#E6E6E6] bg-[#F5F5F5] p-6 sm:p-10 flex flex-col items-center justify-center text-center gap-3">
              <LiquidGlassIcon tone="mint" size="lg">
                <ImageIcon className="size-5" aria-hidden="true" />
              </LiquidGlassIcon>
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
        </motion.div>
      </div>

      <DialogRoot
        open={isZoomOpen && !imageError}
        onOpenChange={(open) => !open && setIsZoomOpen(false)}
      >
        <DialogContent className="max-w-[1200px] max-h-[90vh] rounded-[28px] p-0 ring-1 ring-black/5">
          <div className="flex flex-col max-h-[90vh] w-full">
            <div className="px-6 py-4 border-b border-[#E6E6E6] flex items-center justify-between bg-[#F5F5F5]">
              <DialogTitle className="label-kartu text-[#1C1C1C]">
                {imageTitle}
              </DialogTitle>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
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
        </DialogContent>
      </DialogRoot>
    </section>
  );
}
