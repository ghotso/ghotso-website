import { useTranslations } from 'next-intl';
import FadeIn from '@/components/animations/FadeIn';
import SectionHeading from '@/components/ui/SectionHeading';
import Icon, { type IconName } from '@/components/ui/Icon';
import { project } from '@/lib/project';

const steps: { key: string; icon: IconName }[] = [
  { key: 'install', icon: 'download' },
  { key: 'auth', icon: 'key' },
  { key: 'configure', icon: 'settings' },
  { key: 'done', icon: 'cloudUpload' },
];

export default function HowItWorks() {
  const t = useTranslations('howItWorks');

  return (
    <section id="how-it-works" className="relative py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[400px] -translate-y-1/2 bg-gradient-to-r from-ghotso-primary/[0.04] via-ghotso-accent/[0.06] to-ghotso-primary/[0.04] blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

        <div className="relative">
          {/* connecting line */}
          <div
            aria-hidden="true"
            className="absolute left-[2.25rem] top-0 h-full w-px bg-gradient-to-b from-ghotso-primary/50 via-ghotso-accent/40 to-transparent md:left-0 md:top-[2.25rem] md:h-px md:w-full md:bg-gradient-to-r"
          />
          <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
          {steps.map((s, i) => (
            <li key={s.key}>
              <FadeIn delay={i * 0.12} className="relative flex gap-5 md:flex-col">
                <div className="relative z-10 flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-ghotso-bg-secondary shadow-[0_0_0_6px_rgb(3_7_18)]">
                  <Icon name={s.icon} className="h-6 w-6 text-ghotso-primary" />
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-ghotso-accent font-mono text-xs font-bold text-ghotso-bg">
                    {i + 1}
                  </span>
                </div>
                <div className="pt-2 md:pt-0">
                  <h3 className="text-lg font-semibold text-white">{t(`steps.${s.key}.title`)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ghotso-text-muted">
                    {t(`steps.${s.key}.text`)}
                  </p>
                </div>
              </FadeIn>
            </li>
          ))}
          </ol>
        </div>

        <FadeIn delay={0.4} className="mt-12 text-center">
          <a
            href={project.setupGifUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-ghotso-accent transition-colors hover:text-ghotso-primary"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ghotso-accent/30 bg-ghotso-accent/10 transition-colors group-hover:border-ghotso-primary/40 group-hover:bg-ghotso-primary/10">
              <Icon name="play" className="h-3 w-3 fill-current" />
            </span>
            {t('watch')}
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
