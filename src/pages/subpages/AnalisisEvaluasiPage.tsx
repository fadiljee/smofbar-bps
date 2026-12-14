import React, { useState } from 'react';
import {
  CalendarDaysIcon,
  CheckCircleIcon as CheckCircle2,
  ChevronDownIcon,
  LockClosedIcon,
  PaperAirplaneIcon as Send,
} from '@heroicons/react/24/outline';
import {
  ApiErrorCard,
  ApiLinkButton,
  CardGridSkeleton,
  EvaluationFormSkeleton,
  SubpageLayout,
} from '../../components';
import { formatSectionTitle } from '../../data/teamCards';
import { clearApiQueryCache, useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import { ApiEvaluationPeriod, ApiPageDetail, PageNavigationProps } from '../../types';

const EVALUASI_SECTIONS: Record<string, { kicker: string; title: string }> = {
  skd: {
    kicker: 'Survei Kebutuhan Data (SKD)',
    title: 'Dashboard SKD',
  },
};

const DIMENSIONS = [
  { key: 'access', label: 'Kemudahan Akses Portal' },
  { key: 'display', label: 'Tampilan & Kerapian Antarmuka' },
  { key: 'ease', label: 'Kemudahan Penggunaan' },
  { key: 'editing', label: 'Kemudahan Pemutakhiran Data' },
  { key: 'features', label: 'Kelengkapan Fitur Kerja' },
] as const;

export function AnalisisEvaluasiPage(props: PageNavigationProps) {
  const pageRes = useApiQuery<ApiPageDetail>('/api/pages/analisis-evaluasi');
  const periodsRes = useApiQuery<{ data: ApiEvaluationPeriod[] }>('/api/evaluations/periods');
  const periods = periodsRes.data?.data ?? [];
  const linksBySection = pageRes.data?.links ?? {};
  const linkSections = Object.entries(linksBySection).filter(([, items]) => items.length > 0);

  const [periodId, setPeriodId] = useState<number | ''>('');
  const [scores, setScores] = useState<Record<string, number>>({
    access: 5,
    display: 5,
    ease: 5,
    editing: 5,
    features: 5,
  });
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState<string | null>(null);
  const [submitErr, setSubmitErr] = useState<string | null>(null);

  const defaultPeriod = periods.find((p) => p.is_open) ?? periods[0];
  const effectivePeriodId = periodId || defaultPeriod?.id || '';
  const selectedPeriod = periods.find((p) => p.id === Number(effectivePeriodId)) ?? null;
  const isPeriodOpen = selectedPeriod ? selectedPeriod.is_open !== false : false;
  const hasSubmitted = Boolean(selectedPeriod?.has_submitted);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectivePeriodId || !isPeriodOpen || hasSubmitted) return;
    setSubmitting(true);
    setSubmitMsg(null);
    setSubmitErr(null);
    try {
      await api('/api/evaluations', {
        method: 'POST',
        body: JSON.stringify({
          evaluation_period_id: Number(effectivePeriodId),
          access: scores.access,
          display: scores.display,
          ease: scores.ease,
          editing: scores.editing,
          features: scores.features,
          comment: comment.trim() || null,
        }),
      });
      clearApiQueryCache();
      periodsRes.refetch();
      setSubmitMsg('Terima kasih! Jawaban angket evaluasi Anda telah tersimpan.');
      setComment('');
    } catch (err) {
      setSubmitErr(extractErrorMessage(err, 'Gagal mengirim angket evaluasi.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SubpageLayout
      pageId="14"
      badgeText="Analisis Evaluasi SMOFBAR · Angket 5 Dimensi"
      title={pageRes.data?.page.title || 'Analisis Evaluasi SMOFBAR'}
      subtitle={
        pageRes.data?.page.subtitle ||
        'Pengisian angket kepuasan 5 dimensi (Akses, Tampilan, Kemudahan, Pemutakhiran Data, Fitur) untuk peningkatan kualitas layanan portal SMOFBAR.'
      }
      {...props}
    >
      {pageRes.loading && <CardGridSkeleton count={1} cols={1} pills={2} />}
      {pageRes.error && <ApiErrorCard message={pageRes.error} onRetry={pageRes.refetch} />}

      {!pageRes.loading && !pageRes.error && linkSections.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {linkSections.map(([sectionKey, items]) => {
            const meta = EVALUASI_SECTIONS[sectionKey] ?? {
              kicker: sectionKey.replace(/_/g, ' '),
              title: formatSectionTitle(sectionKey),
            };
            return (
              <article
                key={sectionKey}
                className={`card flex flex-col gap-4 h-full min-w-0 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] transition-shadow ${
                  linkSections.length === 1 ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="label-kartu">{meta.kicker}</p>
                  <span className="chip tabular-nums">{items.length} tautan</span>
                </div>
                <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C]">
                  {meta.title}
                </h2>
                <div className="mt-auto pt-2 flex flex-wrap gap-2.5">
                  {items.map((link) => (
                    <ApiLinkButton key={link.id} link={link} variant="sunken" />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {periodsRes.loading && <EvaluationFormSkeleton />}
      {periodsRes.error && <ApiErrorCard message={periodsRes.error} onRetry={periodsRes.refetch} />}

      {!periodsRes.loading && !periodsRes.error && (
        <article className="card flex flex-col gap-6 max-w-3xl w-full">
          <div className="border-b border-[#E6E6E6] pb-4 space-y-1">
            <p className="label-kartu">Formulir angket evaluasi · 1x per periode per pegawai</p>
            <h2 className="text-[21px] font-semibold tracking-tight text-[#1C1C1C]">
              Kirim Penilaian Portal SMOFBAR
            </h2>
          </div>

          {submitMsg && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl bg-[#DDF1EC] text-[#0A6E61] ring-1 ring-[#0A6E61]/20 px-4 py-3 text-[13.5px] font-semibold flex items-center gap-2.5"
            >
              <CheckCircle2 aria-hidden="true" className="size-4.5 shrink-0" />
              <span>{submitMsg}</span>
            </div>
          )}

          {submitErr && <ApiErrorCard message={submitErr} />}

          {periods.length === 0 ? (
            <div className="rounded-2xl bg-[#F5F5F5] px-5 py-6 text-center text-[13.5px] text-[#6B6B6B]">
              Belum ada periode evaluasi aktif saat ini.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Pemilih Periode Evaluasi */}
              <div className="flex flex-col gap-2">
                {periods.length <= 4 ? (
                  <>
                    <span
                      id="eval-period-label"
                      className="text-[12px] font-semibold uppercase tracking-wide text-[#6B6B6B]"
                    >
                      Periode Evaluasi
                    </span>
                    <div
                      role="radiogroup"
                      aria-labelledby="eval-period-label"
                      className={`grid grid-cols-1 ${
                        periods.length > 1 ? 'sm:grid-cols-2' : ''
                      } gap-2.5`}
                    >
                      {periods.map((p) => {
                        const active = p.id === effectivePeriodId;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => {
                              setPeriodId(p.id);
                              setSubmitErr(null);
                              setSubmitMsg(null);
                            }}
                            className={`group rounded-2xl px-4 py-3 min-h-[56px] text-left transition-all flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61] focus-visible:ring-offset-2 ${
                              active
                                ? 'bg-[#DDF1EC]/65 ring-2 ring-[#0A6E61] text-[#1C1C1C]'
                                : 'bg-[#F5F5F5] hover:bg-[#EFEFEF] ring-1 ring-black/6 text-[#3D3D3D]'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`size-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                  active
                                    ? 'bg-[#0A6E61] text-white'
                                    : 'bg-white text-[#6B6B6B] ring-1 ring-black/8'
                                }`}
                              >
                                <CalendarDaysIcon aria-hidden="true" className="size-4.5" />
                              </span>
                              <div className="min-w-0">
                                <p className="text-[13.5px] font-semibold text-[#1C1C1C] truncate">
                                  {p.name}
                                </p>
                                <p className="text-[11.5px] text-[#6B6B6B] tabular-nums">
                                  Tahun Anggaran {p.year}
                                </p>
                              </div>
                            </div>
                            <span
                              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                                p.has_submitted
                                  ? 'bg-white text-[#0A6E61] ring-1 ring-[#0A6E61]/25'
                                  : p.is_open === false
                                  ? 'bg-white text-[#6B6B6B] ring-1 ring-black/8'
                                  : 'bg-[#DDF1EC] text-[#0A6E61]'
                              }`}
                            >
                              {p.has_submitted ? 'Sudah Diisi' : p.is_open === false ? 'Ditutup' : 'Dibuka'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <>
                    <label
                      htmlFor="eval-period"
                      className="text-[12px] font-semibold uppercase tracking-wide text-[#6B6B6B]"
                    >
                      Periode Evaluasi
                    </label>
                    <div className="relative">
                      <select
                        id="eval-period"
                        value={effectivePeriodId}
                        onChange={(e) => {
                          setPeriodId(Number(e.target.value));
                          setSubmitErr(null);
                          setSubmitMsg(null);
                        }}
                        className="w-full appearance-none h-11 rounded-xl bg-[#F5F5F5] pl-4 pr-10 text-[14px] font-medium text-[#1C1C1C] ring-1 ring-[#E6E6E6] focus-visible:ring-2 focus-visible:ring-[#0A6E61] focus-visible:bg-white focus-visible:outline-none transition cursor-pointer"
                      >
                        {periods.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} (TA {p.year})
                            {p.has_submitted ? ' · Sudah Diisi' : p.is_open === false ? ' · Ditutup' : ''}
                          </option>
                        ))}
                      </select>
                      <ChevronDownIcon
                        aria-hidden="true"
                        className="pointer-events-none size-4 text-[#6B6B6B] absolute right-3.5 top-1/2 -translate-y-1/2"
                      />
                    </div>
                  </>
                )}
              </div>

              {hasSubmitted ? (
                <div className="rounded-[22px] bg-[#DDF1EC]/55 border border-[#0A6E61]/25 p-5 flex items-start gap-4">
                  <span className="size-10 rounded-2xl bg-[#0A6E61] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <CheckCircle2 aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0 space-y-1">
                    <p className="text-[14.5px] font-semibold text-[#1C1C1C]">
                      Penilaian Anda Sudah Tercatat
                    </p>
                    <p className="text-[13px] text-[#3D3D3D] leading-relaxed">
                      Anda telah mengisi angket evaluasi untuk periode{' '}
                      <strong className="font-semibold text-[#0A6E61]">{selectedPeriod?.name}</strong>.
                      Terima kasih atas partisipasi Anda dalam pengembangan portal SMOFBAR.
                    </p>
                  </div>
                </div>
              ) : !isPeriodOpen ? (
                <div className="rounded-[22px] bg-[#F5F5F5] border border-[#E6E6E6] p-5 flex items-start gap-4">
                  <span className="size-10 rounded-2xl bg-white text-[#6B6B6B] ring-1 ring-black/6 flex items-center justify-center shrink-0">
                    <LockClosedIcon aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0 space-y-1">
                    <p className="text-[14.5px] font-semibold text-[#1C1C1C]">
                      Periode Pengisian Ditutup
                    </p>
                    <p className="text-[13px] text-[#6B6B6B] leading-relaxed">
                      Periode evaluasi <strong className="text-[#3D3D3D]">{selectedPeriod?.name}</strong>{' '}
                      sedang tidak dibuka untuk pengisian baru.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[12px] font-semibold uppercase tracking-wide text-[#6B6B6B]">
                        Penilaian 5 Dimensi Layanan
                      </span>
                      <span className="text-[11.5px] text-[#6B6B6B]">
                        Skala 1 (Sangat Kurang) hingga 5 (Sangat Baik)
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {DIMENSIONS.map((dim) => (
                        <div
                          key={dim.key}
                          className="rounded-[20px] bg-[#F5F5F5] p-4 ring-1 ring-black/5 flex flex-col gap-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              id={`dim-label-${dim.key}`}
                              className="text-[13px] font-semibold text-[#1C1C1C]"
                            >
                              {dim.label}
                            </span>
                            <span className="text-[11.5px] font-semibold text-[#0A6E61] tabular-nums">
                              {scores[dim.key]} / 5
                            </span>
                          </div>
                          <div
                            role="radiogroup"
                            aria-labelledby={`dim-label-${dim.key}`}
                            className="flex gap-1.5"
                          >
                            {[1, 2, 3, 4, 5].map((val) => {
                              const selected = scores[dim.key] === val;
                              return (
                                <button
                                  key={val}
                                  type="button"
                                  role="radio"
                                  aria-checked={selected}
                                  aria-label={`${dim.label}: nilai ${val} dari 5`}
                                  onClick={() => setScores((prev) => ({ ...prev, [dim.key]: val }))}
                                  className={`min-h-11 flex-1 rounded-xl font-semibold text-[13px] tabular-nums transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61] focus-visible:ring-offset-1 ${
                                    selected
                                      ? 'bg-[#0A6E61] text-white shadow-xs'
                                      : 'bg-white text-[#3D3D3D] ring-1 ring-black/8 hover:bg-[#DDF1EC] hover:text-[#0A6E61]'
                                  }`}
                                >
                                  {val}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="eval-comment" className="text-[13px] font-medium text-[#3D3D3D]">
                      Saran &amp; Masukan (Opsional)
                    </label>
                    <textarea
                      id="eval-comment"
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Tuliskan masukan pengembangan portal SMOFBAR..."
                      className="rounded-2xl bg-[#F5F5F5] p-3.5 text-[14px] text-[#1C1C1C] placeholder:text-[#6B6B6B] ring-1 ring-[#E6E6E6] focus-visible:ring-2 focus-visible:ring-[#0A6E61] focus-visible:bg-white focus-visible:outline-none transition"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-brand self-start h-11 px-6 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <Send aria-hidden="true" className="size-4" />
                    <span>{submitting ? 'Mengirim...' : 'Kirim Angket Evaluasi'}</span>
                  </button>
                </>
              )}
            </form>
          )}
        </article>
      )}
    </SubpageLayout>
  );
}
