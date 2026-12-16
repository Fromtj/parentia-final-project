'use client';

import { ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/shared/config/i18n';
import { Button } from './Button';

export function BackButton({ fallback = '/' }: { fallback?: string }) {
  const t = useTranslations('actions');
  const router = useRouter();
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={() => {
        if (typeof window !== 'undefined' && window.history.length > 1) router.back();
        else router.push(fallback);
      }}
      aria-label={t('previous')}
      className="w-fit"
    >
      <ArrowLeft aria-hidden className="size-4" />
      {t('previous')}
    </Button>
  );
}
