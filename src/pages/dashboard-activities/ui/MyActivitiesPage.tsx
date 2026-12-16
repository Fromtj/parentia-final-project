'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { RegistrationPanel } from '@/features/activity-registration';
import { db } from '@/shared/api';
import { useCollection, useCurrentUser } from '@/shared/hooks';
import { Link } from '@/shared/config/i18n/navigation';
import { EmptyState, LoadingState, buttonClasses } from '@/shared/ui';
import { ActivityCard } from '@/widgets/activity-card';

export function MyActivitiesPage() {
  const t = useTranslations('activities');
  const user = useCurrentUser();
  const registrations = useCollection(db.activityRegistrations);
  const activities = useCollection(db.activities);
  const [now] = useState(() => Date.now());
  if (user === undefined || !registrations || !activities) return <LoadingState />;
  if (!user) return <EmptyState title={t('login')} action={<Link className={buttonClasses()} href="/login">{t('login')}</Link>} />;
  const ids = new Set(registrations.filter((r) => r.userId === user.id && r.status === 'registered').map((r) => r.activityId));
  const mine = activities.filter((a) => ids.has(a.id)).sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  return (
    <div className="grid gap-6">
      <h1 className="font-serif text-3xl">{t('mine')}</h1>
      {!mine.length && <EmptyState title={t('noneMine')} action={<Link className={buttonClasses()} href="/activities">{t('back')}</Link>} />}
      {(['upcomingList', 'pastList'] as const).map((key) => {
        const list = mine.filter((a) => (Date.parse(a.endsAt) >= now) === (key === 'upcomingList'));
        return list.length > 0 && (
          <section key={key} className="grid gap-4">
            <h2 className="font-serif text-2xl">{t(key)}</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {list.map((a) => <div key={a.id} className="grid content-start gap-3"><ActivityCard activity={a} />{key === 'upcomingList' && <RegistrationPanel activity={a} />}</div>)}
            </div>
          </section>
        );
      })}
    </div>
  );
}
