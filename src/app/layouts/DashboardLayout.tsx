'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/shared/config/i18n';
import { ROUTES } from '@/shared/constants';
import { useState, type ReactNode } from 'react';
import { RequireAuth } from '@/features/authentication';
import { Drawer } from '@/shared/ui';
import { DashboardHeader } from '@/widgets/dashboard-header';
import { DashboardSidebar } from '@/widgets/dashboard-sidebar';
import { NotificationCenter } from '@/widgets/notification-center';

export function DashboardLayout({ children }: { children: ReactNode }) {
  const t = useTranslations('nav');
  const [open, setOpen] = useState(false);

  return (
    <RequireAuth>
      <div className="flex min-h-dvh">
        <aside className="border-line bg-surface sticky top-0 hidden h-dvh w-64 shrink-0 overflow-y-auto border-r p-4 lg:block mr-[50px]">
          <Link href={ROUTES.home} aria-label="Parentia" className="mb-5 block px-3 font-serif text-2xl font-semibold tracking-tight text-ink">Parentia</Link>
          <DashboardSidebar />
        </aside>
        <div className="min-w-0 flex-1">
          <DashboardHeader onOpenMenu={() => setOpen(true)} notifications={<NotificationCenter />} />
          <main>{children}</main>
        </div>
        <Drawer open={open} onClose={() => setOpen(false)} title={t('menu')} side="left">
          <DashboardSidebar onNavigate={() => setOpen(false)} />
        </Drawer>
      </div>
    </RequireAuth>
  );
}
