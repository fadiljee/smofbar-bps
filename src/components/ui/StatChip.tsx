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
        'inline-flex items-center gap-3 rounded-[var(--radius-pill)] bg-white/95 backdrop-blur-sm border border-[#DCE5F0] dark:bg-[#111B2E]/95 dark:border-[#233350] px-3.5 py-2 shadow-[0_1px_2px_rgb(0_0_0/0.04)]',
        className
      )}
    >
      {badges && badges.length > 0 ? (
        <div className="flex -space-x-2 shrink-0" aria-hidden="true">
          {badges.slice(0, 3).map((item, idx) => (
            <span
              key={idx}
              className={cn(
                'size-8 rounded-full border-2 border-white dark:border-[#111B2E] inline-flex items-center justify-center text-[11px] font-fira font-semibold',
                idx === 0 && 'bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18]',
                idx === 1 && 'bg-[#E8F3FF] text-[#0A58CA]',
                idx === 2 && 'bg-[#EDF3FA] text-[#0F172A] dark:bg-[#233350] dark:text-[#F0F6FC]'
              )}
            >
              {item}
            </span>
          ))}
        </div>
      ) : null}
      <div className="pr-1">
        <p className="font-fira text-lg font-semibold leading-none text-[#0F172A] dark:text-[#F0F6FC]">
          {value}
        </p>
        <p className="font-jakarta text-[11px] text-[#526075] dark:text-[#8EA3C0] mt-0.5 leading-tight">
          {label}
        </p>
      </div>
    </div>
  );
}
