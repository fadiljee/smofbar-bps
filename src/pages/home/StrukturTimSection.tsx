import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LazyRevealSection, StrukturTimKerjaDiagram } from '../../components';

export function StrukturTimSection() {
  const [strukturSlide, setStrukturSlide] = useState<1 | 2>(1);

  return (
    <LazyRevealSection
      id="section-struktur"
      className="bg-[#e7f0e4]"
      skeletonVariant="sage"
      skeletonHeight={680}
      loadDelayMs={380}
    >
      <section
        className="bg-[#e7f0e4] relative shrink-0 w-full"
        data-node-id="1:152"
        data-name="Section 04 / Struktur Tim Kerja (Sage)"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] py-[80px]">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-[28px]" data-node-id="1:153">
            <div className="flex flex-col gap-[8px]">
              <p className="font-fira font-medium text-[#0c343d] text-[12px] tracking-[1px]">
                TATA KELOLA ORGANISASI / BERAKHLAK
              </p>
              <h2 className="font-display font-extrabold text-[#1a454f] text-[length:var(--fs-section)] leading-tight">
                Struktur Tim Kerja BPS Kabupaten Bangka Barat
              </h2>
              <p className="font-jakarta font-normal text-[#354b45] text-[15px]">
                Gunakan tab di bawah ini untuk berpindah antara Bagan Utama dan Susunan Anggota
                Tim Kerja TA 2024.
              </p>
            </div>

            {/* StrukturTimKerjaViewer */}
            <div
              className="bg-white border border-[#c4d5c0] flex flex-col gap-[16px] items-start p-[25px] rounded-[16px] w-full"
              data-node-id="1:1722"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 w-full">
                <div className="flex flex-wrap gap-[10px] items-start">
                  <button
                    onClick={() => setStrukturSlide(1)}
                    className={`${
                      strukturSlide === 1
                        ? 'bg-[#0c343d] text-[#f8faf9] font-bold'
                        : 'bg-[#eef3f1] border border-[#c4d5c0] text-[#0c343d] font-semibold hover:bg-[#e1ebe6]'
                    } min-h-[40px] rounded-[8px] px-[16px] py-[8px] font-jakarta text-[13px] cursor-pointer transition-colors`}
                  >
                    Bagan 01: Struktur Utama TA 2024
                  </button>
                  <button
                    onClick={() => setStrukturSlide(2)}
                    className={`${
                      strukturSlide === 2
                        ? 'bg-[#0c343d] text-[#f8faf9] font-bold'
                        : 'bg-[#eef3f1] border border-[#c4d5c0] text-[#0c343d] font-semibold hover:bg-[#e1ebe6]'
                    } min-h-[40px] rounded-[8px] px-[17px] py-[9px] font-jakarta text-[13px] cursor-pointer transition-colors`}
                  >
                    Bagan 02: Susunan Anggota Tim Kerja
                  </button>
                </div>

                <button
                  onClick={() => setStrukturSlide((prev) => (prev === 1 ? 2 : 1))}
                  className="group bg-[#134f5c] hover:bg-[#186070] min-h-[40px] rounded-[8px] px-[16px] py-[8px] font-jakarta font-semibold text-[#f8faf9] text-[13px] cursor-pointer flex items-center gap-1.5 transition-all"
                >
                  {strukturSlide === 1 ? (
                    <>
                      <span>Lihat Bagan 02</span>
                      <ChevronRight className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
                    </>
                  ) : (
                    <>
                      <ChevronLeft className="size-4 text-[#facc15] transition-transform duration-150 group-hover:-translate-x-0.5" />
                      <span>Lihat Bagan 01</span>
                    </>
                  )}
                </button>
              </div>

              <div
                className="bg-white border border-[#d6e0de] min-h-[514px] rounded-[12px] w-full p-[13px] flex items-center justify-center"
                data-node-id="1:1731"
              >
                <StrukturTimKerjaDiagram slide={strukturSlide} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </LazyRevealSection>
  );
}
