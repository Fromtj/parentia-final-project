import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { ComponentType, ReactNode } from 'react';
import { routing } from './routing';

type Params = Promise<{ locale: string; id?: string }>;

async function resolve(params: Params) {
  const { locale, id } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return { locale, id };
}

function metadataFor(titleKey: string) {
  return async ({ params }: { params: Params }): Promise<Metadata> => {
    const { locale } = await resolve(params);
    const t = await getTranslations({ locale, namespace: 'titles' });
    return { title: t(titleKey) };
  };
}

/** Keeps route files to three lines and enables static rendering per locale. */
export function createRoute(View: ComponentType, titleKey: string) {
  return {
    generateMetadata: metadataFor(titleKey),
    Page: async function Page({ params }: { params: Params }) {
      await resolve(params);
      return <View />;
    },
  };
}

export function createDetailsRoute(View: ComponentType<{ id: string }>, titleKey: string) {
  return {
    generateMetadata: metadataFor(titleKey),
    Page: async function Page({ params }: { params: Params }) {
      const { id } = await resolve(params);
      if (!id) notFound();
      return <View id={id} />;
    },
  };
}

/** Route-group layouts must set the locale too, or their routes render dynamically. */
export function createLayout(Layout: ComponentType<{ children: ReactNode }>) {
  return async function RouteLayout({ children, params }: { children: ReactNode; params: Params }) {
    await resolve(params);
    return <Layout>{children}</Layout>;
  };
}
