import React, { useState } from 'react';
import {
  CheckCircleIcon as CheckCircle2,
  PaperAirplaneIcon as Send,
} from '@heroicons/react/24/outline';
import { ApiErrorCard, ApiLinkButton, ApiLoadingCard, SubpageLayout } from '../../components';
import { formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import { ApiEvaluationPeriod, ApiPageDetail, PageNavigationProps } from '../../types';

const EVALUASI_SECTIONS: Record<string, { kicker: string; title: string }> = {
  skd: {
    kicker: 'SURVEI KEBUTUHAN DATA (SKD)',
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

  const effectivePeriodId = periodId || periods[0]?.id || '';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectivePeriodId) return;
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
      badgeText="BERANDA / MORE / ANALISIS EVALUASI SMOFBAR  |  ANGKET 5 DIMENSI (REST API)"
      title={pageRes.data?.page.title || 'Analisis Evaluasi SMOFBAR'}
      subtitle={
        pageRes.data?.page.subtitle ||
        'Pengisian angket kepuasan 5 dimensi (Akses, Tampilan, Kemudahan, Editing, Fitur) langsung ke backend.'
      }
      {...props}
    >
      {pageRes.error && <ApiErrorCard message={pageRes.error} onRetry={pageRes.refetch} />}

      {!pageRes.loading && !pageRes.error && linkSections.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full">
          {linkSections.map(([sectionKey, items]) => {
            const meta = EVALUASI_SECTIONS[sectionKey] ?? {
              kicker: sectionKey.replace(/_/g, ' ').toUpperCase(),
              title: formatSectionTitle(sectionKey),
            };
            return (
              <div
                key={sectionKey}
                className={`bg-white border border-[#aec3b0] rounded-[14px] p-[25px] flex flex-col gap-[14px] ${
                  linkSections.length === 1 ? 'lg:col-span-2' : ''
                }`}
              >
                <p className="font-fira font-bold text-[#375534] text-[11px] uppercase">
                  {meta.kicker} ({items.length})
                </p>
                <h2 className="font-jakarta font-bold text-[#0f2a1d] text-[20px]">{meta.title}</h2>
                <div className="flex flex-wrap gap-[10px]">
                  {items.map((link) => (
                    <ApiLinkButton key={link.id} link={link} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {periodsRes.loading && <ApiLoadingCard label="Memuat periode evaluasi..." />}
      {periodsRes.error && <ApiErrorCard message={periodsRes.error} onRetry={periodsRes.refetch} />}

      {!periodsRes.loading && !periodsRes.error && (
        <div className="bg-white border border-[#aec3b0] rounded-[14px] p-[25px] flex flex-col gap-5 max-w-3xl">
          <div>
            <p className="font-fira font-bold text-[#375534] text-[11px]">
              FORMULIR ANGKET EVALUASI (1X PER PERIODE PER PEGAWAI)
            </p>
            <h2 className="font-jakarta font-bold text-[#0f2a1d] text-[20px] mt-1">
              Kirim Penilaian Portal SMOFBAR
            </h2>
          </div>

          {submitMsg && (
            <div className="bg-[#e3eed4] border border-[#6b9071] text-[#0f2a1d] rounded-[10px] px-4 py-3 font-jakarta text-[13px] font-semibold flex items-center gap-2">
              <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />
              <span>{submitMsg}</span>
            </div>
          )}

          {submitErr && <ApiErrorCard message={submitErr} />}

          {periods.length === 0 ? (
            <p className="font-jakarta text-[13.5px] text-[#375534]">
              Belum ada periode evaluasi aktif.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="eval-period" className="font-jakarta font-bold text-[12.5px] text-[#0f2a1d]">
                  Periode Evaluasi
                </label>
                <select
                  id="eval-period"
                  value={effectivePeriodId}
                  onChange={(e) => setPeriodId(Number(e.target.value))}
                  className="min-h-[44px] bg-[#f5f8f1] border border-[#aec3b0] rounded-[8px] px-3 font-jakarta text-[13px] text-[#0f2a1d]"
                >
                  {periods.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (TA {p.year})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DIMENSIONS.map((dim) => (
                  <div
                    key={dim.key}
                    className="bg-[#f5f8f1] border border-[#aec3b0] rounded-[10px] p-3.5 flex flex-col gap-2"
                  >
                    <span className="font-jakarta font-bold text-[12.5px] text-[#0f2a1d]">
                      {dim.label}
                    </span>
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setScores((prev) => ({ ...prev, [dim.key]: val }))}
                          className={`min-h-[36px] flex-1 rounded-[6px] font-fira font-bold text-[12px] ${
                            scores[dim.key] === val
                              ? 'bg-[#0f2a1d] text-[#aec3b0]'
                              : 'bg-white border border-[#aec3b0] text-[#0f2a1d]'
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
                <label htmlFor="eval-comment" className="font-jakarta font-bold text-[12.5px] text-[#0f2a1d]">
                  Saran &amp; Masukan (Opsional)
                </label>
                <textarea
                  id="eval-comment"
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tuliskan masukan pengembangan portal SMOFBAR..."
                  className="bg-[#f5f8f1] border border-[#aec3b0] rounded-[8px] p-3 font-jakarta text-[13px] text-[#0f2a1d]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="self-start bg-[#375534] hover:bg-[#0f2a1d] disabled:opacity-60 text-white min-h-[44px] px-5 rounded-[8px] font-jakarta font-bold text-[13.5px] inline-flex items-center gap-2"
              >
                <Send aria-hidden="true" className="size-4 text-[#aec3b0]" />
                <span>{submitting ? 'Mengirim...' : 'Kirim Angket Evaluasi'}</span>
              </button>
            </form>
          )}
        </div>
      )}
    </SubpageLayout>
  );
}
