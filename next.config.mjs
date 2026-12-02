import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site, deployed to GitHub Pages (see .github/workflows/pages.yml)
  output: 'export',
  // /en/ -> en/index.html, which GitHub Pages serves without extra config
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default withNextIntl(nextConfig);
