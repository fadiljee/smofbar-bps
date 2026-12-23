import React, { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { SubpageLayout } from '../../components';
import { SelectField } from '../../components/ui/select';
import { Textarea } from '../../components/ui/textarea';
import { PageNavigationProps } from '../../types';

const CONTACT_EMAIL = 'bps1903@bps.go.id';

export function DataDeletionPage(props: PageNavigationProps) {
  const [name, setName] = useState('');
  const [nipOrId, setNipOrId] = useState('');
  const [category, setCategory] = useState('Mitra Statistik (KEPKA / MITBAR)');
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const messageBody = [
    'Yth. Admin PTI (IPDS) & Subbagian Umum BPS Kabupaten Bangka Barat,',
    '',
    'Saya mengajukan permohonan penghapusan atau pemutakhiran data pada portal SMOFBAR dengan rincian berikut:',
    `Nama lengkap: ${name.trim()}`,
    `NIP / ID Mitra / Email BPS: ${nipOrId.trim()}`,
    `Kategori direktori: ${category}`,
    `Alasan dan rincian: ${reason.trim()}`,
    '',
    'Terima kasih.',
  ].join('\n');

  const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Permohonan Hapus/Koreksi Data SMOFBAR - ${name.trim()}`
  )}&body=${encodeURIComponent(messageBody)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !nipOrId.trim() || !reason.trim()) return;
    setSubmitted(true);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageBody);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <SubpageLayout
      pageId="data-deletion"
      badgeText="Hak subjek data"
      title="Permohonan Hapus & Koreksi Data"
      subtitle="Siapkan draft permohonan resmi penghapusan atau pemutakhiran data profil pegawai dan mitra pada direktori SMOFBAR"
      {...props}
    >
      <div className="bg-white border border-[#DCE5F0] rounded-[20px] p-5 sm:p-7 max-w-3xl">
        {submitted ? (
          <div className="bg-[#E8F3FF] border border-[#93C5FD] rounded-[16px] p-5 sm:p-6 space-y-4">
            <p className="text-[12px] font-semibold text-[#0A58CA]">
              Draft permohonan siap dikirim
            </p>
            <h2 className="font-display font-semibold text-[#0F172A] text-[20px] leading-snug">
              Kirim Permohonan ke Email Resmi Satker
            </h2>
            <p className="text-[14px] text-[#334155] leading-relaxed">
              Formulir ini tidak mengirim data otomatis ke server. Klik tombol di bawah untuk membuka
              aplikasi email Anda menuju <strong>{CONTACT_EMAIL}</strong> atau salin isi permohonan
              untuk dikirim manual.
            </p>
            <pre className="whitespace-pre-wrap rounded-xl bg-white border border-[#DCE5F0] p-4 text-[13px] text-[#334155] font-sans leading-relaxed">
              {messageBody}
            </pre>
            <div className="flex flex-wrap gap-2">
              <a
                href={mailtoUrl}
                className="btn-brand px-5 min-h-11 text-[13px]"
              >
                <Mail className="size-4" aria-hidden="true" />
                <span>Buka Email ke {CONTACT_EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="btn-white px-4 min-h-11 text-[13px]"
              >
                {copied ? (
                  <Check className="size-4 text-[#166534]" aria-hidden="true" />
                ) : (
                  <Copy className="size-4" aria-hidden="true" />
                )}
                <span>{copied ? 'Teks tersalin' : 'Salin Teks Permohonan'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setCopied(false);
                }}
                className="btn-white px-4 min-h-11 text-[13px]"
              >
                Ubah Data
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-[16px] font-semibold text-[#0F172A]">
              Rincian permohonan penghapusan atau koreksi data
            </h2>

            <div>
              <label
                htmlFor="deletion-name"
                className="block font-semibold text-[13px] text-[#0F172A] mb-1.5"
              >
                Nama lengkap (sesuai direktori SDM atau mitra)
              </label>
              <input
                id="deletion-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap Anda"
                className="w-full min-h-11 bg-[#F4F7FB] border border-[#7A8CA3] rounded-[12px] px-3.5 py-2.5 text-[16px] sm:text-[14px] text-[#0F172A] placeholder:text-[#526075] focus-visible:outline-none focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="deletion-id"
                  className="block font-semibold text-[13px] text-[#0F172A] mb-1.5"
                >
                  NIP, ID Mitra, atau email BPS
                </label>
                <input
                  id="deletion-id"
                  name="nipOrId"
                  type="text"
                  autoComplete="email"
                  required
                  value={nipOrId}
                  onChange={(e) => setNipOrId(e.target.value)}
                  placeholder="NIP atau email@bps.go.id"
                  className="w-full min-h-11 bg-[#F4F7FB] border border-[#7A8CA3] rounded-[12px] px-3.5 py-2.5 text-[16px] sm:text-[14px] text-[#0F172A] placeholder:text-[#526075] focus-visible:outline-none focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF]"
                />
              </div>

              <div>
                <label
                  htmlFor="deletion-category"
                  className="block font-semibold text-[13px] text-[#0F172A] mb-1.5"
                >
                  Kategori direktori data
                </label>
                <SelectField
                  id="deletion-category"
                  aria-label="Kategori direktori data"
                  value={category}
                  onValueChange={setCategory}
                  options={[
                    { value: 'Mitra Statistik (KEPKA / MITBAR)', label: 'Mitra Statistik (KEPKA / MITBAR)' },
                    { value: 'Pegawai Organik / PPNPN (Pindah Satker / Purna Tugas)', label: 'Pegawai Organik / PPNPN (Pindah Satker / Purna Tugas)' },
                    { value: 'Dokumentasi Foto POTD / Angket Evaluasi', label: 'Dokumentasi Foto POTD / Angket Evaluasi' },
                  ]}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="deletion-reason"
                className="block font-semibold text-[13px] text-[#0F172A] mb-1.5"
              >
                Alasan dan rincian data yang dimohonkan
              </label>
              <Textarea
                id="deletion-reason"
                name="reason"
                rows={4}
                required
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Jelaskan data atau tautan profil yang ingin dihapus atau dikoreksi"
              />
            </div>

            <button
              type="submit"
              className="btn-brand px-6 min-h-11 text-[13px]"
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>Siapkan Draft Email Permohonan</span>
            </button>
          </form>
        )}
      </div>
    </SubpageLayout>
  );
}
