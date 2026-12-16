'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { DiscussionCard, NewDiscussion } from '@/features/community-posts';
import { db } from '@/shared/api';
import { useCollection } from '@/shared/hooks';
import { COMMUNITY_CATEGORIES } from '@/shared/constants/enums';
import { Link } from '@/shared/config/i18n/navigation';
import { pickText } from '@/shared/lib/content';
import { Card, Container, EmptyState, LoadingState, SearchBar, Select } from '@/shared/ui';
import type { Locale } from '@/shared/types';

export function CommunityPage() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const groups = useCollection(db.communityGroups);
  const discussions = useCollection(db.discussions);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  if (!groups || !discussions) return <LoadingState />;
  const found = discussions
    .filter((d) => (!category || d.category === category) && `${pickText(d.title, locale)} ${pickText(d.body, locale)}`.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return (
    <Container className="grid gap-8 py-10">
      <header className="grid gap-3">
        <h1 className="font-serif text-4xl">{t('communityPosts.heading')}</h1>
        <p className="max-w-prose">{t('communityPosts.intro')}</p>
      </header>
      <NewDiscussion />
      <section className="grid gap-4">
        <h2 className="font-serif text-2xl">{t('communityPosts.groups')}</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {groups.filter((g) => !category || g.category === category).map((g) => (
            <Link key={g.id} href={`/community/groups/${g.id}`}>
              <Card className="grid h-full gap-2 p-5">
                <h3 className="font-serif text-xl">{pickText(g.name, locale)}</h3>
                <p>{pickText(g.description, locale)}</p>
                <p className="text-muted text-sm">{t(`enums.communityCategory.${g.category}`)}. {t('communityPosts.count', { count: discussions.filter((d) => d.groupId === g.id).length })}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>
      <section className="grid gap-4">
        <h2 className="font-serif text-2xl">{t('communityPosts.recent')}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <SearchBar value={query} onChange={setQuery} placeholder={t('communityPosts.search')} />
          <Select aria-label={t('communityPosts.category')} value={category} onChange={(e) => setCategory(e.target.value)}
            options={[{ value: '', label: t('communityPosts.category') }, ...COMMUNITY_CATEGORIES.map((v) => ({ value: v, label: t(`enums.communityCategory.${v}`) }))]} />
        </div>
        {found.length ? found.map((d) => <DiscussionCard key={d.id} discussion={d} />) : <EmptyState title={t('communityPosts.empty')} />}
      </section>
    </Container>
  );
}
