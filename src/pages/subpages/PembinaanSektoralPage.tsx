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
              className="bg-white border border-[#E6E6E6] rounded-[14px] p-[25px] flex flex-col gap-[12px]"
            >
              <p className="font-fira font-bold text-[#3D3D3D] text-[11px] uppercase">
                {sectionKey.replace(/_/g, ' ')} ({items.length})
              </p>
              <h2 className="font-jakarta font-bold text-[#1C1C1C] text-[20px]">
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
        <div className="bg-white border border-[#E6E6E6] rounded-[14px] p-[25px] flex flex-col gap-4">
          <p className="font-fira font-bold text-[#3D3D3D] text-[11px] flex items-center gap-1.5">
            <Calendar aria-hidden="true" className="size-3.5" />
            <span>AGENDA PEMBINAAN STATISTIK SEKTORAL ({agendas.length} SERIES)</span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {agendas.map((agenda) => (
              <div
                key={agenda.id}
                className="bg-[#F5F5F5] border border-[#E6E6E6] rounded-[12px] p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <span className="font-fira font-bold text-[10.5px] text-[#3D3D3D]">
                    TA {agenda.year} • SERIES {agenda.series} • {formatDate(agenda.scheduled_at)}
                  </span>
                  <h3 className="font-jakarta font-bold text-[16px] text-[#1C1C1C]">
                    {agenda.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {agenda.zoom_url && (
                    <a
                      href={agenda.zoom_url}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-[#3D3D3D] hover:bg-[#1C1C1C] text-white px-3.5 py-2 rounded-[8px] font-jakarta font-semibold text-[12px] inline-flex items-center gap-1.5"
                    >
                      <Video aria-hidden="true" className="size-3.5 text-[#E6E6E6]" />
                      <span>Link Zoom</span>
                    </a>
                  )}
                  {agenda.attendance_url && (
                    <a
                      href={agenda.attendance_url}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-[#DDF1EC] hover:bg-[#E6E6E6] border border-[#E6E6E6] text-[#1C1C1C] px-3.5 py-2 rounded-[8px] font-jakarta font-semibold text-[12px] inline-flex items-center gap-1"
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
                      className="bg-[#DDF1EC] hover:bg-[#E6E6E6] border border-[#4DB6AC] text-[#1C1C1C] px-3.5 py-2 rounded-[8px] font-jakarta font-semibold text-[12px] inline-flex items-center gap-1"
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
        <div className="bg-[#DDF1EC] border border-[#4DB6AC] rounded-[14px] p-[25px] flex flex-col gap-4">
          <p className="font-fira font-bold text-[#1C1C1C] text-[11px] flex items-center gap-1.5">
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
                className="bg-white hover:border-[#3D3D3D] border border-[#4DB6AC] rounded-[10px] p-4 flex flex-col justify-between gap-2 transition-colors"
              >
                <div>
                  <p className="font-jakarta font-bold text-[14px] text-[#1C1C1C]">{mod.title}</p>
                  {mod.description && (
                    <p className="font-jakarta text-[12px] text-[#3D3D3D] mt-1">{mod.description}</p>
                  )}
                </div>
                <span className="font-fira font-bold text-[11px] text-[#3D3D3D] inline-flex items-center gap-1">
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
        <div className="bg-white border border-[#E6E6E6] rounded-[14px] p-[25px] flex flex-col gap-4">
          <p className="font-fira font-bold text-[#3D3D3D] text-[11px]">
            ARSIP BIMTEK ({archives.length} KEGIATAN)
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {archives.map((item) => (
              <a
                key={item.id}
                href={item.url || '#'}
                target={item.url ? '_blank' : undefined}
                rel={item.url ? 'noreferrer' : undefined}
                className="bg-[#F5F5F5] hover:border-[#3D3D3D] border border-[#E6E6E6] rounded-[10px] p-4 flex flex-col justify-between gap-2 transition-colors"
              >
                <div className="space-y-1">
                  <span className="font-fira text-[10.5px] font-bold text-[#3D3D3D]">
                    TA {item.year} • {formatDate(item.held_at)}
                  </span>
                  <h3 className="font-jakarta font-bold text-[14px] text-[#1C1C1C]">{item.title}</h3>
                </div>
                <span className="font-jakarta font-bold text-[12px] text-[#3D3D3D] inline-flex items-center gap-1">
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
