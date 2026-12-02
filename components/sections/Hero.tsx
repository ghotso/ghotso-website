'use client';

import { motion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import Icon, { type IconName } from '@/components/ui/Icon';
import CountUp from '@/components/ui/CountUp';
import { project } from '@/lib/project';
import type { RepoStats } from '@/lib/github';

const ease = [0.16, 1, 0.3, 1] as const;

function reveal(delay: number) {
  return {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  };
}

export default function Hero({ stats }: { stats: RepoStats }) {
  const t = useTranslations('hero');
  const locale = useLocale();

  const statItems: { icon: IconName; label: string; value: React.ReactNode }[] = [
    { icon: 'star', label: t('stats.stars'), value: <CountUp value={stats.stars} locale={locale} /> },
    {
      icon: 'download',
      label: t('stats.downloads'),
      value: <CountUp value={stats.downloads} locale={locale} />,
    },
    { icon: 'fork', label: t('stats.forks'), value: <CountUp value={stats.forks} locale={locale} /> },
    { icon: 'tag', label: t('stats.version'), value: stats.version },
  ];

  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      {/* Background: aurora blobs + grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full bg-ghotso-primary/20 blur-[120px] animate-aurora" />
        <div className="absolute -right-24 top-20 h-[460px] w-[460px] rounded-full bg-ghotso-accent/20 blur-[120px] animate-aurora-slow" />
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ghotso-bg" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.a
            {...reveal(0)}
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-ghotso-text transition-colors hover:border-ghotso-primary/40 sm:text-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ghotso-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ghotso-primary" />
            </span>
            {t('badge')}
            <span className="font-mono text-ghotso-primary">{stats.version}</span>
          </motion.a>

          <motion.h1
            {...reveal(0.08)}
            className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {t('titleA')} <br className="hidden sm:block" />
            <span className="text-gradient">{t('titleB')}</span>
          </motion.h1>

          <motion.p
            {...reveal(0.16)}
            className="text-balance mt-6 max-w-xl text-lg leading-relaxed text-ghotso-text-muted"
          >
            {t('description')}
          </motion.p>

          <motion.div {...reveal(0.24)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={project.marketplaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-ghotso-primary px-7 py-3.5 font-semibold text-ghotso-bg shadow-[0_0_40px_rgb(200_255_61/0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_60px_rgb(200_255_61/0.55)]"
            >
              {t('ctaMarketplace')}
              <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.06]"
            >
              <Icon name="github" />
              {t('ctaGithub')}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
          style={{ perspective: 1000 }}
        >
          <BackupMock />
        </motion.div>
      </div>

      {/* Stats */}
      <motion.dl
        {...reveal(0.4)}
        className="relative mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-3 px-6 md:mt-24 md:grid-cols-4"
      >
        {statItems.map((s) => (
          <div key={s.label} className="glass rounded-2xl p-5">
            <dt className="flex items-center gap-2 text-sm text-ghotso-text-muted">
              <Icon name={s.icon} className="h-4 w-4 text-ghotso-accent" />
              {s.label}
            </dt>
            <dd className="mt-2 text-3xl font-bold tracking-tight text-white">{s.value}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}

// Stylised Home Assistant backup screen
function BackupMock() {
  const t = useTranslations('hero.mock');

  return (
    <div className="relative">
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-ghotso-primary/20 to-ghotso-accent/20 blur-2xl" />
      <div className="border-gradient-spin relative rounded-3xl p-px">
        <div className="rounded-[calc(1.5rem-1px)] bg-ghotso-bg-secondary/95 p-5 backdrop-blur-xl sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-white/10" />
              <span className="h-3 w-3 rounded-full bg-white/10" />
              <span className="h-3 w-3 rounded-full bg-white/10" />
            </div>
            <span className="font-mono text-xs text-ghotso-text-muted">{t('title')}</span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-ghotso-text-muted">
                <Icon name="home" className="h-5 w-5" />
              </div>
              <span className="flex-1 text-sm text-ghotso-text">{t('local')}</span>
              <Icon name="check" className="h-4 w-4 text-success" />
            </div>

            <div className="rounded-xl border border-ghotso-primary/30 bg-ghotso-primary/[0.06] p-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ghotso-primary/15 text-ghotso-primary">
                  <Icon name="cloudUpload" className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{t('pcloud')}</p>
                  <p className="text-xs text-ghotso-text-muted">{t('uploading')}</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md bg-ghotso-accent/10 px-2 py-1 text-[11px] font-medium text-ghotso-accent">
                  <Icon name="key" className="h-3 w-3" />
                  {t('encrypted')}
                </span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-full animate-progress-fill rounded-full bg-gradient-to-r from-ghotso-primary to-ghotso-accent" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
                <p className="font-mono text-[11px] text-ghotso-text-muted">{t('lastBackup')}</p>
                <p className="mt-1 text-sm font-semibold text-white">{t('lastBackupValue')}</p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
                <p className="font-mono text-[11px] text-ghotso-text-muted">{t('status')}</p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-success">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  {t('statusValue')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
