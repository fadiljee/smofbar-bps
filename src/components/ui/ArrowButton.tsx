import React from 'react';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { cn } from '../../lib/utils';

export type ArrowButtonVariant = 'solid' | 'light' | 'outline' | 'ghost-link';

interface ArrowButtonBaseProps {
  variant?: ArrowButtonVariant;
  children: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
}

type ArrowButtonAsButton = ArrowButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    href?: undefined;
  };

type ArrowButtonAsAnchor = ArrowButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> & {
    href: string;
  };

export type ArrowButtonProps = ArrowButtonAsButton | ArrowButtonAsAnchor;

export function ArrowButton({
  variant = 'solid',
  children,
  className,
  fullWidth = false,
  ...rest
}: ArrowButtonProps) {
  const isGhost = variant === 'ghost-link';

  const containerClasses = cn(
    'group inline-flex items-center justify-between gap-3 font-medium text-sm transition-colors duration-150 select-none',
    fullWidth && 'w-full',
    !isGhost && 'h-12 pl-6 pr-1.5 rounded-[var(--radius-pill)]',
    variant === 'solid' &&
      'bg-[#141414] text-white hover:bg-[#2B2B2B] disabled:opacity-60',
    variant === 'light' &&
      'bg-white text-[#141414] hover:bg-[#F6F3EE] disabled:opacity-60',
    variant === 'outline' &&
      'bg-transparent text-[#141414] border border-[#CFCBC2] hover:border-[#141414] hover:bg-white',
    isGhost &&
      'min-h-[44px] text-[#141414] hover:text-[#6A6A64] gap-2 px-0.5',
    className
  );

  const circleClasses = cn(
    'size-9 rounded-full inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-0.5',
    variant === 'solid' && 'bg-white text-[#141414]',
    variant === 'light' && 'bg-[#141414] text-white',
    variant === 'outline' && 'border border-[#CFCBC2] text-[#141414] group-hover:border-[#141414]'
  );

  const content = (
    <>
      <span className={cn(fullWidth && 'flex-1 text-center pl-4')}>{children}</span>
      {isGhost ? (
        <ArrowRightIcon
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
        />
      ) : (
        <span className={circleClasses} aria-hidden="true">
          <ArrowRightIcon className="size-4 stroke-[1.75]" />
        </span>
      )}
    </>
  );

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <a href={href} className={containerClasses} {...anchorProps}>
        {content}
      </a>
    );
  }

  const { type = 'button', ...buttonProps } = rest as ArrowButtonAsButton;
  return (
    <button type={type} className={containerClasses} {...buttonProps}>
      {content}
    </button>
  );
}
