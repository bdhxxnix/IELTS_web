import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

type BadgeVariant = "critical" | "warning" | "good" | "info" | "default";

const variantClasses: Record<BadgeVariant, string> = {
  critical: "bg-red-50 text-red-700 border-red-200",
  warning: "bg-amber-50 text-amber-700 border-amber-200",
  good: "bg-green-50 text-green-700 border-green-200",
  info: "bg-blue-50 text-blue-700 border-blue-200",
  default: "bg-slate-50 text-slate-600 border-slate-200",
};

interface PillBadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function PillBadge({
  children,
  variant = "default",
  className,
}: PillBadgeProps) {
  return (
    <span
      className={cn(
        "badge border",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
