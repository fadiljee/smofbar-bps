import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight as ArrowUpRightIcon } from 'lucide-react';
import { MatrixCardArtwork } from '../../components';
import { sanitizeHref } from '../../components/common/ApiStateFeedback';
import { useApiQuery } from '../../hooks';
import { ApiLink, PaginatedResponse } from '../../types';

export interface HomeMatriksCard {
  id: string | number;
  kicker: string;
  title: string;
  description: string;
  url: string;
  buttonLabel: string;
  variant: 1 | 2;
}

export const DEFAULT_HOME_MATRIKS: HomeMatriksCard[] = [
  {
    id: 'default-1',
    kicker: 'Spreadsheet utama · semua tim',
    title: '2024 - Matriks Seluruh Kegiatan BPS Kabupaten Bangka Barat',
    description:
      'Jadwal induk kegiatan sensus, survei, pengolahan, dan diseminasi lintas fungsi sepanjang tahun anggaran berjalan.',
    url: 'https://docs.google.com/spreadsheets/d/10-wd-haQVD0eNC7fGLeZn9FlkASmUpQS/edit?usp=sharing',
    buttonLabel: 'Buka Matriks Kegiatan',
    variant: 1,
  },
  {
    id: 'default-2',
    kicker: 'Distribusi · pegawai & mitra',
    title: 'Matriks Beban Kerja dan Honor',
    description:
      'Alokasi pekerjaan dan honor seluruh pegawai organik maupun mitra non-organik secara transparan dan terukur.',
    url: 'https://docs.google.com/spreadsheets/d/1vGGNUW0auQOJxX_YzSFYIaGaZtG9VOC1/edit?usp=sharing',
    buttonLabel: 'Buka Matriks Beban Kerja & Honor',
    variant: 2,
  },
];

export function MatrixEvaluasiSection() {
  const prefersReduced = useReducedMotion();
  const linksRes = useApiQuery<PaginatedResponse<ApiLink>>(
    '/api/links?section=home_matriks&per_page=20'
  );

  const cards = useMemo<HomeMatriksCard[]>(() => {
    const apiLoaded = linksRes.data !== null && !linksRes.error;
    const rows = (linksRes.data?.data ?? [])
      .filter((item) => item.section === 'home_matriks' && item.is_active !== false)
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

    if (rows.length === 0) {
      return apiLoaded ? [] : DEFAULT_HOME_MATRIKS;
    }

    return rows.map((item, idx) => ({
      id: item.id,
      kicker: item.badge || (idx % 2 === 0 ? 'Spreadsheet utama · semua tim' : 'Distribusi · pegawai & mitra'),
      title: item.title,
      description:
        item.description ||
        'Dokumen kendali operasional dan jadwal kegiatan BPS Kabupaten Bangka Barat.',
      url: sanitizeHref(item.url),
      buttonLabel: `Buka ${item.title.length > 34 ? 'Dokumen Matriks' : item.title}`,
      variant: idx % 2 === 0 ? 1 : 2,
    }));
  }, [linksRes.data, linksRes.error]);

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
            <motion.div
              aria-hidden="true"
              initial={prefersReduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: prefersReduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-[3px] w-16 rounded-full bg-[#0A6E61] dark:bg-[#2DD4BF] origin-left"
            />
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
          {cards.map((card, idx) => (
            <motion.article
              key={card.id}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: prefersReduced ? 0 : 0.32,
                delay: prefersReduced ? 0 : idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="card flex h-full min-w-0 flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-5">
                <div className="rounded-[20px] border border-[#E6E6E6] h-[200px] w-full overflow-hidden bg-[#F5F5F5]">
                  <MatrixCardArtwork variant={card.variant} />
                </div>
                <div className="space-y-2">
                  <p className="label-kartu">{card.kicker}</p>
                  <h3 className="text-[20px] font-semibold text-[#1C1C1C] leading-[1.3]">
                    {card.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#3D3D3D]">
                    {card.description}
                  </p>
                </div>
              </div>
              <div className="mt-auto pt-2">
                <a
                  href={card.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${idx % 2 === 0 ? 'btn-brand' : 'btn-white'} w-full sm:w-auto`}
                >
                  <span>{card.buttonLabel}</span>
                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className={`size-4 ${idx % 2 === 0 ? '' : 'text-[#0A6E61]'}`}
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.blockquote
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: prefersReduced ? 0 : 0.32, delay: prefersReduced ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[28px] bg-white px-6 py-5 shadow-sm ring-1 ring-black/5 flex flex-col md:flex-row md:items-center justify-between gap-3"
          data-node-id="1:149"
        >
          <p className="font-display font-semibold text-[17px] text-[#1C1C1C]">
            &quot;percuma absen tepat waktu, kalo di jam kerja kosong mulu&quot;
          </p>
          <cite className="not-italic chip shrink-0">
            Budaya Kerja · BPS Bangka Barat
          </cite>
        </motion.blockquote>
      </div>
    </section>
  );
}
