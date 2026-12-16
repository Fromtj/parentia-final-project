'use client';
import { useLocale, useTranslations } from 'next-intl';
import type { Locale } from '@/shared/types';
import { db, reviewService } from '@/shared/api';
import { ApplyForm } from '@/features/submit-application';
import { useCollection } from '@/shared/hooks';
import { formatMoney, pickText } from '@/shared/lib';
import { BackButton, Container, EmptyState, LoadingState, Card } from '@/shared/ui';
import { SpecialistCard } from '@/widgets/specialist-card';

export function SpecialistDetailsPage({ id }: { id: string }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const profiles = useCollection(db.specialistProfiles);
  const services = useCollection(db.services);
  const reviews = useCollection(db.reviews);
  const users = useCollection(db.users);
  if (!profiles || !services || !reviews || !users) return <LoadingState />;
  const p = profiles.find((item) => item.id === id);
  const user = users.find((u) => u.id === p?.userId);
  if (!p || !user) return <EmptyState />;
  const similar = profiles.filter((x) => x.id !== p.id && x.category === p.category && users.some((u) => u.id === x.userId && u.privacy.showProfileInCatalog)).slice(0, 3);
  const h2 = 'mt-6 font-serif text-2xl';
  return (
    <Container className="py-10">
      <BackButton fallback="/specialists" />
      <div className="grid gap-8 lg:grid-cols-[22rem_1fr]">
        <div><SpecialistCard profile={p} /></div>
        <div className="grid content-start gap-3">
          <h1 className="font-serif text-4xl">{pickText(p.headline, locale)}</h1>
          <p>{pickText(p.bio, locale)}</p>
          {p.approach && <p>{pickText(p.approach, locale)}</p>}
          <p>{pickText(p.city, locale)}. {p.workFormats.map((f) => t(`enums.workFormat.${f}`)).join(', ')}. {p.schedule.map((s) => t(`enums.schedule.${s}`)).join(', ')}</p>
          <h2 className={h2}>{t('public.education')}</h2>
          {p.education.map((e, i) => <p key={i}>{pickText(e.institution, locale)}, {pickText(e.field, locale)}</p>)}
          {p.qualifications.map((q, i) => <p key={i}>{pickText(q, locale)}</p>)}
          <h2 className={h2}>{t('public.services')}</h2>
          {services.filter((s) => s.ownerId === p.userId && s.status === 'active').map((s) => (
            <Card key={s.id} className="grid gap-3 p-4">
              <h3 className="font-semibold">{pickText(s.title, locale)}, {formatMoney(s.price, locale)} / {t(`enums.priceUnit.${s.price.unit}`)}</h3>
              <p>{pickText(s.description, locale)}</p>
              <details><summary className="cursor-pointer">{t('public.offer')}</summary><ApplyForm type="service" publicationId={s.id} ownerId={s.ownerId} active /></details>
            </Card>
          ))}
          <h2 className={h2}>{t('public.reviews')} ({reviewService.ratingFor(p.userId, reviews).count})</h2>
          {reviews.filter((r) => r.targetUserId === p.userId).map((r) => <p key={r.id}>★ {r.rating}. {pickText(r.text, locale)}</p>)}
          {(user.privacy.showPhone || user.privacy.showEmail) && <p>{user.privacy.showPhone && user.phone} {user.privacy.showEmail && user.email}</p>}
        </div>
      </div>
      <h2 className={h2}>{t('public.similar')}</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">{similar.map((x) => <SpecialistCard key={x.id} profile={x} />)}</div>
    </Container>
  );
}
