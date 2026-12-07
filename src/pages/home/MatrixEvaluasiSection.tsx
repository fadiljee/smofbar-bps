import React from 'react';
import { ArrowUpRightIcon as ArrowUpRight } from '@heroicons/react/24/outline';
import { LazyRevealSection, MatrixCardArtwork } from '../../components';

export function MatrixEvaluasiSection() {
  return (
    <LazyRevealSection
      id="section-matriks"
      className="bg-white border-y border-[#aecdcb]"
      skeletonVariant="matrix"
      skeletonHeight={540}
      loadDelayMs={320}
    >
      <section
        className="bg-white relative shrink-0 w-full"
        data-node-id="1:108"
        data-name="Section 03 / Featured Matrix & Beban Kerja"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[72px] py-[64px] sm:py-[80px]">
          <div className="flex flex-col gap-8" data-node-id="1:109">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="font-fira font-medium text-[11px] text-[#4b6b75] tracking-[0.08em]">
                  DOKUMEN KENDALI OPERASIONAL
                </p>
                <h2 className="font-display font-medium text-[length:var(--fs-section)] text-[#2f4550] leading-[1.1]">
                  Matriks Kegiatan &amp; Beban Kerja
                </h2>
              </div>
              <p className="font-jakarta text-[14px] text-[#4b6b75] max-w-md">
                Satu sumber kebenaran jadwal induk kegiatan sensus, survei, dan alokasi beban kerja
                pegawai maupun mitra.
              </p>
            </div>

            {/* Asymmetric 12-Col Grid */}
            <div
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch w-full"
              data-node-id="1:113"
            >
              {/* Lead Card (7 cols) */}
              <div
                className="lg:col-span-7 bg-[#f5f6ef] border border-[#aecdcb] rounded-[24px] p-6 flex flex-col gap-5 items-start justify-between"
                data-node-id="1:114"
              >
                <div className="w-full flex flex-col gap-5">
                  <div className="border border-[#aecdcb] h-[210px] rounded-[18px] w-full overflow-hidden">
                    <MatrixCardArtwork variant={1} />
                  </div>
                  <div className="space-y-2">
                    <p className="font-fira font-medium text-[11px] text-[#4b6b75]">
                      SPREADSHEET UTAMA • SELURUH TIM KERJA
                    </p>
                    <h3 className="font-display font-semibold text-[22px] sm:text-[24px] text-[#2f4550] leading-snug">
                      2024 - Matriks Seluruh Kegiatan BPS Kabupaten Bangka Barat
                    </h3>
                    <p className="font-jakarta text-[14.5px] leading-[1.6] text-[#4b6b75]">
                      Jadwal induk kegiatan sensus, survei, pengolahan, dan diseminasi lintas
                      fungsi sepanjang tahun anggaran berjalan.
                    </p>
                  </div>
                </div>
                <a
                  href="https://docs.google.com/spreadsheets/d/10-wd-haQVD0eNC7fGLeZn9FlkASmUpQS/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-[#2f4550] hover:bg-[#4b6b75] min-h-[46px] rounded-full pl-5 pr-2 py-2 inline-flex items-center gap-3 font-jakarta font-medium text-[#dceae2] text-[13.5px] transition-colors"
                  data-node-id="1:119"
                >
                  <span>Buka Spreadsheet Matriks Kegiatan</span>
                  <span className="size-8 rounded-full bg-[#aecdcb] text-[#2f4550] flex items-center justify-center transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </a>
              </div>

              {/* Secondary Card (5 cols) */}
              <div
                className="lg:col-span-5 bg-[#f5f6ef] border border-[#aecdcb] rounded-[24px] p-6 flex flex-col gap-5 items-start justify-between"
                data-node-id="1:121"
              >
                <div className="w-full flex flex-col gap-5">
                  <div className="border border-[#aecdcb] h-[210px] rounded-[18px] w-full overflow-hidden">
                    <MatrixCardArtwork variant={2} />
                  </div>
                  <div className="space-y-2">
                    <p className="font-fira font-medium text-[11px] text-[#4b6b75]">
                      DISTRIBUSI TUGAS • PEGAWAI &amp; MITRA
                    </p>
                    <h3 className="font-display font-semibold text-[22px] sm:text-[24px] text-[#2f4550] leading-snug">
                      Matriks Beban Kerja dan Honor
                    </h3>
                    <p className="font-jakarta text-[14.5px] leading-[1.6] text-[#4b6b75]">
                      Alokasi pekerjaan dan honor seluruh pegawai organik maupun mitra non-organik.
                    </p>
                  </div>
                </div>
                <a
                  href="https://docs.google.com/spreadsheets/d/1vGGNUW0auQOJxX_YzSFYIaGaZtG9VOC1/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white hover:bg-[#2f4550] border border-[#aecdcb] hover:border-[#2f4550] min-h-[46px] rounded-full w-full pl-5 pr-2 py-2 flex items-center justify-between font-jakarta font-medium text-[13.5px] text-[#2f4550] hover:text-[#dceae2] transition-colors"
                >
                  <span>Buka Matriks Beban Kerja &amp; Honor</span>
                  <span className="size-8 rounded-full bg-[#dceae2] group-hover:bg-[#aecdcb] text-[#2f4550] flex items-center justify-center transition-colors">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>

            {/* Editorial Quote Callout */}
            <blockquote
              className="bg-[#dceae2] border border-[#aecdcb] rounded-[20px] w-full px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-3"
              data-node-id="1:149"
            >
              <p className="font-display font-medium italic text-[17px] sm:text-[18px] text-[#2f4550]">
                &quot;percuma absen tepat waktu, kalo di jam kerja kosong mulu&quot;
              </p>
              <cite className="not-italic font-fira font-medium text-[11px] text-[#4b6b75] shrink-0">
                PENGINGAT BUDAYA KERJA • BPS BANGKA BARAT
              </cite>
            </blockquote>
          </div>
        </div>
      </section>
    </LazyRevealSection>
  );
}
