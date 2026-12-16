'use client';

import {
  CalendarDays,
  ClipboardList,
  Heart,
  Inbox,
  LayoutDashboard,
  Search,
  Send,
  Settings,
  Star,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/shared/config/i18n';
import { ROUTES } from '@/shared/constants';
import { useCurrentUser } from '@/shared/hooks';
import { cn } from '@/shared/lib';
import type { Role } from '@/shared/types';

interface Item {
  key: string;
  href: string;
  icon: LucideIcon;
}

const d = ROUTES.dashboard;
const overview: Item = { key: 'overview', href: d.root, icon: LayoutDashboard };
const applications: Item = { key: 'myApplications', href: d.applications, icon: Send };
const shared: Item[] = [
  { key: 'favorites', href: d.favorites, icon: Heart },
  { key: 'reviews', href: d.reviews, icon: Star },
  { key: 'activities', href: d.activities, icon: CalendarDays },
];
const account: Item[] = [
  { key: 'profile', href: d.profile, icon: User },
  { key: 'settings', href: d.settings, icon: Settings },
];

const ITEMS: Record<Role, Item[]> = {
  parent: [
    overview,
    { key: 'requests', href: d.requests, icon: ClipboardList },
    { key: 'receivedApplications', href: d.received, icon: Inbox },
    applications,
    ...shared,
    { key: 'family', href: d.family, icon: Users },
    ...account,
  ],
  specialist: [
    overview,
    { key: 'services', href: d.services, icon: ClipboardList },
    { key: 'browse', href: d.opportunities, icon: Search },
    applications,
    { key: 'receivedOffers', href: d.received, icon: Inbox },
    ...shared,
    ...account,
  ],
};

export function DashboardSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const t = useTranslations('dashboardNav');
  const pathname = usePathname();
  const user = useCurrentUser();
  if (!user) return null;

  return (
    <nav aria-label={t('label')} className="flex flex-col gap-1">
      {ITEMS[user.activeRole].map(({ key, href, icon: Icon }) => {
        const current = href === d.root ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={key}
            href={href}
            onClick={onNavigate}
            aria-current={current ? 'page' : undefined}
            className={cn('rounded-control flex min-h-11 items-center gap-3 px-3 text-sm font-medium', current ? 'bg-beige/50' : 'hover:bg-beige/30')}
          >
            <Icon aria-hidden className="size-4 shrink-0" />
            {t(key)}
          </Link>
        );
      })}
    </nav>
  );
}
