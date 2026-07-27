"use client";

import { cn } from "@/lib/utils/cn";

const STEP_LABELS = [
  "你的目标",
  "四科情况",
  "备考情况",
  "选择诊断",
  "提交材料",
  "隐私确认",
];

interface StepIndicatorProps {
  currentStep: number;
  className?: string;
}

export function StepIndicator({ currentStep, className }: StepIndicatorProps) {
  return (
    <div className={cn("w-full", className)}>
      {/* Progress bar */}
      <div className="mb-4 flex items-center gap-2">
        <div className="h-2 flex-1 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-blue-500 transition-all duration-500 ease-out"
            style={{ width: `${(currentStep / 6) * 100}%` }}
          />
        </div>
        <span className="font-mono text-xs text-slate-400">
          {currentStep}/6
        </span>
      </div>

      {/* Step labels */}
      <div className="hidden gap-1 sm:flex">
        {STEP_LABELS.map((label, i) => {
          const stepNum = i + 1;
          const isActive = stepNum === currentStep;
          const isComplete = stepNum < currentStep;
          return (
            <div key={label} className="flex flex-1 items-center gap-1">
              <div
                className={cn(
                  "flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors",
                  isActive && "bg-blue-500 text-white",
                  isComplete && "bg-green-500 text-white",
                  !isActive && !isComplete && "bg-slate-100 text-slate-400",
                )}
              >
                {isComplete ? "✓" : stepNum}
              </div>
              <span
                className={cn(
                  "text-[11px] font-medium transition-colors hidden md:inline",
                  isActive && "text-blue-600",
                  isComplete && "text-green-600",
                  !isActive && !isComplete && "text-slate-400",
                )}
              >
                {label}
              </span>
              {i < STEP_LABELS.length - 1 && (
                <div className="mx-1 h-px flex-1 bg-slate-200" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
