import type { ReactNode } from 'react';
import { LanguageSwitch } from '@/features/language-switch';
import { Link } from '@/shared/config/i18n';
import { ROUTES } from '@/shared/constants';
import { Container } from '@/shared/ui';

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header>
        <Container className="flex min-h-16 items-center justify-between">
          <Link href={ROUTES.home} className="font-serif text-2xl font-semibold">
            Parentia
          </Link>
          <LanguageSwitch />
        </Container>
      </header>
      <main className="mx-auto w-full max-w-2xl flex-1">{children}</main>
    </div>
  );
}
