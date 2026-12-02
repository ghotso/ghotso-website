'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useMessages, useTranslations } from 'next-intl';
import { useState } from 'react';
import FadeIn from '@/components/animations/FadeIn';
import SectionHeading from '@/components/ui/SectionHeading';
import CodeBlock from '@/components/ui/CodeBlock';
import Icon from '@/components/ui/Icon';
import { project } from '@/lib/project';

type Tab = 'marketplace' | 'manual';

export default function Install() {
  const t = useTranslations('install');
  const messages = useMessages() as unknown as {
    install: Record<Tab, { steps: string[] }>;
  };
  const [tab, setTab] = useState<Tab>('marketplace');
  const steps = messages.install[tab].steps;

  return (
    <section id="install" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

        <FadeIn>
          <div className="glass rounded-3xl p-2">
            <div role="tablist" className="grid grid-cols-2 gap-1 rounded-2xl bg-black/30 p-1">
              {(['marketplace', 'manual'] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`tab-${id}`}
                  aria-selected={tab === id}
                  aria-controls="install-panel"
                  onClick={() => setTab(id)}
                  className={`relative rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    tab === id ? 'text-ghotso-bg' : 'text-ghotso-text-muted hover:text-white'
                  }`}
                >
                  {tab === id && (
                    <motion.span
                      layoutId="install-tab"
                      className="absolute inset-0 rounded-xl bg-ghotso-primary"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{t(`tabs.${id}`)}</span>
                </button>
              ))}
            </div>

            <div id="install-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="p-4 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <a
                    href={tab === 'marketplace' ? project.marketplaceUrl : `${project.releasesUrl}/latest`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mb-6 inline-flex items-center gap-2 rounded-xl border border-ghotso-primary/30 bg-ghotso-primary/10 px-5 py-2.5 text-sm font-semibold text-ghotso-primary transition-colors hover:bg-ghotso-primary/20"
                  >
                    <Icon name={tab === 'marketplace' ? 'home' : 'download'} className="h-4 w-4" />
                    {t(`${tab}.button`)}
                    <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>

                  <ol className="space-y-4">
                    {steps.map((step, i) => (
                      <li key={i} className="flex gap-4">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 font-mono text-xs text-ghotso-accent">
                          {i + 1}
                        </span>
                        <div className="flex-1 space-y-3 pt-0.5 text-ghotso-text">
                          <p>{step}</p>
                          {tab === 'manual' && i === 1 && (
                            <CodeBlock
                              code={project.manifestPath}
                              copyLabel={t('copy')}
                              copiedLabel={t('copied')}
                            />
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>

                  {tab === 'marketplace' && (
                    <p className="mt-6 border-t border-white/5 pt-4 text-sm text-ghotso-text-muted">
                      {t('marketplace.legacy')}{' '}
                      <a
                        href={project.legacyHacsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ghotso-accent underline-offset-4 hover:underline"
                      >
                        {t('marketplace.legacyLink')}
                      </a>
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
