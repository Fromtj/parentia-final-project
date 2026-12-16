'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { contactMessageFormSchema } from '@/shared/schemas';
import type { ContactMessageFormValues } from '@/shared/types';
import { Alert, Button, Card, FormField, Input, Textarea } from '@/shared/ui';

export function FormExample() {
  const t = useTranslations('uiKit');
  const actions = useTranslations('actions');
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactMessageFormValues>({
    resolver: zodResolver(contactMessageFormSchema),
    defaultValues: { name: '', email: '', subject: '', message: '' },
  });

  const onSubmit = handleSubmit(() => {
    setDone(true);
    reset();
  });

  return (
    <Card>
      <form noValidate onSubmit={onSubmit} onChange={() => setDone(false)} className="flex flex-col gap-4">
        <h2>{t('formTitle')}</h2>
        {(['name', 'email', 'subject'] as const).map((name) => (
          <FormField key={name} label={t(name)} error={errors[name]?.message}>
            {(control) => <Input {...control} type={name === 'email' ? 'email' : 'text'} {...register(name)} />}
          </FormField>
        ))}
        <FormField label={t('message')} error={errors.message?.message}>
          {(control) => <Textarea {...control} {...register('message')} />}
        </FormField>
        {done && <Alert tone="success">{t('formOk')}</Alert>}
        <Button type="submit" disabled={isSubmitting} className="self-start">
          {actions('submit')}
        </Button>
      </form>
    </Card>
  );
}
