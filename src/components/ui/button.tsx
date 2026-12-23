import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[13px] font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] focus-visible:ring-offset-2 disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'btn-brand',
        destructive: 'btn-destructive-glass',
        outline: 'btn-white',
        secondary: 'btn-mint',
        ghost: 'text-[#334155] hover:bg-[#E8F3FF] hover:text-[#0A58CA]',
        link: 'text-[#0A58CA] underline-offset-4 hover:underline',
      },
      size: {
        default: 'min-h-11 sm:min-h-10 px-4 py-2',
        sm: 'min-h-11 sm:min-h-9 px-3.5 text-[12px]',
        lg: 'min-h-12 px-6 text-[14px]',
        icon: 'size-11 sm:size-9 p-0',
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
