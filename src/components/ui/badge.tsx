import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-[#DDF1EC] text-[#0F9D8A]',
        secondary: 'border-transparent bg-[#F0F0F0] text-[#3D3D3D]',
        destructive: 'border-transparent bg-[#FDE8E8] text-[#E5484D]',
        success: 'border-transparent bg-[#D6F5DC] text-[#2E9E4F]',
        outline: 'border-[#E6E6E6] bg-white text-[#3D3D3D]',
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
