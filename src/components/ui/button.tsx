import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-[13px] font-semibold transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F9D8A] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'text-white backdrop-blur-xl bg-gradient-to-b from-[#1fb5a3]/88 via-[#149e8d]/88 to-[#0e8577]/92 ring-1 ring-white/35 shadow-[0_8px_18px_-6px_rgba(14,133,119,0.42),inset_0_1px_0_rgba(255,255,255,0.42),inset_0_-3px_0_rgba(8,68,60,0.24)] hover:brightness-105 active:translate-y-px',
        destructive:
          'text-white bg-gradient-to-b from-[#ef5b60] to-[#dc3d43] ring-1 ring-white/25 shadow-[0_6px_16px_-4px_rgba(229,72,77,0.4),inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-2px_0_rgba(120,20,24,0.22)] hover:brightness-105 active:translate-y-px',
        outline:
          'text-[#1C1C1C] bg-white/75 backdrop-blur-md ring-1 ring-black/10 shadow-[0_4px_12px_-4px_rgba(20,20,20,0.08),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-2px_0_rgba(20,20,20,0.05)] hover:bg-white active:translate-y-px',
        secondary:
          'bg-[#DDF1EC] text-[#0F9D8A] hover:bg-[#cdeae2]',
        ghost:
          'text-[#3D3D3D] hover:bg-[#F0F0F0] hover:text-[#1C1C1C]',
        link: 'text-[#0F9D8A] underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 rounded-lg px-3 text-xs',
        lg: 'h-11 rounded-2xl px-6 text-sm',
        icon: 'h-9 w-9 rounded-full',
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
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = 'Button';
