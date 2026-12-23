import React from 'react';
import { withBasePath } from '../../lib/routes';
import { POTRET_SLIDES } from '../../data/portalData';

export function BpsLogoBadge({ className = 'h-[40px] w-auto' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center justify-center select-none ${className}`}>
      <img
        src={withBasePath('/images/logo-bps.png')}
        alt="Logo Badan Pusat Statistik"
        width={600}
        height={530}
        className="h-full w-auto object-contain block"
      />
    </div>
  );
}

export function SocialIconBadge({ type }: { type: 'ig' | 'yt' | 'fb' }) {
  return (
    <span className="size-8 rounded-full bg-[#262626] border border-[#3D3D3D] text-[#E6E6E6] flex items-center justify-center shrink-0">
      {type === 'ig' ? (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
          />
        </svg>
      ) : type === 'yt' ? (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
          />
        </svg>
      )}
    </span>
  );
}

export function MatrixCardArtwork({ variant }: { variant: 1 | 2 | 3 | 4 }) {
  if (variant === 1) {
    return (
      <div className="w-full h-full bg-[#0F172A] rounded-[12px] p-4 sm:p-5 flex flex-col justify-between overflow-hidden relative">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[12px] font-semibold text-[#F0F6FC] bg-[#1E293B] px-2.5 py-1 rounded-md">
            Matriks Kegiatan Induk
          </span>
          <span className="text-[12px] text-[#7DD3FC] tabular-nums">12 Bulan · 6 Fungsi</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 my-2">
          {['Umum', 'Sosial', 'Produksi', 'Distribusi', 'Nerwilis', 'PTI'].map((fn, idx) => (
            <div key={fn} className="bg-[#17233B] border border-[#2E4266] rounded-md p-2">
              <div className="text-[12px] font-semibold text-[#F0F6FC] mb-1.5 truncate">{fn}</div>
              <div className="space-y-1">
                <div
                  className="h-1.5 rounded bg-[#38BDF8]"
                  style={{ width: `${75 + ((idx * 7) % 25)}%` }}
                />
                <div
                  className="h-1.5 rounded bg-[#7DC4FF]"
                  style={{ width: `${60 + ((idx * 11) % 35)}%` }}
                />
                <div className="h-1.5 rounded bg-[#334155] w-4/5" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[12px] text-[#BAE6FD] border-t border-[#1E293B] pt-2">
          <span>Jadwal sensus, survei, pengolahan &amp; diseminasi</span>
          <span className="text-[#F0F6FC] font-medium">Terhubung Spreadsheet</span>
        </div>
      </div>
    );
  }

  if (variant === 2) {
    return (
      <div className="w-full h-full bg-[#1E293B] rounded-[12px] p-4 flex flex-col justify-between">
        <span className="text-[12px] font-semibold text-[#F0F6FC]">Beban Kerja</span>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[12px] text-[#E2E8F0]">
            <span>Organik</span>
            <span className="text-[#7DD3FC] tabular-nums">SK &amp; CKP</span>
          </div>
          <div className="w-full bg-[#0F172A] h-2 rounded-full overflow-hidden">
            <div className="bg-[#38BDF8] h-full w-4/5" />
          </div>
          <div className="flex items-center justify-between text-[12px] text-[#E2E8F0]">
            <span>Mitra</span>
            <span className="text-[#BAE6FD]">KEPKA</span>
          </div>
          <div className="w-full bg-[#0F172A] h-2 rounded-full overflow-hidden">
            <div className="bg-[#7DC4FF] h-full w-3/4" />
          </div>
        </div>
        <span className="text-[12px] text-[#BAE6FD]">Alokasi &amp; Honor</span>
      </div>
    );
  }

  if (variant === 3) {
    return (
      <div className="w-full h-full bg-[#0F172A] rounded-[12px] p-3.5 flex flex-col justify-between">
        <span className="text-[12px] font-semibold text-[#7DD3FC]">Roadmap To-Do</span>
        <div className="space-y-1 text-[12px] text-[#F0F6FC]">
          <div className="truncate">Kanal Layanan Aktif</div>
          <div className="truncate">Pencarian Cepat Ctrl+K</div>
          <div className="truncate text-[#BAE6FD]">Pembaruan Konten</div>
        </div>
        <span className="text-[12px] text-[#BAE6FD]">Backlog Fungsi</span>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#0F172A] rounded-[12px] p-3 flex flex-col justify-between items-center text-center">
      <span className="text-[12px] font-semibold text-[#7DD3FC]">5 Dimensi</span>
      <div className="font-semibold text-[16px] text-[#F0F6FC] leading-tight">Angket Evaluasi</div>
      <span className="text-[12px] text-[#BAE6FD]">Umpan Balik Pengguna</span>
    </div>
  );
}

export function PotretSlideVisual({ slideNumber }: { slideNumber: number }) {
  const item = POTRET_SLIDES.find((s) => s.slide === slideNumber) || POTRET_SLIDES[0];

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0B1D3A] via-[#0F2952] to-[#173A73] rounded-[12px] p-4 sm:p-6 text-[#F0F6FC] flex flex-col justify-between gap-4 relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3">
        <span className="text-[12px] font-semibold text-[#0F172A] bg-[#7DD3FC] px-3 py-1 rounded-full">
          {item.code}
        </span>
        <span className="text-[12px] text-[#BAE6FD]">
          BPS Kabupaten Bangka Barat
        </span>
      </div>

      <div className="my-auto py-1 sm:py-3 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
        <div className="md:col-span-7 space-y-2">
          <h3 className="font-display font-semibold text-[18px] sm:text-[24px] leading-tight text-white">
            {item.title}
          </h3>
          <p className="text-[13px] text-[#BAE6FD]">{item.subtitle}</p>
          <ul className="pt-1.5 space-y-1.5 list-disc pl-4 text-[12.5px] text-white/90">
            {item.highlights.map((hl) => (
              <li key={hl}>{hl}</li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5 bg-[#0F2952]/90 border border-white/25 rounded-[16px] p-4 sm:p-5 flex flex-col items-center justify-center text-center h-full">
          <span className="text-[12px] text-[#BAE6FD] mb-1">
            Sorotan indikator
          </span>
          <div className="font-display font-semibold text-[26px] sm:text-[32px] tracking-tight my-1 text-white tabular-nums">
            {item.metricValue}
          </div>
          <p className="text-[12px] text-[#E0F2FE] leading-snug">
            {item.metricLabel}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-2.5 text-[12px] text-[#BAE6FD]">
        <span>Rujukan publikasi resmi BPS Kabupaten Bangka Barat</span>
        <span className="tabular-nums">Slide {String(item.slide).padStart(2, '0')} / 08</span>
      </div>
    </div>
  );
}
