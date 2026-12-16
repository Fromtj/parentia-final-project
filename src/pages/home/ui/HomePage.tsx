'use client';
import { useTranslations } from 'next-intl';
import { Link } from '@/shared/config/i18n/navigation';
import { db } from '@/shared/api';
import { CATEGORIES } from '@/shared/constants/enums';
import { useCollection } from '@/shared/hooks';
import { Container, buttonClasses } from '@/shared/ui';
import { ActivityCard } from '@/widgets/activity-card';
import { CommunityPreview } from '@/widgets/community-preview';
import { OpportunityCard } from '@/widgets/opportunity-card';
import { SpecialistCard } from '@/widgets/specialist-card';

export function HomePage() {
  const t = useTranslations();
  const profiles = useCollection(db.specialistProfiles) ?? [];
  const users = useCollection(db.users) ?? [];
  const requests = useCollection(db.requests) ?? [];
  const activities = useCollection(db.activities) ?? [];
  const h2 = 'mb-5 mt-14 font-serif text-2xl sm:text-3xl';
  const grid = 'grid gap-4 md:grid-cols-3';
  return (
    <Container className="pb-16">
      <section className="grid items-end gap-6 rounded-card border border-line bg-gradient-to-br from-beige/50 via-beige/20 to-surface px-6 py-16 text-center shadow-soft sm:px-10 sm:py-20">
        <h1 className="mx-auto max-w-2xl font-serif text-4xl md:text-6xl">{t('public.heroTitle')}</h1>
        <p className="mx-auto max-w-xl">{t('public.heroText')}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link className={buttonClasses('primary', 'lg')} href="/specialists">{t('public.find')}</Link>
          <Link className={buttonClasses('secondary', 'lg')} href="/register">{t('public.offerServices')}</Link>
        </div>
      </section>
      <h2 className={h2}>{t('public.category')}</h2>
      <div className={grid}>{CATEGORIES.map((c) => <Link key={c} className={buttonClasses('secondary', 'lg')} href={`/specialists?category=${c}`}>{t(`enums.category.${c}`)}</Link>)}</div>
      <h2 className={h2}>{t('public.featured')}</h2>
      <div className={grid}>{profiles.filter((p) => users.some((u) => u.id === p.userId && u.privacy.showProfileInCatalog)).slice(0, 3).map((p) => <SpecialistCard key={p.id} profile={p} />)}</div>
      <h2 className={h2}>{t('public.latest')}</h2>
      <div className={grid}>{requests.filter((r) => r.status === 'active').sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3).map((r) => <OpportunityCard key={r.id} request={r} />)}</div>
      <h2 className={h2}>{t('public.activities')}</h2>
      <div className={grid}>{activities.slice(0, 3).map((a) => <ActivityCard key={a.id} activity={a} />)}</div>
      <h2 className={h2}>{t('public.community')}</h2>
      <CommunityPreview />
      <h2 className={h2}>{t('public.how')}</h2>
      <ol className="grid list-inside list-decimal gap-4 md:grid-cols-3">{[1, 2, 3].map((n) => <li key={n}>{t(`public.step${n}`)}</li>)}</ol>
    </Container>
  );
}
