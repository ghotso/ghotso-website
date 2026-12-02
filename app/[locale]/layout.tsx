import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MotionProvider from '@/components/MotionProvider';
import { isLocale, routing } from '@/i18n/routing';
import { inter, mono } from '@/lib/fonts';

export { generateMetadata } from './metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} ${mono.variable} scroll-smooth`}>
      <body className="min-h-screen overflow-x-hidden">
        <NextIntlClientProvider messages={messages} locale={locale} timeZone="Europe/Vienna">
          <MotionProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
