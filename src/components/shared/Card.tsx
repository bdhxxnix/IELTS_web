import { cn } from "@/lib/utils/cn";
import type { ReactNode, HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  as?: "div" | "article" | "section";
}

const paddingClasses = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  children,
  className,
  hover = false,
  padding = "md",
  as: Component = "div",
  ...props
}: CardProps) {
  return (
    <Component
      className={cn(
        "card",
        paddingClasses[padding],
        hover && "card-hover",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
