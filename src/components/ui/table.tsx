import * as React from 'react';
import { cn } from '../../lib/utils';

export function Table({
  className,
  containerClassName,
  ariaLabel = 'Tabel data',
  ...props
}: React.HTMLAttributes<HTMLTableElement> & { ariaLabel?: string; containerClassName?: string }) {
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={ariaLabel}
      className={cn(
        'relative w-full overflow-x-auto min-h-[360px] bg-white focus-visible:outline-2 focus-visible:outline-[#0A58CA]',
        containerClassName
      )}
    >
      <table className={cn('w-full caption-bottom text-[14px]', className)} {...props} />
    </div>
  );
}

export function TableHeader({ className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={cn(
        'sticky top-0 z-10 [&_tr]:border-b border-[#DCE5F0] bg-[#F4F7FB] [&_tr]:hover:bg-transparent',
        className
      )}
      {...props}
    />
  );
}

export function TableBody({ className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={cn('[&_tr:last-child]:border-0', className)} {...props} />;
}

export function TableRow({ className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={cn('border-b border-[#DCE5F0] transition-colors hover:bg-[#F0F6FE]', className)}
      {...props}
    />
  );
}

export function TableHead({
  className,
  scope = 'col',
  ...props
}: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      scope={scope}
      className={cn(
        'h-11 px-4 text-left align-middle font-semibold text-[#526075] text-[12px]',
        className
      )}
      {...props}
    />
  );
}

export function TableCell({ className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn('px-4 py-3 align-middle text-[#0F172A]', className)} {...props} />;
}
