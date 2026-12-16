'use client';
import { useLocale, useTranslations } from 'next-intl';
import { DiscussionCard, NewDiscussion } from '@/features/community-posts';
import { db } from '@/shared/api';
import { useCollection } from '@/shared/hooks';
import { Link } from '@/shared/config/i18n/navigation';
import { pickText } from '@/shared/lib/content';
import { BackButton, Container, EmptyState, LoadingState } from '@/shared/ui';
import type { Locale } from '@/shared/types';

export function CommunityGroupPage({ id }: { id: string }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const groups = useCollection(db.communityGroups);
  const discussions = useCollection(db.discussions);
  if (!groups || !discussions) return <LoadingState />;
  const back = <Link href="/community" className="underline">{t('communityPosts.all')}</Link>;
  const group = groups.find((g) => g.id === id);
  if (!group) return <EmptyState title={t('communityPosts.noGroup')} action={back} />;
  const items = discussions.filter((d) => d.groupId === id).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return (
    <Container className="grid gap-6 py-10 break-words">
      <BackButton fallback="/community" />
      <h1 className="font-serif text-4xl">{pickText(group.name, locale)}</h1>
      <p className="max-w-prose">{pickText(group.description, locale)}</p>
      <p className="text-muted text-sm">{t(`enums.communityCategory.${group.category}`)}. {t('communityPosts.count', { count: items.length })}</p>
      <NewDiscussion key={id} groupId={id} />
      {items.length ? items.map((d) => <DiscussionCard key={d.id} discussion={d} />) : <EmptyState title={t('communityPosts.empty')} />}
    </Container>
  );
}
