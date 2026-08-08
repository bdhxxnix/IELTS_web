"use client";

import { cn } from "@/lib/utils/cn";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type ButtonVariant = "primary" | "cta" | "secondary" | "ghost" | "white";
type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-blue-500 text-white border-b-[3px] border-blue-700 hover:bg-blue-600 hover:border-blue-800 active:border-b-0 active:translate-y-[2px] shadow-sm",
  cta: "bg-orange-500 text-white border-b-[3px] border-orange-700 hover:bg-orange-600 hover:border-orange-800 active:border-b-0 active:translate-y-[2px] shadow-sm",
  secondary:
    "bg-white text-slate-700 border border-slate-300 border-b-[3px] border-b-slate-400 hover:bg-slate-50 active:border-b hover:border-slate-300 active:translate-y-[2px]",
  ghost: "text-blue-500 border-b-[3px] border-transparent hover:bg-blue-50 active:border-b-blue-200 active:translate-y-[2px]",
  white:
    "bg-white text-orange-600 border-b-[3px] border-orange-300 hover:bg-orange-50 active:border-b-0 active:translate-y-[2px] shadow-sm",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = ButtonBaseProps &
  Omit<ComponentProps<"button">, keyof ButtonBaseProps> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<ComponentProps<typeof Link>, keyof ButtonBaseProps> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 ease-out",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500",
    "disabled:opacity-50 disabled:pointer-events-none",
    "active:scale-[0.98]",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if ("href" in props && props.href) {
    const { href, ...linkProps } = props;
    return (
      <Link
        href={href}
        className={classes}
        {...(linkProps as Omit<ComponentProps<typeof Link>, "href">)}
      >
        {children}
      </Link>
    );
  }

  const { href: _, ...buttonProps } = props as ButtonAsButton;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
