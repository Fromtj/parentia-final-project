'use client';

import { useLocale, useTranslations } from 'next-intl';
import { authService, db } from '@/shared/api';
import { usePathname, useRouter } from '@/shared/config/i18n';
import { LOCALES } from '@/shared/constants';
import { cn } from '@/shared/lib';
import type { Locale } from '@/shared/types';

export function LanguageSwitch() {
  const locale = useLocale();
  const t = useTranslations('language');
  const pathname = usePathname();
  const router = useRouter();

  const select = (next: Locale) => {
    const user = authService.currentUser();
    if (user) db.users.update(user.id, { language: next });
    router.replace(`${pathname}${window.location.search}`, { locale: next });
  };

  return (
    <div role="group" aria-label={t('label')} className="border-line rounded-pill flex border p-0.5">
      {LOCALES.map((item) => (
        <button
          key={item}
          type="button"
          lang={item}
          aria-pressed={item === locale}
          title={t(item)}
          onClick={() => select(item)}
          className={cn('rounded-pill min-h-8 px-2.5 text-xs font-semibold uppercase', item === locale && 'bg-ink text-surface')}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
