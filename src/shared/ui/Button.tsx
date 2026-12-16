import type { ComponentProps } from 'react';
import { cn } from '../lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-terracotta-deep text-surface hover:bg-terracotta',
  secondary: 'border border-control bg-surface text-ink hover:bg-beige/40',
  ghost: 'text-ink hover:bg-beige/40',
  danger: 'bg-danger text-surface hover:bg-danger/90',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-3 text-sm max-w-[300px]',
  md: 'min-h-11 px-5 text-sm max-w-[300px]',
  lg: 'min-h-12 px-7 text-base max-w-[300px]',
};

/** Use for links styled as buttons: <Link className={buttonClasses()} /> */
export function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-control font-medium transition-[background-color,color,border-color,transform,box-shadow] duration-150',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-deep active:translate-y-px',
    'disabled:cursor-not-allowed disabled:opacity-50',
    variants[variant],
    sizes[size],
    className,
  );
}

export interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({ variant, size, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}
