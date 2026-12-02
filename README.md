# ghotso.dev

Website for [**pCloud Backup for Home Assistant**](https://github.com/ghotso/HAS-pCloud-Backup) (HAS-pCloud-Backup): a one-page site in English and German, built with Next.js (static export), Tailwind CSS, next-intl and framer-motion.

## Development

```bash
npm install
npm run dev        # http://localhost:3000/en/
npm run typecheck
npm run build      # static export to out/
```

To preview the production build, serve `out/` with any static file server, e.g. `python -m http.server -d out 8080`.

## Structure

| Path | Purpose |
| --- | --- |
| `app/[locale]/page.tsx` | One-pager: Hero, Features, How it works, Install, Sensors, About |
| `app/[locale]/legal/` | Imprint and data protection |
| `app/page.tsx` | `/`: redirects to `/de/` or `/en/` based on the browser language |
| `app/not-found.tsx` | Exported as `404.html`, which GitHub Pages serves for unknown paths |
| `components/sections/` | Page sections |
| `components/ui/` | Building blocks (SpotlightCard, CodeBlock, CountUp, Icon, …) |
| `lib/project.ts` | Project facts: links, features, sensors |
| `lib/github.ts` | Fetches stars, forks, downloads and the latest release at build time |
| `i18n/messages/{en,de}.json` | All copy |
| `public/og.png` | Social preview image (1200×630) |
| `styleguide/STYLEGUIDE.md` | Visual design rules |

## Deployment

`.github/workflows/pages.yml` builds the site and deploys `out/` to GitHub Pages:

- on every push to `main`
- daily at 04:17 UTC, so the GitHub stats stay current
- manually via *Run workflow*

The custom domain `ghotso.dev` is configured in the repository settings under *Pages*.

If the GitHub API is unreachable during a build, `lib/github.ts` falls back to fixed values, so the build never fails because of it.

## Privacy

The site loads nothing from third parties: fonts are self-hosted via `next/font`, stats are baked in at build time, and there are no embeds or analytics. Keep it that way, or update the data protection text in `i18n/messages/*.json`.
