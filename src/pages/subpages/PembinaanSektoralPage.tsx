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
      badgeText={`Pembinaan Sektoral · ${agendas.length} agenda, ${modules.length} modul, ${archives.length} arsip`}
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

      {Object.keys(linksBySection).length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {Object.entries(linksBySection).map(([sectionKey, items]) => (
            <article
              key={sectionKey}
              className="card flex flex-col gap-4 h-full min-w-0 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] transition-shadow"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="label-kartu">{sectionKey.replace(/_/g, ' ')}</p>
                <span className="chip tabular-nums shrink-0">{items.length} tautan</span>
              </div>
              <h2 className="text-[20px] font-semibold tracking-tight text-[#1C1C1C]">
                {formatSectionTitle(sectionKey)}
              </h2>
              <div className="mt-auto pt-2 flex flex-wrap gap-2.5">
                {items.map((link) => (
                  <ApiLinkButton key={link.id} link={link} variant="sunken" />
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {agendas.length > 0 && (
        <article className="card flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <p className="label-kartu flex items-center gap-1.5">
              <Calendar aria-hidden="true" className="size-4 text-[#0F9D8A]" />
              <span>Agenda Pembinaan Statistik Sektoral</span>
            </p>
            <span className="chip tabular-nums">{agendas.length} series</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {agendas.map((agenda) => (
              <div
                key={agenda.id}
                className="rounded-[20px] bg-[#F5F5F5] p-5 ring-1 ring-black/5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <span className="text-[12px] font-semibold text-[#0F9D8A] tabular-nums">
                    TA {agenda.year} · Series {agenda.series} · {formatDate(agenda.scheduled_at)}
                  </span>
                  <h3 className="text-[17px] font-semibold text-[#1C1C1C] leading-snug">
                    {agenda.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {agenda.zoom_url && (
                    <a
                      href={agenda.zoom_url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-brand min-h-9 px-3.5 text-[12px]"
                    >
                      <Video aria-hidden="true" className="size-3.5" />
                      <span>Link Zoom</span>
                    </a>
                  )}
                  {agenda.attendance_url && (
                    <a
                      href={agenda.attendance_url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-white min-h-9 px-3.5 text-[12px]"
                    >
                      <span>Daftar Hadir</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5 text-[#0F9D8A]" />
                    </a>
                  )}
                  {agenda.certificate_url && (
                    <a
                      href={agenda.certificate_url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-white min-h-9 px-3.5 text-[12px]"
                    >
                      <span>Sertifikat</span>
                      <ArrowUpRight aria-hidden="true" className="size-3.5 text-[#0F9D8A]" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </article>
      )}

      {modules.length > 0 && (
        <article className="rounded-[28px] bg-[#DDF1EC]/65 p-6 sm:p-7 shadow-sm ring-1 ring-[#4DB6AC]/30 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <p className="label-kartu text-[#1C1C1C] flex items-center gap-1.5">
              <BookOpen aria-hidden="true" className="size-4 text-[#0F9D8A]" />
              <span>Modul Pembinaan Statistik Sektoral</span>
            </p>
            <span className="chip bg-white tabular-nums">{modules.length} modul</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {modules.map((mod) => (
              <a
                key={mod.id}
                href={mod.url || '#'}
                target={mod.url ? '_blank' : undefined}
                rel={mod.url ? 'noreferrer' : undefined}
                className="group rounded-[20px] bg-white p-5 shadow-sm ring-1 ring-black/5 hover:shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] flex flex-col justify-between gap-3 transition-shadow h-full"
              >
                <div>
                  <p className="font-semibold text-[15px] text-[#1C1C1C] leading-snug">{mod.title}</p>
                  {mod.description && (
                    <p className="text-[13px] text-[#3D3D3D] mt-1.5 leading-relaxed">{mod.description}</p>
                  )}
                </div>
                <span className="text-[12.5px] font-semibold text-[#0F9D8A] inline-flex items-center gap-1 pt-2">
                  <span>Buka Modul</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </span>
              </a>
            ))}
          </div>
        </article>
      )}

      {archives.length > 0 && (
        <article className="card flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <p className="label-kartu">Arsip Bimtek</p>
            <span className="chip tabular-nums">{archives.length} kegiatan</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {archives.map((item) => (
              <a
                key={item.id}
                href={item.url || '#'}
                target={item.url ? '_blank' : undefined}
                rel={item.url ? 'noreferrer' : undefined}
                className="rounded-[20px] bg-[#F5F5F5] hover:bg-white p-5 ring-1 ring-black/5 hover:shadow-sm flex flex-col justify-between gap-3 transition"
              >
                <div className="space-y-1">
                  <span className="text-[12px] font-semibold text-[#0F9D8A] tabular-nums">
                    TA {item.year} · {formatDate(item.held_at)}
                  </span>
                  <h3 className="font-semibold text-[15px] text-[#1C1C1C] leading-snug">{item.title}</h3>
                </div>
                <span className="text-[12.5px] font-semibold text-[#0F9D8A] inline-flex items-center gap-1">
                  <span>Buka Folder Arsip</span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </span>
              </a>
            ))}
          </div>
        </article>
      )}
    </SubpageLayout>
  );
}
