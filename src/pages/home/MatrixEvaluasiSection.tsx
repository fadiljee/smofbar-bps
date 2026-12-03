import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { LazyRevealSection, MatrixCardArtwork } from '../../components';
import { PageId } from '../../types';

interface MatrixEvaluasiSectionProps {
  onNavigate: (page: PageId) => void;
}

export function MatrixEvaluasiSection({ onNavigate }: MatrixEvaluasiSectionProps) {
  return (
    <LazyRevealSection
      id="section-matriks"
      className="bg-white border-y border-[#d6e0de]"
      skeletonVariant="matrix"
      skeletonHeight={680}
      loadDelayMs={380}
    >
      <section
        className="bg-white relative shrink-0 w-full"
        data-node-id="1:108"
        data-name="Section 03 / Featured Matrix & Evaluasi"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] pt-[81px] pb-[73px]">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-[28px]" data-node-id="1:109">
            <div className="flex flex-col gap-[8px]">
              <p className="font-fira font-medium text-[12px] text-[#134f5c] tracking-[1px]">
                DOKUMEN KENDALI OPERASIONAL / SATU SUMBER KEBENARAN
              </p>
              <h2 className="font-display font-extrabold text-[length:var(--fs-section)] text-[#1e2f34] leading-tight">
                Matriks Kegiatan, Beban Kerja &amp; Evaluasi SMOFBAR
              </h2>
            </div>

            {/* Featured (740px) + Stack Split (flex-1) */}
            <div
              className="flex flex-col lg:flex-row gap-[24px] items-stretch w-full lg:min-h-[508px]"
              data-node-id="1:113"
            >
              {/* Lead Card / Matriks Kegiatan 2024 */}
              <div
                className="w-full lg:w-[740px] shrink-0 bg-[#f7f9f8] border border-[#d6e0de] rounded-[16px] p-[25px] flex flex-col gap-[18px] items-start justify-between"
                data-node-id="1:114"
              >
                <div className="border border-[#d6e0de] h-[240px] rounded-[12px] w-full overflow-hidden">
                  <MatrixCardArtwork variant={1} />
                </div>
                <p className="font-fira font-medium text-[11px] text-[#134f5c]">
                  SPREADSHEET UTAMA / SELURUH TIM KERJA BPS BANGKA BARAT
                </p>
                <h3 className="font-jakarta font-extrabold text-[24px] text-[#0e1d21] tracking-[-0.5px]">
                  2024 - Matriks Seluruh Kegiatan BPS Kabupaten Bangka Barat
                </h3>
                <p className="font-jakarta font-normal leading-[23px] text-[15px] text-[#3d5258]">
                  Jadwal induk kegiatan sensus, survei, pengolahan, dan diseminasi lintas fungsi
                  sepanjang tahun anggaran berjalan.
                </p>
                <a
                  href="https://docs.google.com/spreadsheets/d/10-wd-haQVD0eNC7fGLeZn9FlkASmUpQS/edit?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-[#134f5c] hover:bg-[#195f6f] min-h-[46px] rounded-[10px] px-[22px] py-[12px] flex items-center gap-2 font-jakarta font-bold text-[#f8faf9] text-[14px] transition-all"
                  data-node-id="1:119"
                >
                  <span>Buka Spreadsheet Matriks Kegiatan</span>
                  <ArrowUpRight className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              {/* Secondary Stack (5 Col / flex-1) */}
              <div className="flex-1 min-w-0 flex flex-col gap-[20px]" data-node-id="1:121">
                {/* Card / Beban Kerja dan Honor */}
                <div
                  className="bg-[#f7f9f8] border border-[#d6e0de] flex-1 rounded-[16px] p-[23px] flex flex-col items-start justify-between gap-4"
                  data-node-id="1:122"
                >
                  <div className="flex gap-[16px] items-center w-full">
                    <div className="border border-[#d6e0de] h-[110px] w-[148px] rounded-[10px] shrink-0 overflow-hidden">
                      <MatrixCardArtwork variant={2} />
                    </div>
                    <div className="flex flex-col gap-[6px]">
                      <h4 className="font-jakarta font-bold text-[18px] text-[#0e1d21]">
                        Matriks Beban Kerja dan Honor
                      </h4>
                      <p className="font-jakarta font-normal leading-[20px] text-[13px] text-[#3d5258]">
                        Alokasi pekerjaan dan honor seluruh pegawai organik maupun mitra
                        non-organik.
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://docs.google.com/spreadsheets/d/1vGGNUW0auQOJxX_YzSFYIaGaZtG9VOC1/edit?usp=sharing"
                    target="_blank"
                    rel="noreferrer"
                    className="group bg-white hover:bg-[#eef3f1] border border-[#8fa4a8] min-h-[42px] rounded-[8px] w-full px-[17px] py-[11px] flex items-center justify-between font-jakarta font-bold text-[13px] text-[#134f5c] transition-colors"
                  >
                    <span>Buka Matriks Beban Kerja &amp; Honor</span>
                    <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </a>
                </div>

                {/* Card / List to Do SMOFBAR */}
                <div
                  className="bg-[#f7f9f8] border border-[#d6e0de] flex-1 rounded-[16px] p-[23px] flex flex-col items-start justify-between gap-4"
                  data-node-id="1:130"
                >
                  <div className="flex gap-[16px] items-center w-full">
                    <div className="border border-[#d6e0de] h-[110px] w-[148px] rounded-[10px] shrink-0 overflow-hidden">
                      <MatrixCardArtwork variant={3} />
                    </div>
                    <div className="flex flex-col gap-[6px]">
                      <h4 className="font-jakarta font-bold text-[18px] text-[#0e1d21]">
                        List to Do Pengembangan SMOFBAR
                      </h4>
                      <p className="font-jakarta font-normal leading-[20px] text-[13px] text-[#3d5258]">
                        Daftar rencana pengembangan fitur dan pemutakhiran konten menurut fungsi.
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://docs.google.com/spreadsheets/d/1hALuyYQs06pWE80R7jXIAeBVkASHglxm7zgQgbNJH-M/edit?usp=sharing"
                    target="_blank"
                    rel="noreferrer"
                    className="group bg-white hover:bg-[#eef3f1] border border-[#8fa4a8] min-h-[42px] rounded-[8px] w-full px-[17px] py-[11px] flex items-center justify-between font-jakarta font-bold text-[13px] text-[#134f5c] transition-colors"
                  >
                    <span>Buka List to Do SMOFBAR</span>
                    <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Evaluasi & Analisis Banner */}
            <div
              className="bg-[#eef3f1] border border-[#d6e0de] rounded-[16px] w-full px-[29px] py-[23px] flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              data-node-id="1:138"
            >
              <div className="flex gap-[18px] items-center">
                <div className="border border-[#d6e0de] h-[86px] w-[118px] rounded-[10px] shrink-0 overflow-hidden">
                  <MatrixCardArtwork variant={4} />
                </div>
                <div className="flex flex-col gap-[4px]">
                  <h4 className="font-jakarta font-bold text-[18px] text-[#0e1d21]">
                    Evaluasi &amp; Analisis Kepuasan Penggunaan SMOFBAR
                  </h4>
                  <p className="font-jakarta font-normal text-[14px] text-[#3d5258]">
                    Kirim masukan pengembangan portal atau tinjau hasil angket evaluasi 5 dimensi
                    layanan.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-[12px] items-center shrink-0">
                <button
                  onClick={() => onNavigate('12')}
                  className="bg-white hover:bg-[#f7f9f8] border border-[#8fa4a8] min-h-[44px] rounded-[10px] px-[19px] py-[12px] font-jakarta font-bold text-[13px] text-[#0e1d21] cursor-pointer transition-colors"
                >
                  Lihat Analisis Evaluasi (12)
                </button>
                <a
                  href="http://s.bps.go.id/evalsmofbar"
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-[#134f5c] hover:bg-[#195f6f] min-h-[44px] rounded-[10px] px-[18px] py-[11px] flex items-center gap-2 font-jakarta font-bold text-[#f8faf9] text-[13px] transition-all"
                >
                  <span>Isi Form Evaluasi</span>
                  <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            {/* Editorial Quote Callout */}
            <div
              className="bg-[#f7f9f8] border border-[#d6e0de] rounded-[14px] w-full px-[29px] py-[23px] flex flex-col md:flex-row md:items-center justify-between gap-2"
              data-node-id="1:149"
            >
              <p className="font-jakarta font-semibold italic text-[18px] text-[#134f5c]">
                &quot;percuma absen tepat waktu, kalo di jam kerja kosong mulu&quot;
              </p>
              <p className="font-fira font-medium text-[11px] text-[#546a70]">
                PENGINGAT BUDAYA KERJA / BPS KABUPATEN BANGKA BARAT
              </p>
            </div>
          </div>
        </div>
      </section>
    </LazyRevealSection>
  );
}
