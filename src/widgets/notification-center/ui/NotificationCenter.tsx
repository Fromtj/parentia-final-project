'use client';

import { Bell } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { db } from '@/shared/api';
import { Link } from '@/shared/config/i18n';
import { useCollection, useCurrentUser } from '@/shared/hooks';
import { cn, formatDate } from '@/shared/lib';
import { Button, Dropdown } from '@/shared/ui';

export function NotificationCenter() {
  const t = useTranslations('notifications');
  const locale = useLocale();
  const user = useCurrentUser();
  const all = useCollection(db.notifications);
  if (!user) return null;

  const items = (all ?? []).filter((item) => item.userId === user.id).toReversed();
  const unread = items.filter((item) => !item.read);
  const markRead = (id: string) => db.notifications.update(id, { read: true });

  return (
    <Dropdown
      triggerLabel={t('open', { count: unread.length })}
      trigger={
        <span className="relative">
          <Bell aria-hidden className="size-5" />
          {unread.length > 0 && <span aria-hidden className="bg-terracotta-deep rounded-pill absolute -top-1 -right-1 size-2.5" />}
        </span>
      }
    >
      {(close) => (
        <>
          <p className="px-2 text-sm font-semibold">{t('title')}</p>
          {items.length === 0 && <p className="text-muted px-2 text-sm">{t('empty')}</p>}
          <ul className="max-h-72 overflow-y-auto">
            {items.map((item) => {
              const body = (
                <>
                  <span className={cn('block text-sm', !item.read && 'font-semibold')}>{t(`types.${item.type}`)}</span>
                  <span className="text-muted block text-xs">{formatDate(item.createdAt, locale)}</span>
                </>
              );
              const open = () => {
                markRead(item.id);
                close();
              };
              const classes = 'rounded-control hover:bg-beige/30 block w-full px-2 py-2 text-left';
              return (
                <li key={item.id}>
                  {item.href ? (
                    <Link href={item.href} onClick={open} className={classes}>
                      {body}
                    </Link>
                  ) : (
                    <button type="button" onClick={() => markRead(item.id)} className={classes}>
                      {body}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          <Button variant="ghost" size="sm" disabled={unread.length === 0} onClick={() => unread.forEach((item) => markRead(item.id))}>
            {t('markAll')}
          </Button>
          <p className="text-muted px-2 text-xs">{t('demo')}</p>
        </>
      )}
    </Dropdown>
  );
}
