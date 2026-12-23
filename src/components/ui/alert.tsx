import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const alertVariants = cva('relative w-full rounded-lg border px-4 py-3 text-sm', {
  variants: {
    variant: {
      default: 'bg-white border-slate-200 text-slate-900 dark:bg-[#111B2E] dark:border-[#233350] dark:text-[#F0F6FC]',
      destructive: 'bg-red-50 border-red-200 text-red-900 dark:bg-rose-950/55 dark:border-rose-500/35 dark:text-rose-200',
      success: 'bg-emerald-50 border-emerald-200 text-emerald-900 dark:bg-emerald-950/55 dark:border-emerald-500/35 dark:text-emerald-200',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

export function Alert({ className, variant, ...props }: AlertProps) {
  return <div role="alert" className={cn(alertVariants({ variant }), className)} {...props} />;
}

export function AlertTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h5 className={cn('mb-1 font-semibold leading-none tracking-tight', className)} {...props} />;
}

export function AlertDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <div className={cn('text-sm opacity-90', className)} {...props} />;
}
