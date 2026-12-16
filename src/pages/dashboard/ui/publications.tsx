'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { db } from '@/shared/api';
import { Link, useRouter } from '@/shared/config/i18n/navigation';
import * as E from '@/shared/constants/enums';
import { formatMoney, pickText } from '@/shared/lib';
import { requestFormSchema, serviceFormSchema } from '@/shared/schemas';
import type { Locale } from '@/shared/types';
import { Badge, Button, Card, ConfirmDialog, EmptyState, buttonClasses } from '@/shared/ui';
import { OpportunityCard } from '@/widgets/opportunity-card';
import { Page, SchemaForm, useAction, type FieldDef } from './kit';

const money = (p: string): FieldDef[] => [
  { name: `${p}.amount`, label: 'amount', kind: 'number' },
  { name: `${p}.currency`, label: 'currency', kind: 'select', options: E.CURRENCIES },
  { name: `${p}.unit`, label: 'unit', kind: 'select', options: E.PRICE_UNITS, ns: 'priceUnit' },
];
const common: FieldDef[] = [
  { name: 'title', label: 'title' },
  { name: 'specialization', label: 'specialization', kind: 'select', options: E.SPECIALIZATIONS, ns: 'specialization' },
  { name: 'description', label: 'description', kind: 'long' },
  { name: 'format', label: 'format', kind: 'select', options: E.WORK_FORMATS, ns: 'workFormat' },
  { name: 'schedule', label: 'schedule', kind: 'multi', options: E.SCHEDULE_SLOTS, ns: 'schedule' },
];
const requestFields: FieldDef[] = [...common,
  { name: 'category', label: 'category', kind: 'select', options: E.CATEGORIES, ns: 'category' },
  { name: 'ageGroup', label: 'age', kind: 'select', options: E.AGE_GROUPS, ns: 'ageGroup' },
  { name: 'requirements', label: 'requirements', kind: 'long' },
  { name: 'city', label: 'city' }, ...money('budget'),
  { name: 'startDate', label: 'startDate', kind: 'date' },
  { name: 'minExperienceYears', label: 'experience', kind: 'number' },
  { name: 'educationLevel', label: 'education', kind: 'select', options: E.EDUCATION_LEVELS, ns: 'educationLevel' },
];
const serviceFields: FieldDef[] = [...common, ...money('price'), { name: 'ageGroups', label: 'age', kind: 'multi', options: E.AGE_GROUPS, ns: 'ageGroup' }];

function List({ type }: { type: 'request' | 'service' }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const { run, alert } = useAction();
  const [removing, setRemoving] = useState('');
  const repo = type === 'request' ? db.requests : db.services;
  const base = `/dashboard/${type}s`;
  return (
    <Page title={`${type}s`} role={type === 'request' ? 'parent' : 'specialist'}>
      {(d) => {
        const items = (type === 'request' ? d.requests : d.services).filter((i) => i.ownerId === d.user.id);
        const profile = d.specialists.find((p) => p.userId === d.user.id);
        return (
          <>
            <Link className={buttonClasses()} href={`${base}/create`}>{t('dash.create')}</Link>
            {alert}
            {!items.length && <EmptyState />}
            {items.map((i) => (
              <Card key={i.id} className="grid gap-2 p-4">
                <h2 className="font-serif text-xl">{pickText(i.title, locale)}</h2>
                <Badge className="justify-self-start">{t(`enums.publicationStatus.${i.status}`)}</Badge>
                <p>{formatMoney('budget' in i ? i.budget : i.price, locale)}. {t('dash.responses', { count: d.applications.filter((a) => a.publicationId === i.id).length })}</p>
                <div className="flex flex-wrap gap-2">
                  {(type === 'request' || profile) && <Link className={buttonClasses('secondary', 'sm')} href={type === 'request' ? `/opportunities/${i.id}` : `/specialists/${profile?.id}`}>{t('dash.open')}</Link>}
                  <Link className={buttonClasses('secondary', 'sm')} href={`${base}/create?edit=${i.id}`}>{t('dash.edit')}</Link>
                  {i.status !== 'closed' && <>
                    <Button size="sm" variant="secondary" onClick={() => run(() => repo.update(i.id, { status: i.status === 'active' ? 'paused' : 'active' }))}>{t(i.status === 'active' ? 'dash.pause' : 'dash.resume')}</Button>
                    <Button size="sm" variant="ghost" onClick={() => run(() => repo.update(i.id, { status: 'closed' }))}>{t('dash.close')}</Button>
                  </>}
                  <Button size="sm" variant="danger" onClick={() => setRemoving(i.id)}>{t('dash.delete')}</Button>
                </div>
              </Card>
            ))}
            <ConfirmDialog open={!!removing} onClose={() => setRemoving('')} title={t('dash.delete')} text={t('dash.confirmDelete')}
              onConfirm={() => { run(() => repo.remove(removing)); setRemoving(''); }} />
          </>
        );
      }}
    </Page>
  );
}

function Editor({ type }: { type: 'request' | 'service' }) {
  const router = useRouter();
  return (
    <Page title={`${type}Form`} role={type === 'request' ? 'parent' : 'specialist'}>
      {(d) => {
        const id = new URLSearchParams(window.location.search).get('edit');
        const current = (type === 'request' ? d.requests : d.services).find((i) => i.id === id && i.ownerId === d.user.id);
        if (id && !current) return <EmptyState />;
        const now = new Date().toISOString();
        const done = () => router.push(`/dashboard/${type}s`);
        return type === 'request' ? (
          <SchemaForm schema={requestFormSchema} fields={requestFields} initial={current} onSave={(v) => {
            if (current) db.requests.update(current.id, { requirements: undefined, educationLevel: undefined, ...v, updatedAt: now });
            else db.requests.create({ ...v, ownerId: d.user.id, status: 'active', publishedAt: now, updatedAt: now });
            done();
          }} />
        ) : (
          <SchemaForm schema={serviceFormSchema} fields={serviceFields} initial={current} onSave={(v) => {
            if (current) db.services.update(current.id, { ...v, updatedAt: now });
            else db.services.create({ ...v, ownerId: d.user.id, status: 'active', createdAt: now, updatedAt: now });
            done();
          }} />
        );
      }}
    </Page>
  );
}

export const RequestsPage = () => <List type="request" />;
export const ServicesPage = () => <List type="service" />;
export const RequestCreatePage = () => <Editor type="request" />;
export const ServiceCreatePage = () => <Editor type="service" />;
export function BrowseOpportunitiesPage() {
  return (
    <Page title="browse" role="specialist">
      {(d) => <div className="grid gap-4 md:grid-cols-2">{d.requests.filter((r) => r.status === 'active' && r.ownerId !== d.user.id).map((r) => <OpportunityCard key={r.id} request={r} />)}</div>}
    </Page>
  );
}
