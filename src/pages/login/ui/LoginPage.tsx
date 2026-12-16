'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { DemoAccounts } from '@/features/authentication';
import { authService, DomainError } from '@/shared/api';
import { Link, useRouter } from '@/shared/config/i18n';
import { ROUTES } from '@/shared/constants';
import { loginSchema } from '@/shared/schemas';
import { Button, Card, Container, FormField, Input, useToast } from '@/shared/ui';
import type { LoginValues } from '@/shared/types';

export function LoginPage() {
  const t = useTranslations('auth');
  const router = useRouter();
  const notify = useToast();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema), defaultValues: { email: '', password: '' },
  });
  const submit = handleSubmit((values) => {
    try {
      authService.login(values);
      notify('success', t('loggedIn'));
      router.push(ROUTES.dashboard.root);
    } catch (error) {
      const code = error instanceof DomainError ? error.code : 'storageUnavailable';
      notify('error', code === 'accountNotFound' ? t('accountNotFound') : t('loginFailed'));
    }
  });
  return (
    <Container className="grid max-w-xl gap-7 py-12">
      <div className="space-y-2 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-deep">{t('eyebrow')}</p>
        <h1>{t('loginTitle')}</h1>
        <p className="text-muted">{t('loginIntro')}</p>
      </div>
      <Card className="p-5 sm:p-8">
        <form onSubmit={submit} noValidate className="grid gap-5">
          <FormField label={t('email')} error={errors.email?.message}>{(c) => <Input {...c} type="email" autoComplete="email" {...register('email')} />}</FormField>
          <FormField label={t('password')} error={errors.password?.message}>{(c) => <Input {...c} type="password" autoComplete="current-password" {...register('password')} />}</FormField>
          <Button type="submit" disabled={isSubmitting} className="w-full">{isSubmitting ? t('submitting') : t('loginAction')}</Button>
        </form>
      </Card>
      <p className="text-center text-sm text-muted">{t('noAccount')} <Link className="font-semibold text-terracotta-deep underline-offset-4 hover:underline" href={ROUTES.register}>{t('registerAction')}</Link></p>
      <DemoAccounts />
      <p className="text-center text-xs text-muted">{t('localNotice')}</p>
    </Container>
  );
}
