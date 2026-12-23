import React from 'react';
import { ArrowRight as ArrowRightIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

export type CircleArrowVariant = 'light' | 'outline' | 'solid';

export interface CircleArrowProps {
  variant?: CircleArrowVariant;
  size?: 'sm' | 'md';
  className?: string;
}

export function CircleArrow({
  variant = 'outline',
  size = 'md',
  className,
}: CircleArrowProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex items-center justify-center rounded-full shrink-0 transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150',
        size === 'sm' ? 'size-9' : 'size-10',
        variant === 'light' && 'bg-white text-[#0F172A] dark:bg-[#17233B] dark:text-[#F0F6FC]',
        variant === 'outline' &&
          'bg-white border border-[#CBDDF5] text-[#0F172A] group-hover:border-[#0B63CE] group-hover:bg-[#0B63CE] group-hover:text-white dark:bg-[#17233B] dark:border-[#2E4266] dark:text-[#F0F6FC] dark:group-hover:border-[#60A5FA]/65 dark:group-hover:bg-[#132945] dark:group-hover:text-[#7DD3FC]',
        variant === 'solid' && 'bg-[#0B63CE] text-white dark:bg-[#60A5FA] dark:text-[#080D18]',
        className
      )}
    >
      <ArrowRightIcon className="size-4 stroke-[1.75] transition-transform duration-150 group-hover:translate-x-0.5" />
    </span>
  );
}
