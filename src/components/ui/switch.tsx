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
  const control = (
    <SwitchPrimitive.Root
      id={id}
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      className={cn(
        'peer relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] focus-visible:ring-offset-2 data-[state=checked]:bg-[#0B63CE] data-[state=unchecked]:bg-[#D6DCE5] dark:data-[state=unchecked]:bg-[#243654] dark:data-[state=checked]:bg-[#0D6EFD]',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      )}
    >
      <SwitchPrimitive.Thumb
        className="pointer-events-none block size-5 rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-transform duration-200 ease-out data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
      />
    </SwitchPrimitive.Root>
  );

  if (!label && !description) {
    return control;
  }

  if (variant === 'card') {
    return (
      <div
        onClick={() => !disabled && onCheckedChange(!checked)}
        className={cn(
          'flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 transition-colors select-none',
          checked
            ? 'border-[#0B63CE]/35 bg-[#E8F3FF]/60 dark:border-[#60A5FA]/35 dark:bg-[#132945]/75'
            : 'border-[#DCE5F0] bg-[#F4F7FB]/75 hover:bg-[#F4F7FB] dark:border-[#233350] dark:bg-[#17233B] dark:hover:bg-[#1D2C49]',
          disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',
          className
        )}
      >
        <div className="min-w-0 space-y-0.5">
          {label && (
            <p className="text-[13px] font-semibold text-[#1C1C1C] leading-snug">{label}</p>
          )}
          {description && (
            <p className="text-[11.5px] text-[#6B6B6B] leading-relaxed">{description}</p>
          )}
        </div>
        <div onClick={(e) => e.stopPropagation()} className="shrink-0">
          {control}
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => !disabled && onCheckedChange(!checked)}
      className={cn(
        'inline-flex items-center gap-2.5 rounded-xl border px-3 py-2 transition-colors select-none',
        checked
          ? 'border-[#0B63CE]/35 bg-[#E8F3FF]/60 text-[#0A58CA] dark:border-[#60A5FA]/35 dark:bg-[#132945]/75 dark:text-[#7DD3FC]'
          : 'border-[#DCE5F0] bg-white hover:bg-[#F4F7FB] text-[#334155] dark:border-[#233350] dark:bg-[#111B2E] dark:hover:bg-[#1D2C49] dark:text-[#C5D4E8]',
        disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',
        className
      )}
    >
      <div onClick={(e) => e.stopPropagation()} className="shrink-0 flex items-center">
        {control}
      </div>
      <div className="min-w-0">
        {label && <span className="text-[13px] font-medium leading-snug">{label}</span>}
        {description && (
          <p className="text-[11px] text-[#6B6B6B] leading-snug">{description}</p>
        )}
      </div>
    </div>
  );
}
