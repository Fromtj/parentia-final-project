'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from '@/shared/config/i18n';
import { ROUTES } from '@/shared/constants';
import { useCurrentUser } from '@/shared/hooks';
import { LoadingState } from '@/shared/ui';

/** Client-side convenience gate for the demo. It is not a security boundary. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const user = useCurrentUser();
  const router = useRouter();

  useEffect(() => {
    if (user === null) router.replace(ROUTES.login);
  }, [user, router]);

  return user ? children : <LoadingState />;
}
