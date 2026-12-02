import { useTranslations } from 'next-intl';
import FadeIn from '@/components/animations/FadeIn';
import SectionHeading from '@/components/ui/SectionHeading';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Icon from '@/components/ui/Icon';
import { features } from '@/lib/project';

export default function Features() {
  const t = useTranslations('features');

  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <FadeIn
              key={f.key}
              delay={(i % 4) * 0.08}
              className={f.wide ? 'sm:col-span-2' : ''}
            >
              <SpotlightCard className="h-full p-6 md:p-7">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-ghotso-primary/20 bg-ghotso-primary/10 text-ghotso-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon name={f.icon} className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{t(`items.${f.key}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ghotso-text-muted">
                  {t(`items.${f.key}.text`)}
                </p>
              </SpotlightCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
