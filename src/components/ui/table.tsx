import * as React from 'react';
import { cn } from '../../lib/utils';

export function Table({ className, ...props }: React.HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="relative w-full overflow-x-auto min-h-[360px] bg-white dark:bg-[#111B2E]">
      <table className={cn('w-full caption-bottom text-[14px]', className)} {...props} />
    </div>
  );
}

export function TableHeader({ className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={cn(
        'sticky top-0 z-10 [&_tr]:border-b border-[#DCE5F0] dark:border-[#233350] bg-[#F4F7FB]/95 dark:bg-[#0E1626]/95 backdrop-blur-xs [&_tr]:hover:bg-transparent',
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
      className={cn('border-b border-[#DCE5F0] dark:border-[#233350] transition-colors hover:bg-[#F0F6FE] dark:hover:bg-[#1A2842]', className)}
      {...props}
    />
  );
}

export function TableHead({ className, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={cn(
        'h-11 px-4 text-left align-middle font-semibold text-[#526075] dark:text-[#8EA3C0] text-[12px] ',
        className
      )}
      {...props}
    />
  );
}

export function TableCell({ className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn('px-4 py-3.5 align-middle text-[#0F172A] dark:text-[#F0F6FC]', className)} {...props} />;
}
