'use client';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { useAvailability } from '@/features/activity-registration';
import { Link } from '@/shared/config/i18n/navigation';
import { pickText } from '@/shared/lib/content';
import { Badge, Card } from '@/shared/ui';
import type { Activity, Locale } from '@/shared/types';

export function ActivityCard({ activity }: { activity: Activity }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const format = useFormatter();
  const { state } = useAvailability(activity);
  const text = (v?: Activity['title']) => (v ? pickText(v, locale) : '');
  return (
    <Link href={`/activities/${activity.id}`} className="block h-full">
      <Card className="flex h-full flex-col items-start gap-3 p-5 break-words">
        <Badge>{t(`enums.activityCategory.${activity.category}`)}</Badge>
        <h3 className="font-serif text-xl">{text(activity.title)}</h3>
        <p className="text-muted line-clamp-2 text-sm">{text(activity.description)}</p>
        <p className="text-sm">{format.dateTime(new Date(activity.startsAt), { dateStyle: 'long', timeStyle: 'short' })}</p>
        <p className="text-sm">{[t(`enums.workFormat.${activity.format}`), text(activity.city), text(activity.venue)].filter(Boolean).join(', ')}</p>
        <p className="text-muted text-sm">{text(activity.organizer)}</p>
        <Badge tone={state === 'open' ? 'success' : 'neutral'}>{t(`activities.state.${state}`)}</Badge>
      </Card>
    </Link>
  );
}
