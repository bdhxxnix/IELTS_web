"use client";

import type { AssessmentData } from "@/lib/types";
import { DIAGNOSTIC_TYPES } from "@/lib/constants";
import { Card } from "@/components/shared/Card";
import { Pencil, Microphone, Target } from "@phosphor-icons/react";
import { cn } from "@/lib/utils/cn";

const iconMap = {
  pencil: Pencil,
  microphone: Microphone,
  target: Target,
} as const;

interface StepDiagnosticProps {
  data: AssessmentData;
  updateData: (patch: Partial<AssessmentData>) => void;
  errors: Record<string, string>;
}

export function StepDiagnostic({ data, updateData, errors }: StepDiagnosticProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">选择诊断方式</h2>
        <p className="mt-2 text-sm text-slate-500">
          选择一种诊断方式。你可以提交写作或口语样本，或仅进行学习规划分析。
        </p>
      </div>

      {errors.diagnosticType && (
        <p className="text-sm text-red-500" role="alert">
          {errors.diagnosticType}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        {DIAGNOSTIC_TYPES.map((type) => {
          const Icon = iconMap[type.icon as keyof typeof iconMap];
          const selected = data.diagnosticType === type.value;

          return (
            <Card
              key={type.value}
              hover
              padding="lg"
              className={cn(
                "cursor-pointer text-center transition-all",
                selected &&
                  "border-blue-500 bg-blue-50/30 ring-2 ring-blue-500/20",
              )}
              onClick={() => updateData({ diagnosticType: type.value as AssessmentData["diagnosticType"] })}
              role="button"
            >
              <div
                className={cn(
                  "mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl",
                  selected
                    ? "bg-blue-500 text-white"
                    : "bg-blue-100 text-blue-600",
                )}
              >
                <Icon size={28} weight="duotone" />
              </div>
              <h3
                className={cn(
                  "text-base font-semibold",
                  selected ? "text-blue-700" : "text-slate-900",
                )}
              >
                {type.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 text-chinese">
                {type.description}
              </p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
