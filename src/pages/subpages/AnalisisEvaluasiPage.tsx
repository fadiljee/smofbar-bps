import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { ApiErrorCard, ApiLoadingCard, SubpageLayout } from '../../components';
import { useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import { ApiEvaluationPeriod, PageNavigationProps } from '../../types';

const DIMENSIONS = [
  { key: 'access', label: 'Kemudahan Akses Portal' },
  { key: 'display', label: 'Tampilan & Kerapian Antarmuka' },
  { key: 'ease', label: 'Kemudahan Penggunaan' },
  { key: 'editing', label: 'Kemudahan Pemutakhiran Data' },
  { key: 'features', label: 'Kelengkapan Fitur Kerja' },
] as const;

export function AnalisisEvaluasiPage(props: PageNavigationProps) {
  const periodsRes = useApiQuery<{ data: ApiEvaluationPeriod[] }>('/api/evaluations/periods');
  const periods = periodsRes.data?.data ?? [];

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
      pageId="13"
      badgeText="BERANDA / MORE / ANALISIS EVALUASI SMOFBAR  |  ANGKET 5 DIMENSI (REST API)"
      title="Analisis Evaluasi SMOFBAR"
      subtitle="Pengisian angket kepuasan 5 dimensi (Akses, Tampilan, Kemudahan, Editing, Fitur) langsung ke backend."
      {...props}
    >
      {periodsRes.loading && <ApiLoadingCard label="Memuat periode evaluasi..." />}
      {periodsRes.error && <ApiErrorCard message={periodsRes.error} onRetry={periodsRes.refetch} />}

      {!periodsRes.loading && !periodsRes.error && (
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-5 max-w-3xl">
          <div>
            <p className="font-fira font-bold text-[#134f5c] text-[11px]">
              FORMULIR ANGKET EVALUASI (1X PER PERIODE PER PEGAWAI)
            </p>
            <h2 className="font-jakarta font-bold text-[#0e1d21] text-[20px] mt-1">
              Kirim Penilaian Portal SMOFBAR
            </h2>
          </div>

          {submitMsg && (
            <div className="bg-[#e7f0e4] border border-[#c5d9bf] text-[#0c343d] rounded-[10px] px-4 py-3 font-jakarta text-[13px] font-semibold flex items-center gap-2">
              <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />
              <span>{submitMsg}</span>
            </div>
          )}

          {submitErr && <ApiErrorCard message={submitErr} />}

          {periods.length === 0 ? (
            <p className="font-jakarta text-[13.5px] text-[#546a70]">
              Belum ada periode evaluasi aktif.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="eval-period" className="font-jakarta font-bold text-[12.5px] text-[#0e1d21]">
                  Periode Evaluasi
                </label>
                <select
                  id="eval-period"
                  value={effectivePeriodId}
                  onChange={(e) => setPeriodId(Number(e.target.value))}
                  className="min-h-[44px] bg-[#f7f9f8] border border-[#d6e0de] rounded-[8px] px-3 font-jakarta text-[13px] text-[#0e1d21]"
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
                    className="bg-[#f7f9f8] border border-[#e2eae8] rounded-[10px] p-3.5 flex flex-col gap-2"
                  >
                    <span className="font-jakarta font-bold text-[12.5px] text-[#0e1d21]">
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
                              ? 'bg-[#0c343d] text-[#facc15]'
                              : 'bg-white border border-[#d6e0de] text-[#0e1d21]'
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
                <label htmlFor="eval-comment" className="font-jakarta font-bold text-[12.5px] text-[#0e1d21]">
                  Saran &amp; Masukan (Opsional)
                </label>
                <textarea
                  id="eval-comment"
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tuliskan masukan pengembangan portal SMOFBAR..."
                  className="bg-[#f7f9f8] border border-[#d6e0de] rounded-[8px] p-3 font-jakarta text-[13px] text-[#0e1d21]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="self-start bg-[#134f5c] hover:bg-[#0c343d] disabled:opacity-60 text-white min-h-[44px] px-5 rounded-[8px] font-jakarta font-bold text-[13.5px] inline-flex items-center gap-2"
              >
                <Send aria-hidden="true" className="size-4 text-[#facc15]" />
                <span>{submitting ? 'Mengirim...' : 'Kirim Angket Evaluasi'}</span>
              </button>
            </form>
          )}
        </div>
      )}
    </SubpageLayout>
  );
}
