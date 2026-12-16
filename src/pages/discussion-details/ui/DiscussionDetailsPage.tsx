'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { AuthorLine, DiscussionForm, deleteDiscussion } from '@/features/community-posts';
import { Comments } from '@/features/comments';
import { db } from '@/shared/api';
import { useCollection, useCurrentUser } from '@/shared/hooks';
import { Link, useRouter } from '@/shared/config/i18n/navigation';
import { pickText } from '@/shared/lib/content';
import { Alert, BackButton, Button, ConfirmDialog, Container, EmptyState, LoadingState } from '@/shared/ui';
import type { Locale } from '@/shared/types';

export function DiscussionDetailsPage({ id }: { id: string }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const router = useRouter();
  const user = useCurrentUser();
  const discussions = useCollection(db.discussions);
  const groups = useCollection(db.communityGroups);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [confirm, setConfirm] = useState(false);
  if (!discussions || !groups) return <LoadingState />;
  const back = <Link href="/community" className="underline">{t('communityPosts.all')}</Link>;
  const d = discussions.find((item) => item.id === id);
  if (!d) return <EmptyState title={t('communityPosts.noDiscussion')} action={back} />;
  const group = groups.find((g) => g.id === d.groupId);
  return (
    <Container className="grid gap-6 py-10 break-words">
      <BackButton fallback="/community" />
      {group && <Link href={`/community/groups/${group.id}`} className="underline">{pickText(group.name, locale)}</Link>}
      <h1 className="font-serif text-4xl">{pickText(d.title, locale)}</h1>
      <AuthorLine authorId={d.authorId} date={d.createdAt} />
      {saved && <Alert tone="success">{t('communityPosts.saved')}</Alert>}
      {editing && user?.id === d.authorId
        ? <DiscussionForm discussion={d} onDone={() => { setEditing(false); setSaved(true); }} />
        : <p className="max-w-prose whitespace-pre-wrap">{pickText(d.body, locale)}</p>}
      {user?.id === d.authorId && (
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => { setEditing(!editing); setSaved(false); }}>{t(editing ? 'communityPosts.close' : 'communityPosts.edit')}</Button>
          <Button variant="danger" onClick={() => setConfirm(true)}>{t('communityPosts.delete')}</Button>
        </div>
      )}
      <Comments key={id} discussionId={id} renderAuthor={(authorId, date) => <AuthorLine authorId={authorId} date={date} />} />
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} title={t('communityPosts.delete')} text={t('communityPosts.confirm')}
        onConfirm={() => { deleteDiscussion(id); router.replace('/community'); }} />
    </Container>
  );
}
