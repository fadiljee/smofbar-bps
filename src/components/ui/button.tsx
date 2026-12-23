import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[13px] font-semibold cursor-pointer transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A58CA] dark:focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B1220] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'btn-brand',
        destructive: 'btn-destructive-glass',
        outline: 'btn-white',
        secondary: 'btn-mint',
        ghost:
          'text-[#334155] dark:text-[#C5D4E8] hover:bg-[#E8F3FF] dark:hover:bg-white/10 hover:text-[#0A58CA] dark:hover:text-[#7DD3FC]',
        link: 'text-[#0A58CA] dark:text-[#7DD3FC] underline-offset-4 hover:underline',
      },
      size: {
        default: 'min-h-11 px-4.5 py-2',
        sm: 'min-h-11 sm:min-h-9 px-3.5 text-xs',
        lg: 'min-h-12 px-6 text-sm',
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
