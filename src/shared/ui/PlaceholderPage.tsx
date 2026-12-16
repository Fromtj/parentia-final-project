'use client';

import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Container } from './display';
import { EmptyState } from './states';

export interface PlaceholderPageProps {
  titleKey: string;
  /** Contributor workspace number from ROUTES.md. */
  owner?: 1 | 2 | 3 | 4;
  children?: ReactNode;
}

/** Temporary. Delete the usage once the real page is built. */
export function PlaceholderPage({ titleKey, children }: PlaceholderPageProps) {
  const titles = useTranslations('titles');
  const t = useTranslations('placeholder');
  return (
    <Container className="flex flex-col gap-6 py-10">
      <h1>{titles(titleKey)}</h1>
      <EmptyState text={t('text')} />
      {children}
    </Container>
  );
}
