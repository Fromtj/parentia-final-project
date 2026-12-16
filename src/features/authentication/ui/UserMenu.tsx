'use client';

import { useTranslations } from 'next-intl';
import { authService } from '@/shared/api';
import { Link } from '@/shared/config/i18n';
import { ROUTES } from '@/shared/constants';
import { useCurrentUser } from '@/shared/hooks';
import { Avatar, buttonClasses, Dropdown, Skeleton } from '@/shared/ui';

export function UserMenu() {
  const user = useCurrentUser();
  const nav = useTranslations('nav');
  const titles = useTranslations('titles');
  const actions = useTranslations('actions');

  if (user === undefined) return <Skeleton className="rounded-pill size-9" />;
  if (user === null) {
    return (
      <div className="flex items-center gap-1">
        <Link href={ROUTES.login} className={buttonClasses('ghost', 'sm')}>
          {nav('login')}
        </Link>
        <Link href={ROUTES.register} className={buttonClasses('primary', 'sm', 'max-sm:hidden')}>
          {nav('register')}
        </Link>
      </div>
    );
  }

  return (
    <Dropdown triggerLabel={user.fullName} trigger={<Avatar name={user.fullName} src={user.avatarUrl} className="size-8" />}>
      {(close) => (
        <>
          <p className="truncate px-3 py-1 text-sm font-semibold">{user.fullName}</p>
          <Link href={ROUTES.dashboard.root} onClick={close} className={buttonClasses('ghost', 'sm', 'justify-start')}>
            {nav('dashboard')}
          </Link>
          <Link href={ROUTES.dashboard.profile} onClick={close} className={buttonClasses('ghost', 'sm', 'justify-start')}>
            {titles('profile')}
          </Link>
          <button
            type="button"
            className={buttonClasses('ghost', 'sm', 'justify-start')}
            onClick={() => {
              close();
              authService.logout();
            }}
          >
            {actions('logout')}
          </button>
        </>
      )}
    </Dropdown>
  );
}
