import React from 'react';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import { MatrixCardArtwork } from '../../components';

export function MatrixEvaluasiSection() {
  return (
    <section
      id="section-matriks"
      className="py-16 sm:py-24 border-b border-[#E6E6E6] w-full"
      data-node-id="1:108"
      data-name="Section 03 / Matriks Kegiatan & Beban Kerja"
    >
      <div className="container-smofbar flex flex-col gap-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="label-kartu">Dokumen kendali operasional</p>
            <h2
              className="font-display font-bold text-[#1C1C1C] leading-[1.15]"
              style={{ fontSize: 'var(--fs-section)' }}
            >
              Matriks Kegiatan &amp; Beban Kerja
            </h2>
          </div>
          <p className="text-[14px] sm:text-[15px] text-[#3D3D3D] max-w-md leading-relaxed">
            Satu sumber jadwal induk kegiatan sensus, survei, dan alokasi beban kerja pegawai maupun mitra.
          </p>
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch w-full"
          data-node-id="1:113"
        >
          <article
            className="card flex h-full min-w-0 flex-col justify-between gap-5"
            data-node-id="1:114"
          >
            <div className="flex flex-col gap-5">
              <div className="rounded-[20px] border border-[#E6E6E6] h-[200px] w-full overflow-hidden bg-[#F5F5F5]">
                <MatrixCardArtwork variant={1} />
              </div>
              <div className="space-y-2">
                <p className="label-kartu">Spreadsheet utama · seluruh tim</p>
                <h3 className="text-[20px] font-semibold text-[#1C1C1C] leading-[1.3]">
                  2024 - Matriks Seluruh Kegiatan BPS Kabupaten Bangka Barat
                </h3>
                <p className="text-[14px] leading-relaxed text-[#3D3D3D]">
                  Jadwal induk kegiatan sensus, survei, pengolahan, dan diseminasi lintas fungsi
                  sepanjang tahun anggaran berjalan.
                </p>
              </div>
            </div>
            <div className="mt-auto pt-2">
              <a
                href="https://docs.google.com/spreadsheets/d/10-wd-haQVD0eNC7fGLeZn9FlkASmUpQS/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand w-full sm:w-auto"
                data-node-id="1:119"
              >
                <span>Buka Matriks Kegiatan</span>
                <ArrowUpRightIcon aria-hidden="true" className="size-4" />
              </a>
            </div>
          </article>

          <article
            className="card flex h-full min-w-0 flex-col justify-between gap-5"
            data-node-id="1:121"
          >
            <div className="flex flex-col gap-5">
              <div className="rounded-[20px] border border-[#E6E6E6] h-[200px] w-full overflow-hidden bg-[#F5F5F5]">
                <MatrixCardArtwork variant={2} />
              </div>
              <div className="space-y-2">
                <p className="label-kartu">Distribusi tugas · pegawai &amp; mitra</p>
                <h3 className="text-[20px] font-semibold text-[#1C1C1C] leading-[1.3]">
                  Matriks Beban Kerja dan Honor
                </h3>
                <p className="text-[14px] leading-relaxed text-[#3D3D3D]">
                  Alokasi pekerjaan dan honor seluruh pegawai organik maupun mitra non-organik
                  secara transparan dan terukur.
                </p>
              </div>
            </div>
            <div className="mt-auto pt-2">
              <a
                href="https://docs.google.com/spreadsheets/d/1vGGNUW0auQOJxX_YzSFYIaGaZtG9VOC1/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-white w-full sm:w-auto"
              >
                <span>Buka Matriks Beban Kerja &amp; Honor</span>
                <ArrowUpRightIcon aria-hidden="true" className="size-4 text-[#0F9D8A]" />
              </a>
            </div>
          </article>
        </div>

        <blockquote
          className="rounded-[28px] bg-white px-6 py-5 shadow-sm ring-1 ring-black/5 flex flex-col md:flex-row md:items-center justify-between gap-3"
          data-node-id="1:149"
        >
          <p className="font-display font-semibold italic text-[17px] text-[#1C1C1C]">
            &quot;percuma absen tepat waktu, kalo di jam kerja kosong mulu&quot;
          </p>
          <cite className="not-italic chip shrink-0">
            Budaya Kerja · BPS Bangka Barat
          </cite>
        </blockquote>
      </div>
    </section>
  );
}
