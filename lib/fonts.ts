import { Inter, JetBrains_Mono } from 'next/font/google';

// Downloaded at build time and served from ghotso.dev itself (no requests to Google).
export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});
