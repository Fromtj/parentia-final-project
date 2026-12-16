'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { authService, db, DEMO_ACCOUNTS, resetDemoData } from '@/shared/api';
import { useRouter } from '@/shared/config/i18n';
import { ROUTES } from '@/shared/constants';
import { useCollection } from '@/shared/hooks';
import { Button, Card, ConfirmDialog, LoadingState, useToast } from '@/shared/ui';

export function DemoAccounts() {
  const t = useTranslations('demoAuth');
  const roles = useTranslations('roles');
  const actions = useTranslations('actions');
  const notify = useToast();
  const users = useCollection(db.users);
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);

  if (!users) return <LoadingState />;
  const ids: string[] = Object.values(DEMO_ACCOUNTS);

  return (
    <Card className="flex flex-col gap-3">
      <h2>{t('title')}</h2>
      <p className="text-muted text-sm">{t('text')}</p>
      {users
        .filter((user) => ids.includes(user.id))
        .map((user) => (
          <Button
            key={user.id}
            variant="secondary"
            onClick={() => {
              authService.signInAs(user.id);
              notify('success', t('signedIn'));
              router.push(ROUTES.dashboard.root);
            }}
          >
            {t('signInAs', { name: user.fullName })} · {user.roles.map((role) => roles(role)).join(' + ')}
          </Button>
        ))}
      <Button variant="ghost" size="sm" onClick={() => setConfirming(true)}>
        {t('reset')}
      </Button>
      <ConfirmDialog
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={resetDemoData}
        title={t('resetTitle')}
        text={t('resetText')}
        confirmLabel={actions('reset')}
      />
    </Card>
  );
}
