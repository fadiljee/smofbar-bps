import React from 'react';
import { ArrowRight as ArrowRightIcon } from 'lucide-react';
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
      'bg-[#0B63CE] text-white hover:bg-[#084FB0] dark:bg-[#60A5FA] dark:text-[#080D18] dark:hover:bg-[#7DD3FC] disabled:opacity-60',
    variant === 'light' &&
      'bg-white text-[#0F172A] hover:bg-[#F0F6FE] dark:bg-[#17233B] dark:text-[#F0F6FC] dark:hover:bg-[#1D2C49] disabled:opacity-60',
    variant === 'outline' &&
      'bg-transparent text-[#0F172A] border border-[#CBDDF5] hover:border-[#0B63CE] hover:bg-white dark:text-[#F0F6FC] dark:border-[#2E4266] dark:hover:border-[#7DD3FC]/55 dark:hover:bg-[#17233B]',
    isGhost &&
      'min-h-[44px] text-[#0F172A] hover:text-[#0A58CA] dark:text-[#F0F6FC] dark:hover:text-[#7DD3FC] gap-2 px-0.5',
    className
  );

  const circleClasses = cn(
    'size-9 rounded-full inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-0.5',
    variant === 'solid' && 'bg-white text-[#0B63CE] dark:bg-[#080D18] dark:text-[#60A5FA]',
    variant === 'light' && 'bg-[#0B63CE] text-white dark:bg-[#0B1220] dark:text-[#7DD3FC]',
    variant === 'outline' && 'border border-[#CBDDF5] text-[#0F172A] group-hover:border-[#0B63CE] dark:border-[#2E4266] dark:text-[#F0F6FC] dark:group-hover:border-[#7DD3FC]/55'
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
