import React from 'react';
import { cn } from '../../lib/utils';

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn('skeleton-shimmer rounded-xl bg-[#EAEAEA] dark:bg-[#1F2B28]', className)}
      {...props}
    />
  );
}
