'use client';

import { Heart } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { db, favoriteService } from '@/shared/api';
import { useRouter } from '@/shared/config/i18n';
import { ROUTES } from '@/shared/constants';
import { useCollection, useCurrentUser } from '@/shared/hooks';
import { cn } from '@/shared/lib';
import type { FavoriteTarget } from '@/shared/types';
import { Button, useToast } from '@/shared/ui';

/** Hidden on the viewer's own items; sends guests to sign-in. */
export function FavoriteButton({ targetType, targetId }: { targetType: FavoriteTarget; targetId: string }) {
  const t = useTranslations('actions');
  const errors = useTranslations('errors');
  const notify = useToast();
  const user = useCurrentUser();
  const favorites = useCollection(db.favorites);
  const router = useRouter();

  const ownerId =
    targetType === 'specialist'
      ? db.specialistProfiles.getById(targetId)?.userId
      : db.requests.getById(targetId)?.ownerId;
  if (user && ownerId === user.id) return null;

  const active = Boolean(
    user && favorites?.some((f) => f.userId === user.id && f.targetType === targetType && f.targetId === targetId),
  );

  return (
    <Button
      variant="ghost"
      size="sm"
      aria-pressed={active}
      aria-label={t(active ? 'removeFavorite' : 'addFavorite')}
      disabled={user === undefined}
      onClick={() => {
        if (!user) { router.push(ROUTES.login); return; }
        try {
          favoriteService.toggle(targetType, targetId);
          notify('success', t(active ? 'removeFavorite' : 'addFavorite'));
        } catch { notify('error', errors('invalidData')); }
      }}
    >
      <Heart aria-hidden className={cn('size-5', active && 'fill-terracotta-deep text-terracotta-deep')} />
    </Button>
  );
}
