import * as React from 'react';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import { cn } from '../../lib/utils';

export interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: React.ReactNode;
  description?: React.ReactNode;
  disabled?: boolean;
  id?: string;
  className?: string;
  variant?: 'inline' | 'card';
}

export function Switch({
  checked,
  onCheckedChange,
  label,
  description,
  disabled = false,
  id,
  className,
  variant = 'inline',
}: SwitchProps) {
  const generatedId = React.useId();
  const switchId = id ?? generatedId;

  const control = (
    <SwitchPrimitive.Root
      id={switchId}
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      className={cn(
        'peer relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] focus-visible:ring-offset-2 data-[state=checked]:bg-[#0B63CE] data-[state=unchecked]:bg-[#76889E]',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      )}
    >
      <SwitchPrimitive.Thumb
        className="pointer-events-none block size-5 rounded-full bg-white shadow-sm ring-1 ring-black/10 transition-transform duration-150 data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
      />
    </SwitchPrimitive.Root>
  );

  if (!label && !description) {
    return control;
  }

  if (variant === 'card') {
    return (
      <label
        htmlFor={switchId}
        className={cn(
          'flex min-h-11 items-center justify-between gap-3 rounded-xl border px-3.5 py-3 transition-colors select-none',
          checked
            ? 'border-[#0B63CE]/40 bg-[#E8F3FF]/70'
            : 'border-[#DCE5F0] bg-[#F4F7FB] hover:bg-[#EDF3FA]',
          disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',
          className
        )}
      >
        <span className="min-w-0 space-y-0.5">
          {label && (
            <span className="block text-[13px] font-semibold text-[#0F172A] leading-snug">{label}</span>
          )}
          {description && (
            <span className="block text-[12px] text-[#526075] leading-relaxed">{description}</span>
          )}
        </span>
        <span className="shrink-0">{control}</span>
      </label>
    );
  }

  return (
    <label
      htmlFor={switchId}
      className={cn(
        'inline-flex min-h-11 items-center gap-2.5 rounded-xl border px-3 py-2 transition-colors select-none',
        checked
          ? 'border-[#0B63CE]/40 bg-[#E8F3FF]/70 text-[#0A58CA]'
          : 'border-[#DCE5F0] bg-white hover:bg-[#F4F7FB] text-[#334155]',
        disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',
        className
      )}
    >
      <span className="shrink-0 flex items-center">{control}</span>
      <span className="min-w-0">
        {label && <span className="block text-[13px] font-medium leading-snug">{label}</span>}
        {description && (
          <span className="block text-[12px] text-[#526075] leading-snug">{description}</span>
        )}
      </span>
    </label>
  );
}
