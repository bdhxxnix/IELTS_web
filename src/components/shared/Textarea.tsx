import { cn } from "@/lib/utils/cn";
import type { ComponentProps } from "react";

interface TextareaProps extends ComponentProps<"textarea"> {
  label?: string;
  helperText?: string;
  error?: string;
}

export function Textarea({
  label,
  helperText,
  error,
  className,
  id,
  ...props
}: TextareaProps) {
  const textareaId = id || props.name;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={textareaId}
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={cn(
          "w-full rounded-xl border bg-white px-4 py-3 text-base text-slate-900 transition-colors duration-200 resize-y",
          "placeholder:text-slate-400",
          "focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10 focus:outline-none",
          error
            ? "border-red-300 focus:border-red-500 focus:ring-red-500/10"
            : "border-slate-200",
          className,
        )}
        {...props}
      />
      {helperText && !error && (
        <p className="mt-1.5 text-sm text-slate-500">{helperText}</p>
      )}
      {error && (
        <p className="mt-1.5 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
