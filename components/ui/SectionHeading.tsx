import FadeIn from '@/components/animations/FadeIn';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <FadeIn className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
      <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-ghotso-accent">
        {eyebrow}
      </p>
      <h2 className="text-balance text-3xl font-bold tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="text-balance mt-4 text-lg text-ghotso-text-muted">{subtitle}</p>}
    </FadeIn>
  );
}
