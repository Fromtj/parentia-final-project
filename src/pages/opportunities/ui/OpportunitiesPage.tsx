'use client';
import { useLocale, useTranslations } from 'next-intl';
import type { Locale } from '@/shared/types';
import { CatalogFilters, type Field, type Values } from '@/features/filter-specialists';
import { useCollection } from '@/shared/hooks';
import { pickText } from '@/shared/lib';
import { Container, LoadingState } from '@/shared/ui';
import { db } from '@/shared/api';
import { OpportunityCard } from '@/widgets/opportunity-card';
import { AGE_GROUPS, CATEGORIES, EDUCATION_LEVELS, SCHEDULE_SLOTS, SPECIALIZATIONS, WORK_FORMATS, PUBLICATION_STATUSES } from '@/shared/constants/enums';
const has = (text: string, q = '') => text.toLowerCase().includes(q.trim().toLowerCase());

export function OpportunitiesPage() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const requests = useCollection(db.requests);
  if (!requests) return <LoadingState />;
  const opts = (ns: string, list: readonly string[]) => list.map((value) => ({ value, label: t(`enums.${ns}.${value}`) }));
  const common: Field[] = [
    { key: 'category', label: t('public.category'), options: opts('category', CATEGORIES) },
    { key: 'spec', label: t('public.spec'), options: opts('specialization', SPECIALIZATIONS) },
    { key: 'age', label: t('public.age'), options: opts('ageGroup', AGE_GROUPS) },
    { key: 'format', label: t('public.format'), options: opts('workFormat', WORK_FORMATS) },
    { key: 'slot', label: t('public.schedule'), options: opts('schedule', SCHEDULE_SLOTS) },
    { key: 'edu', label: t('public.education'), options: opts('educationLevel', EDUCATION_LEVELS) },
    { key: 'city', label: t('public.city'), type: 'text' },
  ];
  const fields: Field[] = [
    ...common,
    { key: 'status', label: t('public.status'), options: opts('publicationStatus', PUBLICATION_STATUSES) },
    { key: 'budget', label: t('public.minBudget'), type: 'number' },
    { key: 'exp', label: t('public.myExp'), type: 'number' },
    { key: 'start', label: t('public.startFrom'), type: 'date' },
  ];
  const apply = (v: Values) =>
    requests
      .filter((r) =>
        has(`${pickText(r.title, locale)} ${pickText(r.description, locale)}`, v.q) && has(pickText(r.city, locale), v.city) &&
        (!v.category || r.category === v.category) && (!v.spec || r.specialization === v.spec) &&
        (!v.age || r.ageGroup === v.age) && (!v.format || r.format === v.format) &&
        (!v.slot || r.schedule.some((s) => s === v.slot)) && (!v.edu || r.educationLevel === v.edu) &&
        (!v.status || r.status === v.status) && (!v.budget || r.budget.amount >= Number(v.budget)) &&
        (!v.exp || r.minExperienceYears <= Number(v.exp)) && (!v.start || r.startDate >= v.start))
      .sort((a, b) => (v.sort === 'budget' ? b.budget.amount - a.budget.amount : b.publishedAt.localeCompare(a.publishedAt)));
  return (
    <Container className="py-10">
      <h1 className="mb-6 font-serif text-4xl">{t('public.opportunities')}</h1>
      <CatalogFilters fields={fields} apply={apply}
        sorts={['new', 'budget'].map((value) => ({ value, label: t(`public.sort_${value}`) }))}
        render={(r) => <OpportunityCard key={r.id} request={r} />} />
    </Container>
  );
}
