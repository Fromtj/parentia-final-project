'use client';

import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { cn } from '../lib/cn';
import { Button } from './Button';

export function Spinner({ className }: { className?: string }) {
  return <span aria-hidden className={cn('border-beige border-t-terracotta-deep rounded-pill inline-block size-5 animate-spin border-2', className)} />;
}

export function LoadingState() {
  const t = useTranslations('ui');
  return (
    <div role="status" className="text-muted flex items-center justify-center gap-3 py-12 text-sm">
      <Spinner />
      {t('loading')}
    </div>
  );
}

export function EmptyState({ title, text, action }: { title?: string; text?: string; action?: ReactNode }) {
  const t = useTranslations('ui');
  return (
    <div className="rounded-card border-control/50 flex flex-col items-center gap-3 border border-dashed px-6 py-10 text-center">
      <h3>{title ?? t('emptyTitle')}</h3>
      {text && <p className="text-muted max-w-md text-sm">{text}</p>}
      {action}
    </div>
  );
}

export function ErrorState({ text, onRetry }: { text?: string; onRetry?: () => void }) {
  const t = useTranslations('ui');
  const actions = useTranslations('actions');
  return (
    <div role="alert" className="rounded-card border-danger/40 bg-danger/5 flex flex-col items-center gap-3 border px-6 py-10 text-center">
      <h3>{t('errorTitle')}</h3>
      {text && <p className="text-muted max-w-md text-sm">{text}</p>}
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          {actions('retry')}
        </Button>
      )}
    </div>
  );
}

/** Success and error feedback after an action. */
export function Alert({ tone, children }: { tone: 'success' | 'danger'; children: ReactNode }) {
  return (
    <p
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cn('rounded-control border px-4 py-3 text-sm', tone === 'success' ? 'border-success text-success' : 'border-danger text-danger')}
    >
      {children}
    </p>
  );
}
