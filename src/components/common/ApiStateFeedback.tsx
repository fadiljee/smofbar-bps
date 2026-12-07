import React from 'react';
import { AlertCircle, ArrowUpRight, RefreshCw } from 'lucide-react';
import { ApiLink } from '../../types/api';

export function ApiLoadingCard({ label = 'Memuat data dari server...' }: { label?: string }) {
  return (
    <div className="bg-white border border-[#d6e0de] rounded-[14px] p-6 flex items-center gap-3 text-[#546a70]">
      <RefreshCw aria-hidden="true" className="size-4 animate-spin text-[#134f5c]" />
      <span className="font-jakarta text-[13.5px] font-medium">{label}</span>
    </div>
  );
}

export function ApiErrorCard({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div
      role="alert"
      className="bg-red-50 border border-red-200 rounded-[14px] p-5 flex flex-wrap items-center justify-between gap-3"
    >
      <div className="flex items-center gap-2.5 text-red-800">
        <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
        <span className="font-jakarta text-[13.5px] font-medium">{message}</span>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="bg-white hover:bg-red-100 border border-red-300 text-red-900 rounded-[8px] px-3.5 py-1.5 font-jakarta font-bold text-[12px]"
        >
          Coba Lagi
        </button>
      )}
    </div>
  );
}

export function sanitizeHref(raw: string): string {
  const trimmed = raw.trim();
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('/') || trimmed.startsWith('#')) {
    return trimmed;
  }
  return '#';
}

export function ApiLinkButton({
  link,
  variant = 'primary',
}: {
  link: ApiLink;
  variant?: 'primary' | 'sunken' | 'gold';
}) {
  const safeHref = sanitizeHref(link.url);
  const isExternal = /^https?:\/\//i.test(safeHref);
  const cls =
    variant === 'gold'
      ? 'bg-[#0c343d] hover:bg-[#134f5c] border border-[rgba(250,204,21,0.55)] rounded-[8px] px-[15px] py-[10px] min-h-[44px] inline-flex items-center gap-2 font-jakarta font-bold text-[#facc15] text-[12.5px] transition-colors'
      : variant === 'sunken'
      ? 'bg-[#eef3f1] hover:bg-[#dce6e3] border border-[#d6e0de] rounded-[8px] px-[15px] py-[10px] min-h-[44px] inline-flex items-center gap-2 font-jakarta font-semibold text-[#0e1d21] text-[12.5px] transition-colors'
      : 'bg-[#134f5c] hover:bg-[#0c343d] rounded-[8px] px-[15px] py-[10px] min-h-[44px] inline-flex items-center gap-2 font-jakarta font-semibold text-white text-[12.5px] transition-colors';

  return (
    <a
      href={safeHref}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      title={link.description || link.title}
      onClick={!isExternal && safeHref.startsWith('#') ? (e) => e.preventDefault() : undefined}
      className={cls}
    >
      <span>{link.title}</span>
      {link.badge && (
        <span className="font-fira text-[9.5px] font-bold px-1.5 py-0.5 rounded bg-black/15 uppercase">
          {link.badge}
        </span>
      )}
      {isExternal && <ArrowUpRight aria-hidden="true" className="size-3.5 opacity-80 shrink-0" />}
    </a>
  );
}
