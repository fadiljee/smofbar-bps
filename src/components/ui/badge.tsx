import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { SignalHigh, SignalLow, SignalMedium } from 'lucide-react';
import { cn } from '../../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold whitespace-nowrap transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900',
        secondary: 'border-zinc-200/80 bg-zinc-100 text-zinc-800 dark:border-white/10 dark:bg-[#1F2C29] dark:text-[#D5E3DF]',
        destructive: 'border-transparent bg-red-600 text-white',
        outline: 'border-zinc-200 bg-white text-zinc-800 dark:border-white/15 dark:bg-[#161F1D] dark:text-[#D5E3DF]',
        success: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300',
        warning: 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300',
        info: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300',
        purple: 'border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-300',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export type StatusBadgeKind = 'draft' | 'in_progress' | 'in_review' | 'completed' | 'error';

const STATUS_BADGE_STYLES: Record<StatusBadgeKind, { pill: string; icon: string }> = {
  draft: {
    pill: 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-[#C2D1CD]',
    icon: 'text-slate-600 dark:text-[#8FA59F]',
  },
  in_progress: {
    pill: 'bg-amber-100/80 text-amber-700 dark:bg-amber-500/18 dark:text-amber-300',
    icon: 'text-amber-600 dark:text-amber-400',
  },
  in_review: {
    pill: 'bg-blue-50 text-blue-700 dark:bg-sky-500/18 dark:text-sky-300',
    icon: 'text-blue-600 dark:text-sky-400',
  },
  completed: {
    pill: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/18 dark:text-emerald-300',
    icon: 'text-emerald-600 dark:text-emerald-400',
  },
  error: {
    pill: 'bg-red-50 text-red-700 dark:bg-rose-500/20 dark:text-rose-300',
    icon: 'text-red-600 dark:text-rose-400',
  },
};

function StatusGlyph({ status, className }: { status: StatusBadgeKind; className?: string }) {
  if (status === 'draft') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className={cn('size-3.5 shrink-0', className)}>
        <circle
          cx="8"
          cy="8"
          r="5.75"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="3 2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (status === 'in_progress') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className={cn('size-3.5 shrink-0', className)}>
        <circle cx="8" cy="8" r="5.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 2.25 A5.75 5.75 0 0 1 8 13.75 Z" fill="currentColor" />
      </svg>
    );
  }
  if (status === 'in_review') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className={cn('size-3.5 shrink-0', className)}>
        <circle cx="8" cy="8" r="5.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 8 L8 2.25 A5.75 5.75 0 1 1 2.25 8 Z" fill="currentColor" />
      </svg>
    );
  }
  if (status === 'completed') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true" className={cn('size-3.5 shrink-0', className)}>
        <circle cx="8" cy="8" r="6.5" fill="currentColor" />
        <path
          d="M5.2 8.2 L7.1 10.1 L10.9 6.1"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={cn('size-3.5 shrink-0', className)}>
      <circle cx="8" cy="8" r="6.5" fill="currentColor" />
      <path
        d="M5.8 5.8 L10.2 10.2 M10.2 5.8 L5.8 10.2"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: StatusBadgeKind;
  iconOnly?: boolean;
}

export function StatusBadge({
  status,
  iconOnly = false,
  className,
  children,
  ...props
}: StatusBadgeProps) {
  const style = STATUS_BADGE_STYLES[status];
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium whitespace-nowrap transition-colors',
        iconOnly ? 'size-6 justify-center p-0' : 'gap-1.5 px-2.5 py-0.5 text-[12px]',
        style.pill,
        className
      )}
      {...props}
    >
      <StatusGlyph status={status} className={style.icon} />
      {!iconOnly && children}
    </span>
  );
}

export type PriorityBadgeLevel = 'normal' | 'tinggi' | 'mendesak';

const PRIORITY_BADGE_META: Record<
  PriorityBadgeLevel,
  { label: string; pill: string; iconClass: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  normal: {
    label: 'Normal',
    pill: 'bg-slate-100 text-slate-700',
    iconClass: 'text-slate-500',
    Icon: SignalLow,
  },
  tinggi: {
    label: 'Tinggi',
    pill: 'bg-amber-100/80 text-amber-700',
    iconClass: 'text-amber-600',
    Icon: SignalMedium,
  },
  mendesak: {
    label: 'Mendesak',
    pill: 'bg-red-50 text-red-700',
    iconClass: 'text-red-600',
    Icon: SignalHigh,
  },
};

export interface PriorityBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  priority: PriorityBadgeLevel;
}

export function PriorityBadge({
  priority,
  className,
  children,
  ...props
}: PriorityBadgeProps) {
  const meta = PRIORITY_BADGE_META[priority] ?? PRIORITY_BADGE_META.normal;
  const Icon = meta.Icon;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12px] font-medium whitespace-nowrap transition-colors',
        meta.pill,
        className
      )}
      {...props}
    >
      <Icon aria-hidden="true" className={cn('size-3.5 shrink-0', meta.iconClass)} />
      {children ?? meta.label}
    </span>
  );
}
