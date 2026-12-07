import React from 'react';
import { LazyRevealSection, MatrixCardArtwork } from '../../components';
import { ArrowButton } from '../../components/ui/ArrowButton';
import { Eyebrow, SectionHeading } from '../../components/ui/Eyebrow';

export function MatrixEvaluasiSection() {
  return (
    <LazyRevealSection
      id="section-matriks"
      className="bg-white border-y border-[#E4E1DA]"
      skeletonVariant="matrix"
      skeletonHeight={540}
      loadDelayMs={320}
    >
      <section
        className="bg-white relative shrink-0 w-full"
        data-node-id="1:108"
        data-name="Section 03 / Featured Matrix & Beban Kerja"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="flex flex-col gap-8" data-node-id="1:109">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <SectionHeading
                eyebrow="DOKUMEN KENDALI OPERASIONAL"
                title="Matriks Kegiatan & Beban Kerja"
              />
              <p className="font-jakarta text-[14px] text-[#6A6A64] max-w-md leading-relaxed">
                Satu sumber kebenaran jadwal induk kegiatan sensus, survei, dan alokasi beban kerja
                pegawai maupun mitra.
              </p>
            </div>

            <div
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch w-full"
              data-node-id="1:113"
            >
              <div
                className="lg:col-span-7 bg-[#F6F3EE] border border-[#E4E1DA] rounded-[var(--radius-lg)] p-6 flex flex-col gap-5 items-start justify-between"
                data-node-id="1:114"
              >
                <div className="w-full flex flex-col gap-5">
                  <div className="border border-[#E4E1DA] h-[210px] rounded-[var(--radius-md)] w-full overflow-hidden grayscale contrast-105">
                    <MatrixCardArtwork variant={1} />
                  </div>
                  <div className="space-y-2">
                    <Eyebrow>SPREADSHEET UTAMA · SELURUH TIM KERJA</Eyebrow>
                    <h3 className="font-display font-medium text-[22px] sm:text-[24px] text-[#141414] leading-snug">
                      2024 - Matriks Seluruh Kegiatan BPS Kabupaten Bangka Barat
                    </h3>
                    <p className="font-jakarta text-[14.5px] leading-[1.6] text-[#6A6A64]">
                      Jadwal induk kegiatan sensus, survei, pengolahan, dan diseminasi lintas
                      fungsi sepanjang tahun anggaran berjalan.
                    </p>
                  </div>
                </div>
                <ArrowButton
                  variant="solid"
                  href="https://docs.google.com/spreadsheets/d/10-wd-haQVD0eNC7fGLeZn9FlkASmUpQS/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-node-id="1:119"
                >
                  Buka Spreadsheet Matriks Kegiatan
                </ArrowButton>
              </div>

              <div
                className="lg:col-span-5 bg-[#F6F3EE] border border-[#E4E1DA] rounded-[var(--radius-lg)] p-6 flex flex-col gap-5 items-start justify-between"
                data-node-id="1:121"
              >
                <div className="w-full flex flex-col gap-5">
                  <div className="border border-[#E4E1DA] h-[210px] rounded-[var(--radius-md)] w-full overflow-hidden grayscale contrast-105">
                    <MatrixCardArtwork variant={2} />
                  </div>
                  <div className="space-y-2">
                    <Eyebrow>DISTRIBUSI TUGAS · PEGAWAI &amp; MITRA</Eyebrow>
                    <h3 className="font-display font-medium text-[22px] sm:text-[24px] text-[#141414] leading-snug">
                      Matriks Beban Kerja dan Honor
                    </h3>
                    <p className="font-jakarta text-[14.5px] leading-[1.6] text-[#6A6A64]">
                      Alokasi pekerjaan dan honor seluruh pegawai organik maupun mitra non-organik.
                    </p>
                  </div>
                </div>
                <ArrowButton
                  variant="outline"
                  fullWidth
                  href="https://docs.google.com/spreadsheets/d/1vGGNUW0auQOJxX_YzSFYIaGaZtG9VOC1/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Buka Matriks Beban Kerja &amp; Honor
                </ArrowButton>
              </div>
            </div>

            <blockquote
              className="bg-[#EBFA9C] border border-[#E4E1DA] rounded-[var(--radius-md)] w-full px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-3"
              data-node-id="1:149"
            >
              <p className="font-display font-medium italic text-[17px] sm:text-[18px] text-[#141414]">
                &quot;percuma absen tepat waktu, kalo di jam kerja kosong mulu&quot;
              </p>
              <cite className="not-italic font-fira font-medium text-[11px] text-[#141414] shrink-0">
                PENGINGAT BUDAYA KERJA · BPS BANGKA BARAT
              </cite>
            </blockquote>
          </div>
        </div>
      </section>
    </LazyRevealSection>
  );
}
