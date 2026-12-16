'use client';

import { useTranslations } from 'next-intl';
import { authService } from '@/shared/api';
import { useRouter } from '@/shared/config/i18n';
import { ROUTES } from '@/shared/constants';
import { useCurrentUser } from '@/shared/hooks';
import { cn } from '@/shared/lib';

/** Renders only for accounts that have both roles. */
export function RoleSwitch() {
  const user = useCurrentUser();
  const t = useTranslations('roles');
  const router = useRouter();
  if (!user || user.roles.length < 2) return null;

  return (
    <div role="group" aria-label={t('switch')} className="bg-beige/40 rounded-pill flex p-0.5">
      {user.roles.map((role) => (
        <button
          key={role}
          type="button"
          aria-pressed={role === user.activeRole}
          onClick={() => {
            authService.setActiveRole(role);
            router.push(ROUTES.dashboard.root);
          }}
          className={cn('rounded-pill min-h-8 px-3 text-xs font-semibold', role === user.activeRole && 'bg-surface shadow-soft')}
        >
          {t(role)}
        </button>
      ))}
    </div>
  );
}
