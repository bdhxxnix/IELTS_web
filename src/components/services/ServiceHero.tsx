import { Button } from "@/components/shared/Button";

interface ServiceHeroProps {
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  eyebrow?: string;
}

export function ServiceHero({
  title,
  subtitle,
  description,
  ctaLabel,
  ctaHref,
  eyebrow,
}: ServiceHeroProps) {
  return (
    <section className="bg-gradient-to-b from-blue-400/15 to-transparent pt-24 pb-12 lg:pt-28 lg:pb-16">
      <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
        {eyebrow && (
          <p className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium tracking-[0.08em] text-blue-600 uppercase mb-4">
            {eyebrow}
          </p>
        )}
        <h1 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900 lg:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-lg font-medium text-blue-500">{subtitle}</p>
        <p className="mx-auto mt-4 max-w-[60ch] text-base leading-relaxed text-slate-500">
          {description}
        </p>
        <div className="mt-8">
          <Button variant="cta" size="lg" href={ctaHref}>
            {ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
