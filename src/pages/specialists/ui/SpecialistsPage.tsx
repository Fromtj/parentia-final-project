'use client';
import { useLocale, useTranslations } from 'next-intl';
import type { Locale } from '@/shared/types';
import { CatalogFilters, type Field, type Values } from '@/features/filter-specialists';
import { useCollection } from '@/shared/hooks';
import { pickText } from '@/shared/lib';
import { Container, LoadingState } from '@/shared/ui';
import { db, reviewService } from '@/shared/api';
import { SpecialistCard } from '@/widgets/specialist-card';
import { AGE_GROUPS, CATEGORIES, EDUCATION_LEVELS, SCHEDULE_SLOTS, SPECIALIZATIONS, WORK_FORMATS } from '@/shared/constants/enums';
const has = (text: string, q = '') => text.toLowerCase().includes(q.trim().toLowerCase());

export function SpecialistsPage() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const profiles = useCollection(db.specialistProfiles);
  const users = useCollection(db.users);
  const services = useCollection(db.services);
  const reviews = useCollection(db.reviews);
  if (!profiles || !users || !services || !reviews) return <LoadingState />;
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
    { key: 'exp', label: t('public.minExp'), type: 'number' },
    { key: 'price', label: t('public.maxPrice'), type: 'number' },
    { key: 'rating', label: t('public.minRating'), type: 'number' },
    { key: 'available', label: t('public.availability'), options: [{ value: 'yes', label: t('public.available') }] },
  ];
  const rate = (id: string) => reviewService.ratingFor(id, reviews).average ?? 0;
  const own = (id: string) => services.filter((s) => s.ownerId === id && s.status === 'active');
  const price = (id: string) => Math.min(...own(id).map((s) => s.price.amount));
  const apply = (v: Values) =>
    profiles
      .filter((p) => {
        const user = users.find((u) => u.id === p.userId);
        if (!user?.privacy.showProfileInCatalog) return false;
        const text = [user.fullName, t(`enums.specialization.${p.mainSpecialization}`), pickText(p.headline, locale), pickText(p.bio, locale)].join(' ');
        return has(text, v.q) && has(pickText(p.city, locale), v.city) &&
          (!v.category || p.category === v.category) && (!v.spec || p.mainSpecialization === v.spec) &&
          (!v.age || own(p.userId).some((s) => s.ageGroups.some((a) => a === v.age))) &&
          (!v.format || p.workFormats.some((f) => f === v.format)) && (!v.slot || p.schedule.some((s) => s === v.slot)) &&
          (!v.edu || p.education.some((e) => e.level === v.edu)) && (!v.exp || p.experienceYears >= Number(v.exp)) &&
          (!v.price || price(p.userId) <= Number(v.price)) && (!v.rating || rate(p.userId) >= Number(v.rating)) &&
          (!v.available || p.available);
      })
      .sort((a, b) =>
        v.sort === 'exp' ? b.experienceYears - a.experienceYears : v.sort === 'price' ? price(a.userId) - price(b.userId) : rate(b.userId) - rate(a.userId));
  const initial = typeof window === 'undefined' ? '' : new URLSearchParams(window.location.search).get('category') ?? '';
  return (
    <Container className="py-10">
      <h1 className="mb-6 font-serif text-4xl">{t('public.specialists')}</h1>
      <CatalogFilters fields={fields} initial={initial ? { category: initial } : {}} apply={apply}
        sorts={['rating', 'exp', 'price'].map((value) => ({ value, label: t(`public.sort_${value}`) }))}
        render={(p) => <SpecialistCard key={p.id} profile={p} />} />
    </Container>
  );
}
