import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight as ArrowUpRightIcon } from 'lucide-react';
import { ApiErrorCard, MatrixCardArtwork } from '../../components';
import { CardGridSkeleton } from '../../components/common/PageSkeletons';
import { useApiQuery } from '../../hooks';
import { isValidActionHref, safeHref } from '../../lib/utils';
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

const currentYear = new Date().getFullYear();

export const DEFAULT_HOME_MATRIKS: HomeMatriksCard[] = [
  {
    id: 'default-1',
    kicker: 'Spreadsheet utama · semua tim',
    title: `${currentYear} - Matriks Seluruh Kegiatan BPS Kabupaten Bangka Barat`,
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
    if (!linksRes.data) return [];
    const rows = (linksRes.data.data ?? [])
      .filter((item) => item.section === 'home_matriks' && item.is_active !== false)
      .toSorted((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

    return rows.map((item, idx) => ({
      id: item.id,
      kicker: item.badge || (idx % 2 === 0 ? 'Spreadsheet utama · semua tim' : 'Distribusi · pegawai & mitra'),
      title: item.title,
      description:
        item.description ||
        'Dokumen kendali operasional dan jadwal kegiatan BPS Kabupaten Bangka Barat.',
      url: safeHref(item.url),
      buttonLabel: `Buka ${item.title.length > 34 ? 'Dokumen Matriks' : item.title}`,
      variant: idx % 2 === 0 ? 1 : 2,
    }));
  }, [linksRes.data]);

  return (
    <section
      id="section-matriks"
      className="py-12 sm:py-16 border-b border-[#DCE5F0] w-full"
    >
      <div className="container-smofbar flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <p className="label-kartu">Dokumen kendali operasional</p>
            <h2
              className="font-display font-semibold text-[#0F172A] leading-[1.15]"
              style={{ fontSize: 'clamp(1.5rem, 1.8vw + 0.85rem, 2rem)' }}
            >
              Matriks Kegiatan &amp; Beban Kerja
            </h2>
          </div>
          <p className="text-[14px] text-[#526075] max-w-md leading-relaxed">
            Satu sumber jadwal induk kegiatan sensus, survei, dan alokasi beban kerja pegawai maupun mitra
          </p>
        </div>

        {linksRes.error ? (
          <ApiErrorCard
            message="Gagal memuat tautan matriks kegiatan dari server."
            onRetry={linksRes.refetch}
          />
        ) : linksRes.loading && !linksRes.data ? (
          <CardGridSkeleton count={2} cols={2} pills={1} />
        ) : cards.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-[#C5D1E0] bg-white p-8 text-center">
            <p className="text-[14px] font-semibold text-[#0F172A]">
              Belum ada dokumen matriks aktif
            </p>
            <p className="text-[13px] text-[#526075] mt-1">
              Tambahkan tautan matriks kegiatan melalui panel Admin Super bagian Matriks Kegiatan.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch w-full">
            {cards.map((card, idx) => {
              const validLink = isValidActionHref(card.url);
              return (
                <motion.article
                  key={card.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.24,
                    delay: prefersReduced ? 0 : idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="card flex h-full min-w-0 flex-col justify-between gap-4 border border-[#DCE5F0]"
                >
                  <div className="flex flex-col gap-4">
                    <div className="rounded-[12px] border border-[#DCE5F0] min-h-[180px] w-full overflow-hidden bg-[#F4F7FB]">
                      <MatrixCardArtwork variant={card.variant} />
                    </div>
                    <div className="space-y-1.5">
                      <p className="label-kartu">{card.kicker}</p>
                      <h3 className="text-[18px] font-semibold text-[#0F172A] leading-[1.3]">
                        {card.title}
                      </h3>
                      <p className="text-[14px] leading-relaxed text-[#526075]">
                        {card.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-auto pt-1">
                    {validLink ? (
                      <a
                        href={card.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${idx % 2 === 0 ? 'btn-brand' : 'btn-white'} w-full sm:w-auto min-h-11`}
                      >
                        <span>{card.buttonLabel}</span>
                        <ArrowUpRightIcon
                          aria-hidden="true"
                          className={`size-4 ${idx % 2 === 0 ? '' : 'text-[#0A58CA]'}`}
                        />
                      </a>
                    ) : (
                      <span
                        aria-disabled="true"
                        className="btn-white w-full sm:w-auto min-h-11 opacity-60 cursor-not-allowed"
                      >
                        Tautan belum tersedia
                      </span>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        <blockquote className="rounded-[20px] bg-white px-5 py-4 border border-[#DCE5F0] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <p className="font-display font-semibold text-[16px] text-[#0F172A]">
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
