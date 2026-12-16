'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/shared/config/i18n/navigation';
import { applicationService, DomainError } from '@/shared/api';
import { CONTACT_METHODS, SCHEDULE_SLOTS } from '@/shared/constants/enums';
import { useCollection, useCurrentUser } from '@/shared/hooks';
import { db } from '@/shared/api';
import { applicationFormSchema } from '@/shared/schemas';
import { Alert, Button, Checkbox, FormField, Input, Textarea, buttonClasses, useToast } from '@/shared/ui';
import type { PublicationType } from '@/shared/types';

export function ApplyForm({ type, publicationId, ownerId, active }: { type: PublicationType; publicationId: string; ownerId: string; active: boolean }) {
  const t = useTranslations();
  const notify = useToast();
  const user = useCurrentUser();
  const applications = useCollection(db.applications);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState('');
  if (user === undefined || !applications) return null;
  if (!user) return <Link className={buttonClasses()} href="/login">{t('public.login')}</Link>;
  if (user.id === ownerId)
    return <Link className={buttonClasses('secondary')} href={type === 'request' ? '/dashboard/requests' : '/dashboard/services'}>{t('public.manage')}</Link>;
  if (applications.some((a) => a.senderId === user.id && a.publicationId === publicationId)) return <Alert tone="success">{t('public.sent')}</Alert>;
  if (!active) return <p>{t('public.inactive')}</p>;
  if (!user.roles.includes(type === 'request' ? 'specialist' : 'parent')) return <p>{t('public.wrongRole')}</p>;

  const submit = (data: FormData) => {
    const amount = data.get('price');
    const parsed = applicationFormSchema.safeParse({
      message: data.get('message'),
      experienceOrNeeds: [data.get('experience'), data.get('solution')].filter(Boolean).join('\n\n'),
      schedule: data.getAll('schedule'),
      sharedContacts: data.getAll('contacts'),
      proposedPrice: amount ? { amount: Number(amount), currency: 'TJS', unit: 'hour' } : undefined,
    });
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      notify('warning', t('public.checkFields'));
      return;
    }
    setErrors({});
    try {
      applicationService.create(type, publicationId, parsed.data);
      notify('success', t('public.sent'));
      setFailure('');
    } catch (error) {
      if (!(error instanceof DomainError)) throw error;
      setFailure(t('public.failed'));
      notify('error', t('public.failed'));
    }
  };

  return (
    <form className="grid max-w-xl gap-4" onSubmit={(e) => { e.preventDefault(); submit(new FormData(e.currentTarget)); }}>
      <FormField label={t('public.message')} error={errors.message}>{(c) => <Textarea {...c} name="message" />}</FormField>
      <FormField label={t('public.experience')} error={errors.experienceOrNeeds}>{(c) => <Textarea {...c} name="experience" />}</FormField>
      <FormField label={t('public.solution')}>{(c) => <Textarea {...c} name="solution" maxLength={500} />}</FormField>
      <FormField label={t('public.price')} error={errors.proposedPrice}>{(c) => <Input {...c} name="price" type="number" min={0} />}</FormField>
      <fieldset><legend>{t('public.schedule')}</legend>
        {SCHEDULE_SLOTS.map((s) => <Checkbox key={s} name="schedule" value={s} label={t(`enums.schedule.${s}`)} />)}
        {errors.schedule && <Alert tone="danger">{t(errors.schedule)}</Alert>}
      </fieldset>
      <fieldset><legend>{t('public.share')}</legend>
        {CONTACT_METHODS.map((m) => <Checkbox key={m} name="contacts" value={m} label={t(`enums.contactMethod.${m}`)} />)}
      </fieldset>
      {failure && <Alert tone="danger">{failure}</Alert>}
      <Button type="submit">{t('public.send')}</Button>
    </form>
  );
}
