"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils/cn";

interface ProgressBarProps {
  value: number; // 0-100 or 0-9 (will be normalized)
  max?: number;
  label?: string;
  showValue?: boolean;
  size?: "sm" | "md";
  color?: "blue" | "green" | "amber" | "red";
  className?: string;
}

const colorClasses = {
  blue: "bg-blue-500",
  green: "bg-green-500",
  amber: "bg-amber-500",
  red: "bg-red-500",
};

const sizeClasses = {
  sm: "h-1.5",
  md: "h-2",
};

export function ProgressBar({
  value,
  max = 9,
  label,
  showValue = false,
  size = "md",
  color = "blue",
  className,
}: ProgressBarProps) {
  const [width, setWidth] = useState(0);
  const percentage = Math.min(Math.round((value / max) * 100), 100);

  useEffect(() => {
    // Trigger animation on mount
    const timer = setTimeout(() => setWidth(percentage), 50);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className={cn("w-full", className)}>
      {(label || showValue) && (
        <div className="mb-1.5 flex items-center justify-between">
          {label && (
            <span className="text-sm font-medium text-slate-700">{label}</span>
          )}
          {showValue && (
            <span className="font-mono text-sm font-semibold text-slate-900">
              {value}
              {max === 9 && <span className="text-slate-400">/9</span>}
            </span>
          )}
        </div>
      )}
      <div className={cn("progress-track", sizeClasses[size])}>
        <div
          className={cn("progress-fill", colorClasses[color])}
          style={{ width: `${width}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
        />
      </div>
    </div>
  );
}
