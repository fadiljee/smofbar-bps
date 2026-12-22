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
        variant === 'light' && 'bg-white text-[#141414] dark:bg-[#1D2825] dark:text-[#EEF4F2]',
        variant === 'outline' &&
          'bg-white border border-[#CFCBC2] text-[#141414] group-hover:border-[#141414] group-hover:bg-[#141414] group-hover:text-white dark:bg-[#1D2825] dark:border-[#344743] dark:text-[#EEF4F2] dark:group-hover:border-[#2DD4BF]/60 dark:group-hover:bg-[#133530] dark:group-hover:text-[#5EEAD4]',
        variant === 'solid' && 'bg-[#141414] text-white dark:bg-[#2DD4BF] dark:text-[#0B100F]',
        className
      )}
    >
      <ArrowRightIcon className="size-4 stroke-[1.75] transition-transform duration-150 group-hover:translate-x-0.5" />
    </span>
  );
}
