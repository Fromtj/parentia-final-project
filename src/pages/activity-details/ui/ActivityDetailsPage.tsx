'use client';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { RegistrationPanel, useAvailability } from '@/features/activity-registration';
import { db } from '@/shared/api';
import { useCollection } from '@/shared/hooks';
import { Link } from '@/shared/config/i18n/navigation';
import { pickText } from '@/shared/lib/content';
import { formatMoney } from '@/shared/lib/format';
import { BackButton, Card, Container, EmptyState, LoadingState } from '@/shared/ui';
import type { Activity, Locale } from '@/shared/types';

function Details({ activity: a }: { activity: Activity }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const format = useFormatter();
  const { state, left } = useAvailability(a);
  const date = (iso: string) => format.dateTime(new Date(iso), { dateStyle: 'long', timeStyle: 'short' });
  const rows = [
    ['category', t(`enums.activityCategory.${a.category}`)],
    ['starts', date(a.startsAt)],
    ['ends', date(a.endsAt)],
    ['format', t(`enums.workFormat.${a.format}`)],
    ['city', a.city && pickText(a.city, locale)],
    ['venue', a.venue && pickText(a.venue, locale)],
    ['organizer', pickText(a.organizer, locale)],
    ['capacity', a.capacity],
    ['left', left],
    ['status', t(`activities.state.${state}`)],
    ['price', a.price ? formatMoney(a.price, locale) : t('activities.free')],
  ] as const;
  return (
    <Container className="grid gap-6 py-10 break-words">
      <BackButton fallback="/activities" />
      <h1 className="font-serif text-4xl">{pickText(a.title, locale)}</h1>
      <p className="max-w-prose">{pickText(a.description, locale)}</p>
      <Card className="p-5">
        <dl className="grid gap-4 sm:grid-cols-2">
          {rows.map(([key, value]) => value !== undefined && (
            <div key={key}><dt className="text-muted text-sm">{t(`activities.${key}`)}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </Card>
      <RegistrationPanel activity={a} />
      <p className="text-muted text-sm">{t('activities.demo')}</p>
    </Container>
  );
}

export function ActivityDetailsPage({ id }: { id: string }) {
  const t = useTranslations('activities');
  const items = useCollection(db.activities);
  if (!items) return <LoadingState />;
  const activity = items.find((a) => a.id === id);
  return activity ? <Details activity={activity} /> : <EmptyState title={t('notFound')} action={<Link href="/activities" className="underline">{t('back')}</Link>} />;
}
