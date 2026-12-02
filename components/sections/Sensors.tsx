import { useTranslations } from 'next-intl';
import FadeIn from '@/components/animations/FadeIn';
import SectionHeading from '@/components/ui/SectionHeading';
import { sensors } from '@/lib/project';

export default function Sensors() {
  const t = useTranslations('sensors');

  return (
    <section id="sensors" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

        <FadeIn>
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/40 shadow-[0_0_80px_rgb(62_220_255/0.08)]">
            <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
              <span className="ml-3 font-mono text-xs text-ghotso-text-muted">entities.yaml</span>
            </div>
            <ul className="divide-y divide-white/5">
              {sensors.map((id) => (
                <li
                  key={id}
                  className="group flex flex-col gap-1 px-5 py-4 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <code className="font-mono text-sm">
                    <span className="text-ghotso-accent">sensor.</span>
                    <span className="text-ghotso-primary">{id.replace('sensor.', '')}</span>
                  </code>
                  <span className="text-sm text-ghotso-text-muted sm:text-right">
                    {t(`items.${id.replace('sensor.', '')}`)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
