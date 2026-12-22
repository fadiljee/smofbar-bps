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
    'group w-full min-h-[60px] flex items-center justify-between gap-3.5 rounded-[var(--radius-pill)] bg-white border border-[#E4E1DA] dark:bg-[#161F1D] dark:border-[#273532] pl-2.5 pr-2.5 py-2 text-left transition-colors duration-150 hover:border-[#141414] dark:hover:border-[#5EEAD4]/50',
    className
  );

  const inner = (
    <>
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {leading ? (
          <div className="size-10 rounded-full bg-[#F6F3EE] border border-[#E4E1DA] flex items-center justify-center shrink-0 text-[#141414] group-hover:bg-[#EBFA9C] group-hover:border-[#D4F53C] dark:bg-[#1D2825] dark:border-[#273532] dark:text-[#EEF4F2] dark:group-hover:bg-[#133530] dark:group-hover:border-[#2DD4BF]/40 transition-colors">
            {leading}
          </div>
        ) : null}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-jakarta text-sm font-medium text-[#141414] dark:text-[#EEF4F2] truncate">
              {title}
            </span>
            {badge ? (
              <span className="font-fira text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#F6F3EE] text-[#6A6A64] border border-[#E4E1DA] dark:bg-[#1D2825] dark:text-[#8FA59F] dark:border-[#273532] shrink-0">
                {badge}
              </span>
            ) : null}
          </div>
          {subtitle ? (
            <p className="font-jakarta text-xs text-[#6A6A64] dark:text-[#8FA59F] truncate mt-0.5">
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
