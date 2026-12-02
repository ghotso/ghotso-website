import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import Icon, { type IconName } from './ui/Icon';
import { links } from '@/lib/project';

const socials: { href: string; label: string; icon: IconName }[] = [
  { href: links.github, label: 'GitHub', icon: 'github' },
  { href: links.linkedin, label: 'LinkedIn', icon: 'linkedin' },
  { href: links.x, label: 'X', icon: 'x' },
  { href: links.sponsor, label: 'GitHub Sponsors', icon: 'heart' },
  { href: `mailto:${links.email}`, label: 'Email', icon: 'mail' },
];

export default function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const locale = useLocale();

  return (
    <footer className="relative border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md space-y-3">
          <a href={`/${locale}/`} className="inline-flex items-center gap-2.5">
            <Image src="/g.png" alt="" width={28} height={28} className="rounded-md" />
            <span className="font-bold text-white">ghotso</span>
          </a>
          <p className="text-sm text-ghotso-text-muted">{t('disclaimer')}</p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <ul className="flex items-center gap-1">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...(s.href.startsWith('mailto:')
                    ? {}
                    : { target: '_blank', rel: 'noopener noreferrer' })}
                  aria-label={s.label}
                  title={s.label}
                  className="block rounded-lg p-2 text-ghotso-text-muted transition-colors hover:bg-white/5 hover:text-ghotso-primary"
                >
                  <Icon name={s.icon} className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4 text-sm text-ghotso-text-muted">
            <a href={`/${locale}/legal/`} className="transition-colors hover:text-white">
              {tNav('legal')}
            </a>
            <span>
              © {new Date().getFullYear()} {t('rights')}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
