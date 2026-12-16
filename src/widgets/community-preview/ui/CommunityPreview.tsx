'use client';
import { useTranslations } from 'next-intl';
import { DiscussionCard } from '@/features/community-posts';
import { db } from '@/shared/api';
import { useCollection } from '@/shared/hooks';
import { Link } from '@/shared/config/i18n/navigation';
import { EmptyState, LoadingState } from '@/shared/ui';

export function CommunityPreview() {
  const t = useTranslations('communityPosts');
  const items = useCollection(db.discussions);
  if (!items) return <LoadingState />;
  const recent = [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3);
  return (
    <div className="grid gap-4">
      {recent.length ? <div className="grid gap-5 md:grid-cols-3">{recent.map((d) => <DiscussionCard key={d.id} discussion={d} />)}</div> : <EmptyState title={t('empty')} />}
      <Link href="/community" className="underline">{t('all')}</Link>
    </div>
  );
}
