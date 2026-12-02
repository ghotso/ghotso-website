import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Icon from '@/components/ui/Icon';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'legal' });
  return {
    title: `${t('title')} · ghotso.dev`,
    alternates: { canonical: `/${locale}/legal/` },
    robots: { index: true, follow: true },
  };
}

// Turns plain URLs in the legal text into links
function linkify(text: string) {
  return text.split(/(https:\/\/\S+)/g).map((part, i) =>
    part.startsWith('https://') ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all text-ghotso-accent underline-offset-4 hover:underline"
      >
        {part}
      </a>
    ) : (
      part
    )
  );
}

export default async function LegalPage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const t = await getTranslations('legal');

  return (
    <div className="relative px-6 pb-24 pt-36 md:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-grid" />
      <div className="relative mx-auto max-w-3xl">
        <a
          href={`/${locale}/`}
          className="group mb-8 inline-flex items-center gap-2 text-sm text-ghotso-text-muted transition-colors hover:text-white"
        >
          <Icon name="arrowRight" className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-1" />
          {t('back')}
        </a>
        <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">{t('title')}</h1>

        <div className="mt-12 space-y-6">
          {(['imprint', 'dataProtection'] as const).map((key) => (
            <section key={key} className="glass rounded-3xl p-8">
              <h2 className="mb-4 text-xl font-semibold text-ghotso-primary">{t(`${key}.title`)}</h2>
              <div className="whitespace-pre-line leading-relaxed text-ghotso-text-muted">
                {linkify(t(`${key}.content`))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
