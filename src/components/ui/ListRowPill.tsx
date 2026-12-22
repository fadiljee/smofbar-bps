import React from 'react';
import { cn } from '../../lib/utils';
import { CircleArrow } from './CircleArrow';

interface ListRowPillBaseProps {
  title: string;
  subtitle?: string;
  badge?: string;
  leading?: React.ReactNode;
  className?: string;
}

type ListRowPillAsButton = ListRowPillBaseProps & {
  onClick: () => void;
  href?: undefined;
  target?: undefined;
  rel?: undefined;
};

type ListRowPillAsLink = ListRowPillBaseProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

export type ListRowPillProps = ListRowPillAsButton | ListRowPillAsLink;

export function ListRowPill({
  title,
  subtitle,
  badge,
  leading,
  className,
  ...rest
}: ListRowPillProps) {
  const sharedClass = cn(
    'group w-full min-h-[60px] flex items-center justify-between gap-3.5 rounded-[var(--radius-pill)] bg-white border border-[#DCE5F0] dark:bg-[#111B2E] dark:border-[#233350] pl-2.5 pr-2.5 py-2 text-left transition-colors duration-150 hover:border-[#0B63CE] dark:hover:border-[#7DD3FC]/55',
    className
  );

  const inner = (
    <>
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {leading ? (
          <div className="size-10 rounded-full bg-[#F4F7FB] border border-[#DCE5F0] flex items-center justify-center shrink-0 text-[#0F172A] group-hover:bg-[#E8F3FF] group-hover:border-[#93C5FD] dark:bg-[#17233B] dark:border-[#233350] dark:text-[#F0F6FC] dark:group-hover:bg-[#132945] dark:group-hover:border-[#60A5FA]/45 transition-colors">
            {leading}
          </div>
        ) : null}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-jakarta text-sm font-medium text-[#0F172A] dark:text-[#F0F6FC] truncate">
              {title}
            </span>
            {badge ? (
              <span className="font-fira text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#F4F7FB] text-[#526075] border border-[#DCE5F0] dark:bg-[#17233B] dark:text-[#8EA3C0] dark:border-[#233350] shrink-0">
                {badge}
              </span>
            ) : null}
          </div>
          {subtitle ? (
            <p className="font-jakarta text-xs text-[#526075] dark:text-[#8EA3C0] truncate mt-0.5">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
      <CircleArrow variant="outline" size="sm" />
    </>
  );

  if ('href' in rest && rest.href) {
    return (
      <a
        href={rest.href}
        target={rest.target ?? '_blank'}
        rel={rest.rel ?? 'noopener noreferrer'}
        onClick={rest.onClick}
        className={sharedClass}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={rest.onClick} className={sharedClass}>
      {inner}
    </button>
  );
}
