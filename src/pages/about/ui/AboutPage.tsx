'use client';
import { useTranslations } from 'next-intl';
import { Link } from '@/shared/config/i18n/navigation';
import { Card, Container, buttonClasses } from '@/shared/ui';

const h2 = 'font-serif text-2xl';

export function AboutPage() {
  const t = useTranslations('aboutPage');
  const block = (key: string) => (
    <section key={key} className="grid content-start gap-3">
      <h2 className={h2}>{t(`${key}.title`)}</h2>
      <p className="max-w-prose">{t(`${key}.text`)}</p>
    </section>
  );
  return (
    <Container className="grid gap-12 py-12 break-words">
      <header className="grid gap-4">
        <h1 className="font-serif text-4xl sm:text-5xl">{t('heading')}</h1>
        <p className="max-w-prose text-lg">{t('intro')}</p>
        <p className="text-muted text-sm">{t('prototype')}</p>
      </header>
      <div className="grid gap-8 md:grid-cols-3">{['mission', 'purpose', 'audience'].map(block)}</div>
      <section className="grid gap-4">
        <h2 className={h2}>{t('how')}</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {['1', '2', '3'].map((n) => <li key={n}><Card className="h-full p-5"><p className="font-serif text-3xl">{n}</p><p>{t(`steps.${n}`)}</p></Card></li>)}
        </ol>
      </section>
      <section className="grid gap-4">
        <h2 className={h2}>{t('values')}</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {['respect', 'privacy', 'clarity'].map((v) => <div key={v}><h3 className="font-serif text-xl">{t(`${v}.title`)}</h3><p>{t(`${v}.text`)}</p></div>)}
        </div>
      </section>
      <div className="grid gap-5 md:grid-cols-2">
        {([['parents', '/specialists'], ['specialists', '/register']] as const).map(([who, href]) => (
          <Card key={who} className="grid content-between justify-items-start gap-4 p-6">
            {block(who)}
            <Link href={href} className={buttonClasses()}>{t(`${who}.cta`)}</Link>
          </Card>
        ))}
      </div>
    </Container>
  );
}
