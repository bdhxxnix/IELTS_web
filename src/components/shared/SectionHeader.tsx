import { cn } from "@/lib/utils/cn";

interface SectionHeaderProps {
  eyebrow?: string;
  headline: string;
  subtext?: string;
  className?: string;
  align?: "center" | "left";
}

export function SectionHeader({
  eyebrow,
  headline,
  subtext,
  className,
  align = "center",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        align === "center" && "section-header",
        align === "left" && "max-w-2xl",
        className,
      )}
    >
      {eyebrow && (
        <p className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium tracking-[0.08em] text-slate-500 uppercase mb-4">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-semibold tracking-[-0.01em] text-slate-900 leading-[1.2]">
        {headline}
      </h2>
      {subtext && (
        <p className="mt-4 text-base text-slate-500 leading-relaxed max-w-[65ch] mx-auto">
          {subtext}
        </p>
      )}
    </div>
  );
}
