'use client';

import { Menu } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { UserMenu } from '@/features/authentication';
import { LanguageSwitch } from '@/features/language-switch';
import { Link, usePathname } from '@/shared/config/i18n';
import { ROUTES } from '@/shared/constants';
import { cn } from '@/shared/lib';
import { Button, Container, Drawer } from '@/shared/ui';

const ITEMS = ['home', 'specialists', 'opportunities', 'activities', 'community', 'about'] as const;

export function Header() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = ITEMS.map((item) => {
    const href = ROUTES[item];
    const current = href === '/' ? pathname === '/' : pathname.startsWith(href);
    return (
      <Link
        key={item}
        href={href}
        aria-current={current ? 'page' : undefined}
        onClick={() => setOpen(false)}
        className={cn('rounded-pill px-3 py-2 text-sm font-medium', current ? 'bg-beige/50' : 'hover:bg-beige/30')}
      >
        {t(item)}
      </Link>
    );
  });

  return (
    <header className="border-line bg-ivory/95 sticky top-0 z-20 border-b backdrop-blur">
      <Container className="flex min-h-16 items-center gap-2">
        <Button variant="ghost" size="sm" className="lg:hidden" aria-label={t('openMenu')} onClick={() => setOpen(true)}>
          <Menu aria-hidden className="size-5" />
        </Button>
        <Link href={ROUTES.home} className="mr-auto font-serif text-xl font-semibold sm:text-2xl lg:mr-6">
          Parentia
        </Link>
        <nav aria-label={t('main')} className="mr-auto hidden gap-1 lg:flex">
          {links}
        </nav>
        <LanguageSwitch />
        <UserMenu />
      </Container>
      <Drawer open={open} onClose={() => setOpen(false)} title={t('menu')} side="left">
        <nav aria-label={t('main')} className="flex flex-col gap-1">
          {links}
        </nav>
      </Drawer>
    </header>
  );
}
