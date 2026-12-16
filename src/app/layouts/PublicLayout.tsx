import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { Footer } from '@/widgets/footer';
import { Header } from '@/widgets/header';

export function PublicLayout({ children }: { children: ReactNode }) {
  const t = useTranslations('nav');
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#content" className="bg-surface sr-only z-50 p-3 focus:not-sr-only focus:fixed">
        {t('skip')}
      </a>
      <Header />
      <main id="content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
