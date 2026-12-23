import React from 'react';
import { ArrowUpRight, AlertCircle } from 'lucide-react';
import { ApiLink } from '../../types/api';
import { isValidActionHref, safeHref } from '../../lib/utils';

export function ApiErrorCard({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div
      role="alert"
      className="bg-[#FDE8E8] rounded-[20px] p-4 sm:p-5 ring-1 ring-[#B91C1C]/25 flex flex-wrap items-center justify-between gap-3"
    >
      <div className="flex items-center gap-2.5 text-[#B91C1C]">
        <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
        <span className="text-[14px] font-medium">{message}</span>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="btn-white text-[#0F172A] px-4 min-h-11 sm:min-h-9 text-[13px]"
        >
          Coba Lagi
        </button>
      )}
    </div>
  );
}

export function sanitizeHref(raw: string): string {
  return safeHref(raw);
}

export function ApiLinkButton({
  link,
  variant = 'primary',
}: {
  link: ApiLink;
  variant?: 'primary' | 'sunken' | 'gold';
}) {
  const valid = isValidActionHref(link.url);
  const href = safeHref(link.url);
  const isExternal = /^https?:\/\//i.test(href);
  const cls =
    variant === 'gold'
      ? 'btn-mint min-h-11 px-4 py-2 text-[13px]'
      : variant === 'sunken'
      ? 'btn-white min-h-11 px-4 py-2 text-[13px] font-medium'
      : 'btn-brand min-h-11 px-4 py-2 text-[13px]';

  const content = (
    <>
      <span className="flex flex-col text-left leading-snug min-w-0">
        <span>{link.title}</span>
        {link.description && (
          <span
            className={`text-[12px] font-normal mt-0.5 line-clamp-2 ${
              variant === 'primary' ? 'text-white' : 'text-[#526075]'
            }`}
          >
            {link.description}
          </span>
        )}
      </span>
      {link.badge && (
        <span className="text-[12px] font-semibold px-2 py-0.5 rounded-full bg-black/10 tabular-nums shrink-0">
          {link.badge}
        </span>
      )}
      {valid && isExternal && <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />}
    </>
  );

  if (!valid) {
    return (
      <span
        aria-disabled="true"
        className={`${cls} opacity-60 cursor-not-allowed ${link.description ? 'py-2.5' : ''}`}
      >
        {content}
      </span>
    );
  }

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={`${cls} ${link.description ? 'py-2.5' : ''}`}
    >
      {content}
    </a>
  );
}
