import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { SignalHigh, SignalLow, SignalMedium } from 'lucide-react';
import { cn } from '../../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[12px] font-semibold whitespace-nowrap transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-[#0F172A] text-white',
        secondary: 'border-[#DCE5F0] bg-[#EDF3FA] text-[#334155]',
        destructive: 'border-transparent bg-[#B91C1C] text-white',
        outline: 'border-[#C5D1E0] bg-white text-[#334155]',
        success: 'border-[#166534]/25 bg-[#D6F5DC] text-[#166534]',
        warning: 'border-[#92400E]/25 bg-[#FEF5D2] text-[#92400E]',
        info: 'border-[#93C5FD] bg-[#E8F3FF] text-[#0A58CA]',
        purple: 'border-[#C5D1E0] bg-[#EDF3FA] text-[#334155]',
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
    pill: 'bg-[#EDF3FA] text-[#334155]',
    icon: 'text-[#526075]',
  },
  in_progress: {
    pill: 'bg-[#FEF5D2] text-[#92400E]',
    icon: 'text-[#92400E]',
  },
  in_review: {
    pill: 'bg-[#E8F3FF] text-[#0A58CA]',
    icon: 'text-[#0A58CA]',
  },
  completed: {
    pill: 'bg-[#D6F5DC] text-[#166534]',
    icon: 'text-[#166534]',
  },
  error: {
    pill: 'bg-[#FDE8E8] text-[#B91C1C]',
    icon: 'text-[#B91C1C]',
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
    pill: 'bg-[#EDF3FA] text-[#334155]',
    iconClass: 'text-[#526075]',
    Icon: SignalLow,
  },
  tinggi: {
    label: 'Tinggi',
    pill: 'bg-[#FEF5D2] text-[#92400E]',
    iconClass: 'text-[#92400E]',
    Icon: SignalMedium,
  },
  mendesak: {
    label: 'Mendesak',
    pill: 'bg-[#FDE8E8] text-[#B91C1C]',
    iconClass: 'text-[#B91C1C]',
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
