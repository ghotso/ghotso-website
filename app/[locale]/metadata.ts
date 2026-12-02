import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/project';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta' });
  const title = t('title');
  const description = t('description');

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: [
      'Home Assistant',
      'pCloud',
      'backup',
      'backup agent',
      'Marketplace',
      'HACS',
      'custom integration',
      'encrypted backup',
      'offsite backup',
    ],
    authors: [{ name: 'ghotso', url: 'https://github.com/ghotso' }],
    creator: 'ghotso',
    alternates: {
      canonical: `/${locale}/`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}/`])),
        'x-default': `/${routing.defaultLocale}/`,
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'de' ? 'de_AT' : 'en_US',
      url: `/${locale}/`,
      siteName: 'ghotso.dev',
      title,
      description,
      images: [{ url: '/og.png', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      creator: '@ghotso_dev',
      title,
      description,
      images: ['/og.png'],
    },
    icons: {
      icon: '/favicon.png',
      apple: '/favicon.png',
    },
  };
}
