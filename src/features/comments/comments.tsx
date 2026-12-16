'use client';
import { useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocale, useTranslations } from 'next-intl';
import { authService, db, DomainError } from '@/shared/api';
import { useCollection, useCurrentUser } from '@/shared/hooks';
import { Link } from '@/shared/config/i18n/navigation';
import { pickText } from '@/shared/lib/content';
import { commentFormSchema } from '@/shared/schemas';
import { Alert, Button, ConfirmDialog, EmptyState, FormField, Textarea, useToast } from '@/shared/ui';
import type { Comment, Locale } from '@/shared/types';

const DELETED = { ru: 'Комментарий удалён', en: 'Comment deleted' };
const isDeleted = (c: Comment) => typeof c.body !== 'string' && c.body.en === DELETED.en;

function signedIn() {
  const user = authService.currentUser();
  if (!user) throw new DomainError('forbidden');
  return user;
}
function owned(id: string) {
  const comment = db.comments.getById(id);
  if (!comment || isDeleted(comment)) throw new DomainError('notFound');
  if (comment.authorId !== signedIn().id) throw new DomainError('forbidden');
  return comment;
}
function add(discussionId: string, parentCommentId: string | null, body: string) {
  const user = signedIn();
  if (!db.discussions.getById(discussionId)) throw new DomainError('notFound');
  const parent = parentCommentId ? db.comments.getById(parentCommentId) : undefined;
  if (parentCommentId && (parent?.discussionId !== discussionId || parent.parentCommentId !== null)) throw new DomainError('invalidData');
  const now = new Date().toISOString();
  db.comments.create({ discussionId, parentCommentId, body, authorId: user.id, createdAt: now, updatedAt: now });
}
/** A comment with replies becomes a placeholder, so other people's replies survive. */
function remove(id: string) {
  owned(id);
  if (db.comments.list().some((c) => c.parentCommentId === id)) db.comments.update(id, { body: DELETED, updatedAt: new Date().toISOString() });
  else db.comments.remove(id);
}

function CommentForm({ initial = '', onSave }: { initial?: string; onSave: (body: string) => void }) {
  const t = useTranslations();
  const notify = useToast();
  const [error, setError] = useState('');
  const { register, handleSubmit, reset, formState: { errors } } = useForm<{ body: string }>({ resolver: zodResolver(commentFormSchema), defaultValues: { body: initial } });
  const submit = handleSubmit(({ body }) => {
    try {
      onSave(body);
      reset({ body: '' });
      setError('');
      notify('success', t('comments.saved'));
    } catch (e) {
      const message = t(`errors.${e instanceof DomainError ? e.code : 'invalidData'}`);
      setError(message);
      notify('error', message);
    }
  });
  return (
    <form onSubmit={submit} noValidate className="grid gap-2">
      {error && <Alert tone="danger">{error}</Alert>}
      <FormField label={t('comments.text')} error={errors.body?.message}>{(c) => <Textarea {...c} rows={3} {...register('body')} />}</FormField>
      <Button type="submit" size="sm" className="justify-self-start">{t('comments.send')}</Button>
    </form>
  );
}

export function Comments({ discussionId, renderAuthor }: { discussionId: string; renderAuthor: (authorId: string, date: string) => ReactNode }) {
  const t = useTranslations('comments');
  const locale = useLocale() as Locale;
  const user = useCurrentUser();
  const all = (useCollection(db.comments) ?? []).filter((c) => c.discussionId === discussionId).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const [active, setActive] = useState<{ id: string; mode: 'reply' | 'edit' }>();
  const [deleting, setDeleting] = useState('');
  const item = (c: Comment) => (
    <li key={c.id} className="grid gap-2 break-words">
      {!isDeleted(c) && renderAuthor(c.authorId, c.createdAt)}
      {active?.id === c.id && active.mode === 'edit'
        ? <CommentForm initial={pickText(c.body, locale)} onSave={(body) => { owned(c.id); db.comments.update(c.id, { body, updatedAt: new Date().toISOString() }); setActive(undefined); }} />
        : <p className="whitespace-pre-wrap">{pickText(c.body, locale)}</p>}
      {user && (
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="ghost" onClick={() => setActive(active?.id === c.id && active.mode === 'reply' ? undefined : { id: c.id, mode: 'reply' })}>{t('reply')}</Button>
          {c.authorId === user.id && !isDeleted(c) && <>
            <Button size="sm" variant="ghost" onClick={() => setActive(active?.id === c.id && active.mode === 'edit' ? undefined : { id: c.id, mode: 'edit' })}>{t('edit')}</Button>
            <Button size="sm" variant="ghost" onClick={() => setDeleting(c.id)}>{t('delete')}</Button>
          </>}
        </div>
      )}
      {active?.id === c.id && active.mode === 'reply' && <CommentForm onSave={(body) => { add(discussionId, c.parentCommentId ?? c.id, body); setActive(undefined); }} />}
      {c.parentCommentId === null && <ul className="border-control grid gap-4 border-l pl-4">{all.filter((r) => r.parentCommentId === c.id).map(item)}</ul>}
    </li>
  );
  return (
    <section className="grid gap-4">
      <h2 className="font-serif text-2xl">{t('heading', { count: all.filter((c) => !isDeleted(c)).length })}</h2>
      {user ? <CommentForm onSave={(body) => add(discussionId, null, body)} /> : user === null && <Link href="/login" className="underline">{t('login')}</Link>}
      {all.length ? <ul className="grid gap-6">{all.filter((c) => c.parentCommentId === null).map(item)}</ul> : <EmptyState title={t('empty')} />}
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting('')} title={t('delete')} text={t('confirm')} onConfirm={() => { try { remove(deleting); } finally { setDeleting(''); } }} />
    </section>
  );
}
