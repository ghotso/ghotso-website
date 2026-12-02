'use client';

import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import Icon from './ui/Icon';
import { links } from '@/lib/project';

const SECTIONS = ['features', 'how-it-works', 'install', 'sensors', 'about'] as const;
const LABEL_KEYS = {
  features: 'features',
  'how-it-works': 'howItWorks',
  install: 'install',
  sensors: 'sensors',
  about: 'about',
} as const;

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      // Back in the hero: no section is active
      if (window.scrollY < window.innerHeight * 0.5) setActive(null);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll spy: highlight the section in the middle of the viewport (home page only)
  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (els.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const home = `/${locale}/`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-3 py-2 transition-all duration-300 sm:px-4 ${
          scrolled || open
            ? 'glass bg-ghotso-bg/70 shadow-[0_8px_32px_rgb(0_0_0/0.4)]'
            : 'border border-transparent'
        }`}
      >
        <a href={home} className="flex items-center gap-2.5" aria-label={t('home')}>
          <Image src="/g.png" alt="" width={32} height={32} className="rounded-lg" priority />
          <span className="text-lg font-bold tracking-tight text-white">ghotso</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {SECTIONS.map((id) => (
            <li key={id}>
              <a
                href={`${home}#${id}`}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active === id ? 'text-white' : 'text-ghotso-text-muted hover:text-white'
                }`}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-lg bg-white/[0.06]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{t(LABEL_KEYS[id])}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden rounded-lg p-2 text-ghotso-text-muted transition-colors hover:text-white sm:block"
          >
            <Icon name="github" />
          </a>
          <a
            href={links.sponsor}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden items-center gap-1.5 rounded-lg border border-pink-400/30 bg-pink-400/10 px-3 py-1.5 text-sm font-medium text-pink-200 transition-colors hover:border-pink-400/60 hover:bg-pink-400/20 sm:inline-flex"
          >
            <Icon
              name="heart"
              className="h-4 w-4 text-pink-400 transition-transform group-hover:scale-125"
            />
            {t('sponsor')}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t('closeMenu') : t('openMenu')}
            aria-expanded={open}
            className="rounded-lg p-2 text-ghotso-text-muted transition-colors hover:text-white lg:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass mx-auto mt-2 max-w-6xl rounded-2xl bg-ghotso-bg/90 p-3 lg:hidden"
          >
            <ul className="space-y-1">
              {SECTIONS.map((id) => (
                <li key={id}>
                  <a
                    href={`${home}#${id}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-4 py-3 text-base font-medium text-ghotso-text transition-colors hover:bg-white/5"
                  >
                    {t(LABEL_KEYS[id])}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 px-2 pt-3 sm:hidden">
              <LanguageSwitcher />
              <div className="flex items-center gap-2">
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-lg p-2 text-ghotso-text-muted hover:text-white"
                >
                  <Icon name="github" />
                </a>
                <a
                  href={links.sponsor}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-pink-400/30 bg-pink-400/10 px-3 py-1.5 text-sm font-medium text-pink-200"
                >
                  <Icon name="heart" className="h-4 w-4 text-pink-400" />
                  {t('sponsor')}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
