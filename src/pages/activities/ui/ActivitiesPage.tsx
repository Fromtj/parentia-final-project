'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { db } from '@/shared/api';
import { useCollection } from '@/shared/hooks';
import { ACTIVITY_CATEGORIES, WORK_FORMATS } from '@/shared/constants/enums';
import { pickText } from '@/shared/lib/content';
import { Button, Container, EmptyState, Input, LoadingState, SearchBar, Select } from '@/shared/ui';
import { ActivityCard } from '@/widgets/activity-card';
import type { Locale } from '@/shared/types';

const EMPTY = { query: '', category: '', format: '', city: '', from: '' };

export function ActivitiesPage() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const items = useCollection(db.activities);
  const [f, setF] = useState(EMPTY);
  const [sort, setSort] = useState('upcoming');
  const [now] = useState(() => Date.now());
  if (!items) return <LoadingState />;
  const set = (key: keyof typeof EMPTY, value: string) => setF((old) => ({ ...old, [key]: value }));
  const cities = [...new Set(items.flatMap((a) => (a.city ? [pickText(a.city, locale)] : [])))];
  const past = (iso: string) => Number(Date.parse(iso) < now);
  const found = items
    .filter((a) =>
      `${pickText(a.title, locale)} ${pickText(a.description, locale)}`.toLowerCase().includes(f.query.trim().toLowerCase()) &&
      (!f.category || a.category === f.category) &&
      (!f.format || a.format === f.format) &&
      (!f.city || (a.city && pickText(a.city, locale) === f.city)) &&
      (!f.from || a.startsAt.slice(0, 10) >= f.from))
    .sort((a, b) => sort === 'published'
      ? b.publishedAt.localeCompare(a.publishedAt)
      : past(a.startsAt) - past(b.startsAt) || a.startsAt.localeCompare(b.startsAt));
  const selects = [
    ['category', ACTIVITY_CATEGORIES.map((v) => ({ value: v as string, label: t(`enums.activityCategory.${v}`) }))],
    ['format', WORK_FORMATS.map((v) => ({ value: v as string, label: t(`enums.workFormat.${v}`) }))],
    ['city', cities.map((v) => ({ value: v, label: v }))],
  ] as const;
  const chips = (Object.keys(EMPTY) as (keyof typeof EMPTY)[]).filter((k) => f[k]);
  const label = (key: keyof typeof EMPTY) => selects.find(([k]) => k === key)?.[1].find((o) => o.value === f[key])?.label ?? f[key];
  return (
    <Container className="grid gap-6 py-10">
      <h1 className="font-serif text-4xl">{t('activities.title')}</h1>
      <SearchBar value={f.query} onChange={(v) => set('query', v)} placeholder={t('activities.search')} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {selects.map(([key, options]) => (
          <Select key={key} aria-label={t(`activities.${key}`)} value={f[key]} onChange={(e) => set(key, e.target.value)}
            options={[{ value: '', label: t(`activities.${key}`) }, ...options]} />
        ))}
        <Input type="date" aria-label={t('activities.from')} title={t('activities.from')} value={f.from} onChange={(e) => set('from', e.target.value)} />
        <Select aria-label={t('activities.sort')} value={sort} onChange={(e) => setSort(e.target.value)}
          options={['upcoming', 'published'].map((v) => ({ value: v, label: t(`activities.${v}`) }))} />
      </div>
      {chips.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {chips.map((k) => <Button key={k} size="sm" variant="secondary" onClick={() => set(k, '')}>{label(k)} ×</Button>)}
          <Button size="sm" variant="ghost" onClick={() => setF(EMPTY)}>{t('activities.reset')}</Button>
        </div>
      )}
      <p className="text-muted text-sm" aria-live="polite">{t('activities.count', { count: found.length })}</p>
      {found.length ? <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{found.map((a) => <ActivityCard key={a.id} activity={a} />)}</div>
        : <EmptyState title={t('activities.empty')} />}
    </Container>
  );
}
