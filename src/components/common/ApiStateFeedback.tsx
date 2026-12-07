import React from 'react';
import {
  ArrowPathIcon as RefreshCw,
  ArrowUpRightIcon as ArrowUpRight,
  ExclamationCircleIcon as AlertCircle,
} from '@heroicons/react/24/outline';
import { ApiLink } from '../../types/api';

export function ApiLoadingCard({ label = 'Memuat data dari server...' }: { label?: string }) {
  return (
    <div className="bg-white border border-[#aec3b0] rounded-[20px] p-6 flex items-center gap-3 text-[#375534]">
      <RefreshCw aria-hidden="true" className="size-4 animate-spin text-[#0f2a1d]" />
      <span className="font-jakarta text-[13.5px] font-medium">{label}</span>
    </div>
  );
}

export function ApiErrorCard({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div
      role="alert"
      className="bg-red-50 border border-red-200 rounded-[20px] p-5 flex flex-wrap items-center justify-between gap-3"
    >
      <div className="flex items-center gap-2.5 text-red-800">
        <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
        <span className="font-jakarta text-[13.5px] font-medium">{message}</span>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="bg-white hover:bg-red-100 border border-red-300 text-red-900 rounded-full px-4 py-1.5 font-jakarta font-semibold text-[12px]"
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
      ? 'bg-[#aec3b0] hover:bg-[#6b9071] border border-[#6b9071] rounded-full px-[16px] py-[10px] min-h-[44px] inline-flex items-center gap-2 font-jakarta font-semibold text-[#0f2a1d] hover:text-white text-[12.5px] transition-colors'
      : variant === 'sunken'
      ? 'bg-[#e3eed4] hover:bg-[#aec3b0] border border-[#aec3b0] rounded-full px-[16px] py-[10px] min-h-[44px] inline-flex items-center gap-2 font-jakarta font-medium text-[#0f2a1d] text-[12.5px] transition-colors'
      : 'bg-[#0f2a1d] hover:bg-[#375534] rounded-full px-[16px] py-[10px] min-h-[44px] inline-flex items-center gap-2 font-jakarta font-medium text-[#e3eed4] text-[12.5px] transition-colors';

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
