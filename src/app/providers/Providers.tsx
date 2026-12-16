'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useSyncExternalStore, type ReactNode } from 'react';
import { initDemoData, storage } from '@/shared/api';
import { Alert, ToastProvider } from '@/shared/ui';

const noSubscribe = () => () => {};

export function Providers({ children }: { children: ReactNode }) {
  const t = useTranslations('ui');
  const available = useSyncExternalStore(noSubscribe, storage.isAvailable, () => true);

  useEffect(() => {
    try {
      initDemoData();
    } catch {
      // Quota or privacy mode: pages still render and writes surface DomainError.
    }
  }, []);

  return (
    <ToastProvider>
      {!available && <Alert tone="danger">{t('storageUnavailable')}</Alert>}
      {children}
    </ToastProvider>
  );
}
