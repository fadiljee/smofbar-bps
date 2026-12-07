import React from 'react';
import {
  ArrowUpRightIcon as ArrowUpRight,
  BookOpenIcon as BookOpen,
  CalendarIcon as Calendar,
  VideoCameraIcon as Video,
} from '@heroicons/react/24/outline';
import { ApiErrorCard, ApiLinkButton, ApiLoadingCard, SubpageLayout } from '../../components';
import { formatSectionTitle } from '../../data/teamCards';
import { useApiQuery } from '../../hooks';
import { ApiPageDetail, ApiSektoralResponse, PageNavigationProps } from '../../types';

function formatDate(iso: string | null): string {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

export function PembinaanSektoralPage(props: PageNavigationProps) {
  const pageRes = useApiQuery<ApiPageDetail>('/api/pages/pembinaan-sektoral');
  const sektoralRes = useApiQuery<ApiSektoralResponse>('/api/sektoral');

  const agendas = sektoralRes.data?.agendas ?? [];
  const modules = sektoralRes.data?.modules ?? [];
  const archives = sektoralRes.data?.bimtek_archives ?? [];
  const linksBySection = pageRes.data?.links ?? {};

  return (
    <SubpageLayout
      pageId="10"
      badgeText={`BERANDA / MORE / PEMBINAAN SEKTORAL  |  ${agendas.length} AGENDA, ${modules.length} MODUL, ${archives.length} ARSIP`}
      title={pageRes.data?.page.title || 'Pembinaan Statistik Sektoral'}
      subtitle={
        pageRes.data?.page.subtitle ||
        'Agenda Pembinaan Statistik Sektoral, Modul PSS, Arsip Bimtek & Layanan Romantik.'
      }
      {...props}
    >
      {(pageRes.loading || sektoralRes.loading) && (
        <ApiLoadingCard label="Memuat data Pembinaan Statistik Sektoral dari API..." />
      )}
      {pageRes.error && <ApiErrorCard message={pageRes.error} onRetry={pageRes.refetch} />}
      {sektoralRes.error && (
        <ApiErrorCard message={sektoralRes.error} onRetry={sektoralRes.refetch} />
      )}

      {/* Tautan Berkas & Romantik dari /api/pages/pembinaan-sektoral */}
      {Object.keys(linksBySection).length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px]">
          {Object.entries(linksBySection).map(([sectionKey, items]) => (
            <div
              key={sectionKey}
              className="bg-white border border-[#aec3b0] rounded-[14px] p-[25px] flex flex-col gap-[12px]"
            >
              <p className="font-fira font-bold text-[#375534] text-[11px] uppercase">
                {sectionKey.replace(/_/g, ' ')} ({items.length})
              </p>
              <h2 className="font-jakarta font-bold text-[#0f2a1d] text-[20px]">
                {formatSectionTitle(sectionKey)}
              </h2>
              <div className="flex flex-wrap gap-[10px]">
                {items.map((link) => (
                  <ApiLinkButton key={link.id} link={link} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Agenda Pembinaan dari /api/sektoral */}
      {agendas.length > 0 && (
        <div className="bg-white border border-[#aec3b0] rounded-[14px] p-[25px] flex flex-col gap-4">
          <p className="font-fira font-bold text-[#375534] text-[11px] flex items-center gap-1.5">
            <Calendar aria-hidden="true" className="size-3.5" />
            <span>AGENDA PEMBINAAN STATISTIK SEKTORAL ({agendas.length} SERIES)</span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {agendas.map((agenda) => (
              <div
                key={agenda.id}
                className="bg-[#f5f8f1] border border-[#aec3b0] rounded-[12px] p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <span className="font-fira font-bold text-[10.5px] text-[#375534]">
                    TA {agenda.year} • SERIES {agenda.series} • {formatDate(agenda.scheduled_at)}
                  </span>
                  <h3 className="font-jakarta font-bold text-[16px] text-[#0f2a1d]">
                    {agenda.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {agenda.zoom_url && (
                    <a
                      href={agenda.zoom_url}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-[#375534] hover:bg-[#0f2a1d] text-white px-3.5 py-2 rounded-[8px] font-jakarta font-semibold text-[12px] inline-flex items-center gap-1.5"
                    >
                      <Video aria-hidden="true" className="size-3.5 text-[#aec3b0]" />
                      <span>Link Zoom</span>
                    </a>
                  )}
                  {agenda.attendance_url && (
                    <a
                      href={agenda.attendance_url}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-[#e3eed4] hover:bg-[#aec3b0] border border-[#aec3b0] text-[#0f2a1d] px-3.5 py-2 rounded-[8px] font-jakarta font-semibold text-[12px] inline-flex items-center gap-1"
                    >
                      <span>Daftar Hadir</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </a>
                  )}
                  {agenda.certificate_url && (
                    <a
                      href={agenda.certificate_url}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-[#e3eed4] hover:bg-[#aec3b0] border border-[#6b9071] text-[#0f2a1d] px-3.5 py-2 rounded-[8px] font-jakarta font-semibold text-[12px] inline-flex items-center gap-1"
                    >
                      <span>Sertifikat</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5 Modul PSS */}
      {modules.length > 0 && (
        <div className="bg-[#e3eed4] border border-[#6b9071] rounded-[14px] p-[25px] flex flex-col gap-4">
          <p className="font-fira font-bold text-[#0f2a1d] text-[11px] flex items-center gap-1.5">
            <BookOpen aria-hidden="true" className="size-3.5" />
            <span>MODUL PEMBINAAN STATISTIK SEKTORAL ({modules.length} MODUL)</span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {modules.map((mod) => (
              <a
                key={mod.id}
                href={mod.url || '#'}
                target={mod.url ? '_blank' : undefined}
                rel={mod.url ? 'noreferrer' : undefined}
                className="bg-white hover:border-[#375534] border border-[#6b9071] rounded-[10px] p-4 flex flex-col justify-between gap-2 transition-colors"
              >
                <div>
                  <p className="font-jakarta font-bold text-[14px] text-[#0f2a1d]">{mod.title}</p>
                  {mod.description && (
                    <p className="font-jakarta text-[12px] text-[#375534] mt-1">{mod.description}</p>
                  )}
                </div>
                <span className="font-fira font-bold text-[11px] text-[#375534] inline-flex items-center gap-1">
                  <span>Buka Modul</span>
                  <ArrowUpRight aria-hidden="true" className="size-3" />
                </span>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Arsip Bimtek */}
      {archives.length > 0 && (
        <div className="bg-white border border-[#aec3b0] rounded-[14px] p-[25px] flex flex-col gap-4">
          <p className="font-fira font-bold text-[#375534] text-[11px]">
            ARSIP BIMTEK ({archives.length} KEGIATAN)
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {archives.map((item) => (
              <a
                key={item.id}
                href={item.url || '#'}
                target={item.url ? '_blank' : undefined}
                rel={item.url ? 'noreferrer' : undefined}
                className="bg-[#f5f8f1] hover:border-[#375534] border border-[#aec3b0] rounded-[10px] p-4 flex flex-col justify-between gap-2 transition-colors"
              >
                <div className="space-y-1">
                  <span className="font-fira text-[10.5px] font-bold text-[#375534]">
                    TA {item.year} • {formatDate(item.held_at)}
                  </span>
                  <h3 className="font-jakarta font-bold text-[14px] text-[#0f2a1d]">{item.title}</h3>
                </div>
                <span className="font-jakarta font-bold text-[12px] text-[#375534] inline-flex items-center gap-1">
                  <span>Buka Folder Arsip</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </SubpageLayout>
  );
}
