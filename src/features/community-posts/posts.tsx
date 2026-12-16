'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocale, useTranslations } from 'next-intl';
import { authService, db, DomainError } from '@/shared/api';
import { useCollection, useCurrentUser } from '@/shared/hooks';
import { Link } from '@/shared/config/i18n/navigation';
import { pickText } from '@/shared/lib/content';
import { formatDate } from '@/shared/lib/format';
import { discussionFormSchema } from '@/shared/schemas';
import { Alert, Button, Card, FormField, Input, Select, Textarea, buttonClasses, useToast } from '@/shared/ui';
import type { z } from 'zod';
import type { Discussion, Locale } from '@/shared/types';

type Values = z.infer<typeof discussionFormSchema>;

/** Public author data only: name, role and a catalog-visible profile link. */
export function AuthorLine({ authorId, date }: { authorId: string; date: string }) {
  const t = useTranslations('communityPosts');
  const locale = useLocale() as Locale;
  const user = useCollection(db.users)?.find((u) => u.id === authorId);
  const profile = useCollection(db.specialistProfiles)?.find((p) => p.userId === authorId);
  const visible = user?.privacy.showProfileInCatalog ? profile : undefined;
  const name = user?.fullName ?? t('formerMember');
  return (
    <p className="text-muted relative z-10 text-sm">
      {visible ? <Link className="underline" href={`/specialists/${visible.id}`}>{name}</Link> : name}
      {user && `, ${t(visible || user.activeRole === 'specialist' ? 'specialist' : 'parent')}`}, {formatDate(date, locale)}
    </p>
  );
}

function owned(id: string) {
  const record = db.discussions.getById(id);
  if (!record) throw new DomainError('notFound');
  if (record.authorId !== authService.currentUser()?.id) throw new DomainError('forbidden');
  return record;
}

export function deleteDiscussion(id: string) {
  owned(id);
  db.comments.replaceAll(db.comments.list().filter((c) => c.discussionId !== id));
  db.discussions.remove(id);
}

export function DiscussionForm({ discussion, groupId, onDone }: { discussion?: Discussion; groupId?: string; onDone: (id: string) => void }) {
  const t = useTranslations();
  const notify = useToast();
  const locale = useLocale() as Locale;
  const groups = useCollection(db.communityGroups) ?? [];
  const [error, setError] = useState('');
  const initial = { title: discussion ? pickText(discussion.title, locale) : '', body: discussion ? pickText(discussion.body, locale) : '' };
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(discussionFormSchema),
    defaultValues: { ...initial, groupId: discussion?.groupId ?? groupId ?? '', category: discussion?.category ?? 'parenting' },
  });
  const submit = handleSubmit((values) => {
    try {
      const user = authService.currentUser();
      const group = db.communityGroups.getById(values.groupId);
      if (!user) throw new DomainError('forbidden');
      if (!group) throw new DomainError('notFound');
      const updatedAt = new Date().toISOString();
      const data = { ...values, category: group.category, updatedAt };
      if (discussion) {
        const old = owned(discussion.id);
        db.discussions.update(old.id, {
          ...data,
          title: values.title === initial.title ? old.title : values.title,
          body: values.body === initial.body ? old.body : values.body,
        });
        notify('success', t('communityPosts.saved'));
        onDone(old.id);
      } else {
        const created = db.discussions.create({ ...data, authorId: user.id, createdAt: updatedAt });
        notify('success', t('communityPosts.created'));
        onDone(created.id);
      }
    } catch (e) {
      const message = t(`errors.${e instanceof DomainError ? e.code : 'invalidData'}`);
      setError(message);
      notify('error', message);
    }
  }, () => setError(''));
  // The category always follows the selected group.
  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      {error && <Alert tone="danger">{error}</Alert>}
      <FormField label={t('communityPosts.group')} error={errors.groupId?.message && 'validation.required'}>
        {(c) => <Select {...c} {...register('groupId')} options={[{ value: '', label: t('communityPosts.choose') }, ...groups.map((g) => ({ value: g.id, label: pickText(g.name, locale) }))]} />}
      </FormField>
      <FormField label={t('communityPosts.title')} error={errors.title?.message}>{(c) => <Input {...c} {...register('title')} />}</FormField>
      <FormField label={t('communityPosts.body')} error={errors.body?.message}>{(c) => <Textarea {...c} rows={6} {...register('body')} />}</FormField>
      <Button type="submit" className="justify-self-start">{t(discussion ? 'communityPosts.save' : 'communityPosts.publish')}</Button>
    </form>
  );
}

export function NewDiscussion({ groupId }: { groupId?: string }) {
  const t = useTranslations('communityPosts');
  const user = useCurrentUser();
  const [open, setOpen] = useState(false);
  const [created, setCreated] = useState('');
  if (user === undefined) return null;
  if (!user) return <Link href="/login" className={buttonClasses('primary', 'md', 'justify-self-start')}>{t('login')}</Link>;
  return (
    <div className="grid gap-4">
      {created && <Alert tone="success">{t('created')} <Link className="underline" href={`/community/discussions/${created}`}>{t('view')}</Link></Alert>}
      <Button className="justify-self-start" variant={open ? 'secondary' : 'primary'} onClick={() => { setOpen(!open); setCreated(''); }}>{t(open ? 'close' : 'create')}</Button>
      {open && <Card className="p-5"><DiscussionForm groupId={groupId} onDone={(id) => { setCreated(id); setOpen(false); }} /></Card>}
    </div>
  );
}

export function DiscussionCard({ discussion: d }: { discussion: Discussion }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const group = useCollection(db.communityGroups)?.find((g) => g.id === d.groupId);
  const count = useCollection(db.comments)?.filter((c) => c.discussionId === d.id).length ?? 0;
  return (
    <Card className="grid gap-2 p-5 break-words">
      <h3 className="font-serif text-xl"><Link className="hover:underline" href={`/community/discussions/${d.id}`}>{pickText(d.title, locale)}</Link></h3>
      <p className="line-clamp-2">{pickText(d.body, locale)}</p>
      <AuthorLine authorId={d.authorId} date={d.createdAt} />
      <p className="text-muted text-sm">{group && `${pickText(group.name, locale)}, `}{t(`enums.communityCategory.${d.category}`)}. {t('communityPosts.comments', { count })}</p>
    </Card>
  );
}
