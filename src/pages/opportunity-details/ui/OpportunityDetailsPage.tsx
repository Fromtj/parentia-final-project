'use client';
import { useLocale, useTranslations } from 'next-intl';
import type { Locale } from '@/shared/types';
import { db } from '@/shared/api';
import { ApplyForm } from '@/features/submit-application';
import { useCollection } from '@/shared/hooks';
import { formatDate, formatMoney, pickText } from '@/shared/lib';
import { BackButton, Container, EmptyState, LoadingState } from '@/shared/ui';
import { OpportunityCard } from '@/widgets/opportunity-card';

export function OpportunityDetailsPage({ id }: { id: string }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const requests = useCollection(db.requests);
  if (!requests) return <LoadingState />;
  const r = requests.find((item) => item.id === id);
  if (!r) return <EmptyState />;
  return (
    <Container className="grid gap-8 py-10 lg:grid-cols-[1fr_22rem]">
      <BackButton fallback="/opportunities" />
      <div className="grid content-start gap-4">
        <h1 className="font-serif text-4xl">{pickText(r.title, locale)}</h1>
        <p>{pickText(r.description, locale)}</p>
        {r.requirements && <p>{pickText(r.requirements, locale)}</p>}
        <p>{t('public.startFrom')}: {formatDate(r.startDate, locale)}. {t('public.minExp')}: {r.minExperienceYears}{r.educationLevel && `. ${t(`enums.educationLevel.${r.educationLevel}`)}`}</p>
        <p>{formatMoney(r.budget, locale)} / {t(`enums.priceUnit.${r.budget.unit}`)}</p>
        <ApplyForm type="request" publicationId={r.id} ownerId={r.ownerId} active={r.status === 'active'} />
      </div>
      <div><OpportunityCard request={r} /></div>
    </Container>
  );
}
