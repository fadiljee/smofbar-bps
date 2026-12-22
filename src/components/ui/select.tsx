import * as React from 'react';
import * as SelectPrimitive from '@radix-ui/react-select';
import {
  Check as CheckIcon,
  ChevronDown as ChevronDownIcon,
  ChevronUp as ChevronUpIcon,
} from 'lucide-react';
import { cn } from '../../lib/utils';

export const Select = SelectPrimitive.Root;
export const SelectGroup = SelectPrimitive.Group;
export const SelectValue = SelectPrimitive.Value;

export const SelectTrigger = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      'flex h-11 w-full items-center justify-between gap-2 rounded-[12px] border border-[#E6E6E6] bg-[#F5F5F5] px-3.5 py-2 text-[13.5px] text-[#1C1C1C] transition cursor-pointer placeholder:text-[#6B6B6B] hover:bg-[#EFEFEF] focus:outline-none focus:border-[#0A6E61] focus:ring-4 focus:ring-[#DDF1EC] focus:bg-white dark:border-[#2C3C38] dark:bg-[#192421] dark:text-[#EEF4F2] dark:placeholder:text-[#7D948E] dark:hover:bg-[#212E2B] dark:focus:border-[#2DD4BF] dark:focus:ring-[#2DD4BF]/20 dark:focus:bg-[#1E2B28] disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 [&>span]:text-left',
      className
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <ChevronDownIcon className="size-4 shrink-0 text-[#525252] dark:text-[#8FA59F]" aria-hidden="true" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
));
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

export const SelectScrollUpButton = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn('flex cursor-default items-center justify-center py-1 text-[#525252]', className)}
    {...props}
  >
    <ChevronUpIcon className="size-4" aria-hidden="true" />
  </SelectPrimitive.ScrollUpButton>
));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;

export const SelectScrollDownButton = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn('flex cursor-default items-center justify-center py-1 text-[#525252]', className)}
    {...props}
  >
    <ChevronDownIcon className="size-4" aria-hidden="true" />
  </SelectPrimitive.ScrollDownButton>
));
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;

export const SelectContent = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = 'popper', sideOffset = 6, ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      position={position}
      sideOffset={sideOffset}
      className={cn(
        'relative z-[70] max-h-72 min-w-[8rem] overflow-hidden rounded-[14px] border border-[#E6E6E6] bg-white text-[#1C1C1C] shadow-[0_12px_32px_-8px_rgba(20,20,20,0.16)] dark:border-[#2C3C38] dark:bg-[#161F1D] dark:text-[#EEF4F2] dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.65)]',
        className
      )}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn(
          'p-1.5',
          position === 'popper' &&
            'w-full min-w-[var(--radix-select-trigger-width)] max-w-[92vw]'
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
));
SelectContent.displayName = SelectPrimitive.Content.displayName;

export const SelectLabel = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn('px-2.5 py-1.5 text-[11px] font-semibold text-[#6B6B6B]', className)}
    {...props}
  />
));
SelectLabel.displayName = SelectPrimitive.Label.displayName;

export const SelectItem = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      'relative flex w-full cursor-pointer select-none items-center rounded-[8px] py-2 pl-3 pr-8 text-[13px] text-[#1C1C1C] outline-none transition-colors focus:bg-[#DDF1EC]/65 focus:text-[#0A6E61] focus:ring-2 focus:ring-inset focus:ring-[#0A6E61] data-[state=checked]:font-semibold data-[state=checked]:text-[#0A6E61] dark:text-[#EEF4F2] dark:focus:bg-[#133D38]/80 dark:focus:text-[#5EEAD4] dark:focus:ring-[#2DD4BF]/60 dark:data-[state=checked]:text-[#5EEAD4] data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      className
    )}
    {...props}
  >
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    <span className="absolute right-2.5 flex size-4 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <CheckIcon className="size-4 text-[#0A6E61] dark:text-[#5EEAD4]" aria-hidden="true" />
      </SelectPrimitive.ItemIndicator>
    </span>
  </SelectPrimitive.Item>
));
SelectItem.displayName = SelectPrimitive.Item.displayName;

export const SelectSeparator = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn('-mx-1 my-1 h-px bg-[#EFEFEF] dark:bg-[#273532]', className)}
    {...props}
  />
));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;

const EMPTY_SENTINEL = '__radix_empty__';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectFieldProps {
  id?: string;
  name?: string;
  value: string | number;
  onValueChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  'aria-label'?: string;
}

/**
 * Convenience wrapper over Radix shadcn Select that safely maps empty-string
 * option values (e.g. "Semua...") so Radix SelectItem never throws on value="".
 */
export function SelectField({
  id,
  name,
  value,
  onValueChange,
  options,
  placeholder = 'Pilih...',
  disabled,
  required,
  className,
  'aria-label': ariaLabel,
}: SelectFieldProps) {
  const stringVal = String(value ?? '');
  const radixVal = stringVal === '' ? EMPTY_SENTINEL : stringVal;
  const hasMatchingOption = options.some(
    (o) => (o.value === '' ? EMPTY_SENTINEL : o.value) === radixVal
  );

  return (
    <Select
      name={name}
      value={hasMatchingOption ? radixVal : undefined}
      onValueChange={(next) => onValueChange(next === EMPTY_SENTINEL ? '' : next)}
      disabled={disabled}
      required={required}
    >
      <SelectTrigger id={id} aria-label={ariaLabel} className={className}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((opt) => {
          const itemVal = opt.value === '' ? EMPTY_SENTINEL : opt.value;
          return (
            <SelectItem key={itemVal} value={itemVal} disabled={opt.disabled}>
              {opt.label}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}
