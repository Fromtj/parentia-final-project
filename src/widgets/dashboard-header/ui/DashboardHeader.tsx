'use client';

import { Menu } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { UserMenu } from '@/features/authentication';
import { LanguageSwitch } from '@/features/language-switch';
import { RoleSwitch } from '@/features/role-switch';
import { Link } from '@/shared/config/i18n';
import { ROUTES } from '@/shared/constants';
import { Button } from '@/shared/ui';

export function DashboardHeader({ onOpenMenu, notifications }: { onOpenMenu: () => void; notifications: ReactNode }) {
  const t = useTranslations('nav');
  return (
    <header className="border-line bg-surface sticky top-0 z-20 flex min-h-16 flex-wrap items-center gap-2 border-b px-4 py-2 ml-[-50px] mb-[20px] max-sm:ml-[0px] max-sm:mb-[0px]">
      <Button variant="ghost" size="sm" className="lg:hidden" aria-label={t('openMenu')} onClick={onOpenMenu}>
        <Menu aria-hidden className="size-5" />
      </Button>
      <Link href={ROUTES.home} aria-label="Parentia" className="mr-auto font-serif text-xl font-semibold tracking-tight text-ink sm:text-2xl">Parentia</Link>
      <div className="max-sm:order-last max-sm:w-full max-sm:empty:hidden">
        <RoleSwitch />
      </div>
      <div className="flex items-center gap-2 max-sm:ml-auto">
        <LanguageSwitch />
        {notifications}
        <UserMenu />
      </div>
    </header>
  );
}
