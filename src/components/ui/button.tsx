import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-[13px] font-semibold cursor-pointer transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E61] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'text-white bg-gradient-to-b from-[#108677] via-[#0A6E61] to-[#07564B] ring-1 ring-white/20 shadow-[0_8px_18px_-6px_rgba(10,110,97,0.48),0_2px_4px_rgba(10,110,97,0.18),inset_0_1px_0_rgba(255,255,255,0.38),inset_0_-3px_0_rgba(4,48,42,0.36)] hover:brightness-105 active:translate-y-px active:shadow-[0_3px_10px_-4px_rgba(10,110,97,0.4),inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-1px_0_rgba(4,48,42,0.36)]',
        destructive:
          'text-white bg-gradient-to-b from-[#DC2626] via-[#C81E1E] to-[#991B1B] ring-1 ring-white/20 shadow-[0_8px_18px_-6px_rgba(185,28,28,0.45),0_2px_4px_rgba(185,28,28,0.18),inset_0_1px_0_rgba(255,255,255,0.36),inset_0_-3px_0_rgba(105,12,12,0.38)] hover:brightness-105 active:translate-y-px active:shadow-[0_3px_10px_-4px_rgba(185,28,28,0.38),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(105,12,12,0.38)]',
        outline:
          'text-[#1C1C1C] dark:text-[#EEF4F2] bg-gradient-to-b from-white to-[#F5F5F5] dark:from-[#24322F] dark:to-[#1B2623] ring-1 ring-black/10 dark:ring-white/14 shadow-[0_4px_12px_-4px_rgba(20,20,20,0.12),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-2px_0_rgba(20,20,20,0.08)] dark:shadow-[0_4px_12px_-4px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-2px_0_rgba(0,0,0,0.45)] hover:from-white hover:to-[#EFEFEF] dark:hover:from-[#2B3B37] dark:hover:to-[#202D2A] active:translate-y-px active:shadow-[0_1px_4px_rgba(20,20,20,0.08),inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-1px_0_rgba(20,20,20,0.08)]',
        secondary:
          'text-[#0A6E61] dark:text-[#7EE3D4] bg-gradient-to-b from-[#EAF7F4] to-[#D2ECE5] dark:from-[#133D38] dark:to-[#0E2F2B] ring-1 ring-[#0A6E61]/18 dark:ring-[#4DB6AC]/30 shadow-[0_5px_12px_-4px_rgba(10,110,97,0.20),inset_0_1px_0_rgba(255,255,255,0.88),inset_0_-2px_0_rgba(10,110,97,0.16)] dark:shadow-[0_5px_12px_-4px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(126,227,212,0.2),inset_0_-2px_0_rgba(0,0,0,0.35)] hover:brightness-[0.98] dark:hover:brightness-110 active:translate-y-px active:shadow-[0_2px_6px_-2px_rgba(10,110,97,0.16),inset_0_1px_0_rgba(255,255,255,0.75),inset_0_-1px_0_rgba(10,110,97,0.16)]',
        ghost:
          'text-[#3D3D3D] hover:bg-[#F0F0F0] hover:text-[#1C1C1C]',
        link: 'text-[#0A6E61] underline-offset-4 hover:underline',
      },
      size: {
        default: 'min-h-11 px-4 py-2',
        sm: 'min-h-11 sm:min-h-9 rounded-lg px-3 text-xs',
        lg: 'min-h-11 rounded-2xl px-6 text-sm',
        icon: 'size-11 sm:size-9 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, type = 'button', ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        {...(!asChild ? { type } : {})}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
