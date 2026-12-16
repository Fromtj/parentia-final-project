'use client';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/shared/config/i18n/navigation';
import type { Locale } from '@/shared/types';
import { FavoriteButton } from '@/features/favorites';
import { db, reviewService } from '@/shared/api';
import { useCollection } from '@/shared/hooks';
import { formatMoney, pickText } from '@/shared/lib';
import { Avatar, Badge, Card, buttonClasses } from '@/shared/ui';
import type { SpecialistProfile } from '@/shared/types';

export function SpecialistCard({ profile }: { profile: SpecialistProfile }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const user = useCollection(db.users)?.find((u) => u.id === profile.userId);
  const service = useCollection(db.services)?.find((s) => s.ownerId === profile.userId && s.status === 'active');
  const rating = reviewService.ratingFor(profile.userId, useCollection(db.reviews) ?? []);
  const name = user?.fullName ?? '';
  return (
    <Card className="flex flex-col gap-3 p-5">
      <div className="flex items-center gap-3">
        <Avatar name={name} src={user?.avatarUrl} />
        <div><h3 className="font-serif text-xl">{name}</h3><p className="text-sm text-muted">{t(`enums.specialization.${profile.mainSpecialization}`)}</p></div>
      </div>
      <p className="line-clamp-3 text-sm">{pickText(profile.bio, locale)}</p>
      <p className="text-sm text-muted">{t('public.years', { count: profile.experienceYears })}{profile.education[0] && `, ${t(`enums.educationLevel.${profile.education[0].level}`)}`}</p>
      <p className="text-sm">{service && `${formatMoney(service.price, locale)} / ${t(`enums.priceUnit.${service.price.unit}`)}`}</p>
      <p className="text-sm">{rating.average === null ? t('public.noReviews') : `★ ${rating.average} (${rating.count})`}</p>
      <Badge tone={profile.available ? 'success' : 'neutral'} className="self-start">{t(profile.available ? 'public.available' : 'public.busy')}</Badge>
      <div className="mt-auto flex items-center justify-between gap-2">
        <FavoriteButton targetType="specialist" targetId={profile.id} />
        <Link className={buttonClasses('secondary', 'sm')} href={`/specialists/${profile.id}`}>{t('public.view')}</Link>
      </div>
    </Card>
  );
}
