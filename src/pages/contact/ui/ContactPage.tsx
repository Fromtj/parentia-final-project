'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { db, DomainError, initDemoData } from '@/shared/api';
import { contactMessageFormSchema } from '@/shared/schemas';
import { Button, Card, Container, FormField, Input, Textarea, useToast } from '@/shared/ui';
import type { z } from 'zod';

type Values = z.infer<typeof contactMessageFormSchema>;
const EMPTY: Values = { name: '', email: '', subject: '', message: '' };

export function ContactPage() {
  const t = useTranslations();
  const notify = useToast();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(contactMessageFormSchema), defaultValues: EMPTY });
  const submit = handleSubmit((values) => {
    try {
      initDemoData();
      db.contactMessages.create({ ...values, createdAt: new Date().toISOString() });
      reset(EMPTY);
      notify('success', t('contactPage.success'));
    } catch (e) {
      notify('error', t(`errors.${e instanceof DomainError ? e.code : 'storageUnavailable'}`));
    }
  }, () => notify('warning', t('contactPage.invalid')));
  return (
    <Container className="grid max-w-2xl gap-6 py-12">
      <h1 className="font-serif text-4xl">{t('contactPage.heading')}</h1>
      <p>{t('contactPage.intro')}</p>
      <Card className="p-5 sm:p-8">
        <form onSubmit={submit} noValidate className="grid gap-4">
          {(['name', 'email', 'subject'] as const).map((key) => (
            <FormField key={key} label={t(`contactPage.${key}`)} error={errors[key]?.message}>
              {(c) => <Input {...c} type={key === 'email' ? 'email' : 'text'} autoComplete={key === 'subject' ? 'off' : key} {...register(key)} />}
            </FormField>
          ))}
          <FormField label={t('contactPage.message')} error={errors.message?.message}>{(c) => <Textarea {...c} rows={6} {...register('message')} />}</FormField>
          <Button type="submit" disabled={isSubmitting} className="justify-self-start">{t('contactPage.submit')}</Button>
        </form>
      </Card>
    </Container>
  );
}
