import { getTranslations, setRequestLocale } from 'next-intl/server';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import HowItWorks from '@/components/sections/HowItWorks';
import Install from '@/components/sections/Install';
import Sensors from '@/components/sections/Sensors';
import About from '@/components/sections/About';
import { getRepoStats } from '@/lib/github';
import { project, SITE_URL } from '@/lib/project';

export default async function HomePage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const [stats, t] = await Promise.all([getRepoStats(), getTranslations('meta')]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.name,
    description: t('description'),
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Home Assistant',
    softwareVersion: stats.version.replace(/^v/, ''),
    license: 'https://opensource.org/licenses/MIT',
    url: `${SITE_URL}/${locale}/`,
    downloadUrl: project.releasesUrl,
    codeRepository: project.repoUrl,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    author: { '@type': 'Person', name: 'ghotso', url: 'https://github.com/ghotso' },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero stats={stats} />
      <Features />
      <HowItWorks />
      <Install />
      <Sensors />
      <About />
    </>
  );
}
