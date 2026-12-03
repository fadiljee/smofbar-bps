import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  ClipboardCheck,
  FileText,
  FolderOpen,
  Image,
  PlayCircle,
  Video,
} from 'lucide-react';
import { SubpageLayout } from '../../components';
import {
  ROMANTIK_LINKS,
  SEKTORAL_FILES_2026,
  SEKTORAL_MODULS,
  SEKTORAL_OVERVIEW,
  SEKTORAL_PORTAL_URL,
  SEKTORAL_SERIES_2025,
  SEKTORAL_SERIES_2026,
  SektoralSeriesResource,
} from '../../data/sektoralData';
import { PageNavigationProps } from '../../types';

function ResourceIcon({ kind }: { kind: SektoralSeriesResource['kind'] }) {
  switch (kind) {
    case 'zoom':
      return <Video className="size-3.5 shrink-0" />;
    case 'youtube':
      return <PlayCircle className="size-3.5 shrink-0" />;
    case 'vbg':
      return <Image className="size-3.5 shrink-0" />;
    case 'absen':
      return <ClipboardCheck className="size-3.5 shrink-0" />;
    case 'materi':
      return <FolderOpen className="size-3.5 shrink-0" />;
    case 'sertifikat':
      return <Award className="size-3.5 shrink-0" />;
  }
}

export function PembinaanSektoralPage(props: PageNavigationProps) {
  const [selectedYear, setSelectedYear] = useState<'2026' | '2025'>('2026');
  const activeSeriesList = selectedYear === '2026' ? SEKTORAL_SERIES_2026 : SEKTORAL_SERIES_2025;

  return (
    <SubpageLayout
      pageId="10"
      badgeText="BERANDA / MORE / PEMBINAAN STATISTIK SEKTORAL  |  AGENDA 2026, MODUL, BIMTEK 2025 & ROMANTIK"
      title="Pembinaan Statistik Sektoral"
      subtitle="Portal dokumentasi dan layanan Pembinaan Statistik Sektoral BPS Kabupaten Bangka Barat sesuai amanat UU No. 16 Tahun 1997 tentang Statistik."
      headerRight={
        <a
          href={SEKTORAL_PORTAL_URL}
          target="_blank"
          rel="noreferrer"
          className="group bg-[#e5c158] hover:bg-[#ecd075] text-[#1a454f] font-jakarta font-extrabold text-[12.5px] px-4 py-2.5 min-h-[44px] sm:min-h-0 rounded-[8px] flex items-center gap-2 transition-colors"
        >
          <span>Buka Portal PSS Babar</span>
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      }
      {...props}
    >
      {/* Section 01: Dasar Hukum & File Pembinaan 2026 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[20px] w-full">
        <div className="lg:col-span-5 bg-[#1a454f] border border-[#346571] rounded-[14px] p-[26px] flex flex-col justify-between gap-4 text-[#f3f7f6]">
          <div className="space-y-3">
            <p className="font-fira font-bold text-[#e5c158] text-[11px]">
              DASAR HUKUM  /  UU NO. 16 TAHUN 1997
            </p>
            <h2 className="font-jakarta font-extrabold text-[22px] leading-snug">
              Pembinaan Statistik Sektoral BPS Bangka Barat
            </h2>
            <p className="font-jakarta text-[13.5px] leading-relaxed text-[#cadce0]">
              {SEKTORAL_OVERVIEW.legalBasis}
            </p>
          </div>
          <div className="bg-[#14363f] border border-[#346571] rounded-[10px] p-3.5">
            <p className="font-jakarta text-[12.5px] text-[#e6f0f2] leading-relaxed">
              {SEKTORAL_OVERVIEW.welcomeText}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#d6e0de] rounded-[14px] p-[26px] flex flex-col gap-[16px]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-fira font-bold text-[#134f5c] text-[11px]">
                SEKSI 01  /  FILE &amp; FORMULIR PEMBINAAN STATISTIK SEKTORAL 2026
              </p>
              <h2 className="font-jakarta font-bold text-[#0e1d21] text-[20px] mt-0.5">
                Administrasi &amp; Berkas Peserta 2026
              </h2>
            </div>
            <span className="font-fira font-bold text-[10px] bg-[#eef3f1] border border-[#d6e0de] text-[#134f5c] px-2.5 py-1 rounded-full">
              4 TAUTAN AKTIF
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
            {SEKTORAL_FILES_2026.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group bg-[#f7f9f8] hover:bg-[#eef3f1] hover:border-[#134f5c] border border-[#d6e0de] rounded-[10px] p-[16px] flex flex-col justify-between gap-3 transition-all"
              >
                <div className="space-y-1.5">
                  <span className="font-fira font-bold text-[10px] text-[#134f5c] uppercase flex items-center gap-1.5">
                    {item.category === 'form' ? (
                      <FileText className="size-3.5" />
                    ) : (
                      <FolderOpen className="size-3.5" />
                    )}
                    <span>{item.category === 'form' ? 'Google Form' : 'Google Drive'}</span>
                  </span>
                  <h3 className="font-jakarta font-bold text-[#0e1d21] text-[14.5px] leading-snug">
                    {item.label}
                  </h3>
                  {item.description && (
                    <p className="font-jakarta text-[12px] text-[#3d5258] leading-snug">
                      {item.description}
                    </p>
                  )}
                </div>
                <span className="font-jakarta font-bold text-[12px] text-[#134f5c] flex items-center gap-1">
                  <span>Buka Tautan</span>
                  <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Section 02: 5 Modul Pembinaan Statistik Sektoral */}
      <div className="bg-white border border-[#d6e0de] rounded-[14px] w-full px-[26px] py-[24px] flex flex-col gap-[16px]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-fira font-bold text-[#134f5c] text-[11px]">
              SEKSI 02  /  MODUL PEMBINAAN STATISTIK SEKTORAL (5 MODUL PDF)
            </p>
            <h2 className="font-jakarta font-bold text-[#0e1d21] text-[20px] mt-0.5">
              Bahan Bacaan &amp; Kurikulum Pembinaan
            </h2>
          </div>
          <span className="font-fira text-[11px] text-[#546a70]">Klik modul untuk membuka berkas</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[12px]">
          {SEKTORAL_MODULS.map((modul) => (
            <a
              key={modul.code}
              href={modul.href}
              target="_blank"
              rel="noreferrer"
              className="group bg-[#f7f9f8] hover:bg-[#0c343d] hover:border-[#0c343d] border border-[#d6e0de] rounded-[10px] p-[16px] flex flex-col justify-between gap-3 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-fira font-bold text-[10px] text-[#134f5c] group-hover:text-[#facc15]">
                    {modul.code}
                  </span>
                  <BookOpen className="size-4 text-[#134f5c] group-hover:text-[#facc15]" />
                </div>
                <h3 className="font-jakarta font-bold text-[#0e1d21] group-hover:text-white text-[14.5px] leading-snug">
                  {modul.title}
                </h3>
              </div>
              <span className="font-fira font-bold text-[10.5px] text-[#134f5c] group-hover:text-[#facc15] flex items-center gap-1">
                <span>Buka Modul</span>
                <ArrowUpRight className="size-3.5" />
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Section 03: Agenda & Sesi Pembinaan (Toggle 2026 vs 2025) */}
      <div className="bg-white border border-[#d6e0de] rounded-[14px] w-full px-[26px] py-[26px] flex flex-col gap-[20px]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e2eae8] pb-4">
          <div>
            <p className="font-fira font-bold text-[#134f5c] text-[11px]">
              SEKSI 03  /  AGENDA &amp; DOKUMENTASI SESI PEMBINAAN STATISTIK SEKTORAL
            </p>
            <h2 className="font-jakarta font-bold text-[#0e1d21] text-[22px] mt-0.5">
              {selectedYear === '2026'
                ? 'Agenda Pembinaan Statistik Sektoral 2026 (4 Series)'
                : 'Arsip Bimtek & Roadshow Pembinaan 2025 (3 Series)'}
            </h2>
            {selectedYear === '2025' && (
              <p className="font-jakarta text-[13px] text-[#3d5258] mt-1">
                Roadshow 5–9 Mei 2025: &quot;Penguatan Statistik Sektoral untuk Perencanaan Yang Lebih
                Terarah dan Berkualitas&quot;
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSelectedYear('2026')}
              className={`${
                selectedYear === '2026'
                  ? 'bg-[#0c343d] text-[#facc15] border-[#0c343d]'
                  : 'bg-[#f7f9f8] text-[#0e1d21] border-[#d6e0de] hover:bg-[#eef3f1]'
              } border rounded-[8px] px-4 py-2 font-jakarta font-bold text-[13px] cursor-pointer transition-colors`}
            >
              Agenda 2026 (4 Series)
            </button>
            <button
              onClick={() => setSelectedYear('2025')}
              className={`${
                selectedYear === '2025'
                  ? 'bg-[#0c343d] text-[#facc15] border-[#0c343d]'
                  : 'bg-[#f7f9f8] text-[#0e1d21] border-[#d6e0de] hover:bg-[#eef3f1]'
              } border rounded-[8px] px-4 py-2 font-jakarta font-bold text-[13px] cursor-pointer transition-colors`}
            >
              Arsip 2025 (3 Series)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[16px]">
          {activeSeriesList.map((series) => (
            <div
              key={series.id}
              className="bg-[#f7f9f8] border border-[#d6e0de] rounded-[12px] p-[20px] flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="bg-[#0c343d] text-[#facc15] font-fira font-bold text-[10.5px] px-2.5 py-1 rounded-[6px]">
                    {series.code}
                  </span>
                  <span className="font-fira font-semibold text-[11px] text-[#3d5258] flex items-center gap-1.5">
                    <Calendar className="size-3.5 text-[#134f5c]" />
                    <span>{series.date}</span>
                  </span>
                </div>
                <h3 className="font-jakarta font-extrabold text-[#0e1d21] text-[16.5px] leading-snug">
                  &ldquo;{series.title}&rdquo;
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {series.resources.map((res) => (
                  <a
                    key={`${series.id}-${res.label}`}
                    href={res.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`${
                      res.kind === 'zoom' || res.kind === 'youtube'
                        ? 'bg-[#134f5c] hover:bg-[#0c343d] text-white border-[#134f5c]'
                        : 'bg-white hover:bg-[#e7f0e4] text-[#0e1d21] border-[#c4d5d2] hover:border-[#134f5c]'
                    } border rounded-[8px] px-3 py-2 font-jakarta font-semibold text-[12px] flex items-center gap-1.5 transition-colors`}
                  >
                    <ResourceIcon kind={res.kind} />
                    <span>{res.label}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 04: Rekomendasi Kegiatan Statistik (Romantik) */}
      <div className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[14px] w-full px-[26px] py-[24px] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="font-fira font-bold text-[#134f5c] text-[11px]">
            SEKSI 04  /  REKOMENDASI KEGIATAN STATISTIK (ROMANTIK)
          </p>
          <h2 className="font-jakarta font-extrabold text-[#0c343d] text-[22px]">
            Portal Romantik BPS &amp; Panduan Pengajuan Rekomendasi
          </h2>
          <p className="font-jakarta text-[13.5px] text-[#354b45]">
            Akses layanan pengajuan rekomendasi kegiatan statistik sektoral melalui{' '}
            <span className="font-fira font-semibold">romantik.web.bps.go.id</span> (login jika
            sudah memiliki akun, atau daftar akun baru) beserta materi panduan Romantik.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={ROMANTIK_LINKS.portalUrl}
            target="_blank"
            rel="noreferrer"
            className="group bg-[#0c343d] hover:bg-[#134f5c] text-[#facc15] rounded-[8px] px-5 py-3 font-jakarta font-bold text-[13px] flex items-center gap-2 transition-colors"
          >
            <span>Buka Web Romantik</span>
            <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={ROMANTIK_LINKS.materiUrl}
            target="_blank"
            rel="noreferrer"
            className="group bg-white hover:bg-[#f7f9f8] border border-[#8fa4a8] text-[#0e1d21] rounded-[8px] px-5 py-3 font-jakarta font-bold text-[13px] flex items-center gap-2 transition-colors"
          >
            <span>Materi Romantik</span>
            <ArrowRight className="size-4 text-[#134f5c] transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </SubpageLayout>
  );
}
