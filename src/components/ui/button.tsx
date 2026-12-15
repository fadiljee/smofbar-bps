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
          'text-white bg-gradient-to-b from-[#0d8274] via-[#0b7366] to-[#085e53] ring-1 ring-white/30 shadow-[0_8px_18px_-6px_rgba(8,94,83,0.42),inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-3px_0_rgba(5,48,42,0.28)] hover:brightness-105 active:translate-y-px',
        destructive:
          'text-white bg-gradient-to-b from-[#dc3d43] to-[#b9252b] ring-1 ring-white/25 shadow-[0_6px_16px_-4px_rgba(185,37,43,0.4),inset_0_1px_0_rgba(255,255,255,0.3),inset_0_-2px_0_rgba(90,14,18,0.25)] hover:brightness-105 active:translate-y-px',
        outline:
          'text-[#1C1C1C] bg-white ring-1 ring-black/12 shadow-[0_4px_12px_-4px_rgba(20,20,20,0.08),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-2px_0_rgba(20,20,20,0.05)] hover:bg-[#F5F5F5] active:translate-y-px',
        secondary:
          'bg-[#DDF1EC] text-[#0A6E61] hover:bg-[#cdeae2]',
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
