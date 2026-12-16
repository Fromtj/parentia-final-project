import { useTranslations } from 'next-intl';
import { Link } from '@/shared/config/i18n';
import { ROUTES } from '@/shared/constants';
import { Container } from '@/shared/ui';

const ITEMS = ['specialists', 'opportunities', 'activities', 'community', 'about', 'contact'] as const;

export function Footer() {
  const nav = useTranslations('nav');
  const brand = useTranslations('brand');
  return (
    <footer className="border-line mt-16 border-t bg-surface">
      <Container className="grid gap-9 py-10 sm:grid-cols-[minmax(0,1fr)_2fr] sm:py-12">
        <div className="grid content-start justify-items-start gap-3">
          <Link href={ROUTES.home} aria-label="Parentia" className="font-serif text-2xl font-semibold tracking-tight text-ink">
            Parentia
          </Link>
          <p className="max-w-xs text-sm leading-6 text-muted">{brand('tagline')}</p>
        </div>
        <nav aria-label={nav('footer')} className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-3">
          {ITEMS.map((item) => (
            <Link key={item} href={ROUTES[item]} className="w-fit rounded-sm text-ink/85 transition-colors hover:text-terracotta-deep hover:underline">
              {nav(item)}
            </Link>
          ))}
        </nav>
        <div className="border-line flex flex-col gap-2 border-t pt-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 text-muted">{brand('prototype')}</p>
          <p className="text-xs text-muted">© {new Date().getFullYear()} Parentia</p>
        </div>
      </Container>
    </footer>
  );
}
