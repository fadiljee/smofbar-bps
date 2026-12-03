import React, { useState } from 'react';
import { LazyRevealSection, StrukturTimKerjaDiagram } from '../../components';

export function StrukturTimSection() {
  const [strukturSlide, setStrukturSlide] = useState<1 | 2>(1);

  return (
    <LazyRevealSection
      id="section-struktur"
      className="bg-[#e7f0e4]"
      skeletonVariant="sage"
      skeletonHeight={660}
      loadDelayMs={380}
    >
      <section
        className="bg-[#e7f0e4] relative shrink-0 w-full"
        data-node-id="1:152"
        data-name="Section 04 / Struktur Tim Kerja (Sage)"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[72px]">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-[24px]" data-node-id="1:153">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="flex flex-col gap-[6px]">
                <p className="font-fira font-medium text-[#0c343d] text-[11.5px] tracking-[1px]">
                  TATA KELOLA ORGANISASI / BERAKHLAK
                </p>
                <h2 className="font-jakarta font-extrabold text-[#0c343d] text-[28px] sm:text-[34px] tracking-[-0.8px]">
                  Struktur Tim Kerja BPS Kabupaten Bangka Barat
                </h2>
              </div>

              {/* Clean 2-Tab Segmented Control */}
              <div
                className="inline-flex flex-wrap gap-[8px] bg-white/80 border border-[#c4d5c0] p-[5px] rounded-[10px] self-start lg:self-auto"
                role="tablist"
                aria-label="Pilih tampilan bagan struktur tim kerja"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={strukturSlide === 1}
                  onClick={() => setStrukturSlide(1)}
                  className={`${
                    strukturSlide === 1
                      ? 'bg-[#0c343d] text-[#f8faf9] font-bold'
                      : 'bg-transparent text-[#0c343d] font-semibold hover:bg-[#eef3f1]'
                  } min-h-[44px] rounded-[8px] px-[16px] py-[8px] font-jakarta text-[13px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0c343d]`}
                >
                  Bagan 01: Struktur Utama TA 2024
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={strukturSlide === 2}
                  onClick={() => setStrukturSlide(2)}
                  className={`${
                    strukturSlide === 2
                      ? 'bg-[#0c343d] text-[#f8faf9] font-bold'
                      : 'bg-transparent text-[#0c343d] font-semibold hover:bg-[#eef3f1]'
                  } min-h-[44px] rounded-[8px] px-[16px] py-[8px] font-jakarta text-[13px] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0c343d]`}
                >
                  Bagan 02: Susunan Anggota Tim Kerja
                </button>
              </div>
            </div>

            {/* StrukturTimKerjaViewer */}
            <div
              className="bg-white border border-[#c4d5c0] rounded-[14px] w-full p-[16px] sm:p-[22px] flex items-center justify-center min-h-[500px]"
              data-node-id="1:1722"
            >
              <div className="w-full" data-node-id="1:1731">
                <StrukturTimKerjaDiagram slide={strukturSlide} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </LazyRevealSection>
  );
}
