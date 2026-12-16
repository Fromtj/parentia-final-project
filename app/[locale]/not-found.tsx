import { useTranslations } from 'next-intl';
import { Link } from '@/shared/config/i18n';
import { ROUTES } from '@/shared/constants';
import { buttonClasses, Container, EmptyState } from '@/shared/ui';

export default function NotFound() {
  const t = useTranslations('ui');
  const actions = useTranslations('actions');
  return (
    <Container className="py-16">
      <EmptyState
        title={t('notFoundTitle')}
        text={t('notFoundText')}
        action={
          <Link href={ROUTES.home} className={buttonClasses()}>
            {actions('back')}
          </Link>
        }
      />
    </Container>
  );
}
