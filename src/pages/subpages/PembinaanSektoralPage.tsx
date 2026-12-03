import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SubpageLayout } from '../../components';
import { PageNavigationProps } from '../../types';

const SEKTORAL_CARDS = [
  {
    badge: 'SEKSI 01  /  ADMINISTRASI PERSURATAN',
    title: 'Nomor Surat',
    description:
      'Spreadsheet pencatatan nomor surat pembinaan statistik sektoral kepada perangkat daerah.',
    cta: 'Buka Nomor Surat',
    href: 'https://docs.google.com/spreadsheets/d/1-4qzpLG_pDLbD5ktRhPQuVGIAjPpVaeNhE3RsNE85g0/edit?usp=sharing',
    sage: false,
  },
  {
    badge: 'SEKSI 02  /  EVALUASI SEKTORAL',
    title: 'EPSS 2023',
    description:
      'Portal berkas & indikator Evaluasi Penyelenggaraan Statistik Sektoral Kabupaten Bangka Barat.',
    cta: 'Buka EPSS 2023',
    href: 'http://s.bps.go.id/EPSSBabar2023',
    sage: true,
  },
  {
    badge: 'SEKSI 03  /  ASISTENSI OPD DAERAH',
    title: 'Monitoring Asistensi Pembinaan',
    description:
      'Pelacakan progres pendampingan metadata, Romantik, dan Satu Data Indonesia bersama OPD.',
    cta: 'Buka Monitoring Asistensi',
    href: 'https://docs.google.com/spreadsheets/d/1kwGQajsgSqiGaFn1ZeysrM-4wJeIyFX_OA63R3tbUxU/edit?usp=drive_link',
    sage: false,
  },
];

export function PembinaanSektoralPage(props: PageNavigationProps) {
  return (
    <SubpageLayout
      pageId="10"
      badgeText="BERANDA / MORE / PEMBINAAN SEKTORAL  |  EVALUASI PENYELENGGARAAN STATISTIK SEKTORAL (EPSS)"
      title="Pembinaan Statistik Sektoral dan EPSS"
      subtitle="Administrasi persuratan pembinaan, portal EPSS 2023, dan monitoring asistensi OPD Kabupaten Bangka Barat."
      {...props}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[20px] w-full" data-node-id="1:1077">
        {SEKTORAL_CARDS.map((card) => (
          <div
            key={card.title}
            className={`${
              card.sage ? 'bg-[#e7f0e4] border-[#c5d9bf]' : 'bg-white border-[#d6e0de]'
            } border rounded-[14px] px-[25px] py-[29px] flex flex-col gap-[14px] justify-between`}
          >
            <div className="space-y-3">
              <p className="font-fira font-bold text-[#134f5c] text-[11px]">{card.badge}</p>
              <h2 className="font-jakarta font-bold text-[#0e1d21] text-[22px]">{card.title}</h2>
              <p className="font-jakarta font-normal text-[#3d5258] text-[14px]">
                {card.description}
              </p>
            </div>
            <a
              href={card.href}
              target="_blank"
              rel="noreferrer"
              className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] w-full px-[16px] py-[12px] flex items-center justify-center gap-2 font-jakarta font-bold text-[13px] text-white transition-colors"
            >
              <span>{card.cta}</span>
              <ArrowRight className="size-3.5 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>
          </div>
        ))}
      </div>
    </SubpageLayout>
  );
}
