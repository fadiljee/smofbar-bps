import React, { useState } from 'react';
import {
  CheckCircleIcon as CheckCircle2,
  PaperAirplaneIcon as Send,
} from '@heroicons/react/24/outline';
import {
  ApiErrorCard,
  ApiLinkButton,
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
        'Pengisian angket kepuasan 5 dimensi (Akses, Tampilan, Kemudahan, Editing, Fitur) langsung ke backend.'
      }
      {...props}
    >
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
        <article className="card flex flex-col gap-5 max-w-3xl">
          <div className="border-b border-[#E6E6E6] pb-4">
            <p className="label-kartu">Formulir angket evaluasi (1x per periode per pegawai)</p>
            <h2 className="text-[20px] font-semibold text-[#1C1C1C] mt-1">
              Kirim Penilaian Portal SMOFBAR
            </h2>
          </div>

          {submitMsg && (
            <div className="rounded-2xl bg-[#D6F5DC] text-[#2E9E4F] px-4 py-3 text-[13.5px] font-semibold flex items-center gap-2">
              <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />
              <span>{submitMsg}</span>
            </div>
          )}

          {submitErr && <ApiErrorCard message={submitErr} />}

          {periods.length === 0 ? (
            <p className="text-[14px] text-[#3D3D3D]">Belum ada periode evaluasi aktif.</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="eval-period" className="text-[13px] font-medium text-[#3D3D3D]">
                    Periode Evaluasi
                  </label>
                  {selectedPeriod && (
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        hasSubmitted
                          ? 'bg-[#D6F5DC] text-[#2E9E4F]'
                          : isPeriodOpen
                          ? 'bg-[#DDF1EC] text-[#0A6E61]'
                          : 'bg-[#F0F0F0] text-[#6B6B6B]'
                      }`}
                    >
                      {hasSubmitted ? 'Sudah Mengisi' : isPeriodOpen ? 'Sedang Dibuka' : 'Periode Ditutup'}
                    </span>
                  )}
                </div>
                <select
                  id="eval-period"
                  value={effectivePeriodId}
                  onChange={(e) => {
                    setPeriodId(Number(e.target.value));
                    setSubmitErr(null);
                    setSubmitMsg(null);
                  }}
                  className="h-11 rounded-xl bg-[#F5F5F5] px-4 text-[14px] text-[#1C1C1C] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0F9D8A] focus:bg-white focus:outline-none transition"
                >
                  {periods.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (TA {p.year}){p.has_submitted ? ' · Sudah Diisi' : p.is_open === false ? ' · Ditutup' : ''}
                    </option>
                  ))}
                </select>
              </div>

              {hasSubmitted ? (
                <div className="rounded-2xl bg-[#D6F5DC]/80 text-[#1E7A3A] px-4 py-4 text-[13.5px] font-medium flex items-center gap-2.5">
                  <CheckCircle2 aria-hidden="true" className="size-5 shrink-0" />
                  <span>
                    Anda sudah mengisi evaluasi untuk periode <strong>{selectedPeriod?.name}</strong>. Terima kasih atas partisipasi Anda!
                  </span>
                </div>
              ) : !isPeriodOpen ? (
                <div className="rounded-2xl bg-[#F5F5F5] text-[#595959] px-4 py-4 text-[13.5px] font-medium">
                  Periode evaluasi <strong>{selectedPeriod?.name}</strong> sedang tidak dibuka untuk pengisian.
                </div>
              ) : (
                <>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {DIMENSIONS.map((dim) => (
                  <div
                    key={dim.key}
                    className="rounded-[20px] bg-[#F5F5F5] p-4 ring-1 ring-black/5 flex flex-col gap-2.5"
                  >
                    <span className="text-[13px] font-semibold text-[#1C1C1C]">{dim.label}</span>
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setScores((prev) => ({ ...prev, [dim.key]: val }))}
                          className={`min-h-9 flex-1 rounded-xl font-semibold text-[13px] tabular-nums transition ${
                            scores[dim.key] === val
                              ? 'bg-[#4DB6AC] text-white shadow-xs'
                              : 'bg-white text-[#3D3D3D] ring-1 ring-black/5 hover:bg-[#DDF1EC] hover:text-[#0F9D8A]'
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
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
                  className="rounded-xl bg-[#F5F5F5] p-3.5 text-[14px] text-[#1C1C1C] placeholder:text-[#6B6B6B] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0F9D8A] focus:bg-white focus:outline-none transition"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-brand self-start h-11 px-6 disabled:opacity-60"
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
