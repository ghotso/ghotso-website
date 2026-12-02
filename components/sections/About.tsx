import Image from 'next/image';
import { useTranslations } from 'next-intl';
import FadeIn from '@/components/animations/FadeIn';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Icon from '@/components/ui/Icon';
import { links, project } from '@/lib/project';

export default function About() {
  const t = useTranslations('about');

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-5 px-6 lg:grid-cols-2">
        {/* Call to action */}
        <FadeIn>
          <div className="relative h-full overflow-hidden rounded-3xl border border-ghotso-primary/20 bg-gradient-to-br from-ghotso-primary/15 via-ghotso-bg-secondary to-ghotso-accent/10 p-8 md:p-10">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-ghotso-primary/20 blur-3xl"
            />
            <div className="relative flex h-full flex-col">
              <h2 className="text-balance text-3xl font-bold tracking-tight text-white md:text-4xl">
                {t('cta.title')}
              </h2>
              <p className="mt-4 max-w-md text-ghotso-text-muted">{t('cta.text')}</p>
              <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
                <a
                  href={project.marketplaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-ghotso-primary px-6 py-3 font-semibold text-ghotso-bg transition-all hover:-translate-y-0.5 hover:shadow-glow-primary"
                >
                  {t('cta.button')}
                  <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={project.issuesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/5"
                >
                  {t('cta.issues')}
                </a>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Maker */}
        <FadeIn delay={0.1}>
          <SpotlightCard className="h-full rounded-3xl p-8 md:p-10" color="200 255 61">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl bg-ghotso-primary/40 blur-lg" />
                <Image
                  src="/g.png"
                  alt="ghotso"
                  width={64}
                  height={64}
                  className="relative rounded-2xl"
                />
              </div>
              <h2 className="text-2xl font-bold text-white">{t('maker.title')}</h2>
            </div>
            <p className="mt-6 leading-relaxed text-ghotso-text-muted">{t('maker.text')}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/25"
              >
                <Icon name="github" className="h-4 w-4" />
                {t('maker.github')}
              </a>
              <a
                href={links.sponsor}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-pink-400/30 bg-pink-400/10 px-4 py-2 text-sm font-medium text-pink-200 transition-colors hover:border-pink-400/60"
              >
                <Icon name="heart" className="h-4 w-4 text-pink-400" />
                {t('maker.sponsor')}
              </a>
              <a
                href={`mailto:${links.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/25"
              >
                <Icon name="mail" className="h-4 w-4" />
                {t('maker.email')}
              </a>
            </div>
          </SpotlightCard>
        </FadeIn>
      </div>
    </section>
  );
}
