'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useLocale, useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { DemoAccounts } from '@/features/authentication';
import { authService, DomainError } from '@/shared/api';
import { Link, useRouter } from '@/shared/config/i18n';
import { ROUTES } from '@/shared/constants';
import { registrationSchema } from '@/shared/schemas';
import { Button, Card, Container, FormField, Input, useToast } from '@/shared/ui';
import type { RegistrationValues, Role } from '@/shared/types';

const DEFAULT_VALUES: RegistrationValues = {
  fullName: '', email: '', phone: '', roles: ['parent'], password: '',
  passwordConfirmation: '', acceptTerms: false,
};

export function RegisterPage() {
  const t = useTranslations('auth');
  const validation = useTranslations('validation');
  const errorsT = useTranslations('errors');
  const rolesT = useTranslations('roles');
  const locale = useLocale() as 'ru' | 'en';
  const router = useRouter();
  const notify = useToast();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema), defaultValues: DEFAULT_VALUES,
  });

  const submit = handleSubmit((values) => {
    try {
      authService.register(values, locale);
      notify('success', t('registered'));
      router.push(ROUTES.dashboard.root);
    } catch (error) {
      const code = error instanceof DomainError ? error.code : 'storageUnavailable';
      notify('error', code === 'emailTaken' ? errorsT('emailTaken') : errorsT('storageUnavailable'));
    }
  });

  return (
    <Container className="grid max-w-2xl gap-7 py-12">
      <div className="space-y-2 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-deep">{t('eyebrow')}</p>
        <h1>{t('registerTitle')}</h1>
        <p className="text-muted">{t('registerIntro')}</p>
      </div>
      <Card className="p-5 sm:p-8">
        <form onSubmit={submit} noValidate className="grid gap-5">
          <FormField label={t('fullName')} error={errors.fullName?.message}>{(c) => <Input {...c} autoComplete="name" {...register('fullName')} />}</FormField>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label={t('email')} error={errors.email?.message}>{(c) => <Input {...c} type="email" autoComplete="email" {...register('email')} />}</FormField>
            <FormField label={t('phone')} error={errors.phone?.message}>{(c) => <Input {...c} type="tel" autoComplete="tel" {...register('phone')} />}</FormField>
          </div>
          <fieldset className="grid gap-2">
            <legend className="mb-1 text-sm font-medium">{t('roles')}</legend>
            {(['parent', 'specialist'] as Role[]).map((role) => (
              <label key={role} className="flex min-h-10 items-center gap-3 rounded-control border border-line px-3 text-sm">
                <input type="checkbox" value={role} className="size-4 accent-terracotta-deep" {...register('roles')} />
                {rolesT(role)}
              </label>
            ))}
            {errors.roles?.message && <p role="alert" className="text-sm text-danger">{validation('selectOne')}</p>}
            <p className="text-xs text-muted">{t('rolesHint')}</p>
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label={t('password')} error={errors.password?.message}>{(c) => <Input {...c} type="password" autoComplete="new-password" {...register('password')} />}</FormField>
            <FormField label={t('confirmPassword')} error={errors.passwordConfirmation?.message}>{(c) => <Input {...c} type="password" autoComplete="new-password" {...register('passwordConfirmation')} />}</FormField>
          </div>
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" className="mt-1 size-4 accent-terracotta-deep" {...register('acceptTerms')} />
            <span>{t('terms')}</span>
          </label>
          {errors.acceptTerms?.message && <p role="alert" className="-mt-3 text-sm text-danger">{validation('acceptTerms')}</p>}
          <Button type="submit" disabled={isSubmitting} className="w-full">{isSubmitting ? t('submitting') : t('registerAction')}</Button>
        </form>
      </Card>
      <p className="text-center text-sm text-muted">{t('haveAccount')} <Link className="font-semibold text-terracotta-deep underline-offset-4 hover:underline" href={ROUTES.login}>{t('loginAction')}</Link></p>
      <DemoAccounts />
      <p className="text-center text-xs text-muted">{t('localNotice')}</p>
    </Container>
  );
}
