import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/project';

// GitHub Pages has no server-side redirects: send / to the visitor's language
// with a tiny script, falling back to a meta refresh and plain links.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'ghotso.dev',
  alternates: {
    canonical: `${SITE_URL}/${routing.defaultLocale}/`,
    languages: Object.fromEntries(routing.locales.map((l) => [l, `${SITE_URL}/${l}/`])),
  },
  robots: { index: false, follow: true },
};

const script = `(function(){var l=(navigator.languages&&navigator.languages[0])||navigator.language||'';location.replace(l.toLowerCase().slice(0,2)==='de'?'/de/':'/en/');})();`;

export default function RootPage() {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: script }} />
        <noscript>
          <meta httpEquiv="refresh" content={`0; url=/${routing.defaultLocale}/`} />
        </noscript>
      </head>
      <body style={{ background: '#030712', color: '#E5E7EB', fontFamily: 'system-ui, sans-serif' }}>
        <p style={{ padding: '2rem' }}>
          <a href="/en/" style={{ color: '#C8FF3D' }}>
            English
          </a>{' '}
          ·{' '}
          <a href="/de/" style={{ color: '#C8FF3D' }}>
            Deutsch
          </a>
        </p>
      </body>
    </html>
  );
}
