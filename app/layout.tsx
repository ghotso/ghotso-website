import './globals.css';

// The <html> element is rendered by app/[locale]/layout.tsx (with lang), app/page.tsx and
// app/not-found.tsx. Global CSS is imported here so every one of them, including the
// exported 404.html, gets it.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
