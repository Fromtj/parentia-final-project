'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { applicationService, reviewService } from '@/shared/api';
import { Link } from '@/shared/config/i18n/navigation';
import { CONTACT_METHODS } from '@/shared/constants/enums';
import { formatDate, formatMoney, pickText } from '@/shared/lib';
import { reviewFormSchema } from '@/shared/schemas';
import type { Application, ContactMethod, Locale, Review } from '@/shared/types';
import { Badge, Button, Card, Checkbox, EmptyState, buttonClasses } from '@/shared/ui';
import { OpportunityCard } from '@/widgets/opportunity-card';
import { SpecialistCard } from '@/widgets/specialist-card';
import { Page, SchemaForm, useAction, type Data, type FieldDef } from './kit';

const reviewFields: FieldDef[] = [{ name: 'rating', label: 'rating', kind: 'number' }, { name: 'text', label: 'reviewText', kind: 'long' }];

function Item({ a, d, full }: { a: Application; d: Data; full?: boolean }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const { run, alert } = useAction();
  const [shared, setShared] = useState<ContactMethod[]>([]);
  const mine = a.senderId === d.user.id;
  const other = d.users.find((u) => u.id === (mine ? a.receiverId : a.senderId));
  const parentId = a.publicationType === 'request' ? a.receiverId : a.senderId;
  const contacts = applicationService.visibleContacts(a, d.user.id);
  return (
    <Card className="grid gap-2 p-4">
      <h2 className="font-serif text-xl">{pickText(a.publicationTitle, locale)}</h2>
      <p className="text-sm">{t(mine ? 'dash.to' : 'dash.from')}: {other?.fullName}. {formatDate(a.createdAt, locale)}. {t(`dash.type_${a.publicationType}`)}</p>
      <Badge className="justify-self-start">{t(`enums.applicationStatus.${a.status}`)}</Badge>
      <p>{pickText(a.message, locale)}</p>
      {a.proposedPrice && <p>{formatMoney(a.proposedPrice, locale)} / {t(`enums.priceUnit.${a.proposedPrice.unit}`)}</p>}
      <p className="text-sm">{a.schedule.map((s) => t(`enums.schedule.${s}`)).join(', ')}</p>
      {full && <>
        <p>{pickText(a.experienceOrNeeds, locale)}</p>
        <p className="text-sm">{t('dash.updated')}: {formatDate(a.updatedAt, locale)}{a.collaboration && `. ${t(`enums.collaborationStatus.${a.collaboration.status}`)}`}</p>
        {(contacts.phone || contacts.email) && <p>{contacts.phone} {contacts.email}</p>}
      </>}
      {alert}
      {a.status === 'pending' && !mine && <fieldset><legend className="text-sm">{t('dash.shareContacts')}</legend>
        {CONTACT_METHODS.map((m) => <Checkbox key={m} label={t(`enums.contactMethod.${m}`)} checked={shared.includes(m)} onChange={(e) => setShared(e.target.checked ? [...shared, m] : shared.filter((x) => x !== m))} />)}
      </fieldset>}
      <div className="flex flex-wrap gap-2">
        {!full && <Link className={buttonClasses('secondary', 'sm')} href={`/dashboard/applications/${a.id}`}>{t('dash.open')}</Link>}
        {a.status === 'pending' && (mine
          ? <Button size="sm" variant="secondary" onClick={() => run(() => applicationService.withdraw(a.id))}>{t('dash.withdraw')}</Button>
          : <><Button size="sm" onClick={() => run(() => applicationService.accept(a.id, shared))}>{t('dash.accept')}</Button>
            <Button size="sm" variant="secondary" onClick={() => run(() => applicationService.reject(a.id))}>{t('dash.reject')}</Button></>)}
        {parentId === d.user.id && a.collaboration?.status === 'in-progress' && <Button size="sm" onClick={() => run(() => applicationService.complete(a.id))}>{t('dash.complete')}</Button>}
      </div>
      {full && reviewService.canReview(a.id, d.user.id) && <SchemaForm schema={reviewFormSchema} fields={reviewFields} onSave={(v) => reviewService.create(a.id, v)} />}
    </Card>
  );
}

function ApplicationList({ title, side }: { title: string; side: 'senderId' | 'receiverId' }) {
  return (
    <Page title={title}>
      {(d) => {
        const items = d.applications.filter((a) => a[side] === d.user.id && (a.publicationType === 'request') === ((side === 'senderId') === (d.user.activeRole === 'specialist'))).toReversed();
        return items.length ? items.map((a) => <Item key={a.id} a={a} d={d} />) : <EmptyState />;
      }}
    </Page>
  );
}
export const ApplicationsPage = () => <ApplicationList title="sent" side="senderId" />;
export const ReceivedPage = () => <ApplicationList title="received" side="receiverId" />;
export function ApplicationDetailsPage({ id }: { id: string }) {
  return (
    <Page title="application">
      {(d) => {
        const a = d.applications.find((x) => x.id === id && (x.senderId === d.user.id || x.receiverId === d.user.id));
        return a ? <Item a={a} d={d} full /> : <EmptyState />;
      }}
    </Page>
  );
}

export function FavoritesPage() {
  return (
    <Page title="favorites">
      {(d) => {
        const mine = d.favorites.filter((f) => f.userId === d.user.id);
        const cards = mine.flatMap((f) => {
          const p = f.targetType === 'specialist' && d.specialists.find((x) => x.id === f.targetId && x.userId !== d.user.id);
          const r = f.targetType === 'opportunity' && d.requests.find((x) => x.id === f.targetId && x.ownerId !== d.user.id);
          return p ? [<SpecialistCard key={f.id} profile={p} />] : r ? [<OpportunityCard key={f.id} request={r} />] : [];
        });
        return cards.length ? <div className="grid gap-4 md:grid-cols-2">{cards}</div> : <EmptyState />;
      }}
    </Page>
  );
}

function ReviewItem({ r, d }: { r: Review; d: Data }) {
  const t = useTranslations('dash');
  const locale = useLocale() as Locale;
  const [editing, setEditing] = useState(false);
  const { run, alert } = useAction();
  return (
    <Card className="grid gap-2 p-4">
      <p>★ {r.rating}. {d.users.find((u) => u.id === r.authorId)?.fullName}, {formatDate(r.createdAt, locale)}</p>
      <p>{pickText(r.text, locale)}</p>
      {alert}
      {r.authorId === d.user.id && <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={() => setEditing(!editing)}>{t('edit')}</Button>
        <Button size="sm" variant="danger" onClick={() => run(() => reviewService.remove(r.id))}>{t('delete')}</Button>
      </div>}
      {editing && <SchemaForm schema={reviewFormSchema} fields={reviewFields} initial={r} onSave={(v) => { reviewService.update(r.id, v); setEditing(false); }} />}
    </Card>
  );
}
export function ReviewsPage() {
  return (
    <Page title="reviews">
      {(d) => {
        const items = d.reviews.filter((r) => (d.user.activeRole === 'parent' ? r.authorId : r.targetUserId) === d.user.id);
        return items.length ? items.map((r) => <ReviewItem key={r.id} r={r} d={d} />) : <EmptyState />;
      }}
    </Page>
  );
}
