import React from 'react';
import {
  ArrowUpRightIcon as ArrowUpRight,
  ExclamationCircleIcon as AlertCircle,
} from '@heroicons/react/24/outline';
import { ApiLink } from '../../types/api';
import { Skeleton } from '../ui/skeleton';

export function ApiLoadingCard({ label = 'Memuat data dari server...' }: { label?: string }) {
  return (
    <div className="card space-y-3" role="status" aria-label={label}>
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-3.5 w-36" />
        <Skeleton className="h-5 w-20 rounded-full" />
      </div>
      <Skeleton className="h-5 w-2/3" />
      <div className="flex flex-wrap gap-2 pt-1">
        <Skeleton className="h-9 w-28 rounded-xl" />
        <Skeleton className="h-9 w-36 rounded-xl" />
        <Skeleton className="h-9 w-24 rounded-xl" />
      </div>
    </div>
  );
}

export function ApiErrorCard({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div
      role="alert"
      className="bg-[#FDE8E8] rounded-[28px] p-5 ring-1 ring-[#E5484D]/20 flex flex-wrap items-center justify-between gap-3"
    >
      <div className="flex items-center gap-2.5 text-[#E5484D]">
        <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
        <span className="text-[14px] font-medium">{message}</span>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="btn-white text-[#1C1C1C] px-4 py-1.5 text-[12px]"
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
      ? 'inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#DDF1EC] hover:bg-[#4DB6AC] px-4 py-2 text-[13px] font-semibold text-[#0F9D8A] hover:text-white transition-colors'
      : variant === 'sunken'
      ? 'btn-white min-h-[42px] px-4 py-2 text-[13px] font-medium'
      : 'btn-brand min-h-[42px] px-4 py-2 text-[13px]';

  return (
    <a
      href={safeHref}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      title={link.description || link.title}
      onClick={!isExternal && safeHref.startsWith('#') ? (e) => e.preventDefault() : undefined}
      className={`${cls} ${link.description ? 'py-2.5' : ''}`}
    >
      <span className="flex flex-col text-left leading-snug min-w-0">
        <span>{link.title}</span>
        {link.description && (
          <span
            className={`text-[11.5px] font-normal mt-0.5 line-clamp-2 ${
              variant === 'primary' ? 'text-white/80' : 'text-[#6B6B6B]'
            }`}
          >
            {link.description}
          </span>
        )}
      </span>
      {link.badge && (
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-black/10 uppercase tabular-nums shrink-0">
          {link.badge}
        </span>
      )}
      {isExternal && <ArrowUpRight aria-hidden="true" className="size-3.5 opacity-80 shrink-0" />}
    </a>
  );
}
