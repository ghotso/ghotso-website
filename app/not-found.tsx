import { inter, mono } from '@/lib/fonts';

// Exported as out/404.html, which GitHub Pages serves for unknown paths
export default function NotFound() {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <head>
        <title>404 · ghotso.dev</title>
        <meta name="robots" content="noindex" />
      </head>
      <body className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ghotso-primary/10 blur-[100px]"
        />
        <div className="relative text-center">
          <p className="font-mono text-sm text-ghotso-accent">&gt;_&lt;</p>
          <h1 className="text-gradient mt-4 text-8xl font-extrabold tracking-tight">404</h1>
          <p className="mt-4 text-ghotso-text-muted">
            Page not found · Seite nicht gefunden
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <a
              href="/en/"
              className="rounded-xl bg-ghotso-primary px-6 py-3 font-semibold text-ghotso-bg transition-all hover:shadow-glow-primary"
            >
              Home
            </a>
            <a
              href="/de/"
              className="glass rounded-xl px-6 py-3 font-semibold text-white transition-colors hover:bg-white/[0.06]"
            >
              Startseite
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
