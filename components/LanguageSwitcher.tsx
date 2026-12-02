'use client';

import { useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';
import { routing } from '@/i18n/routing';

// Swaps the locale segment of the current path, e.g. /en/legal/ -> /de/legal/
export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname() ?? `/${locale}/`;
  let rest = pathname.replace(/^\/[^/]+/, '') || '/';
  if (!rest.endsWith('/')) rest += '/';

  return (
    <div className="flex items-center rounded-lg border border-white/10 p-0.5 font-mono text-xs">
      {routing.locales.map((l) => (
        <a
          key={l}
          href={`/${l}${rest}`}
          hrefLang={l}
          aria-current={l === locale ? 'true' : undefined}
          className={`rounded-md px-2 py-1 uppercase transition-colors ${
            l === locale
              ? 'bg-white/10 text-ghotso-primary'
              : 'text-ghotso-text-muted hover:text-white'
          }`}
        >
          {l}
        </a>
      ))}
    </div>
  );
}
