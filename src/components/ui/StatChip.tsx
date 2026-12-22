import React from 'react';
import { cn } from '../../lib/utils';

export interface StatChipProps {
  value: string;
  label: string;
  badges?: React.ReactNode[];
  className?: string;
}

export function StatChip({ value, label, badges, className }: StatChipProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-3 rounded-[var(--radius-pill)] bg-white/95 backdrop-blur-sm border border-[#E4E1DA] dark:bg-[#161F1D]/95 dark:border-[#273532] px-3.5 py-2 shadow-[0_1px_2px_rgb(0_0_0/0.04)]',
        className
      )}
    >
      {badges && badges.length > 0 ? (
        <div className="flex -space-x-2 shrink-0" aria-hidden="true">
          {badges.slice(0, 3).map((item, idx) => (
            <span
              key={idx}
              className={cn(
                'size-8 rounded-full border-2 border-white dark:border-[#161F1D] inline-flex items-center justify-center text-[11px] font-fira font-semibold',
                idx === 0 && 'bg-[#141414] text-white dark:bg-[#2DD4BF] dark:text-[#0B100F]',
                idx === 1 && 'bg-[#D4F53C] text-[#141414]',
                idx === 2 && 'bg-[#E4E1DA] text-[#141414] dark:bg-[#273532] dark:text-[#EEF4F2]'
              )}
            >
              {item}
            </span>
          ))}
        </div>
      ) : null}
      <div className="pr-1">
        <p className="font-fira text-lg font-semibold leading-none text-[#141414] dark:text-[#EEF4F2]">
          {value}
        </p>
        <p className="font-jakarta text-[11px] text-[#6A6A64] dark:text-[#8FA59F] mt-0.5 leading-tight">
          {label}
        </p>
      </div>
    </div>
  );
}
