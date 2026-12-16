'use client';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/shared/config/i18n/navigation';
import type { Locale } from '@/shared/types';
import { FavoriteButton } from '@/features/favorites';
import { formatDate, formatMoney, pickText } from '@/shared/lib';
import { Badge, Card, buttonClasses } from '@/shared/ui';
import type { Request } from '@/shared/types';

export function OpportunityCard({ request }: { request: Request }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  return (
    <Card className="flex flex-col gap-2 p-5">
      <Badge tone={request.status === 'active' ? 'success' : 'neutral'} className="self-start">{t(`enums.publicationStatus.${request.status}`)}</Badge>
      <h3 className="font-serif text-xl">{pickText(request.title, locale)}</h3>
      <p className="text-sm text-muted">{t(`enums.category.${request.category}`)}, {t(`enums.specialization.${request.specialization}`)}</p>
      <p className="line-clamp-3 text-sm">{pickText(request.description, locale)}</p>
      <p className="text-sm">{t(`enums.ageGroup.${request.ageGroup}`)}, {t(`enums.workFormat.${request.format}`)}, {pickText(request.city, locale)}</p>
      <p className="text-sm">{request.schedule.map((s) => t(`enums.schedule.${s}`)).join(', ')}</p>
      <p className="font-semibold">{formatMoney(request.budget, locale)} / {t(`enums.priceUnit.${request.budget.unit}`)}</p>
      <p className="text-xs text-muted">{formatDate(request.publishedAt, locale)}</p>
      <div className="mt-auto flex items-center justify-between gap-2">
        <FavoriteButton targetType="opportunity" targetId={request.id} />
        <Link className={buttonClasses('secondary', 'sm')} href={`/opportunities/${request.id}`}>{t('public.view')}</Link>
      </div>
    </Card>
  );
}
