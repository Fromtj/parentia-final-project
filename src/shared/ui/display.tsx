import type { ComponentProps } from 'react';
import { cn } from '../lib/cn';

export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-6xl px-4 sm:px-6', className)} {...props} />;
}

export function Card({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('rounded-card border-line bg-surface shadow-soft border p-5 transition-[border-color,box-shadow] duration-200 hover:border-beige', className)} {...props} />;
}

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'danger';

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-beige/40 text-ink',
  accent: 'bg-terracotta/20 text-ink',
  success: 'bg-sage/30 text-ink',
  danger: 'bg-danger/10 text-danger',
};

export function Badge({ tone = 'neutral', className, ...props }: ComponentProps<'span'> & { tone?: BadgeTone }) {
  return <span className={cn('rounded-pill inline-flex px-2.5 py-0.5 text-xs font-medium', tones[tone], className)} {...props} />;
}

export function Avatar({ name, src, className }: { name: string; src?: string; className?: string }) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase();
  return (
    <span
      role="img"
      aria-label={name}
      className={cn('bg-sage/40 text-ink rounded-pill inline-flex size-10 shrink-0 items-center justify-center overflow-hidden text-sm font-semibold', className)}
    >
      {src ? (
        // Avatars are local data URLs, which next/image cannot optimise.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" className="size-full object-cover" />
      ) : (
        initials
      )}
    </span>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn('rounded-control bg-beige/40 h-4 animate-pulse', className)} />;
}
