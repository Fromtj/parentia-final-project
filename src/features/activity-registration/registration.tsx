'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { db, DomainError, authService } from '@/shared/api';
import { useCollection, useCurrentUser } from '@/shared/hooks';
import { Link } from '@/shared/config/i18n/navigation';
import { Alert, Button, buttonClasses, useToast } from '@/shared/ui';
import type { Activity } from '@/shared/types';

export function useAvailability(activity: Activity) {
  const all = useCollection(db.activityRegistrations) ?? [];
  const [now] = useState(() => Date.now());
  const taken = all.filter((r) => r.activityId === activity.id && r.status === 'registered').length;
  const left = activity.capacity === undefined ? undefined : Math.max(activity.capacity - taken, 0);
  const state = Date.parse(activity.startsAt) <= now ? 'closed' : left === 0 ? 'full' : 'open';
  return { state, left } as const;
}

function setRegistration(activity: Activity, register: boolean) {
  const user = authService.currentUser();
  if (!user) throw new DomainError('forbidden');
  if (Date.parse(activity.startsAt) <= Date.now()) throw new DomainError('invalidStatus');
  const all = db.activityRegistrations.list();
  const mine = all.find((r) => r.activityId === activity.id && r.userId === user.id);
  if (register === (mine?.status === 'registered')) throw new DomainError('invalidStatus');
  const taken = all.filter((r) => r.activityId === activity.id && r.status === 'registered').length;
  if (register && activity.capacity !== undefined && taken >= activity.capacity) throw new DomainError('invalidStatus');
  const updatedAt = new Date().toISOString();
  const status = register ? 'registered' : 'cancelled';
  if (mine) db.activityRegistrations.update(mine.id, { status, updatedAt });
  else db.activityRegistrations.create({ activityId: activity.id, userId: user.id, status, createdAt: updatedAt, updatedAt });
}

export function RegistrationPanel({ activity }: { activity: Activity }) {
  const t = useTranslations();
  const notify = useToast();
  const user = useCurrentUser();
  const registrations = useCollection(db.activityRegistrations) ?? [];
  const { state } = useAvailability(activity);
  const [error, setError] = useState('');
  if (user === undefined) return null;
  const registered = registrations.some((r) => r.activityId === activity.id && r.userId === user?.id && r.status === 'registered');
  const act = (register: boolean) => {
    try {
      setRegistration(activity, register);
      setError('');
      notify('success', t(register ? 'activities.registered' : 'activities.cancelled'));
    } catch (e) {
      const message = t(`errors.${e instanceof DomainError ? e.code : 'invalidData'}`);
      setError(message);
      notify('error', message);
    }
  };
  return (
    <div className="grid justify-items-start gap-3">
      {error && <Alert tone="danger">{error}</Alert>}
      {registered && <Alert tone="success">{t('activities.registered')}</Alert>}
      {state === 'closed' ? <p>{t('activities.closed')}</p>
        : !user ? <Link className={buttonClasses()} href="/login">{t('activities.login')}</Link>
        : registered ? <Button variant="secondary" onClick={() => act(false)}>{t('activities.cancel')}</Button>
        : <Button disabled={state === 'full'} onClick={() => act(true)}>{t(state === 'full' ? 'activities.full' : 'activities.register')}</Button>}
    </div>
  );
}
